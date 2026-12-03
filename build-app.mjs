import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const root = path.dirname(fileURLToPath(import.meta.url));
const templatePath = path.join(root, "app-src", "template.html");
const distDir = path.join(root, "dist");
const outHtml = path.join(distDir, "workbench.html");
const outFloating = path.join(distDir, "floating-widget.js");

fs.mkdirSync(distDir, { recursive: true });

const mcpBundle = esbuild.buildSync({
  entryPoints: [path.join(root, "app-src", "client.js")],
  bundle: true,
  write: false,
  format: "iife",
  platform: "browser",
  target: "es2020",
  minify: true,
});

const tpl = fs.readFileSync(templatePath, "utf8");
const safeJs = mcpBundle.outputFiles[0].text.replace(/<\/script>/gi, "<\\/script>");
const finalHtml = tpl.replace("/*__BUNDLE__*/", () => safeJs);
fs.writeFileSync(outHtml, finalHtml, "utf8");

esbuild.buildSync({
  entryPoints: [path.join(root, "app-src", "floating-entry.js")],
  bundle: true,
  outfile: outFloating,
  format: "iife",
  platform: "browser",
  target: "es2020",
  minify: true,
});

console.log(
  `Built ${outHtml} (${(Buffer.byteLength(finalHtml, "utf8") / 1024).toFixed(1)} KB) and ${outFloating} (${(fs.statSync(outFloating).size / 1024).toFixed(1)} KB)`
);
