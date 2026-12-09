import fs from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import {
  STUDIO_PATHS,
  loadCatalog,
  previewPreset,
  loadMotions,
  previewMotion,
  openNativeFileDialog,
  resolveDroppedFile,
} from "./studio-core.mjs";

const APP_URI = "ui://html-ui-studio/workbench.html";
const CATALOG = loadCatalog();
const MOTIONS = loadMotions();

const server = new McpServer({
  name: "html-ui-studio",
  version: "1.4.0",
});

registerAppResource(
  server,
  "HTML UI Studio Workbench",
  APP_URI,
  {
    description: "Interactive HTML UI Studio visual picker panel",
    _meta: { ui: { prefersBorder: false } },
  },
  async () => ({
    contents: [
      {
        uri: APP_URI,
        mimeType: RESOURCE_MIME_TYPE,
        text: fs.readFileSync(STUDIO_PATHS.workbenchHtml, "utf8"),
        _meta: { ui: { prefersBorder: false } },
      },
    ],
  })
);

registerAppTool(
  server,
  "open_studio",
  {
    title: "HTML UI Studio",
    description:
      "Open the interactive HTML UI Studio panel in the side pane or conversation to visually pick from 84 DESIGN.md brand presets, Impeccable design craft commands, Chrome DevTools visual checks, and Vercel Web Design Guidelines.",
    inputSchema: z.object({
      mode: z
        .enum(["create", "refine", "reskin", "manual"])
        .optional()
        .describe("Optional initial tab mode"),
      targetFile: z
        .string()
        .optional()
        .describe("Optional target HTML file or page topic"),
    }),
    _meta: {
      ui: { resourceUri: APP_URI },
      "com.google.antigravity/ui": {
        entrypoints: [
          { type: "global", title: "HTML UI Studio" },
        ],
      },
    },
  },
  async (args = {}) => ({
    content: [
      {
        type: "text",
        text: `HTML UI Studio 交互面板已打开（共 ${CATALOG.length} 套 DESIGN.md 皮肤 + ${MOTIONS.length} 款 UI Moments 动效 + Impeccable + Chrome 体检 + Vercel 终审）。请在面板中点选并点击「发送到当前会话执行」或「附加到下条消息」。`,
      },
    ],
    structuredContent: {
      mode: args.mode || "create",
      targetFile: args.targetFile || "",
      catalog: CATALOG,
      motions: MOTIONS,
    },
  })
);

registerAppTool(
  server,
  "get_catalog",
  {
    title: "Get DESIGN.md Catalog",
    description: "App-only tool returning all 84 DESIGN.md preset summaries and swatches.",
    inputSchema: z.object({}),
    _meta: { ui: { visibility: ["app"] } },
  },
  async () => ({
    content: [{ type: "text", text: `Loaded ${CATALOG.length} presets.` }],
    structuredContent: { catalog: CATALOG },
  })
);

registerAppTool(
  server,
  "preview_preset",
  {
    title: "Preview DESIGN.md Preset",
    description: "App-only tool returning swatches and a concise excerpt of a selected DESIGN.md.",
    inputSchema: z.object({
      brand: z.string(),
    }),
    _meta: { ui: { visibility: ["app"] } },
  },
  async ({ brand }) => {
    const data = previewPreset(brand);
    if (!data) {
      return {
        isError: true,
        content: [{ type: "text", text: `Unknown preset: ${brand}` }],
      };
    }
    return {
      content: [{ type: "text", text: `Preview for ${brand}` }],
      structuredContent: data,
    };
  }
);

registerAppTool(
  server,
  "get_motions",
  {
    title: "Get UI Moments Catalog",
    description: "App-only tool returning all 54 UI Moments interactive controls and CSS loaders.",
    inputSchema: z.object({}),
    _meta: { ui: { visibility: ["app"] } },
  },
  async () => ({
    content: [{ type: "text", text: `Loaded ${MOTIONS.length} UI Moments.` }],
    structuredContent: { motions: MOTIONS },
  })
);

registerAppTool(
  server,
  "preview_motion",
  {
    title: "Preview UI Moment",
    description: "App-only tool returning source excerpt and live CSS/HTML snippet for a selected UI Moment.",
    inputSchema: z.object({
      id: z.string(),
    }),
    _meta: { ui: { visibility: ["app"] } },
  },
  async ({ id }) => {
    const data = previewMotion(id);
    if (!data) {
      return {
        isError: true,
        content: [{ type: "text", text: `Unknown motion: ${id}` }],
      };
    }
    return {
      content: [{ type: "text", text: `Preview for motion ${id}` }],
      structuredContent: data,
    };
  }
);

registerAppTool(
  server,
  "pick_file",
  {
    title: "Pick Local File",
    description: "App-only tool opening the native OS file picker dialog and returning the selected real file path.",
    inputSchema: z.object({}),
    _meta: { ui: { visibility: ["app"] } },
  },
  async () => {
    try {
      const result = await openNativeFileDialog();
      return {
        content: [{ type: "text", text: result.cancelled ? "cancelled" : result.path }],
        structuredContent: result,
      };
    } catch (err) {
      return {
        isError: true,
        content: [{ type: "text", text: String(err?.message || err) }],
        structuredContent: { error: String(err?.message || err) },
      };
    }
  }
);

registerAppTool(
  server,
  "resolve_dropped_file",
  {
    title: "Resolve Dropped File",
    description:
      "App-only tool that resolves a dropped file to its real disk path if found, or saves an imported copy locally so the agent can read it.",
    inputSchema: z.object({
      name: z.string(),
      size: z.number().optional(),
      rawPath: z.string().optional(),
      content: z.string().optional(),
    }),
    _meta: { ui: { visibility: ["app"] } },
  },
  async (args) => {
    const result = resolveDroppedFile(args);
    return {
      content: [{ type: "text", text: result.path }],
      structuredContent: result,
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
