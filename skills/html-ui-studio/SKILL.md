---
name: html-ui-studio
description: >-
  All-in-one HTML & frontend UI design studio combining 5 tools behind one
  easy interactive menu: (1) 84 curated DESIGN.md brand style presets
  (Claude, Mintlify, Notion, Linear, Stripe, Apple, etc.), (2) 54 UI Moments
  zero-dependency interactive motion controls & CSS loaders, (3) Impeccable
  design craft playbooks & local slop detector (critique, polish, typeset,
  layout, quieter, bolder, adapt, harden, audit), (4) Chrome DevTools MCP
  live browser screenshot & layout inspection, and (5) Vercel Web Design
  Guidelines final UX/a11y audit. Use whenever the user invokes
  /html-ui-studio, asks to open the UI design menu, wants to build or
  beautify an HTML page (reading guides, notes, study/exam pages, docs,
  dashboards, landing pages), add tactile micro-interactions/animations, or
  manually pick any of these 5 UI tools.
---

# HTML UI Studio

Unified workbench bundling 5 UI enhancement capabilities under one entry point so the user never has to memorize individual tool names or commands:

1. **设计皮肤库 (`design-presets/`)** — 84 curated `DESIGN.md` brand systems from `VoltAgent/awesome-design-md`.
2. **UI Moments 动效图鉴 (`ui-moments/`)** — 54 original MIT-licensed zero-dependency HTML/CSS/JS micro-interactions (36 tactile controls + 18 pure-CSS loaders from `guanmo-ai/ui-moments`).
3. **设计精修与检测 (`impeccable/`)** — Full Impeccable v4.12.1 playbooks (`reference/*.md`) + Windows detector engine (`scripts/impeccable.cmd`).
4. **浏览器视觉体检 (`html-ui-studio_devtools` MCP)** — Chrome DevTools MCP for desktop/mobile & light/dark screenshots, computed CSS, overflow, and console checks.
5. **体验终审清单 (`guidelines/`)** — Vercel Web Interface Guidelines (`references/command.md`, 100+ UX/a11y/interaction rules).

All relative paths below are resolved from `<skill-base-dir>` (the folder containing this `SKILL.md`).

---

## Step 1: Route by User Intent (Visual Panel or Menu First When Unspecified)

Works across Antigravity (AGY), DeepSeek Harness (DSH), and other Agent Skills-compatible runtimes. Check what the user asked for:

