import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const root = path.dirname(fileURLToPath(import.meta.url));
const entry = path.join(root, "app-src", "client.js");
const templatePath = path.join(root, "app-src", "template.html");
const distDir = path.join(root, "dist");
const outHtml = path.join(distDir, "workbench.html");

fs.mkdirSync(distDir, { recursive: true });

const result = esbuild.buildSync({
  entryPoints: [entry],
  bundle: true,
  write: false,
  format: "iife",
  platform: "browser",
  target: "es2020",
  minify: true,
});

const bundledJs = result.outputFiles[0].text;
const tpl = fs.readFileSync(templatePath, "utf8");
const safeJs = bundledJs.replace(/<\/script>/gi, "<\\/script>");
const finalHtml = tpl.replace("/*__BUNDLE__*/", () => safeJs);
fs.writeFileSync(outHtml, finalHtml, "utf8");

console.log(`Built ${outHtml} (${(Buffer.byteLength(finalHtml, "utf8") / 1024).toFixed(1)} KB)`);
