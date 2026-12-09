import { STUDIO_CSS, createStudioWorkbench } from "./studio-ui.js";

const RUNTIME_REV = "1.4.0-1";

function detectDarkTheme() {
  try {
    const html = document.documentElement;
    const body = document.body;
    const themeAttr = html.getAttribute("data-theme") || body?.getAttribute("data-theme") || "";
    if (/dark/i.test(themeAttr)) return true;
    if (/light/i.test(themeAttr)) return false;
    if (html.classList.contains("dark") || body?.classList.contains("dark")) return true;
    if (body) {
      const bg = getComputedStyle(body).backgroundColor;
      const m = bg && bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (m) {
        const lum = 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]);
        if (lum < 128) return true;
        if (lum > 180) return false;
      }
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
  } catch {
    return true;
  }
}

function createBridgeRpc() {
  let seq = 0;
  const pending = new Map();
  globalThis.__agyUiStudioResolve = (id, payload) => {
    const entry = pending.get(id);
    if (!entry) return;
    pending.delete(id);
    if (payload?.error) entry.reject(new Error(payload.error));
    else entry.resolve(payload?.result ?? null);
  };
  return (method, args = {}) =>
    new Promise((resolve, reject) => {
      if (typeof globalThis.__agyUiStudioBridge !== "function") {
        reject(new Error("Host bridge unavailable"));
        return;
      }
      const id = `rpc_${++seq}_${Date.now()}`;
      const timer = setTimeout(() => {
        if (pending.has(id)) {
          pending.delete(id);
          reject(new Error(`${method} timeout`));
        }
      }, 125000);
      pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });
      globalThis.__agyUiStudioBridge(JSON.stringify({ id, method, args }));
    });
}

function collectEditableCandidates(root, list, ownPanel) {
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
  let node = walker.currentNode;
  while (node) {
    if (node === ownPanel) {
      node = walker.nextSibling();
      continue;
    }
    if (node.shadowRoot) {
      collectEditableCandidates(node.shadowRoot, list, ownPanel);
    }
    const tag = node.tagName;
    const isTextarea = tag === "TEXTAREA" && !node.disabled && !node.readOnly;
    const isContentEditable =
      node.isContentEditable &&
      node.getAttribute("contenteditable") !== "false" &&
      (node.getAttribute("role") === "textbox" ||
        node.classList?.contains("ProseMirror") ||
        node.tagName === "DIV" ||
        node.tagName === "P");
    if (isTextarea || isContentEditable) {
      const rect = node.getBoundingClientRect();
      if (rect.width >= 160 && rect.height >= 18 && rect.bottom > 0 && rect.top < window.innerHeight) {
        list.push({ el: node, rect, isTextarea });
      }
    }
    node = walker.nextNode();
  }
}

function insertTextIntoComposer(text, ownPanel) {
  const candidates = [];
  collectEditableCandidates(document.body, candidates, ownPanel);
  if (!candidates.length) return false;

  // Prefer visible editable composers positioned toward the bottom of the screen
  candidates.sort((a, b) => b.rect.bottom - a.rect.bottom || b.rect.width - a.rect.width);
  const target = candidates[0];
  const el = target.el;
  el.focus();

  if (target.isTextarea) {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    const current = el.value || "";
    const nextVal = current ? `${current}\n${text}` : text;
    if (setter) setter.call(el, nextVal);
    else el.value = nextVal;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  }

  try {
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    const currentText = (el.textContent || "").trim();
    const toInsert = currentText ? `\n${text}` : text;
    const inserted = document.execCommand("insertText", false, toInsert);
    if (inserted) return true;
  } catch {}

  el.textContent = (el.textContent || "").trim() ? `${el.textContent}\n${text}` : text;
  el.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text }));
  return true;
}

