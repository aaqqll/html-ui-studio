import { createServer } from "node:http";
import { readFileSync, realpathSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  loadCatalog,
  previewPreset,
  loadMotions,
  previewMotion,
  openNativeFileDialog,
  resolveDroppedFile,
} from "../../studio-core.mjs";
import { createInjector } from "./cdp.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const VERSION = JSON.parse(readFileSync(join(ROOT, "plugin.json"), "utf8")).version;
const FLOATING_WIDGET_JS = readFileSync(join(ROOT, "dist", "floating-widget.js"), "utf8");
const CATALOG = loadCatalog();
const MOTIONS = loadMotions();

export function runtimeSource(origin = "") {
  const payload = JSON.stringify({ version: VERSION, catalog: CATALOG, motions: MOTIONS });
  return `(()=>{if(window!==window.top||(${JSON.stringify(Boolean(origin))}&&location.origin!==${JSON.stringify(origin)}))return;if(globalThis.__agyHtmlUiStudioBootPending)return;globalThis.__agyHtmlUiStudioBootPending=true;const boot=()=>{if(!document.head||!document.body){setTimeout(boot,100);return;}try{${FLOATING_WIDGET_JS}\nglobalThis.installHtmlUiStudio(${payload});}catch(err){console.error('[html-ui-studio]',err);}finally{delete globalThis.__agyHtmlUiStudioBootPending;}};boot();})();`;
}

function pageHtml() {
  const payload = JSON.stringify(CATALOG);
  const motionsPayload = JSON.stringify(MOTIONS);
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HTML UI Studio</title><script src="/preload.js"></script></head><body style="margin:0;height:100vh"><div id="app" style="height:100%">正在加载 HTML UI Studio…</div><script src="/floating-widget.js"></script><script>
  (()=>{const token=new URLSearchParams(location.search).get('token')||'';const headers=()=>({'Content-Type':'application/json',...(token?{'x-sidecar-token':token}:{})});const apiCall=async(path,body)=>{const r=await fetch(path,{method:'POST',headers:headers(),body:JSON.stringify(body||{})});const j=await r.json();if(!r.ok)throw new Error(j?.error||'Request failed');return j;};globalThis.mountSidecarWebUi(document.getElementById('app'),{catalog:${payload},motions:${motionsPayload},apiCall});})();
  </script></body></html>`;
}

function findPreload(env = process.env) {
  for (const p of [
    env.ANTIGRAVITY_APP_DATA_DIR &&
      join(env.ANTIGRAVITY_APP_DATA_DIR, "lib", "node_modules", "sidecar_sdk", "preload.js"),
    join(homedir(), ".gemini", "antigravity", "lib", "node_modules", "sidecar_sdk", "preload.js"),
  ].filter(Boolean)) {
    try {
      return readFileSync(p, "utf8");
    } catch {}
  }
  return "";
}

function readJson(req, maxBytes = 4 * 1024 * 1024) {
  return new Promise((resolveBody, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error("请求体过大"));
        req.destroy();
      } else {
        chunks.push(chunk);
      }
    });
    req.on("end", () => {
      try {
        resolveBody(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {});
      } catch {
        reject(new Error("JSON 格式无效"));
      }
    });
    req.on("error", reject);
  });
}

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

async function handleBridgeCall(method, args = {}) {
  if (method === "previewPreset") {
    return previewPreset(String(args.brand || ""));
  }
  if (method === "previewMotion") {
    return previewMotion(String(args.id || ""));
  }
  if (method === "pickFile") {
    return openNativeFileDialog();
  }
  if (method === "resolveDroppedFile") {
    return resolveDroppedFile(args);
  }
  throw new Error(`Unknown method: ${method}`);
}

export async function startSidecar({ injector, env = process.env } = {}) {
  if (!injector) {
    injector = createInjector({
      sourceForOrigin: (origin) => runtimeSource(origin),
      onBridgeCall: handleBridgeCall,
    });
  }

  const port = Number(env.ANTIGRAVITY_SIDECAR_WEB_PORT || 0);
  const token = env.ANTIGRAVITY_SIDECAR_UI_TOKEN || "";
  let server = null;

  if (Number.isInteger(port) && port > 0 && port < 65536) {
    const preload = findPreload(env);
    server = createServer(async (req, res) => {
      const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
      const authorized =
        !token ||
        req.headers["x-sidecar-token"] === token ||
        url.searchParams.get("token") === token;
      try {
        if (req.method === "GET" && url.pathname === "/preload.js") {
          return send(res, 200, preload, "application/javascript; charset=utf-8");
        }
        if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/ui.html")) {
          return send(res, 200, pageHtml(), "text/html; charset=utf-8");
        }
        if (req.method === "GET" && url.pathname === "/floating-widget.js") {
          return send(res, 200, FLOATING_WIDGET_JS, "application/javascript; charset=utf-8");
        }
        if (!authorized) return send(res, 401, { error: "unauthorized" });
        if (req.method === "GET" && url.pathname === "/api/state") {
          return send(res, 200, { ok: true, version: VERSION, presets: CATALOG.length, motions: MOTIONS.length, ...injector.status() });
        }
        if (req.method === "POST" && url.pathname === "/api/preview") {
          const { brand } = await readJson(req);
          return send(res, 200, previewPreset(String(brand || "")) || {});
        }
        if (req.method === "POST" && url.pathname === "/api/preview-motion") {
          const { id } = await readJson(req);
          return send(res, 200, previewMotion(String(id || "")) || {});
        }
        if (req.method === "POST" && url.pathname === "/api/pick-file") {
          return send(res, 200, await openNativeFileDialog());
        }
        if (req.method === "POST" && url.pathname === "/api/resolve-drop") {
          return send(res, 200, resolveDroppedFile(await readJson(req)));
        }
        if (req.method === "POST" && url.pathname === "/api/open") {
          return send(res, 200, { ok: true, pages: await injector.open() });
        }
        if (req.method === "POST" && url.pathname === "/api/refresh") {
          await injector.refresh();
          return send(res, 200, { ok: true, ...injector.status() });
        }
        return send(res, 404, "Not found", "text/plain; charset=utf-8");
      } catch (err) {
        return send(res, 400, { ok: false, error: err.message });
      }
    });
    await new Promise((resolveListen, reject) => {
      server.once("error", reject);
      server.listen(port, "127.0.0.1", resolveListen);
    });
  }

  const close = async () => {
    await injector.stop();
    if (server) await new Promise((done) => server.close(done));
  };

  return { close, injector, port };
}

const isMain = (() => {
  try {
    return (
      process.argv[1] &&
      realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url))
    );
  } catch {
    return false;
  }
})();

if (isMain) {
  const app = await startSidecar();
  console.log(
    `[html-ui-studio] sidecar v${VERSION} started${app.port ? `; UI http://127.0.0.1:${app.port}` : ""}`
  );
  for (const signal of ["SIGINT", "SIGTERM"]) {
    process.once(signal, async () => {
      await app.close();
      process.exit(0);
    });
  }
}
