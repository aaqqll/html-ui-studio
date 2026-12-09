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

const app = new App({ name: "HTML UI Studio", version: "1.4.0" }, {});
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
    previewMotion: async (id) => {
      const res = await app.callServerTool({ name: "preview_motion", arguments: { id } });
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
  if (!workbench || !sc) return;
  const patch = {};
  if (Array.isArray(sc.catalog) && sc.catalog.length > 0) patch.catalog = sc.catalog;
  if (Array.isArray(sc.motions) && sc.motions.length > 0) patch.motions = sc.motions;
  if (Object.keys(patch).length) workbench.setState(patch);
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
      const [catRes, motRes] = await Promise.all([
        app.callServerTool({ name: "get_catalog", arguments: {} }),
        app.callServerTool({ name: "get_motions", arguments: {} }),
      ]);
      const patch = {};
      if (Array.isArray(catRes?.structuredContent?.catalog)) patch.catalog = catRes.structuredContent.catalog;
      if (Array.isArray(motRes?.structuredContent?.motions)) patch.motions = motRes.structuredContent.motions;
      if (Object.keys(patch).length) workbench.setState(patch);
    }
  } catch {
    // Fallback outside MCP host
  }
}

boot();
