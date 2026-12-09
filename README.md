# HTML UI Studio

面向 **Google Antigravity（AGY）** 与 **DeepSeek Harness（DSH）** 的一站式前端 / HTML 页面设计增强插件，将 5 套实用前端设计能力整合在同一个交互面板、右下角悬浮小窗与总控技能（`/html-ui-studio`）中：

1. **84 套大厂 `DESIGN.md` 设计皮肤库**（来自 `VoltAgent/awesome-design-md`）：置顶 8 套阅读/文档精选（`claude`、`mintlify`、`notion`、`linear.app`、`stripe`、`vercel`、`oura`、`apple`），支持色卡圆点、关键词搜索、分类筛选与详情预览。
2. **54 款 UI Moments 动效与微交互图鉴**（来自 `guanmo-ai/ui-moments`，MIT）：包含 36 款零依赖原生 HTML/CSS/JS 交互控件（墨滴开关、刻度旋钮、翻页标签、复制按钮、点赞爆发、纸飞机发送、下载进度环、划线清单、果冻方块、融合水滴等，含阻尼弹簧与手势物理工具）+ 18 款纯 CSS 加载动效（支持面板内实时动效预览与一键复制代码）。
3. **Impeccable v4.12.1 设计精修与 AI 味检测**：内置完整剧本（`craft-floor.md`、`mode-read.md`、`critique`、`polish`、`typeset`、`layout`、`adapt`、`harden`、`audit` 等 24 条指令）及 Windows 本地检测引擎启动器。
4. **Chrome DevTools MCP 浏览器视觉体检**：支持桌面端（`1440×900`）与手机端（`390×844`）、浅色/深色双主题截图、横向溢出检测与控制台错误检查。
5. **Vercel Web Design Guidelines 体验终审**：离线内置 100+ 条交互、焦点态、对比度与无障碍审查清单。

---

## 核心交互能力

- **四大工作流**：
  - `一条龙新建`：选皮肤 → 写页面 → Chrome 截图查错 → 精修终审
  - `现有页精修`：保留原风格，挑刺诊断 + 专项精修 + 截图验收
  - `换大厂皮肤`：保留内容与 JS 逻辑，整套更换设计系统
  - `单用工具`：按需单独调用皮肤库、Impeccable、Chrome 检查或 Vercel 质检
- **本地文件导入**：面板支持 **拖拽 HTML/前端文件自动匹配原路径** 与 **原生文件选择框（`pick_file`）**。
- **跨端共享核心**：`studio-core.mjs` 零第三方依赖，可供 DeepSeek Harness 等外部运行时直接 `import` 复用。

---

## 安装方式

### 方式一：通过 AGY Market / GitHub 链接安装（推荐）

- 在 Antigravity 的 **AGY Market** 侧边栏点击 **「链接添加」**，粘贴仓库链接：
  `https://github.com/aaqqll/html-ui-studio`
- 或使用命令行：

```sh
npx --yes github:azwosile/agy-market add https://github.com/aaqqll/html-ui-studio
```

> Release 预构建包（`.tar.gz`）已包含生产环境 `node_modules`，下载即用；若从源码分支直接安装且缺少 `node_modules`，首次启动 MCP 服务时也会自动静默补齐生产依赖（需要 Node.js 20.19+ 与 npm）。

### 方式二：从 GitHub Releases 下载预构建包或克隆源码安装

Windows（PowerShell）：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./install.ps1
```

macOS / Linux：

```sh
sh ./install.sh
```

安装脚本会将插件部署到 `~/.gemini/config/plugins/html-ui-studio`，并在 `~/.gemini/config/config.json` 中启用（若未携带 `node_modules`，会自动执行 `npm install --omit=dev`）。

---

## 使用方式

- 在对话中输入 `/html-ui-studio` 或“打开 HTML UI Studio 面板”，即可打开交互工作台（或在右侧辅助面板 / 全局工具入口打开 **HTML UI Studio**）。
- 也可以直接说具体诉求，例如：
  - `用 claude 风格帮我新建一个单文件技术精讲 HTML`
  - `用 html-ui-studio 精修 index.html 并用 Chrome 截图验收`

---

## 目录结构

```text
html-ui-studio/
├── plugin.json                # Antigravity 插件清单
├── mcp_config.json            # stdio MCP 配置（devtools + studio）
├── studio-core.mjs            # 零依赖核心模块（目录/预览/文件解析）
├── studio-server.mjs          # MCP App 服务端
├── build-app.mjs              # 前端面板打包脚本（esbuild）
├── app-src/                   # 面板源码（client.js + template.html）
├── dist/workbench.html        # 预打包交互面板 HTML
├── assets/logo.svg            # 插件图标
├── scripts/                   # 依赖自检启动器 & 安装/卸载脚本
├── skills/html-ui-studio/     # SKILL.md + 84 套设计皮肤 + 54 款 UI Moments 动效 + Impeccable + Vercel 指南
└── test/smoke.mjs             # 冒烟校验脚本
```

---

## 验证与卸载

运行本地冒烟测试：

```sh
npm test
```

若修改了 `app-src/`，重新打包面板：

```sh
npm install
npm run build
```

卸载插件：

- Windows：`powershell -NoProfile -ExecutionPolicy Bypass -File ./uninstall.ps1`
- macOS / Linux：`sh ./uninstall.sh`
- 或在 AGY Market / Customizations 页面直接卸载。

## License

[MIT](./LICENSE)
