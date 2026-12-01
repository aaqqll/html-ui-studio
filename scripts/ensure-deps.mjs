import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const PLUGIN_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const REQUIRED_MARKERS = [
  path.join(PLUGIN_ROOT, "node_modules", "@modelcontextprotocol", "sdk", "package.json"),
  path.join(PLUGIN_ROOT, "node_modules", "@modelcontextprotocol", "ext-apps", "package.json"),
  path.join(
    PLUGIN_ROOT,
    "node_modules",
    "chrome-devtools-mcp",
    "out",
    "Default",
    "gen",
    "src",
    "bin",
    "chrome-devtools-mcp.js"
  ),
];

export function hasProductionDeps() {
  return REQUIRED_MARKERS.every((p) => fs.existsSync(p));
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function ensureDeps() {
  if (hasProductionDeps()) return;

  const lockDir = path.join(PLUGIN_ROOT, ".npm-install.lock");
  const deadline = Date.now() + 180_000;
  let acquired = false;

  while (!acquired) {
    try {
      fs.mkdirSync(lockDir);
      acquired = true;
    } catch (err) {
      if (err?.code !== "EEXIST") throw err;
      try {
        const st = fs.statSync(lockDir);
        if (Date.now() - st.mtimeMs > 180_000) {
          fs.rmSync(lockDir, { recursive: true, force: true });
          continue;
        }
      } catch {}
      if (hasProductionDeps()) return;
      if (Date.now() > deadline) {
        throw new Error("Timed out waiting for html-ui-studio dependency installation.");
      }
      await sleep(300);
    }
  }

  try {
    if (hasProductionDeps()) return;
    process.stderr.write("[html-ui-studio] Installing runtime dependencies (npm install --omit=dev)...\n");
    const npmBin = process.platform === "win32" ? "npm.cmd" : "npm";
    const res = spawnSync(
      npmBin,
      ["install", "--omit=dev", "--no-audit", "--no-fund"],
      {
        cwd: PLUGIN_ROOT,
        shell: process.platform === "win32",
        stdio: ["ignore", "pipe", "pipe"],
        encoding: "utf8",
        windowsHide: true,
      }
    );
    if (res.stdout) process.stderr.write(res.stdout);
    if (res.stderr) process.stderr.write(res.stderr);
    if (res.status !== 0 || !hasProductionDeps()) {
      throw new Error(`npm install failed (exit ${res.status ?? "unknown"})`);
    }
  } finally {
    try {
      fs.rmSync(lockDir, { recursive: true, force: true });
    } catch {}
  }
}
