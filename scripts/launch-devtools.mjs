import path from "node:path";
import { pathToFileURL } from "node:url";
import { ensureDeps, PLUGIN_ROOT } from "./ensure-deps.mjs";

await ensureDeps();
const entry = path.join(
  PLUGIN_ROOT,
  "node_modules",
  "chrome-devtools-mcp",
  "out",
  "Default",
  "gen",
  "src",
  "bin",
  "chrome-devtools-mcp.js"
);
await import(pathToFileURL(entry).href);
