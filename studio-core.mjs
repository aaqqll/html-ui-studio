import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const execFileAsync = promisify(execFile);

export const STUDIO_ROOT = path.dirname(fileURLToPath(import.meta.url));
export const STUDIO_PATHS = {
  root: STUDIO_ROOT,
  skillDir: path.join(STUDIO_ROOT, "skills", "html-ui-studio"),
  presetsDir: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "design-presets"),
  impeccableDir: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "impeccable"),
  impeccableCmd: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "impeccable", "scripts", "impeccable.cmd"),
  guidelinesFile: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "guidelines", "references", "command.md"),
  uiMomentsDir: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "ui-moments"),
  uiMomentsCatalog: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "ui-moments", "catalog.json"),
  uiMomentsOriginalsDir: path.join(STUDIO_ROOT, "skills", "html-ui-studio", "ui-moments", "originals"),
  chromeDevtoolsMcpBin: path.join(
    STUDIO_ROOT,
    "node_modules",
    "chrome-devtools-mcp",
    "out",
    "Default",
    "gen",
    "src",
    "bin",
    "chrome-devtools-mcp.js"
  ),
  workbenchHtml: path.join(STUDIO_ROOT, "dist", "workbench.html"),
  importedDir: path.join(STUDIO_ROOT, "imported"),
};

export const CATEGORY_MAP = {
  claude: "ai", cohere: "ai", elevenlabs: "ai", jobright: "ai", minimax: "ai",
  "mistral.ai": "ai", ollama: "ai", "opencode.ai": "ai", replicate: "ai",
  runwayml: "ai", "together.ai": "ai", voltagent: "ai", "x.ai": "ai",
  cursor: "devtools", expo: "devtools", lovable: "devtools", raycast: "devtools",
  superhuman: "devtools", vercel: "devtools", warp: "devtools",
  clickhouse: "backend", composio: "backend", hashicorp: "backend", mongodb: "backend",
  oracle: "backend", posthog: "backend", sanity: "backend", sentry: "backend", supabase: "backend",
  cal: "docs", intercom: "docs", "linear.app": "docs", mintlify: "docs",
  notion: "docs", resend: "docs", sap: "docs", zapier: "docs",
  airtable: "design", clay: "design", figma: "design", framer: "design", miro: "design", webflow: "design",
  binance: "fintech", coinbase: "fintech", kraken: "fintech", mastercard: "fintech",
  mercury: "fintech", nerdwallet: "fintech", revolut: "fintech", stripe: "fintech", wise: "fintech",
  "1win": "media", aljazeera: "media", apple: "media", dji: "media", hp: "media",
  ibm: "media", nvidia: "media", oura: "media", pinterest: "media", playstation: "media",
  spacex: "media", spotify: "media", theverge: "media", uber: "media", vodafone: "media", wired: "media",
  airbnb: "commerce", meta: "commerce", mydealz: "commerce", nike: "commerce",
  shopify: "commerce", starbucks: "commerce", bmw: "commerce", "bmw-m": "commerce",
  bugatti: "commerce", ferrari: "commerce", lamborghini: "commerce", renault: "commerce",
  tesla: "commerce", "dell-1996": "commerce", "nintendo-2001": "commerce",
};

export const FEATURED_PRESETS = [
  { id: "claude", label: "Claude", tag: "暖白纸感 · 精讲首选", desc: "低眩光暖纸表面 + 陶土点缀，长时间阅读刷题极舒适" },
  { id: "mintlify", label: "Mintlify", tag: "现代文档 · 清爽目录", desc: "顶级技术文档质感，侧边栏层级与阅读对比极佳" },
  { id: "notion", label: "Notion", tag: "温和极简 · 知识库", desc: "柔和中性纸面与清晰标题阶梯，专注内容本身" },
  { id: "linear.app", label: "Linear", tag: "冷峻精密 · 暗黑极佳", desc: "高信息密度工程审美，微边框与深色表面极高级" },
  { id: "stripe", label: "Stripe", tag: "细腻层次 · 卡片清晰", desc: "精致渐变与清晰卡片分区，适合复合知识/题卡" },
  { id: "vercel", label: "Vercel", tag: "黑白锐利 · 零干扰", desc: "极致黑白对比与代码呈现，极简技术极客风" },
  { id: "oura", label: "Oura", tag: "暖纸衬线 · 出版感", desc: "书本杂志式优雅暖米纸色与大地色调" },
  { id: "apple", label: "Apple", tag: "充裕留白 · 细腻排版", desc: "克制中性表面与大呼吸感版式节奏" },
];

