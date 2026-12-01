import {
  App,
  applyDocumentTheme,
  applyHostFonts,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";

const FEATURED = [
  { id: "claude", label: "Claude", tag: "暖白纸感 · 精讲首选", desc: "低眩光暖纸表面 + 陶土点缀，长时间阅读刷题极舒适" },
  { id: "mintlify", label: "Mintlify", tag: "现代文档 · 清爽目录", desc: "顶级技术文档质感，侧边栏层级与阅读对比极佳" },
  { id: "notion", label: "Notion", tag: "温和极简 · 知识库", desc: "柔和中性纸面与清晰标题阶梯，专注内容本身" },
  { id: "linear.app", label: "Linear", tag: "冷峻精密 · 暗黑极佳", desc: "高信息密度工程审美，微边框与深色表面极高级" },
  { id: "stripe", label: "Stripe", tag: "细腻层次 · 卡片清晰", desc: "精致渐变与清晰卡片分区，适合复合知识/题卡" },
  { id: "vercel", label: "Vercel", tag: "黑白锐利 · 零干扰", desc: "极致黑白对比与代码呈现，极简技术极客风" },
  { id: "oura", label: "Oura", tag: "暖纸衬线 · 出版感", desc: "书本杂志式优雅暖米纸色与大地色调" },
  { id: "apple", label: "Apple", tag: "充裕留白 · 细腻排版", desc: "克制中性表面与大呼吸感版式节奏" },
];

const IMPECCABLE_CMDS = [
  { id: "critique", label: "critique 挑刺诊断", hint: "像设计总监打分找前5大问题", group: "core" },
  { id: "polish", label: "polish 综合精修", hint: "边框、圆角、阴影、对齐与微过渡", group: "core" },
  { id: "typeset", label: "typeset 字体排版", hint: "中英文混排、字号层级、行宽与行距", group: "core" },
  { id: "layout", label: "layout 间距布局", hint: "留白、卡片节奏、目录与正文比例", group: "core" },
  { id: "quieter", label: "quieter 更克制", hint: "收掉花哨装饰，提升耐看度", group: "tone" },
  { id: "bolder", label: "bolder 更有张力", hint: "打破平庸白板，强化视觉焦点", group: "tone" },
  { id: "adapt", label: "adapt 手机适配", hint: "专项修复窄屏与移动端导航", group: "fix" },
  { id: "harden", label: "harden 防溢出加固", hint: "长代码块、长公式与极端内容防撑破", group: "fix" },
  { id: "audit", label: "audit 对比度审计", hint: "深浅模式对比度、无障碍与性能", group: "fix" },
  { id: "detect", label: "detect 本地AI味扫描", hint: "运行本地引擎按62条规则扫描 AI slop", group: "fix" },
  { id: "colorize", label: "colorize 色彩层次", hint: "丰富过素界面的语义色彩点缀", group: "more" },
  { id: "animate", label: "animate 克制动效", hint: "为折叠解析、切页和弹窗加自然过渡", group: "more" },
  { id: "distill", label: "distill 减法提纯", hint: "删掉多余视觉噪音，聚焦核心信息", group: "more" },
  { id: "clarify", label: "clarify 文案标签", hint: "优化按钮、空状态和提示文案", group: "more" },
];

const CHROME_CHECKS = [
  { id: "desktop", label: "桌面端 1440px" },
  { id: "mobile", label: "手机端 390px" },
  { id: "themes", label: "浅色 + 深色双主题" },
  { id: "overflow", label: "溢出与控制台报错" },
];

const CAT_LABELS = {
  all: "全部 (84)",
  reading: "阅读/文档推荐",
  ai: "AI & LLM",
  devtools: "开发工具",
  docs: "效率与文档",
  backend: "数据/基础设施",
  design: "设计创意",
  fintech: "金融数据",
  media: "媒体/科技",
  commerce: "消费/其他",
};

const state = {
  mode: "create", // create | refine | reskin | manual
  manualTool: "presets", // presets | impeccable | chrome | vercel
  target: "",
  importedFile: null, // { path, name, size, source }
  dragActive: false,
  pickingFile: false,
  selectedPreset: "claude",
  presetSearch: "",
  presetCat: "reading",
  showAllPresets: false,
  selectedCmds: new Set(["critique", "polish"]),
  chromeChecks: new Set(["desktop", "mobile", "themes", "overflow"]),
  useChrome: true,
  useImpeccableRead: true,
  useVercel: true,
  catalog: [],
  previewData: null,
  previewLoading: false,
  capabilities: {},
  connected: false,
  toast: "",
};

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return "";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

let toastTimer = null;
function showToast(msg) {
  state.toast = msg;
  const el = document.getElementById("toast");
  if (el) {
    el.textContent = msg;
    el.classList.add("show");
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = "";
    if (el) el.classList.remove("show");
  }, 2400);
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getPresetById(id) {
  return state.catalog.find((p) => p.id === id) || { id, label: id, swatches: ["#cc785c", "#faf9f5", "#141413"], desc: "" };
}

function buildPrompt() {
  const target = state.target.trim();
  const targetRef = target ? `「${target}」` : "当前页面/目标 HTML";
  const preset = state.selectedPreset;
  const cmds = [...state.selectedCmds];
  const chromeList = CHROME_CHECKS.filter((c) => state.chromeChecks.has(c.id)).map((c) => c.label).join("、");

  if (state.mode === "create") {
    const steps = [
      `请使用 html-ui-studio 技能，按「一条龙新建」流程制作高颜值单文件 HTML${target ? `（主题/文件：${target}）` : ""}：`,
      `1. 设计皮肤：加载 design-presets/${preset}/DESIGN.md，将配色、表面层级、字体阶梯与深浅双色模式转为语义化 CSS 变量（兼顾中文阅读排版）。`,
      state.useImpeccableRead
        ? `2. 设计工艺：遵循 impeccable 的 Read 阅读模式（mode-read.md）与 craft-floor.md，避免 AI 模板味，注重信息密度与阅读舒适度。`
        : `2. 设计工艺：遵循 impeccable 的 craft-floor.md，保证精致排版与零 AI 味。`,
    ];
    let n = 3;
    if (state.useChrome) {
      steps.push(`${n++}. 视觉体检：用 Chrome DevTools MCP 打开生成的 HTML，检查${chromeList || "桌面/手机与深浅模式"}并截图验收，发现问题直接修复。`);
    }
    if (state.useVercel) {
      steps.push(`${n++}. 体验终审：对照 Vercel Web Design Guidelines 检查交互细节、焦点态、对比度与响应式并收口。`);
    }
    return steps.join("\n");
  }

  if (state.mode === "refine") {
    const cmdStr = cmds.length ? cmds.join("、") : "critique、polish";
    const lines = [
      `请使用 html-ui-studio 技能，保留${targetRef}的整体风格与全部功能，对其进行深度 UI 升级精修：`,
      `1. 运行 Impeccable 专项精修：${cmdStr}（编辑前读取 craft-floor.md 及对应剧本）。`,
    ];
    let n = 2;
    if (state.useChrome) {
      lines.push(`${n++}. 用 Chrome DevTools MCP 打开页面，检查${chromeList || "桌面/手机与深浅模式"}并截图验证改动效果。`);
    }
    if (state.useVercel) {
      lines.push(`${n++}. 对照 Vercel Web Design Guidelines 做最终体验与无障碍质检。`);
    }
    return lines.join("\n");
  }

  if (state.mode === "reskin") {
    const lines = [
      `请使用 html-ui-studio 技能，保留${targetRef}的全部内容、DOM 结构与交互功能，将其视觉风格完整切换为 design-presets/${preset}/DESIGN.md（同时做好浅色/深色模式与中文阅读排版适配）。`,
    ];
    if (state.useChrome) {
      lines.push(`换肤完成后，用 Chrome DevTools MCP 检查${chromeList || "桌面/手机与深浅模式"}并截图验收。`);
    }
    if (state.useVercel) {
      lines.push(`最后按 Vercel Web Design Guidelines 检查一遍对比度与交互细节。`);
    }
    return lines.join("\n");
  }

  // manual single tool
  if (state.manualTool === "presets") {
    return `请使用 html-ui-studio 技能的皮肤库，读取 design-presets/${preset}/DESIGN.md，将这套设计语言（配色 Token、字体层级、边框与表面对比度）应用到${targetRef}。`;
  }
  if (state.manualTool === "impeccable") {
    const cmdStr = cmds.length ? cmds.join("、") : "critique";
    return `请使用 html-ui-studio 技能中的 Impeccable 模块，对${targetRef}执行以下专项设计指令：${cmdStr}。`;
  }
  if (state.manualTool === "chrome") {
    return `请使用 Chrome DevTools MCP（html-ui-studio_devtools）打开${targetRef}，重点检查：${chromeList || "桌面端 1440px、手机端 390px、浅色+深色模式、溢出与控制台报错"}，截图反馈发现的问题并直接修复。`;
  }
  return `请使用 html-ui-studio 技能中的 Vercel Web Design Guidelines（guidelines/references/command.md），对${targetRef}做全面的交互、键盘快捷键、焦点态、暗黑模式对比度与无障碍质检，并按 file:line 输出问题列表及修复建议。`;
}

function renderSwatches(swatches = []) {
  const list = swatches.slice(0, 4);
  return `<span class="swatches">${list
    .map((c) => `<span class="dot" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
    .join("")}</span>`;
}

function renderPresetPicker() {
  const q = state.presetSearch.trim().toLowerCase();
  const featuredIds = new Set(FEATURED.map((f) => f.id));

  let items = [];
  if (state.presetCat === "reading" && !q) {
    items = FEATURED.map((f) => {
      const meta = getPresetById(f.id);
      return {
        id: f.id,
        label: f.label,
        tag: f.tag,
        desc: f.desc,
        swatches: meta.swatches || [],
      };
    });
  } else {
    items = state.catalog
      .filter((p) => {
        if (q) {
          return (
            p.id.toLowerCase().includes(q) ||
            (p.label || "").toLowerCase().includes(q) ||
            (p.desc || "").toLowerCase().includes(q) ||
            (p.category || "").toLowerCase().includes(q)
          );
        }
        if (state.presetCat === "all") return true;
        if (state.presetCat === "reading") return featuredIds.has(p.id);
        return p.category === state.presetCat;
      })
      .map((p) => {
        const feat = FEATURED.find((f) => f.id === p.id);
        return {
          id: p.id,
          label: feat ? feat.label : p.label,
          tag: feat ? feat.tag : CAT_LABELS[p.category] || p.category,
          desc: feat ? feat.desc : p.desc,
          swatches: p.swatches || [],
        };
      });
  }

  const sel = getPresetById(state.selectedPreset);

  return `
    <div class="section">
      <div class="section-head">
        <span class="section-title">选择设计皮肤 <span class="badge">${state.catalog.length || 84} 套</span></span>
        <button class="link-btn" data-action="preview-preset" data-brand="${escapeHtml(state.selectedPreset)}">
          ${state.previewLoading ? "读取中..." : `预览 ${escapeHtml(sel.label || state.selectedPreset)} 详情`}
        </button>
      </div>
      <div class="search-row">
        <input id="preset-search" class="input input-sm" type="text" placeholder="搜索 84 套品牌皮肤（如 claude、notion、stripe、apple、retro...）" value="${escapeHtml(state.presetSearch)}" />
      </div>
      <div class="cat-pills">
        ${Object.entries(CAT_LABELS)
          .map(
            ([k, lbl]) =>
              `<button class="pill ${state.presetCat === k ? "active" : ""}" data-action="set-cat" data-cat="${k}">${escapeHtml(lbl)}</button>`
          )
          .join("")}
      </div>
      <div class="preset-grid">
        ${
          items.length
            ? items
                .map(
                  (it) => `
              <button class="preset-card ${state.selectedPreset === it.id ? "selected" : ""}" data-action="select-preset" data-brand="${escapeHtml(it.id)}">
                <div class="preset-top">
                  <span class="preset-name">${escapeHtml(it.label)}</span>
                  ${renderSwatches(it.swatches)}
                </div>
                <div class="preset-tag">${escapeHtml(it.tag)}</div>
                <div class="preset-desc">${escapeHtml(it.desc)}</div>
              </button>`
                )
                .join("")
            : `<div class="empty">没有匹配的皮肤，换个关键词试试</div>`
        }
      </div>
      ${
        state.previewData && state.previewData.id === state.selectedPreset
          ? `<div class="preview-drawer">
               <div class="preview-head">
                 <strong>${escapeHtml(state.previewData.label)} DESIGN.md 摘要</strong>
                 <button class="icon-close" data-action="close-preview">×</button>
               </div>
               <div class="preview-swatches">
                 ${(state.previewData.swatches || [])
                   .map(
                     (hex) =>
                       `<span class="swatch-chip"><span class="dot" style="background:${escapeHtml(hex)}"></span><code>${escapeHtml(hex)}</code></span>`
                   )
                   .join("")}
               </div>
               <pre class="preview-text">${escapeHtml(state.previewData.excerpt || "")}</pre>
             </div>`
          : ""
      }
    </div>
  `;
}

function renderImpeccablePicker() {
  return `
    <div class="section">
      <div class="section-head">
        <span class="section-title">Impeccable 精修指令 <span class="badge">可多选</span></span>
        <button class="link-btn" data-action="preset-cmds">推荐组合</button>
      </div>
      <div class="chip-grid">
        ${IMPECCABLE_CMDS.map((c) => {
          const on = state.selectedCmds.has(c.id);
          return `
            <button class="cmd-chip ${on ? "active" : ""}" data-action="toggle-cmd" data-cmd="${c.id}" title="${escapeHtml(c.hint)}">
              <span class="cmd-name">${escapeHtml(c.label)}</span>
              <span class="cmd-hint">${escapeHtml(c.hint)}</span>
            </button>`;
        }).join("")}
      </div>
    </div>
  `;
}

function renderChromeOptions() {
  return `
    <div class="section">
      <div class="section-head">
        <span class="section-title">Chrome DevTools MCP 检查项</span>
      </div>
      <div class="check-pills">
        ${CHROME_CHECKS.map((c) => {
          const on = state.chromeChecks.has(c.id);
          return `<button class="pill ${on ? "active" : ""}" data-action="toggle-chrome-check" data-check="${c.id}">${on ? "✓ " : ""}${escapeHtml(c.label)}</button>`;
        }).join("")}
      </div>
    </div>
  `;
}

function renderWorkflowToggles(includeReadMode) {
  return `
    <div class="section">
      <div class="section-head"><span class="section-title">联动流程开关</span></div>
      <div class="toggle-list">
        ${
          includeReadMode
            ? `<label class="toggle-item">
                 <input type="checkbox" data-toggle="useImpeccableRead" ${state.useImpeccableRead ? "checked" : ""} />
                 <span><strong>Impeccable Read 阅读模式</strong> — 专注长文排版、标题阶梯与克制质感</span>
               </label>`
            : ""
        }
        <label class="toggle-item">
          <input type="checkbox" data-toggle="useChrome" ${state.useChrome ? "checked" : ""} />
          <span><strong>Chrome DevTools 截图验收</strong> — 自动查桌面/手机、浅色/深色与布局溢出</span>
        </label>
        <label class="toggle-item">
          <input type="checkbox" data-toggle="useVercel" ${state.useVercel ? "checked" : ""} />
          <span><strong>Vercel Web Design Guidelines 终审</strong> — 100+ 项交互、快捷键与无障碍检查</span>
        </label>
      </div>
    </div>
  `;
}

function render() {
  const root = document.getElementById("app");
  if (!root) return;

  const canSend = Boolean(state.capabilities?.message);
  const canCtx = Boolean(state.capabilities?.updateModelContext);
  const prompt = buildPrompt();

  const targetPlaceholder =
    state.mode === "create"
      ? "输入主题/文件名，或直接拖入参考文件 / 点击右侧选择文件"
      : "输入路径，或直接拖入 HTML/MD 文件 / 点击右侧选择文件";

  const sourceTagMap = {
    original: "原路径",
    matched: "已匹配原路径",
    imported: "已导入副本",
    "name-only": "仅文件名",
  };
  const fileChipHtml = state.importedFile
    ? `<div class="file-chip">
         <span class="file-chip-main" title="${escapeHtml(state.importedFile.path)}">
           📄 <strong>${escapeHtml(state.importedFile.name)}</strong>
           ${state.importedFile.size ? `<span class="file-meta">${escapeHtml(formatBytes(state.importedFile.size))}</span>` : ""}
           <span class="file-tag">${escapeHtml(sourceTagMap[state.importedFile.source] || "已选择")}</span>
         </span>
         <button class="file-clear" data-action="clear-file" title="移除文件">×</button>
       </div>`
    : "";

  let bodyHtml = "";
  if (state.mode === "create") {
    bodyHtml = renderPresetPicker() + renderWorkflowToggles(true);
  } else if (state.mode === "refine") {
    bodyHtml = renderImpeccablePicker() + renderWorkflowToggles(false);
  } else if (state.mode === "reskin") {
    bodyHtml = renderPresetPicker() + renderWorkflowToggles(false);
  } else {
    bodyHtml = `
      <div class="section">
        <div class="section-head"><span class="section-title">选择要单独调用的工具</span></div>
        <div class="tool-grid">
          <button class="tool-card ${state.manualTool === "presets" ? "selected" : ""}" data-action="set-manual" data-tool="presets">
            <div class="tool-title">🎨 皮肤库</div>
            <div class="tool-sub">84 套 DESIGN.md</div>
          </button>
          <button class="tool-card ${state.manualTool === "impeccable" ? "selected" : ""}" data-action="set-manual" data-tool="impeccable">
            <div class="tool-title">✨ Impeccable</div>
            <div class="tool-sub">专项精修 / AI味检测</div>
          </button>
          <button class="tool-card ${state.manualTool === "chrome" ? "selected" : ""}" data-action="set-manual" data-tool="chrome">
            <div class="tool-title">🖥️ Chrome 体检</div>
            <div class="tool-sub">多端深浅截图自查</div>
          </button>
          <button class="tool-card ${state.manualTool === "vercel" ? "selected" : ""}" data-action="set-manual" data-tool="vercel">
            <div class="tool-title">✅ Vercel 质检</div>
            <div class="tool-sub">100+ 体验无障碍细则</div>
          </button>
        </div>
      </div>
      ${state.manualTool === "presets" ? renderPresetPicker() : ""}
      ${state.manualTool === "impeccable" ? renderImpeccablePicker() : ""}
      ${state.manualTool === "chrome" ? renderChromeOptions() : ""}
      ${
        state.manualTool === "vercel"
          ? `<div class="section"><div class="info-box">将读取本地打包的 Vercel Web Interface Guidelines（100+ 条规则），对目标 HTML 的键盘导航、焦点态、暗黑对比度、表单、动效与无障碍做逐行审计。</div></div>`
          : ""
      }
    `;
  }

  root.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="brand">
          <span class="brand-mark">UI</span>
          <div>
            <div class="brand-name">HTML UI Studio</div>
            <div class="brand-sub">点选即用 · 84皮肤 · Impeccable · Chrome · Vercel</div>
          </div>
        </div>
        <span class="status-pill ${state.connected ? "ok" : ""}">${state.connected ? "已连接会话" : "就绪"}</span>
      </header>

      <nav class="tabs" role="tablist">
        <button class="tab ${state.mode === "create" ? "active" : ""}" data-action="set-mode" data-mode="create">✨ 一条龙新建</button>
        <button class="tab ${state.mode === "refine" ? "active" : ""}" data-action="set-mode" data-mode="refine">🪄 现有页精修</button>
        <button class="tab ${state.mode === "reskin" ? "active" : ""}" data-action="set-mode" data-mode="reskin">🎨 换大厂皮肤</button>
        <button class="tab ${state.mode === "manual" ? "active" : ""}" data-action="set-mode" data-mode="manual">🧰 单用工具</button>
      </nav>

      <main class="content">
        <div class="section compact">
          <div id="file-dropzone" class="target-dropzone ${state.dragActive ? "drag-active" : ""}">
            <div class="target-row">
              <input id="target-input" class="input target-input" type="text" placeholder="${escapeHtml(targetPlaceholder)}" value="${escapeHtml(state.target)}" />
              <button class="btn-pick" data-action="pick-file" ${state.pickingFile ? "disabled" : ""} title="打开本地文件选择框">
                ${state.pickingFile ? "选择中..." : "📂 选择文件"}
              </button>
              <input id="fallback-file-input" type="file" accept=".html,.htm,.md,.css,.js,.txt" style="display:none" />
            </div>
            ${fileChipHtml}
            <div class="drop-overlay">松手导入 HTML / Markdown 文件</div>
          </div>
        </div>
        ${bodyHtml}
      </main>

      <footer class="footer">
        <details class="prompt-preview">
          <summary>查看将要发送的指令</summary>
          <pre id="prompt-box">${escapeHtml(prompt)}</pre>
        </details>
        <div class="actions">
          ${
            canSend
              ? `<button class="btn btn-primary" data-action="send">⚡ 发送到当前会话执行</button>`
              : ""
          }
          ${
            canCtx
              ? `<button class="btn btn-secondary" data-action="attach">📎 附加到下条消息</button>`
              : ""
          }
          <button class="btn ${canSend ? "btn-ghost" : "btn-primary"}" data-action="copy">📋 复制指令</button>
        </div>
      </footer>
      <div id="toast" class="toast ${state.toast ? "show" : ""}">${escapeHtml(state.toast)}</div>
    </div>
  `;

  // Restore focus cleanly if user is typing in search or target input
  const targetInput = document.getElementById("target-input");
  if (targetInput) {
    targetInput.addEventListener("input", (e) => {
      state.target = e.target.value;
      if (!state.target.trim()) state.importedFile = null;
      const box = document.getElementById("prompt-box");
      if (box) box.textContent = buildPrompt();
    });
  }
  const fallbackFileInput = document.getElementById("fallback-file-input");
  if (fallbackFileInput) {
    fallbackFileInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (file) await handleFileImport(file, "");
      e.target.value = "";
    });
  }
  const dropzone = document.getElementById("file-dropzone");
  if (dropzone) {
    dropzone.addEventListener("dragenter", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!state.dragActive) {
        state.dragActive = true;
        dropzone.classList.add("drag-active");
      }
    });
    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
      if (!state.dragActive) {
        state.dragActive = true;
        dropzone.classList.add("drag-active");
      }
    });
    dropzone.addEventListener("dragleave", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!dropzone.contains(e.relatedTarget)) {
        state.dragActive = false;
        dropzone.classList.remove("drag-active");
      }
    });
    dropzone.addEventListener("drop", async (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.dragActive = false;
      dropzone.classList.remove("drag-active");
      await handleDropEvent(e);
    });
  }
  const searchInput = document.getElementById("preset-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      state.presetSearch = e.target.value;
      render();
      const next = document.getElementById("preset-search");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    });
  }
}

