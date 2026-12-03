import {
  App,
  applyDocumentTheme,
  applyHostFonts,
  applyHostStyleVariables,
} from "@modelcontextprotocol/ext-apps";
import { STUDIO_CSS, createStudioWorkbench } from "./studio-ui.js";

const style = document.createElement("style");
style.textContent = STUDIO_CSS;
document.head.appendChild(style);

window.addEventListener("dragover", (e) => e.preventDefault());
window.addEventListener("drop", (e) => {
  if (!e.defaultPrevented) e.preventDefault();
});

const app = new App({ name: "HTML UI Studio", version: "1.3.0" }, {});
let workbench = null;

function mountMcpApp() {
  const root = document.getElementById("app");
  if (!root) return;
  workbench = createStudioWorkbench(root, {
    floating: false,
    previewPreset: async (brand) => {
      const res = await app.callServerTool({ name: "preview_preset", arguments: { brand } });
      return res?.structuredContent || null;
    },
    pickFile: async () => {
      const res = await app.callServerTool({ name: "pick_file", arguments: {} });
      return res?.structuredContent || null;
    },
    resolveDroppedFile: async (args) => {
      const res = await app.callServerTool({ name: "resolve_dropped_file", arguments: args });
      return res?.structuredContent || null;
    },
    sendMessage: async (text) => {
      await app.sendMessage({ role: "user", content: [{ type: "text", text }] });
    },
    updateModelContext: async (text) => {
      await app.updateModelContext({ content: [{ type: "text", text }] });
    },
  });
}

function applyHostContext(ctx) {
  if (!ctx) return;
  if (ctx.theme) applyDocumentTheme(ctx.theme);
  if (ctx.styles?.variables) applyHostStyleVariables(ctx.styles.variables);
  if (ctx.styles?.css?.fonts) applyHostFonts(ctx.styles.css.fonts);
}

app.ontoolinput = ({ arguments: args }) => {
  if (!workbench) return;
  const patch = {};
  if (args?.mode && ["create", "refine", "reskin", "manual"].includes(args.mode)) {
    patch.mode = args.mode;
  }
  if (args?.targetFile) patch.target = String(args.targetFile);
  if (Object.keys(patch).length) workbench.setState(patch);
};

app.ontoolresult = (result) => {
  const sc = result?.structuredContent;
  if (workbench && Array.isArray(sc?.catalog) && sc.catalog.length > 0) {
    workbench.setState({ catalog: sc.catalog });
  }
};

app.onhostcontextchanged = (ctx) => {
  applyHostContext(ctx);
};

async function boot() {
  mountMcpApp();
  try {
    await app.connect();
    const caps = app.getHostCapabilities() || {};
    applyHostContext(app.getHostContext());
    workbench.setState({ connected: true, capabilities: caps });

    if (caps.serverTools) {
      const res = await app.callServerTool({ name: "get_catalog", arguments: {} });
      if (Array.isArray(res?.structuredContent?.catalog)) {
        workbench.setState({ catalog: res.structuredContent.catalog });
      }
    }
  } catch {
    // Fallback outside MCP host
  }
}

boot();
