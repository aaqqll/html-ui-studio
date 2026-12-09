import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  FEATURED_PRESETS,
  FEATURED_MOTION_IDS,
  IMPECCABLE_COMMANDS,
  STUDIO_PATHS,
  loadCatalog,
  previewPreset,
  loadMotions,
  previewMotion,
} from "../studio-core.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const manifest = JSON.parse(fs.readFileSync(path.join(root, "plugin.json"), "utf8"));
assert.equal(manifest.name, "html-ui-studio");
assert.ok(manifest.version);
assert.ok(fs.existsSync(path.join(root, manifest.logo)));

const mcpConfig = JSON.parse(fs.readFileSync(path.join(root, "mcp_config.json"), "utf8"));
assert.ok(mcpConfig.mcpServers?.devtools);
assert.ok(mcpConfig.mcpServers?.studio);

assert.ok(fs.existsSync(path.join(STUDIO_PATHS.skillDir, "SKILL.md")));
assert.ok(fs.existsSync(STUDIO_PATHS.guidelinesFile));
assert.ok(fs.existsSync(STUDIO_PATHS.workbenchHtml));
assert.ok(fs.existsSync(path.join(root, "dist", "floating-widget.js")));
assert.ok(fs.existsSync(path.join(root, "sidecars", "ui_studio", "sidecar.json")));

const catalog = loadCatalog();
assert.equal(catalog.length, 84, `Expected 84 DESIGN.md presets, got ${catalog.length}`);
assert.equal(FEATURED_PRESETS.length, 8);
assert.equal(IMPECCABLE_COMMANDS.length, 14);

const claudePreview = previewPreset("claude");
assert.ok(claudePreview && claudePreview.swatches.length > 0 && claudePreview.excerpt.length > 50);

assert.ok(fs.existsSync(STUDIO_PATHS.uiMomentsCatalog));
const motions = loadMotions();
assert.equal(motions.length, 54, `Expected 54 UI Moments, got ${motions.length}`);
assert.equal(FEATURED_MOTION_IDS.length, 8);

const copyPreview = previewMotion("copy-morph");
assert.ok(copyPreview && copyPreview.kind === "control" && copyPreview.htmlSnippet.includes("copy-morph"));

const loaderPreview = previewMotion("paper-fold");
assert.ok(loaderPreview && loaderPreview.kind === "loader" && loaderPreview.css.includes("um-paper-fold"));

for (const scriptRel of [
  "studio-core.mjs",
  "studio-server.mjs",
  "build-app.mjs",
  "sidecars/ui_studio/cdp.mjs",
  "sidecars/ui_studio/main.mjs",
  "scripts/ensure-deps.mjs",
  "scripts/launch-studio.mjs",
  "scripts/launch-devtools.mjs",
  "scripts/install.mjs",
  "scripts/uninstall.mjs",
]) {
  const res = spawnSync(process.execPath, ["--check", path.join(root, scriptRel)], {
    encoding: "utf8",
  });
  assert.equal(res.status, 0, `Syntax check failed for ${scriptRel}: ${res.stderr}`);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      name: manifest.name,
      version: manifest.version,
      presets: catalog.length,
      motions: motions.length,
      featured: FEATURED_PRESETS.length,
      impeccableCommands: IMPECCABLE_COMMANDS.length,
      workbenchKB: Number((fs.statSync(STUDIO_PATHS.workbenchHtml).size / 1024).toFixed(1)),
    },
    null,
    2
  )
);