async function handleFileImport(file, rawPathHint) {
  const name = file?.name || (rawPathHint ? rawPathHint.split(/[\\/]/).pop() : "file.html");
  const size = file?.size ?? undefined;
  let rawPath = rawPathHint || (typeof file?.path === "string" ? file.path : "");
  let content;
  if (file && file.size <= 4 * 1024 * 1024) {
    try {
      content = await file.text();
    } catch {}
  }

  if (state.capabilities?.serverTools) {
    try {
      const res = await app.callServerTool({
        name: "resolve_dropped_file",
        arguments: {
          name,
          ...(size !== undefined ? { size } : {}),
          ...(rawPath ? { rawPath } : {}),
          ...(content !== undefined ? { content } : {}),
        },
      });
      const sc = res?.structuredContent;
      if (sc?.path) {
        state.target = sc.path;
        state.importedFile = {
          path: sc.path,
          name: sc.name || name,
          size: sc.size ?? size ?? 0,
          source: sc.source || "imported",
        };
        render();
        const hint =
          sc.source === "original" || sc.source === "matched"
            ? `已导入文件：${sc.name}（已定位原路径）`
            : `已导入文件副本：${sc.name}`;
        showToast(hint);
        return;
      }
    } catch (err) {
      showToast("文件解析失败，已填入文件名：" + (err?.message || err));
    }
  }

  const fallbackPath = rawPath || name;
  state.target = fallbackPath;
  state.importedFile = { path: fallbackPath, name, size: size || 0, source: rawPath ? "original" : "name-only" };
  render();
  showToast(`已导入：${name}`);
}

