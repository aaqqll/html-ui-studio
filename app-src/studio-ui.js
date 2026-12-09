export const FEATURED = [
  { id: "claude", label: "Claude", tag: "暖白纸感 · 精讲首选", desc: "低眩光暖纸表面 + 陶土点缀，长时间阅读刷题极舒适" },
  { id: "mintlify", label: "Mintlify", tag: "现代文档 · 清爽目录", desc: "顶级技术文档质感，侧边栏层级与阅读对比极佳" },
  { id: "notion", label: "Notion", tag: "温和极简 · 知识库", desc: "柔和中性纸面与清晰标题阶梯，专注内容本身" },
  { id: "linear.app", label: "Linear", tag: "冷峻精密 · 暗黑极佳", desc: "高信息密度工程审美，微边框与深色表面极高级" },
  { id: "stripe", label: "Stripe", tag: "细腻层次 · 卡片清晰", desc: "精致渐变与清晰卡片分区，适合复合知识/题卡" },
  { id: "vercel", label: "Vercel", tag: "黑白锐利 · 零干扰", desc: "极致黑白对比与代码呈现，极简技术极客风" },
  { id: "oura", label: "Oura", tag: "暖纸衬线 · 出版感", desc: "书本杂志式优雅暖米纸色与大地色调" },
  { id: "apple", label: "Apple", tag: "充裕留白 · 细腻排版", desc: "克制中性表面与大呼吸感版式节奏" },
];