- **Open visual panel / bare trigger** (e.g. `/html-ui-studio`, "打开面板", "打开菜单", "帮我选一下", "不知道用哪个", or no clear sub-task):
  1. If an interactive studio panel tool is available in the current runtime (e.g., `open_studio` on `html-ui-studio_studio` or a host-native UI panel), invoke it so the user gets the full visual picker.
  2. Otherwise, present the interactive mode picker (using the harness's structured question tool such as `ask_question` if available, or a concise numbered choice list):
  - Question: `想怎么使用 HTML UI Studio？`
  - Options:
    1. `(Recommended) 一条龙新建高颜值 HTML（选皮肤 → 写页面 → 截图查错 → 精修终审）`
    2. `给现有 HTML 升级美化（保留原风格，挑刺 + 精修 + 截图验收）`
    3. `给现有 HTML 换一套大厂设计皮肤（保留内容，重做视觉风格）`
    4. `手动单用某一项工具（选皮肤 / UI Moments 动效 / Impeccable 专项精修 / Chrome 截图检查 / Vercel 质检）`

- **Clear direct intent** (e.g. user already specifies "用 claude 风格新建", "帮我精修 index.html", "截图检查一下", "跑一下质检"):
  Skip the top-level menu and go straight to the matching workflow below.

---

## Workflow A: 一条龙新建高颜值 HTML (Build From Scratch)

1. **Pick style preset** (skip if user already named one):
   Use `ask_question` to let the user pick a preset (default shortlist tailored for reading/docs/study HTML):
   - `(Recommended) Claude — 暖白纸感 + 温润陶土点缀（久看不刺眼，精讲/刷题首选）`
   - `Mintlify — 现代顶级技术文档风（目录与阅读层级极清爽）`
   - `Notion — 温和极简知识库风（柔和中性表面，专注内容）`
   - `Linear — 冷峻高精密度工程风（暗黑模式极高级）`
   - `Stripe — 细腻边框与高区分度卡片层次`
   - `查看全部 84 套风格目录再选`
2. **Load only the chosen design preset**: `read_file` on `design-presets/<brand>/DESIGN.md` (never bulk-read multiple presets).
3. **Load Impeccable craft floor & mode guide**:
   - Read `impeccable/reference/craft-floor.md` immediately before writing UI code.
   - For reading/docs/study/notes HTML, also read `impeccable/reference/mode-read.md` (or `mode-operate.md` for tools/dashboards, `mode-persuade.md` for landing pages).
   - Translate the chosen `DESIGN.md` into clean semantic CSS custom properties (`:root` + `[data-theme="dark"]`), adapting font stacks gracefully for Chinese/CJK readability.
4. **Write the HTML** cleanly with high craft (no AI slop, refined spacing, clear hierarchy, polished `Cmd/Ctrl+K` search / collapsible states / dark mode as appropriate).
5. **Run Browser Visual Check** (Tool 3 below) and fix any visual, contrast, overflow, or mobile issues found.
6. **Final Polish & Audit**: Apply a concise pass against `guidelines/references/command.md` (Tool 4) and summarize what was verified.

---

## Workflow B: 给现有 HTML 升级美化 (Keep Style, Elevate Craft)

1. Read the target HTML file(s).
2. Read `impeccable/reference/critique.md` and `impeccable/reference/craft-floor.md` (and `impeccable/reference/mode-read.md` if it is a reading/study page).
3. Optionally run the deterministic slop detector on the file:
   `cmd /c "<skill-base-dir>\impeccable\scripts\impeccable.cmd detect <target-path>"`
4. Briefly report the top 3–5 concrete design issues, then apply targeted refinements (`impeccable/reference/polish.md`, `typeset.md`, `layout.md` as needed).
5. Verify with **Tool 3 (Chrome DevTools MCP)** and run a quick check against **Tool 4 (Vercel Guidelines)**.

---

## Workflow C: 给现有 HTML 换大厂皮肤 (Reskin)

1. Let the user pick a preset via `ask_question` (same shortlist as Workflow A) if not already specified.
2. Read ONLY `design-presets/<brand>/DESIGN.md` + `impeccable/reference/craft-floor.md`.
3. Preserve all existing content, structure, and JS behavior while replacing visual tokens, palette, typography scale, borders, elevation, and light/dark surfaces to match the chosen `DESIGN.md`.
4. Verify light + dark mode and desktop + mobile via **Tool 3 (Chrome DevTools MCP)**.

---

## Workflow D: 手动单用某一项工具 (Manual Single-Tool Picker)

When the user picks manual mode without naming the exact tool, call `ask_question`:
- Question: `想手动使用哪一项工具？`
- Options:
  1. `【皮肤库】浏览/应用 84 套大厂 DESIGN.md 预设`
  2. `【UI Moments 动效】挑选/融入 54 款原生微交互控件与纯 CSS 加载动效`
  3. `【Impeccable】运行专项设计指令（挑刺/排版/布局/精修/调浓淡/手机适配/防溢出/AI味检测）`
  4. `【Chrome 浏览器】打开页面做桌面+手机、深浅模式截图与布局检查`
  5. `【Vercel 质检】按 100+ 条 Web Design Guidelines 做体验与无障碍终审`

### Tool 1: 84 套 DESIGN.md 皮肤库 (`design-presets/<brand>/DESIGN.md`)
- Read ONLY the single chosen `design-presets/<brand>/DESIGN.md`.
- If the user asks to browse all 84 presets, show the grouped list below and let them pick:
  - **AI & LLM**: `claude`, `cohere`, `elevenlabs`, `jobright`, `minimax`, `mistral.ai`, `ollama`, `opencode.ai`, `replicate`, `runwayml`, `together.ai`, `voltagent`, `x.ai`
  - **DevTools & IDEs**: `cursor`, `expo`, `lovable`, `raycast`, `superhuman`, `vercel`, `warp`
  - **Backend / Docs / DB**: `clickhouse`, `composio`, `hashicorp`, `mongodb`, `oracle`, `posthog`, `sanity`, `sentry`, `supabase`
  - **Productivity & Docs**: `cal`, `intercom`, `linear.app`, `mintlify`, `notion`, `resend`, `sap`, `zapier`
  - **Design & Creative**: `airtable`, `clay`, `figma`, `framer`, `miro`, `webflow`
  - **Fintech**: `binance`, `coinbase`, `kraken`, `mastercard`, `mercury`, `nerdwallet`, `revolut`, `stripe`, `wise`
  - **Commerce**: `airbnb`, `meta`, `mydealz`, `nike`, `shopify`, `starbucks`
  - **Media & Tech**: `1win`, `aljazeera`, `apple`, `dji`, `hp`, `ibm`, `nvidia`, `oura`, `pinterest`, `playstation`, `spacex`, `spotify`, `theverge`, `uber`, `vodafone`, `wired`
  - **Automotive**: `bmw`, `bmw-m`, `bugatti`, `ferrari`, `lamborghini`, `renault`, `tesla`
  - **Retro Web**: `dell-1996`, `nintendo-2001`

### Tool 2: Impeccable 专项精修 (`impeccable/`)
If the user hasn't specified which Impeccable command to run, ask with `ask_question` (`is_multi_select: true`):
- `critique — 设计总监视角打分挑刺（先诊断问题）`
- `typeset — 专修字体、中英文混排、字号层级与阅读节奏`
- `layout — 专修留白、卡片间距、侧边栏与正文比例`
- `polish — 综合精修边框、圆角、阴影、对齐与微过渡`
- `quieter / bolder — 调整克制度或视觉张力`
- `adapt — 专项修复手机/平板响应式适配`
- `harden — 防长代码/长公式/边界状态撑破页面`
- `audit / detect — 全面审计对比度/无障碍 + 运行本地 AI 味扫描引擎`

Execution rules for Impeccable:
- Read `impeccable/reference/<command>.md` (and `impeccable/reference/craft-floor.md` before any UI edit).
- All 24 upstream commands are available under `impeccable/reference/`: `shape`, `init`, `document`, `extract`, `critique`, `audit`, `polish`, `bolder`, `quieter`, `distill`, `harden`, `onboard`, `animate`, `colorize`, `typeset`, `layout`, `delight`, `overdrive`, `clarify`, `adapt`, `optimize`, `live`, `generate`.
- Local detector / screenshot CLI on Windows: `cmd /c "<skill-base-dir>\impeccable\scripts\impeccable.cmd <detect|context|shot|doctor> ..."`.

### Tool 3: Chrome DevTools MCP 浏览器视觉体检 (`html-ui-studio_devtools` / `chrome-devtools-mcp`)
- Use the configured Chrome DevTools MCP server tools in the active harness (e.g., `html-ui-studio_devtools` in AGY, or the mounted `chrome-devtools` MCP server in DeepSeek Harness).
- Recommended check sequence for local HTML files (`file:///...` or localhost URL):
  1. Open page (`new_page` / `navigate_page`).
  2. Check console errors (`list_console_messages`) and horizontal overflow via `evaluate_script` (`document.documentElement.scrollWidth > window.innerWidth`).
  3. Inspect **desktop (1440×900)** and **mobile (390×844)** via `resize_page`, in both **light** and **dark** mode (via page theme toggle or `emulate`), taking screenshots (`take_screenshot`) as needed.
  4. Fix any layout overlap, clipped code blocks, broken sticky headers, or low-contrast elements before finishing.

### Tool 4: Vercel Web Design Guidelines 终审 (`guidelines/`)
- Read `guidelines/references/command.md` completely (do not fetch from the network).
- Audit the target HTML/CSS/JS files against every applicable rule (focus states, keyboard navigation, contrast, dark mode, forms, motion, typography, responsive details).
- Report concise `file:line` findings and fix them when requested.

### Tool 5: UI Moments 动效与微交互图鉴 (`ui-moments/`, MIT by `guanmo-ai/ui-moments`)
Use when the user asks to add tactile micro-interactions, spring physics, interactive controls, or pure-CSS loaders to an HTML page (either standalone or paired with Workflow A/B/C):
- **36 Original Vanilla Controls (`ui-moments/originals/<page>.html#<id>`)** — plus shared spring/drag helper `ui-moments/originals/interaction.mjs` & `interaction.css`:
  - **基础控件 (`originals/index.html`)**: `ink-switch` (墨滴开关), `detent-dial` (刻度旋钮), `hold-confirm` (长按确认), `odometer-stepper` (滚轮步进器), `leaf-tabs` (翻页标签), `tide-progress` (潮汐进度)
  - **操作反馈 (`originals/actions.html`)**: `copy-morph` (复制按钮), `like-burst` (点赞爆发), `paper-plane` (纸飞机发送), `download-ring` (下载进度环), `code-shake` (验证码输入), `bell-toggle` (通知铃)
  - **表单输入 (`originals/inputs.html`)**: `stroke-checklist` (划线清单), `pebble-rating` (石子评分), `notch-slider` (档位滑块), `strength-meter` (密码强度), `chip-input` (标签输入), `plan-picker` (方案卡片)
  - **手势与物理 (`originals/gestures.html`)**: `swipe-confirm` (滑动确认), `pull-refresh` (下拉刷新), `elastic-string` (弹弦), `domino-row` (多米诺), `rocker-switch` (翘板开关), `scrub-wave` (波形拖动), `snap-grid` (吸附网格), `radial-menu` (扇形菜单), `step-track` (步骤条), `breath-orb` (呼吸球)
  - **图形交互 (`originals/visual.html`)**: `magnet-grid` (磁吸点阵), `jelly-pad` (果冻方块), `merge-drops` (融合水滴), `ripple-pad` (涟漪画板), `bloom-toggle` (花朵开关)
  - **多彩控件 (`originals/color.html`)**: `hue-orbit` (色轮), `pull-cord` (拉绳灯), `flip-coin` (抛硬币)
- **18 Original Pure-CSS Loaders (`ui-moments/loaders/originals.mjs` & `motifs.mjs`)**:
  - `paper-fold` (纸张折叠), `signal-return` (信号回转), `tide-ring` (潮环), `stack-blocks` (叠块), `metronome-dot` (节拍弹跳), `rising-words` (浮字), `dot-field` (点阵波), `sand-turn` (翻转沙漏), `draft-card` (文稿骨架), `clock-hands` (时针), `orbit-pair` (双星绕行), `level-bars` (电平), `square-lap` (绕方), `pendulum` (摆锤), `nested-squares` (回字), `gap-ring` (缺环), `pixel-snake` (方阵蛇), `flip-tile` (翻块) — full exact IDs & CSS live in `ui-moments/catalog.json`.
- **Integration Rules**:
  1. Read ONLY the specific source file(s) needed (e.g. `ui-moments/originals/actions.html` for `copy-morph`, or `ui-moments/catalog.json` / `ui-moments/loaders/*.mjs` for a loader) — never bulk-read all HTML files.
  2. Extract the self-contained HTML markup, CSS, and JS logic (inlining only the needed `rubberBand` / `springValue` / `bindDrag` functions from `ui-moments/originals/interaction.mjs` if that control uses them).
  3. Harmonize colors, radii, borders, and typography with the target page's `:root` & `[data-theme="dark"]` design tokens (do not leave hardcoded monochrome demo colors clashing with the page).
  4. Preserve keyboard accessibility (`Space`/`Enter`/Arrow keys, `aria-live`, `aria-pressed`) and `@media (prefers-reduced-motion: reduce)` fallbacks.