async function handleDropEvent(e) {
  const dt = e.dataTransfer;
  if (!dt) return;
  const uriList = (dt.getData("text/uri-list") || "").split(/\r?\n/).find((l) => l && !l.startsWith("#")) || "";
  const plain = (dt.getData("text/plain") || "").trim();
  const looksLikePath = /^([a-zA-Z]:[\\/]|file:\/\/\/|\\\\|\/)/.test(plain) ? plain : "";
  const rawPathHint = uriList || looksLikePath;
  const file = dt.files?.[0] || null;

  if (!file && !rawPathHint) {
    if (plain) {
      state.target = plain;
      state.importedFile = null;
      render();
      showToast("已填入拖入文本");
    }
    return;
  }
  await handleFileImport(file, rawPathHint);
}

// Prevent the iframe from navigating away if a file is dropped slightly outside the dropzone
window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", async (e) => {
  if (e.defaultPrevented) return;
  e.preventDefault();
  if (e.dataTransfer?.files?.length || e.dataTransfer?.getData("text/uri-list")) {
    await handleDropEvent(e);
  }
});

const app = new App({ name: "HTML UI Studio", version: "1.1.0" }, {});

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === "clear-file") {
    state.target = "";
    state.importedFile = null;
    render();
  } else if (action === "pick-file") {
    if (state.capabilities?.serverTools) {
      state.pickingFile = true;
      render();
      try {
        const res = await app.callServerTool({ name: "pick_file", arguments: {} });
        const sc = res?.structuredContent;
        if (sc && !sc.cancelled && sc.path) {
          state.target = sc.path;
          state.importedFile = {
            path: sc.path,
            name: sc.name || sc.path.split(/[\\/]/).pop(),
            size: sc.size || 0,
            source: sc.source || "original",
          };
          showToast(`已选择文件：${state.importedFile.name}`);
        } else if (sc?.error) {
          document.getElementById("fallback-file-input")?.click();
        }
      } catch {
        document.getElementById("fallback-file-input")?.click();
      } finally {
        state.pickingFile = false;
        render();
      }
    } else {
      document.getElementById("fallback-file-input")?.click();
    }
  } else if (action === "set-mode") {
    state.mode = btn.dataset.mode;
    render();
  } else if (action === "set-manual") {
    state.manualTool = btn.dataset.tool;
    render();
  } else if (action === "set-cat") {
    state.presetCat = btn.dataset.cat;
    render();
  } else if (action === "select-preset") {
    state.selectedPreset = btn.dataset.brand;
    render();
  } else if (action === "toggle-cmd") {
    const cmd = btn.dataset.cmd;
    if (state.selectedCmds.has(cmd)) state.selectedCmds.delete(cmd);
    else state.selectedCmds.add(cmd);
    render();
  } else if (action === "preset-cmds") {
    state.selectedCmds = new Set(["critique", "typeset", "layout", "polish"]);
    render();
  } else if (action === "toggle-chrome-check") {
    const ck = btn.dataset.check;
    if (state.chromeChecks.has(ck)) state.chromeChecks.delete(ck);
    else state.chromeChecks.add(ck);
    render();
  } else if (action === "close-preview") {
    state.previewData = null;
    render();
  } else if (action === "preview-preset") {
    const brand = btn.dataset.brand;
    state.previewLoading = true;
    render();
    try {
      const res = await app.callServerTool({ name: "preview_preset", arguments: { brand } });
      state.previewData = res?.structuredContent || null;
    } catch (err) {
      showToast("预览加载失败：" + (err?.message || err));
    } finally {
      state.previewLoading = false;
      render();
    }
  } else if (action === "send") {
    const text = buildPrompt();
    try {
      await app.sendMessage({ role: "user", content: [{ type: "text", text }] });
      showToast("已发送到当前会话，AI 开始执行！");
    } catch (err) {
      showToast("发送失败，请改用复制指令：" + (err?.message || err));
    }
  } else if (action === "attach") {
    const text = buildPrompt();
    try {
      await app.updateModelContext({ content: [{ type: "text", text }] });
      showToast("已附加到下条消息！去输入框补充需求即可");
    } catch (err) {
      showToast("附加失败：" + (err?.message || err));
    }
  } else if (action === "copy") {
    const text = buildPrompt();
    try {
      await navigator.clipboard.writeText(text);
      showToast("已复制指令到剪贴板");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("已复制指令到剪贴板");
    }
  }
});