export const IMPECCABLE_COMMANDS = [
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

export function prettifyName(id) {
  const special = {
    "linear.app": "Linear",
    "mistral.ai": "Mistral AI",
    "opencode.ai": "OpenCode AI",
    "together.ai": "Together AI",
    "x.ai": "xAI",
    "bmw-m": "BMW M",
    "dell-1996": "Dell (1996)",
    "nintendo-2001": "Nintendo (2001)",
    ibm: "IBM",
    hp: "HP",
    dji: "DJI",
    sap: "SAP",
    bmw: "BMW",
    nvidia: "NVIDIA",
    wired: "WIRED",
    theverge: "The Verge",
    aljazeera: "Al Jazeera",
    playstation: "PlayStation",
    spacex: "SpaceX",
    voltagent: "VoltAgent",
    elevenlabs: "ElevenLabs",
    clickhouse: "ClickHouse",
    hashicorp: "HashiCorp",
    mongodb: "MongoDB",
    posthog: "PostHog",
    nerdwallet: "NerdWallet",
    runwayml: "Runway",
  };
  if (special[id]) return special[id];
  return id.charAt(0).toUpperCase() + id.slice(1);
}

let cachedCatalog = null;

export function loadCatalog({ force = false } = {}) {
  if (cachedCatalog && !force) return cachedCatalog;
  if (!fs.existsSync(STUDIO_PATHS.presetsDir)) return [];
  const entries = fs.readdirSync(STUDIO_PATHS.presetsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  const list = [];
  for (const d of entries) {
    const filePath = path.join(STUDIO_PATHS.presetsDir, d.name, "DESIGN.md");
    if (!fs.existsSync(filePath)) continue;
    const raw = fs.readFileSync(filePath, "utf8");
    const hexes = [...new Set((raw.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toLowerCase()))];
    const swatches = hexes.slice(0, 4);

    let desc = "";
    const fmDesc = raw.match(/^description:\s*(.+)$/m);
    if (fmDesc) {
      desc = fmDesc[1].replace(/^["']|["']$/g, "").trim();
    } else {
      const lines = raw.split(/\r?\n/).map((l) => l.trim());
      desc = lines.find((l) => l.length > 24 && !l.startsWith("#") && !l.startsWith("---") && !l.startsWith("|")) || "";
    }
    if (desc.length > 110) desc = desc.slice(0, 108) + "…";

    list.push({
      id: d.name,
      label: prettifyName(d.name),
      category: CATEGORY_MAP[d.name] || "commerce",
      swatches,
      desc,
    });
  }
  list.sort((a, b) => a.label.localeCompare(b.label));
  cachedCatalog = list;
  return list;
}

export function previewPreset(brand) {
  const catalog = loadCatalog();
  const meta = catalog.find((c) => c.id === brand);
  if (!meta) return null;
  const raw = fs.readFileSync(path.join(STUDIO_PATHS.presetsDir, brand, "DESIGN.md"), "utf8");
  const swatches = [...new Set((raw.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toLowerCase()))].slice(0, 10);
  const excerpt = raw.slice(0, 1100).trim();
  return {
    id: brand,
    label: meta.label,
    swatches,
    excerpt,
  };
}

export const FEATURED_MOTION_IDS = [
  "copy-morph",
  "leaf-tabs",
  "stroke-checklist",
  "ink-switch",
  "download-ring",
  "like-burst",
  "paper-fold",
  "tide-ring",
];

let cachedMotionsRaw = null;

function loadMotionsRaw({ force = false } = {}) {
  if (cachedMotionsRaw && !force) return cachedMotionsRaw;
  if (!fs.existsSync(STUDIO_PATHS.uiMomentsCatalog)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(STUDIO_PATHS.uiMomentsCatalog, "utf8"));
    cachedMotionsRaw = Array.isArray(parsed) ? parsed : [];
  } catch {
    cachedMotionsRaw = [];
  }
  return cachedMotionsRaw;
}

export function loadMotions({ force = false } = {}) {
  return loadMotionsRaw({ force }).map((m) => ({
    id: m.id,
    kind: m.kind,
    category: m.category,
    title: m.title,
    en: m.en,
    type: m.type,
    summaryZh: m.summaryZh,
    tags: m.tags || [],
    sourceFile: m.sourceFile,
    featured: FEATURED_MOTION_IDS.includes(m.id),
    ...(m.kind === "loader"
      ? {
          className: m.className,
          defaults: m.defaults,
          darkColor: m.darkColor,
        }
      : { page: m.page }),
  }));
}

export function previewMotion(id) {
  const rawList = loadMotionsRaw();
  const item = rawList.find((m) => m.id === id);
  if (!item) return null;

  if (item.kind === "loader") {
    const size = item.defaults?.size ?? 72;
    const color = item.defaults?.color ?? "#cc785c";
    const speed = item.defaults?.speed ?? 1.6;
    const partsHtml = (item.parts || []).map((p) => `<span class="${p}"></span>`).join("");
    const htmlSnippet = `<style>\n${item.css}\n</style>\n<span class="${item.className}" style="--size:${size}px;--color:${color};--period:${speed}s">${partsHtml}</span>`;
    return {
      id: item.id,
      kind: "loader",
      title: item.title,
      en: item.en,
      type: item.type,
      summaryZh: item.summaryZh,
      sourceFile: item.sourceFile,
      className: item.className,
      parts: item.parts || [],
      defaults: item.defaults || { size, color, speed },
      darkColor: item.darkColor || "#e4e4e7",
      css: item.css,
      excerpt: htmlSnippet.slice(0, 1400),
      htmlSnippet,
    };
  }

  const htmlPath = path.join(STUDIO_PATHS.uiMomentsOriginalsDir, `${item.page || "index"}.html`);
  let snippet = "";
  let usesHelper = false;
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, "utf8");
    usesHelper = html.includes("interaction.mjs");
    const escapedId = item.id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`<section[^>]*\\bid=["']${escapedId}["'][\\s\\S]*?<\\/section>`, "i");
    const m = html.match(re);
    if (m) snippet = m[0].trim();
  }
  return {
    id: item.id,
    kind: "control",
    title: item.title,
    en: item.en,
    type: item.type,
    summaryZh: item.summaryZh,
    notesZh: item.notesZh || [],
    sourceFile: `${item.sourceFile}#${item.id}`,
    usesHelper,
    excerpt: snippet ? snippet.slice(0, 1400) : `源文件：${item.sourceFile}#${item.id}`,
    htmlSnippet: snippet,
  };
}

