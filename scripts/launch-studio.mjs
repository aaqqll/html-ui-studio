import path from "node:path";
import { pathToFileURL } from "node:url";
import { ensureDeps, PLUGIN_ROOT } from "./ensure-deps.mjs";

await ensureDeps();
await import(pathToFileURL(path.join(PLUGIN_ROOT, "studio-server.mjs")).href);