export function installHtmlUiStudio(initial = {}) {
  const version = String(initial.version || "1.4.0");
  if (
    globalThis.__agyHtmlUiStudio?.version === version &&
    globalThis.__agyHtmlUiStudio?.rev === RUNTIME_REV
  ) {
    return true;
  }
  const wasOpen = Boolean(globalThis.__agyHtmlUiStudio?.getStatus?.()?.panelOpen);
  globalThis.__agyHtmlUiStudio?.dispose?.();

  let disposed = false;
  let panelOpen = false;
  let wideMode = false;
  let customPos = null; // { left, top } once dragged
  let workbench = null;
  const rpc = createBridgeRpc();

  const button = document.createElement("button");
  button.type = "button";
  button.id = "agy-html-ui-studio-button";
  button.textContent = "UI Studio";
  button.title = "HTML UI Studio（84 套大厂皮肤 · 54 款 UI Moments 动效 · Impeccable · Chrome · Vercel）";
  button.setAttribute("aria-label", "打开 HTML UI Studio 悬浮窗");
  button.style.cssText =
    "position:fixed;right:16px;bottom:116px;z-index:2147483645;border:1px solid var(--border,rgba(128,128,128,.3));border-radius:999px;padding:8px 13px;background:var(--card,#242424);color:var(--foreground,#eee);box-shadow:0 8px 28px rgba(0,0,0,.22);font:600 12px/1.2 system-ui,-apple-system,'Microsoft YaHei',sans-serif;cursor:pointer;opacity:.76;transition:opacity .15s,transform .15s;";
  button.onmouseenter = () => {
    button.style.opacity = "1";
    button.style.transform = "translateY(-1px)";
  };
  button.onmouseleave = () => {
    if (!panelOpen) button.style.opacity = ".76";
    button.style.transform = "";
  };
  document.documentElement.appendChild(button);

  const host = document.createElement("div");
  host.id = "agy-html-ui-studio-panel";
  const applyPanelBox = () => {
    const w = wideMode ? 540 : 420;
    const h = wideMode ? 600 : 520;
    host.style.position = "fixed";
    host.style.zIndex = "2147483646";
    host.style.width = `${w}px`;
    host.style.height = `${h}px`;
    host.style.maxWidth = "calc(100vw - 32px)";
    host.style.maxHeight = "calc(100vh - 140px)";
    host.style.display = panelOpen ? "block" : "none";
    if (customPos) {
      host.style.left = `${customPos.left}px`;
      host.style.top = `${customPos.top}px`;
      host.style.right = "auto";
      host.style.bottom = "auto";
    } else {
      host.style.right = "16px";
      host.style.bottom = "156px";
      host.style.left = "auto";
      host.style.top = "auto";
    }
  };
  applyPanelBox();

  const syncTheme = () => {
    host.setAttribute("data-theme", detectDarkTheme() ? "dark" : "light");
  };
  syncTheme();

  const shadow = host.attachShadow({ mode: "open" });
  const styleEl = document.createElement("style");
  styleEl.textContent = STUDIO_CSS;
  shadow.appendChild(styleEl);
  const mountEl = document.createElement("div");
  mountEl.style.cssText = "height:100%;width:100%;";
  shadow.appendChild(mountEl);
  document.documentElement.appendChild(host);

  const startDrag = (downEvent) => {
    const rect = host.getBoundingClientRect();
    const startX = downEvent.clientX;
    const startY = downEvent.clientY;
    const origLeft = rect.left;
    const origTop = rect.top;

    const onMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
      const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
      customPos = {
        left: Math.min(maxLeft, Math.max(8, origLeft + dx)),
        top: Math.min(maxTop, Math.max(8, origTop + dy)),
      };
      applyPanelBox();
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  const ensureWorkbench = () => {
    if (workbench) return;
    workbench = createStudioWorkbench(mountEl, {
      floating: true,
      wide: wideMode,
      initialCatalog: Array.isArray(initial.catalog) ? initial.catalog : [],
      initialMotions: Array.isArray(initial.motions) ? initial.motions : [],
      previewPreset: (brand) => rpc("previewPreset", { brand }),
      previewMotion: (id) => rpc("previewMotion", { id }),
      pickFile: () => rpc("pickFile", {}),
      resolveDroppedFile: (args) => rpc("resolveDroppedFile", args),
      insertPrompt: (text) => insertTextIntoComposer(text, host),
      onStartDrag: startDrag,
      onToggleSize: (nextWide) => {
        wideMode = Boolean(nextWide);
        applyPanelBox();
      },
      onClose: () => {
        panelOpen = false;
        button.style.opacity = ".76";
        applyPanelBox();
      },
    });
  };

  button.onclick = () => {
    panelOpen = !panelOpen;
    button.style.opacity = panelOpen ? "1" : ".76";
    syncTheme();
    if (panelOpen) ensureWorkbench();
    applyPanelBox();
  };

  const domObserver = new MutationObserver(() => {
    if (!button.isConnected) document.documentElement.appendChild(button);
    if (!host.isConnected) document.documentElement.appendChild(host);
  });
  domObserver.observe(document.documentElement, { childList: true, subtree: false });

  const themeObserver = new MutationObserver(syncTheme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme", "style"],
  });

  const api = {
    version,
    rev: RUNTIME_REV,
    getStatus: () => ({ healthy: true, version, rev: RUNTIME_REV, mounted: true, panelOpen }),
    open() {
      if (!panelOpen) button.click();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      domObserver.disconnect();
      themeObserver.disconnect();
      button.remove();
      host.remove();
      delete globalThis.__agyUiStudioResolve;
      if (globalThis.__agyHtmlUiStudio === api) delete globalThis.__agyHtmlUiStudio;
    },
  };
  globalThis.__agyHtmlUiStudio = api;
  if (wasOpen) api.open();
  return true;
}

export function mountSidecarWebUi(rootEl, { catalog = [], motions = [], apiCall }) {
  const styleEl = document.createElement("style");
  styleEl.textContent = STUDIO_CSS + "\nhtml,body{margin:0;height:100%;}";
  document.head.appendChild(styleEl);
  return createStudioWorkbench(rootEl, {
    floating: false,
    connected: true,
    initialCatalog: catalog,
    initialMotions: motions,
    previewPreset: (brand) => apiCall("/api/preview", { brand }),
    previewMotion: (id) => apiCall("/api/preview-motion", { id }),
    pickFile: () => apiCall("/api/pick-file", {}),
    resolveDroppedFile: (args) => apiCall("/api/resolve-drop", args),
  });
}

globalThis.installHtmlUiStudio = installHtmlUiStudio;
globalThis.mountSidecarWebUi = mountSidecarWebUi;