document.addEventListener("change", (e) => {
  const key = e.target?.dataset?.toggle;
  if (!key) return;
  state[key] = Boolean(e.target.checked);
  render();
});

function applyHostContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx.styles?.css?.fonts) applyHostFonts(ctx.styles.css.fonts);
}

// Register handlers BEFORE connect() per MCP Apps spec
app.ontoolinput = ({ arguments: args }) => {
  if (args?.mode && ["create", "refine", "reskin", "manual"].includes(args.mode)) {
    state.mode = args.mode;
  }
  if (args?.targetFile) state.target = String(args.targetFile);
  render();
};

app.ontoolresult = (result) => {
  const sc = result?.structuredContent;
  if (Array.isArray(sc?.catalog) && sc.catalog.length > 0) {
    state.catalog = sc.catalog;
    render();
  }
};

app.onhostcontextchanged = (ctx) => {
  applyHostContext(ctx);
};

async function boot() {
  render();
  try {
    await app.connect();
    state.connected = true;
    state.capabilities = app.getHostCapabilities() || {};
    applyHostContext(app.getHostContext());
    render();

    if (state.catalog.length === 0 && state.capabilities?.serverTools) {
      const res = await app.callServerTool({ name: "get_catalog", arguments: {} });
      if (Array.isArray(res?.structuredContent?.catalog)) {
        state.catalog = res.structuredContent.catalog;
        render();
      }
    }
  } catch (err) {
    // Fallback if opened outside MCP host for testing
    render();
  }
}

boot();