const SKIP_DIRS = new Set([
  "node_modules", ".git", ".venv", "venv", "dist", "build", ".next",
  ".cache", "__pycache__", "AppData", "$Recycle.Bin", "Windows",
]);

export function findMatchingLocalFile(fileName, expectedSize, headSample, extraRoots = []) {
  const home = os.homedir();
  const roots = [
    ...extraRoots,
    process.cwd(),
    path.join(home, "Desktop"),
    path.join(home, "Downloads"),
    path.join(home, "Documents"),
  ].filter((r, i, arr) => r && fs.existsSync(r) && arr.indexOf(r) === i);

  const lowerTarget = fileName.toLowerCase();
  const matches = [];
  const deadline = Date.now() + 900;

  function walk(dir, depth) {
    if (depth > 4 || Date.now() > deadline || matches.length >= 6) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (Date.now() > deadline || matches.length >= 6) return;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name) && !entry.name.startsWith(".")) {
          walk(full, depth + 1);
        }
      } else if (entry.isFile() && entry.name.toLowerCase() === lowerTarget) {
        try {
          const st = fs.statSync(full);
          if (expectedSize == null || st.size === expectedSize) {
            matches.push({ full, size: st.size, mtimeMs: st.mtimeMs });
          }
        } catch {}
      }
    }
  }

  for (const r of roots) walk(r, 0);
  if (matches.length === 0) return null;

  if (headSample) {
    const verified = matches.filter((m) => {
      try {
        const fd = fs.openSync(m.full, "r");
        const buf = Buffer.alloc(Math.min(512, m.size));
        const read = fs.readSync(fd, buf, 0, buf.length, 0);
        fs.closeSync(fd);
        return buf.subarray(0, read).toString("utf8").startsWith(headSample.slice(0, 128));
      } catch {
        return false;
      }
    });
    if (verified.length > 0) {
      verified.sort((a, b) => b.mtimeMs - a.mtimeMs);
      return verified[0].full;
    }
  }

  matches.sort((a, b) => b.mtimeMs - a.mtimeMs);
  return matches[0].full;
}