export const IMPECCABLE_CMDS = [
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

export const CHROME_CHECKS = [
  { id: "desktop", label: "桌面端 1440px" },
  { id: "mobile", label: "手机端 390px" },
  { id: "themes", label: "浅色 + 深色双主题" },
  { id: "overflow", label: "溢出与控制台报错" },
];

export const CAT_LABELS = {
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

export const MOTION_CAT_LABELS = {
  featured: "精选推荐",
  all: "全部 (54)",
  actions: "操作反馈",
  core: "基础控件",
  inputs: "表单输入",
  gestures: "手势物理",
  visual: "图形交互",
  color: "多彩控件",
  loaders: "加载动效 (18)",
};

export const STUDIO_CSS = `
:host, :root {
  --bg: var(--color-background-primary, var(--card, #ffffff));
  --bg-2: var(--color-background-secondary, var(--secondary, #f6f6f7));
  --bg-3: var(--color-background-tertiary, #ededf0);
  --text: var(--color-text-primary, var(--foreground, #18181b));
  --text-2: var(--color-text-secondary, var(--muted-foreground, #52525b));
  --text-3: var(--color-text-tertiary, var(--muted-foreground, #71717a));
  --border: var(--color-border-primary, rgba(128, 128, 138, 0.24));
  --border-2: var(--color-border-secondary, rgba(128, 128, 138, 0.14));
  --accent: var(--color-ring-primary, #cc785c);
  --accent-bg: color-mix(in srgb, var(--accent) 14%, transparent);
  --accent-border: color-mix(in srgb, var(--accent) 48%, var(--border));
  --font: var(--font-sans, "PingFang SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif);
  --radius: 10px;
}
:host([data-theme="dark"]), [data-theme="dark"] {
  --bg: var(--color-background-primary, #18181b);
  --bg-2: var(--color-background-secondary, #222227);
  --bg-3: var(--color-background-tertiary, #2b2b33);
  --text: var(--color-text-primary, #f4f4f5);
  --text-2: var(--color-text-secondary, #a1a1aa);
  --text-3: var(--color-text-tertiary, #71717a);
  --border: var(--color-border-primary, rgba(255, 255, 255, 0.14));
  --border-2: var(--color-border-secondary, rgba(255, 255, 255, 0.08));
}
* { box-sizing: border-box; }
button, input { font-family: inherit; }
.shell {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  font-size: 13px;
  line-height: 1.45;
}
.shell.floating-card {
  max-width: none;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--border);
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.36);
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px 9px;
  border-bottom: 1px solid var(--border-2);
  flex-shrink: 0;
}
.topbar.draggable { cursor: move; user-select: none; }
.brand { display: flex; align-items: center; gap: 9px; min-width: 0; }
.brand-mark {
  width: 26px; height: 26px; border-radius: 8px; flex-shrink: 0;
  display: inline-flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 11.5px; letter-spacing: 0.02em;
  background: var(--accent-bg); color: var(--accent);
  border: 1px solid var(--accent-border);
}
.brand-name { font-weight: 650; font-size: 13.5px; letter-spacing: -0.01em; }
.brand-sub { font-size: 11px; color: var(--text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.top-controls { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
.status-pill {
  font-size: 11px; padding: 2px 8px; border-radius: 999px;
  background: var(--bg-2); color: var(--text-2); border: 1px solid var(--border-2);
  white-space: nowrap;
}
.status-pill.ok {
  color: var(--color-text-success, #16a34a);
  border-color: color-mix(in srgb, var(--color-text-success, #16a34a) 35%, transparent);
}
.win-btn {
  border: 1px solid var(--border-2);
  background: var(--bg-2);
  color: var(--text-2);
  border-radius: 7px;
  padding: 3px 8px;
  font-size: 11.5px;
  line-height: 1.3;
  cursor: pointer;
}
.win-btn:hover { color: var(--text); background: var(--bg-3); border-color: var(--border); }
.tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 7px 12px;
  background: var(--bg);
  border-bottom: 1px solid var(--border-2);
  flex-shrink: 0;
}
.tab {
  border: 1px solid transparent;
  background: var(--bg-2);
  color: var(--text-2);
  border-radius: 8px;
  padding: 6px 5px;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.14s ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.tab:hover { color: var(--text); background: var(--bg-3); }
.tab.active {
  background: var(--accent-bg);
  color: var(--text);
  border-color: var(--accent-border);
  font-weight: 600;
}
.content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 10px 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.section { display: flex; flex-direction: column; gap: 7px; }
.section.compact { gap: 4px; }
.section-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.section-title { font-weight: 600; font-size: 12px; color: var(--text); display: inline-flex; align-items: center; gap: 6px; }
.badge {
  font-size: 10.5px; font-weight: 500; padding: 1px 6px; border-radius: 999px;
  background: var(--bg-2); color: var(--text-2); border: 1px solid var(--border-2);
}
.link-btn {
  background: none; border: none; color: var(--accent); font-size: 11.5px;
  cursor: pointer; padding: 2px 4px; border-radius: 6px;
}
.link-btn:hover { background: var(--accent-bg); }
.input {
  width: 100%;
  background: var(--bg-2);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 7px 10px;
  font-family: inherit;
  font-size: 12px;
  outline: none;
}
.input-sm { padding: 6px 9px; font-size: 11.5px; }
.input:focus { border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-bg); }
.target-dropzone {
  position: relative;
  border-radius: 10px;
  padding: 3px;
  border: 1.5px dashed transparent;
  transition: border-color 0.14s ease, background 0.14s ease;
}
.target-dropzone.drag-active { border-color: var(--accent); background: var(--accent-bg); }
.target-row { display: flex; align-items: stretch; gap: 6px; }
.target-input { flex: 1; min-width: 0; }
.btn-pick {
  flex-shrink: 0;
  display: inline-flex; align-items: center; gap: 4px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg-2);
  color: var(--text);
  font-size: 11.5px;
  font-weight: 550;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.14s ease;
}
.btn-pick:hover:not(:disabled) { border-color: var(--accent-border); background: var(--accent-bg); }
.btn-pick:disabled { opacity: 0.6; cursor: wait; }
.file-chip {
  margin-top: 5px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding: 5px 8px; border-radius: 7px;
  background: var(--bg-2); border: 1px solid var(--border-2); font-size: 11px;
}
.file-chip-main {
  display: inline-flex; align-items: center; gap: 6px;
  min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.file-meta { color: var(--text-3); font-size: 10.5px; }
.file-tag {
  font-size: 10px; padding: 1px 6px; border-radius: 999px;
  background: var(--accent-bg); color: var(--accent); border: 1px solid var(--accent-border);
  flex-shrink: 0;
}
.file-clear {
  border: none; background: transparent; color: var(--text-3);
  font-size: 15px; line-height: 1; cursor: pointer; padding: 2px 5px; border-radius: 5px; flex-shrink: 0;
}
.file-clear:hover { background: var(--bg-3); color: var(--text); }
.drop-overlay {
  display: none; position: absolute; inset: 0; border-radius: 9px;
  background: color-mix(in srgb, var(--bg) 82%, var(--accent) 18%);
  color: var(--text); font-weight: 600; font-size: 12px;
  align-items: center; justify-content: center; pointer-events: none; backdrop-filter: blur(2px);
}
.target-dropzone.drag-active .drop-overlay { display: flex; }
.cat-pills, .check-pills { display: flex; flex-wrap: wrap; gap: 4px; }
.pill {
  border: 1px solid var(--border-2);
  background: var(--bg-2); color: var(--text-2);
  border-radius: 999px; padding: 2px 8px; font-size: 11px; cursor: pointer;
  transition: all 0.12s ease;
}
.pill:hover { color: var(--text); border-color: var(--border); }
.pill.active {
  background: var(--accent-bg); color: var(--text);
  border-color: var(--accent-border); font-weight: 600;
}
.preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 7px;
  max-height: 230px;
  overflow-y: auto;
  padding-right: 2px;
}
.preset-card {
  text-align: left;
  background: var(--bg-2); border: 1px solid var(--border-2); border-radius: var(--radius);
  padding: 8px 9px; cursor: pointer;
  display: flex; flex-direction: column; gap: 3px; color: var(--text);
  transition: border-color 0.14s ease, background 0.14s ease;
}
.preset-card:hover { border-color: var(--border); background: var(--bg-3); }
.preset-card.selected {
  border-color: var(--accent); background: var(--accent-bg);
  box-shadow: 0 0 0 1px var(--accent-border);
}
.preset-top { display: flex; align-items: center; justify-content: space-between; gap: 5px; }
.preset-name { font-weight: 650; font-size: 12px; }
.preset-tag { font-size: 10.5px; color: var(--accent); font-weight: 500; }
.preset-desc {
  font-size: 10.5px; color: var(--text-2);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.swatches { display: inline-flex; gap: 3px; align-items: center; }
.dot {
  width: 9px; height: 9px; border-radius: 50%;
  border: 1px solid rgba(128,128,128,0.35); display: inline-block; flex-shrink: 0;
}
.preview-drawer {
  background: var(--bg-2); border: 1px solid var(--border); border-radius: var(--radius);
  padding: 9px; display: flex; flex-direction: column; gap: 7px;
}
.preview-head { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; }
.icon-close {
  background: none; border: none; color: var(--text-2); font-size: 16px;
  cursor: pointer; line-height: 1; padding: 2px 6px; border-radius: 6px;
}
.icon-close:hover { background: var(--bg-3); color: var(--text); }
.preview-swatches { display: flex; flex-wrap: wrap; gap: 5px; }
.swatch-chip {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 2px 6px; border-radius: 6px; background: var(--bg);
  border: 1px solid var(--border-2); font-size: 10.5px;
}
.preview-text {
  margin: 0; white-space: pre-wrap; font-size: 10.5px; color: var(--text-2);
  max-height: 120px; overflow-y: auto; font-family: ui-monospace, Consolas, monospace;
}
.motion-stage {
  display: grid; place-items: center; min-height: 92px; padding: 12px;
  border-radius: 8px; background: var(--bg); border: 1px solid var(--border-2);
}
.motion-meta-row {
  display: flex; align-items: center; justify-content: space-between; gap: 6px;
  font-size: 10.5px; color: var(--text-3);
}
.motion-notes {
  margin: 0; padding-left: 16px; font-size: 11px; color: var(--text-2);
}
.quick-motion-pills { display: flex; flex-wrap: wrap; gap: 5px; }
.chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 6px;
}
.cmd-chip {
  text-align: left;
  background: var(--bg-2); border: 1px solid var(--border-2); border-radius: 8px;
  padding: 6px 8px; cursor: pointer; display: flex; flex-direction: column; gap: 2px; color: var(--text);
}
.cmd-chip:hover { border-color: var(--border); }
.cmd-chip.active { border-color: var(--accent); background: var(--accent-bg); }
.cmd-name { font-size: 11.5px; font-weight: 600; }
.cmd-hint { font-size: 10px; color: var(--text-2); }
.tool-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 7px; }
.tool-card {
  text-align: left;
  background: var(--bg-2); border: 1px solid var(--border-2);
  border-radius: var(--radius); padding: 8px 10px; cursor: pointer; color: var(--text);
}
.tool-card:hover { border-color: var(--border); }
.tool-card.selected { border-color: var(--accent); background: var(--accent-bg); }
.tool-title { font-weight: 650; font-size: 12px; }
.tool-sub { font-size: 10.5px; color: var(--text-2); margin-top: 2px; }
.toggle-list { display: flex; flex-direction: column; gap: 5px; }
.toggle-item {
  display: flex; align-items: flex-start; gap: 7px;
  padding: 6px 8px; border-radius: 8px; background: var(--bg-2);
  border: 1px solid var(--border-2); cursor: pointer; font-size: 11.5px;
}
.toggle-item input { margin-top: 2px; accent-color: var(--accent); }
.info-box {
  padding: 9px 11px; border-radius: 8px; background: var(--bg-2);
  border: 1px solid var(--border-2); color: var(--text-2); font-size: 11.5px;
}
.empty { padding: 16px; text-align: center; color: var(--text-3); grid-column: 1 / -1; }
.footer {
  border-top: 1px solid var(--border-2);
  padding: 9px 12px 10px;
  background: var(--bg);
  display: flex; flex-direction: column; gap: 7px;
  flex-shrink: 0;
}
.prompt-preview summary {
  font-size: 11px; color: var(--text-3); cursor: pointer; user-select: none;
}
.prompt-preview pre {
  margin: 5px 0 0; padding: 7px 9px; border-radius: 8px;
  background: var(--bg-2); border: 1px solid var(--border-2);
  white-space: pre-wrap; font-size: 11px; color: var(--text-2);
  max-height: 96px; overflow-y: auto; font-family: inherit;
}
.actions { display: flex; flex-wrap: wrap; gap: 6px; }
.btn {
  border-radius: 8px; padding: 7px 11px; font-size: 12px; font-weight: 600;
  cursor: pointer; border: 1px solid transparent; transition: all 0.14s ease;
}
.btn-primary { flex: 1; background: var(--accent); color: #ffffff; }
.btn-primary:hover { filter: brightness(1.06); }
.btn-secondary { background: var(--bg-2); color: var(--text); border-color: var(--border); }
.btn-secondary:hover { background: var(--bg-3); }
.btn-ghost { background: transparent; color: var(--text-2); border-color: var(--border-2); }
.btn-ghost:hover { color: var(--text); background: var(--bg-2); }
.toast {
  position: absolute; bottom: 58px; left: 50%; transform: translateX(-50%) translateY(10px);
  background: #18181b; color: #fafafa; padding: 6px 13px; border-radius: 999px;
  font-size: 11.5px; opacity: 0; pointer-events: none; transition: all 0.2s ease;
  box-shadow: 0 6px 20px rgba(0,0,0,0.28); z-index: 99; white-space: nowrap;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
@media (max-width: 400px) {
  .tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .preset-grid { grid-template-columns: 1fr; }
}
`;

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return "";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSwatches(swatches = []) {
  const list = swatches.slice(0, 4);
  return `<span class="swatches">${list
    .map((c) => `<span class="dot" style="background:${escapeHtml(c)}" title="${escapeHtml(c)}"></span>`)
    .join("")}</span>`;
}

export function createStudioWorkbench(mountEl, adapter = {}) {
  const state = {
    mode: adapter.initialMode || "create",
    manualTool: "presets",
    target: adapter.initialTarget || "",
    importedFile: null,
    dragActive: false,
    pickingFile: false,
    selectedPreset: "claude",
    presetSearch: "",
    presetCat: "reading",
    selectedCmds: new Set(["critique", "polish"]),
    chromeChecks: new Set(["desktop", "mobile", "themes", "overflow"]),
    useChrome: true,
    useImpeccableRead: true,
    useVercel: true,
    catalog: Array.isArray(adapter.initialCatalog) ? adapter.initialCatalog : [],
    motions: Array.isArray(adapter.initialMotions) ? adapter.initialMotions : [],
    selectedMotions: new Set(),
    motionSearch: "",
    motionCat: "featured",
    activeMotionId: "copy-morph",
    motionPreview: null,
    motionPreviewLoading: false,
    previewData: null,
    previewLoading: false,
    capabilities: adapter.capabilities || {},
    connected: Boolean(adapter.connected),
    wide: Boolean(adapter.wide),
    toast: "",
  };

  let toastTimer = null;
  function showToast(msg) {
    state.toast = msg;
    const el = mountEl.querySelector("#toast");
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

  function getPresetById(id) {
    return (
      state.catalog.find((p) => p.id === id) || {
        id,
        label: id,
        swatches: ["#cc785c", "#faf9f5", "#141413"],
        desc: "",
      }
    );
  }

  function buildPrompt() {
    const target = state.target.trim();
    const targetRef = target ? `「${target}」` : "当前页面/目标 HTML";
    const preset = state.selectedPreset;
    const cmds = [...state.selectedCmds];
    const chromeList = CHROME_CHECKS.filter((c) => state.chromeChecks.has(c.id))
      .map((c) => c.label)
      .join("、");
    const chosenMotions = [...state.selectedMotions]
      .map((id) => state.motions.find((m) => m.id === id) || { id, title: id, sourceFile: `ui-moments` })
      .filter(Boolean);
    const motionInstruction = chosenMotions.length
      ? `融入 UI Moments 动效：${chosenMotions
          .map((m) => `${m.title}（${m.id}，源码 ${m.sourceFile}${m.kind === "control" ? `#${m.id}` : ""}）`)
          .join("、")}，提取对应 HTML/CSS/JS（含需要的 interaction.mjs 物理辅助）并统一配色变量与 prefers-reduced-motion。`
      : "";

    if (state.mode === "create") {
      const steps = [
        `请使用 html-ui-studio 技能，按「一条龙新建」流程制作高颜值单文件 HTML${target ? `（主题/文件：${target}）` : ""}：`,
        `1. 设计皮肤：加载 design-presets/${preset}/DESIGN.md，将配色、表面层级、字体阶梯与深浅双色模式转为语义化 CSS 变量（兼顾中文阅读排版）。`,
        state.useImpeccableRead
          ? `2. 设计工艺：遵循 impeccable 的 Read 阅读模式（mode-read.md）与 craft-floor.md，避免 AI 模板味，注重信息密度与阅读舒适度。`
          : `2. 设计工艺：遵循 impeccable 的 craft-floor.md，保证精致排版与零 AI 味。`,
      ];
      let n = 3;
      if (motionInstruction) {
        steps.push(`${n++}. 交互动效：${motionInstruction}`);
      }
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
      if (motionInstruction) {
        lines.push(`${n++}. 交互动效增强：${motionInstruction}`);
      }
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
      if (motionInstruction) {
        lines.push(`同时${motionInstruction}`);
      }
      if (state.useChrome) {
        lines.push(`换肤完成后，用 Chrome DevTools MCP 检查${chromeList || "桌面/手机与深浅模式"}并截图验收。`);
      }
      if (state.useVercel) {
        lines.push(`最后按 Vercel Web Design Guidelines 检查一遍对比度与交互细节。`);
      }
      return lines.join("\n");
    }

    if (state.manualTool === "presets") {
      return `请使用 html-ui-studio 技能的皮肤库，读取 design-presets/${preset}/DESIGN.md，将这套设计语言（配色 Token、字体层级、边框与表面对比度）应用到${targetRef}。`;
    }
    if (state.manualTool === "motions") {
      if (chosenMotions.length) {
        return `请使用 html-ui-studio 技能中的 UI Moments 动效库，为${targetRef}${motionInstruction}`;
      }
      const active = state.motions.find((m) => m.id === state.activeMotionId);
      if (active) {
        return `请使用 html-ui-studio 技能中的 UI Moments 动效库，读取 ${active.sourceFile}${active.kind === "control" ? `#${active.id}` : ""}，把「${active.title}（${active.id}）」动效自然融入到${targetRef}中，并适配当前页面的深浅色变量与 prefers-reduced-motion。`;
      }
      return `请使用 html-ui-studio 技能中的 UI Moments 动效库（ui-moments/），为${targetRef}挑选并融入 1–2 个克制的高质感交互动效（优先匹配页面语义，适配深浅模式与 prefers-reduced-motion）。`;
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
          <input id="preset-search" class="input input-sm" type="text" placeholder="搜索 84 套品牌皮肤（如 claude、notion、stripe、apple...）" value="${escapeHtml(state.presetSearch)}" />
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

  function renderQuickMotionBar() {
    if (!state.motions.length) return "";
    const featured = state.motions.filter((m) => m.featured);
    const extras = [...state.selectedMotions]
      .filter((id) => !featured.some((m) => m.id === id))
      .map((id) => state.motions.find((m) => m.id === id))
      .filter(Boolean);
    const list = [...featured, ...extras];
    return `
      <div class="section">
        <div class="section-head">
          <span class="section-title">UI Moments 动效点缀 <span class="badge">${state.selectedMotions.size ? `已选 ${state.selectedMotions.size}` : "可选 · 54 款"}</span></span>
          <button class="link-btn" data-action="browse-all-motions">浏览全部 54 款 →</button>
        </div>
        <div class="quick-motion-pills">
          ${list
            .map((m) => {
              const on = state.selectedMotions.has(m.id);
              return `<button class="pill ${on ? "active" : ""}" data-action="toggle-motion" data-motion="${escapeHtml(m.id)}" title="${escapeHtml(m.summaryZh || m.en)}">${on ? "✓ " : ""}${escapeHtml(m.title)}</button>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderMotionPicker() {
    const q = state.motionSearch.trim().toLowerCase();
    const items = state.motions.filter((m) => {
      if (q) {
        return (
          m.id.toLowerCase().includes(q) ||
          (m.title || "").toLowerCase().includes(q) ||
          (m.en || "").toLowerCase().includes(q) ||
          (m.summaryZh || "").toLowerCase().includes(q) ||
          (m.type || "").toLowerCase().includes(q) ||
          (m.tags || []).some((t) => t.toLowerCase().includes(q))
        );
      }
      if (state.motionCat === "all") return true;
      if (state.motionCat === "featured") return Boolean(m.featured);
      return m.category === state.motionCat;
    });

    const activeMeta =
      state.motions.find((m) => m.id === state.activeMotionId) ||
      items[0] ||
      state.motions[0] ||
      null;

    let previewHtml = "";
    if (state.motionPreview && activeMeta && state.motionPreview.id === activeMeta.id) {
      const mp = state.motionPreview;
      const isLoader = mp.kind === "loader";
      const liveStage = isLoader
        ? `<div class="motion-stage"><style>${mp.css}</style><span class="${escapeHtml(mp.className)}" style="--size:56px;--color:var(--accent, #cc785c);--period:${escapeHtml(mp.defaults?.speed ?? 1.6)}s">${(mp.parts || []).map((p) => `<span class="${escapeHtml(p)}"></span>`).join("")}</span></div>`
        : "";
      const notesHtml =
        mp.notesZh && mp.notesZh.length
          ? `<ul class="motion-notes">${mp.notesZh.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>`
          : "";
      previewHtml = `
        <div class="preview-drawer">
          <div class="preview-head">
            <strong>${escapeHtml(mp.title)} · ${escapeHtml(mp.en)}</strong>
            <div style="display:flex;align-items:center;gap:6px">
              ${mp.htmlSnippet ? `<button class="link-btn" data-action="copy-motion-code">复制代码</button>` : ""}
              <button class="icon-close" data-action="close-motion-preview">×</button>
            </div>
          </div>
          ${liveStage}
          <div class="motion-meta-row">
            <span>源文件：<code>${escapeHtml(mp.sourceFile)}</code></span>
            <span>${isLoader ? "纯 CSS 加载动效" : mp.usesHelper ? "含 interaction.mjs 物理辅助" : "纯 HTML/CSS/JS"}</span>
          </div>
          ${notesHtml}
          <pre class="preview-text">${escapeHtml(mp.excerpt || "")}</pre>
        </div>
      `;
    }

    return `
      <div class="section">
        <div class="section-head">
          <span class="section-title">UI Moments 动效图鉴 <span class="badge">${state.motions.length || 54} 款 · 已选 ${state.selectedMotions.size}</span></span>
          <div style="display:flex;gap:8px;align-items:center">
            ${state.selectedMotions.size ? `<button class="link-btn" data-action="clear-motions">清空</button>` : ""}
            ${
              activeMeta
                ? `<button class="link-btn" data-action="preview-motion" data-motion="${escapeHtml(activeMeta.id)}">${state.motionPreviewLoading ? "读取中..." : `预览 ${escapeHtml(activeMeta.title)}`}</button>`
                : ""
            }
          </div>
        </div>
        <div class="search-row">
          <input id="motion-search" class="input input-sm" type="text" placeholder="搜索 54 款动效（如 复制、开关、旋钮、水滴、纸飞机、加载...）" value="${escapeHtml(state.motionSearch)}" />
        </div>
        <div class="cat-pills">
          ${Object.entries(MOTION_CAT_LABELS)
            .map(
              ([k, lbl]) =>
                `<button class="pill ${state.motionCat === k ? "active" : ""}" data-action="set-motion-cat" data-cat="${k}">${escapeHtml(lbl)}</button>`
            )
            .join("")}
        </div>
        <div class="preset-grid">
          ${
            items.length
              ? items
                  .map((m) => {
                    const on = state.selectedMotions.has(m.id);
                    return `
                      <button class="preset-card ${on ? "selected" : ""}" data-action="toggle-motion" data-motion="${escapeHtml(m.id)}">
                        <div class="preset-top">
                          <span class="preset-name">${on ? "✓ " : ""}${escapeHtml(m.title)}</span>
                          <span class="badge">${escapeHtml(m.kind === "loader" ? "CSS加载" : m.type)}</span>
                        </div>
                        <div class="preset-tag">${escapeHtml(m.en)} · ${escapeHtml(m.id)}</div>
                        <div class="preset-desc">${escapeHtml(m.summaryZh || "")}</div>
                      </button>`;
                  })
                  .join("")
              : `<div class="empty">没有匹配的动效，换个关键词试试</div>`
          }
        </div>
        ${previewHtml}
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
        <div class="section-head"><span class="section-title">Chrome DevTools MCP 检查项</span></div>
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
    const prevScroll = mountEl.querySelector(".content")?.scrollTop || 0;
    const prevDetailsOpen = Boolean(mountEl.querySelector("details.prompt-preview")?.open);

    const canSend = Boolean(state.capabilities?.message && adapter.sendMessage);
    const canCtx = Boolean(state.capabilities?.updateModelContext && adapter.updateModelContext);
    const canInsert = Boolean(adapter.insertPrompt);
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
      bodyHtml = renderPresetPicker() + renderQuickMotionBar() + renderWorkflowToggles(true);
    } else if (state.mode === "refine") {
      bodyHtml = renderImpeccablePicker() + renderQuickMotionBar() + renderWorkflowToggles(false);
    } else if (state.mode === "reskin") {
      bodyHtml = renderPresetPicker() + renderQuickMotionBar() + renderWorkflowToggles(false);
    } else {
      bodyHtml = `
        <div class="section">
          <div class="section-head"><span class="section-title">选择要单独调用的工具</span></div>
          <div class="tool-grid">
            <button class="tool-card ${state.manualTool === "presets" ? "selected" : ""}" data-action="set-manual" data-tool="presets">
              <div class="tool-title">🎨 皮肤库</div>
              <div class="tool-sub">84 套 DESIGN.md</div>
            </button>
            <button class="tool-card ${state.manualTool === "motions" ? "selected" : ""}" data-action="set-manual" data-tool="motions">
              <div class="tool-title">🎞️ UI Moments 动效</div>
              <div class="tool-sub">54 款交互与加载动效</div>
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
        ${state.manualTool === "motions" ? renderMotionPicker() : ""}
        ${state.manualTool === "impeccable" ? renderImpeccablePicker() : ""}
        ${state.manualTool === "chrome" ? renderChromeOptions() : ""}
        ${
          state.manualTool === "vercel"
            ? `<div class="section"><div class="info-box">将读取本地打包的 Vercel Web Interface Guidelines（100+ 条规则），对目标 HTML 的键盘导航、焦点态、暗黑对比度、表单、动效与无障碍做逐行审计。</div></div>`
            : ""
        }
      `;
    }

    const topControls = adapter.floating
      ? `<div class="top-controls">
           ${adapter.onToggleSize ? `<button class="win-btn" data-action="toggle-size" title="切换窗口大小">${state.wide ? "紧凑" : "加宽"}</button>` : ""}
           <button class="win-btn" data-action="close-window" title="收起到右下角">×</button>
         </div>`
      : `<span class="status-pill ${state.connected ? "ok" : ""}">${state.connected ? "已连接会话" : "就绪"}</span>`;

    mountEl.innerHTML = `
      <div class="shell ${adapter.floating ? "floating-card" : ""}">
        <header class="topbar ${adapter.floating ? "draggable" : ""}" data-drag-handle>
          <div class="brand">
            <span class="brand-mark">UI</span>
            <div>
              <div class="brand-name">HTML UI Studio</div>
              <div class="brand-sub">${adapter.floating ? "置顶悬浮窗 · 选好一键复制/填入" : "点选即用 · 84皮肤 · 54动效 · Impeccable · Chrome · Vercel"}</div>
            </div>
          </div>
          ${topControls}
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
          <details class="prompt-preview" ${prevDetailsOpen ? "open" : ""}>
            <summary>查看生成的提示词</summary>
            <pre id="prompt-box">${escapeHtml(prompt)}</pre>
          </details>
          <div class="actions">
            ${canInsert ? `<button class="btn btn-primary" data-action="insert">⚡ 填入会话输入框</button>` : ""}
            ${canSend ? `<button class="btn btn-primary" data-action="send">⚡ 发送到当前会话执行</button>` : ""}
            ${canCtx ? `<button class="btn btn-secondary" data-action="attach">📎 附加到下条消息</button>` : ""}
            <button class="btn ${canSend || canInsert ? "btn-secondary" : "btn-primary"}" data-action="copy">📋 复制提示词</button>
          </div>
        </footer>
        <div id="toast" class="toast ${state.toast ? "show" : ""}">${escapeHtml(state.toast)}</div>
      </div>
    `;

    const contentEl = mountEl.querySelector(".content");
    if (contentEl && prevScroll) contentEl.scrollTop = prevScroll;

    const targetInput = mountEl.querySelector("#target-input");
    if (targetInput) {
      targetInput.addEventListener("input", (e) => {
        state.target = e.target.value;
        if (!state.target.trim()) state.importedFile = null;
        const box = mountEl.querySelector("#prompt-box");
        if (box) box.textContent = buildPrompt();
      });
    }

    const fallbackFileInput = mountEl.querySelector("#fallback-file-input");
    if (fallbackFileInput) {
      fallbackFileInput.addEventListener("change", async (e) => {
        const file = e.target.files?.[0];
        if (file) await handleFileImport(file, "");
        e.target.value = "";
      });
    }

    const dropzone = mountEl.querySelector("#file-dropzone");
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

    const searchInput = mountEl.querySelector("#preset-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.presetSearch = e.target.value;
        render();
        const next = mountEl.querySelector("#preset-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    const motionSearchInput = mountEl.querySelector("#motion-search");
    if (motionSearchInput) {
      motionSearchInput.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.motionSearch = e.target.value;
        render();
        const next = mountEl.querySelector("#motion-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    const dragHandle = mountEl.querySelector("[data-drag-handle]");
    if (dragHandle && adapter.onStartDrag) {
      dragHandle.addEventListener("mousedown", (e) => {
        if (e.target.closest("button")) return;
        adapter.onStartDrag(e);
      });
    }
  }

  async function handleFileImport(file, rawPathHint) {
    const name = file?.name || (rawPathHint ? rawPathHint.split(/[\\/]/).pop() : "file.html");
    const size = file?.size ?? undefined;
    const rawPath = rawPathHint || (typeof file?.path === "string" ? file.path : "");
    let content;
    if (file && file.size <= 4 * 1024 * 1024) {
      try {
        content = await file.text();
      } catch {}
    }

    if (adapter.resolveDroppedFile) {
      try {
        const sc = await adapter.resolveDroppedFile({
          name,
          ...(size !== undefined ? { size } : {}),
          ...(rawPath ? { rawPath } : {}),
          ...(content !== undefined ? { content } : {}),
        });
        if (sc?.path) {
          state.target = sc.path;
          state.importedFile = {
            path: sc.path,
            name: sc.name || name,
            size: sc.size ?? size ?? 0,
            source: sc.source || "imported",
          };
          render();
          showToast(
            sc.source === "original" || sc.source === "matched"
              ? `已导入文件：${sc.name}（已定位原路径）`
              : `已导入文件副本：${sc.name}`
          );
          return;
        }
      } catch (err) {
        showToast("文件解析失败，已填入文件名：" + (err?.message || err));
      }
    }

    const fallbackPath = rawPath || name;
    state.target = fallbackPath;
    state.importedFile = {
      path: fallbackPath,
      name,
      size: size || 0,
      source: rawPath ? "original" : "name-only",
    };
    render();
    showToast(`已导入：${name}`);
  }

  async function handleDropEvent(e) {
    const dt = e.dataTransfer;
    if (!dt) return;
    const uriList =
      (dt.getData("text/uri-list") || "")
        .split(/\r?\n/)
        .find((l) => l && !l.startsWith("#")) || "";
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

  async function copyToClipboard(text) {
    if (adapter.copyText) {
      await adapter.copyText(text);
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;";
      mountEl.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
  }

  mountEl.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "close-window") {
      adapter.onClose?.();
    } else if (action === "toggle-size") {
      state.wide = !state.wide;
      adapter.onToggleSize?.(state.wide);
      render();
    } else if (action === "clear-file") {
      state.target = "";
      state.importedFile = null;
      render();
    } else if (action === "pick-file") {
      if (adapter.pickFile) {
        state.pickingFile = true;
        render();
        try {
          const sc = await adapter.pickFile();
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
            mountEl.querySelector("#fallback-file-input")?.click();
          }
        } catch {
          mountEl.querySelector("#fallback-file-input")?.click();
        } finally {
          state.pickingFile = false;
          render();
        }
      } else {
        mountEl.querySelector("#fallback-file-input")?.click();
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
    } else if (action === "browse-all-motions") {
      state.mode = "manual";
      state.manualTool = "motions";
      state.motionCat = "all";
      render();
    } else if (action === "set-motion-cat") {
      state.motionCat = btn.dataset.cat;
      render();
    } else if (action === "toggle-motion") {
      const id = btn.dataset.motion;
      if (state.selectedMotions.has(id)) state.selectedMotions.delete(id);
      else state.selectedMotions.add(id);
      state.activeMotionId = id;
      render();
    } else if (action === "clear-motions") {
      state.selectedMotions.clear();
      render();
    } else if (action === "close-motion-preview") {
      state.motionPreview = null;
      render();
    } else if (action === "copy-motion-code") {
      const code = state.motionPreview?.htmlSnippet || state.motionPreview?.excerpt || "";
      if (code) {
        await copyToClipboard(code);
        showToast("已复制动效代码片段到剪贴板");
      }
    } else if (action === "preview-motion") {
      const id = btn.dataset.motion;
      if (!adapter.previewMotion) return;
      state.activeMotionId = id;
      state.motionPreviewLoading = true;
      render();
      try {
        state.motionPreview = await adapter.previewMotion(id);
      } catch (err) {
        showToast("动效预览加载失败：" + (err?.message || err));
      } finally {
        state.motionPreviewLoading = false;
        render();
      }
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
      if (!adapter.previewPreset) return;
      state.previewLoading = true;
      render();
      try {
        state.previewData = await adapter.previewPreset(brand);
      } catch (err) {
        showToast("预览加载失败：" + (err?.message || err));
      } finally {
        state.previewLoading = false;
        render();
      }
    } else if (action === "insert") {
      const text = buildPrompt();
      const ok = adapter.insertPrompt ? await adapter.insertPrompt(text) : false;
      await copyToClipboard(text);
      showToast(ok ? "已填入会话输入框（并复制到剪贴板）" : "未找到输入框，已复制到剪贴板");
    } else if (action === "send") {
      const text = buildPrompt();
      try {
        await adapter.sendMessage(text);
        showToast("已发送到当前会话，AI 开始执行！");
      } catch (err) {
        showToast("发送失败，请改用复制提示词：" + (err?.message || err));
      }
    } else if (action === "attach") {
      const text = buildPrompt();
      try {
        await adapter.updateModelContext(text);
        showToast("已附加到下条消息！去输入框补充需求即可");
      } catch (err) {
        showToast("附加失败：" + (err?.message || err));
      }
    } else if (action === "copy") {
      const text = buildPrompt();
      await copyToClipboard(text);
      showToast("已复制提示词到剪贴板");
    }
  });

  mountEl.addEventListener("change", (e) => {
    const key = e.target?.dataset?.toggle;
    if (!key) return;
    state[key] = Boolean(e.target.checked);
    render();
  });

  render();

  return {
    render,
    setState(patch) {
      Object.assign(state, patch);
      render();
    },
    getPrompt: buildPrompt,
  };
}