export async function openNativeFileDialog() {
  if (process.platform === "win32") {
    const psScript = [
      "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8",
      "Add-Type -AssemblyName System.Windows.Forms",
      "$owner = New-Object System.Windows.Forms.Form",
      "$owner.TopMost = $true",
      "$owner.StartPosition = 'CenterScreen'",
      "$owner.Size = New-Object System.Drawing.Size(1,1)",
      "$owner.Opacity = 0",
      "$owner.ShowInTaskbar = $false",
      "$dlg = New-Object System.Windows.Forms.OpenFileDialog",
      "$dlg.Title = 'HTML UI Studio - 选择目标文件'",
      "$dlg.Filter = 'HTML / 前端与文档 (*.html;*.htm;*.md;*.css;*.js;*.txt)|*.html;*.htm;*.md;*.css;*.js;*.txt|所有文件 (*.*)|*.*'",
      "$dlg.RestoreDirectory = $true",
      "$owner.Show()",
      "$owner.Activate()",
      "$res = $dlg.ShowDialog($owner)",
      "$owner.Close()",
      "$owner.Dispose()",
      "if ($res -eq [System.Windows.Forms.DialogResult]::OK) { Write-Output $dlg.FileName }",
    ].join("; ");

    const { stdout } = await execFileAsync(
      "powershell.exe",
      ["-NoProfile", "-STA", "-Command", psScript],
      { timeout: 120000, windowsHide: true, encoding: "utf8" }
    );
    const chosen = (stdout || "").trim().split(/\r?\n/).pop()?.trim() || "";
    if (!chosen) return { cancelled: true };
    let size = 0;
    try {
      size = fs.statSync(chosen).size;
    } catch {}
    return {
      cancelled: false,
      path: chosen,
      name: path.basename(chosen),
      size,
      source: "original",
    };
  }
  return { cancelled: true };
}

export function resolveDroppedFile({ name, size, rawPath, content, extraRoots = [] }) {
  if (rawPath) {
    let cleaned = rawPath.trim().replace(/^["']|["']$/g, "");
    if (cleaned.startsWith("file:///")) {
      try {
        cleaned = decodeURIComponent(cleaned.replace(/^file:\/\/\//, "")).replace(/\//g, "\\");
      } catch {}
    }
    if (fs.existsSync(cleaned) && fs.statSync(cleaned).isFile()) {
      return {
        path: cleaned,
        name: path.basename(cleaned),
        size: fs.statSync(cleaned).size,
        source: "original",
      };
    }
  }

  const safeName = path.basename(name || "imported.html").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_");
  const matched = findMatchingLocalFile(safeName, size, content ? content.slice(0, 256) : "", extraRoots);
  if (matched) {
    return {
      path: matched,
      name: path.basename(matched),
      size: fs.statSync(matched).size,
      source: "matched",
    };
  }

  if (typeof content === "string") {
    fs.mkdirSync(STUDIO_PATHS.importedDir, { recursive: true });
    const savedPath = path.join(STUDIO_PATHS.importedDir, safeName);
    fs.writeFileSync(savedPath, content, "utf8");
    return {
      path: savedPath,
      name: safeName,
      size: Buffer.byteLength(content, "utf8"),
      source: "imported",
    };
  }

  return {
    path: safeName,
    name: safeName,
    size: size || 0,
    source: "name-only",
  };
}
