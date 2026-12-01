import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

const args = process.argv.slice(2);
const homeIndex = args.indexOf("--home");
const home = resolve(homeIndex >= 0 ? args[homeIndex + 1] : homedir());

const root = join(home, ".gemini");
const target = join(root, "config", "plugins", "html-ui-studio");
const configPath = join(root, "config", "config.json");

let removed = false;
if (existsSync(target)) {
  try {
    rmSync(target, { recursive: true, force: true });
    removed = true;
  } catch {
    const retired = `${target}.old.${Date.now()}`;
    const manifestPath = join(target, "plugin.json");
    if (existsSync(manifestPath)) rmSync(manifestPath, { force: true });
    renameSync(target, retired);
    removed = true;
  }
}

if (existsSync(configPath)) {
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  if (config.plugins && "html-ui-studio" in config.plugins) {
    delete config.plugins["html-ui-studio"];
    const temp = configPath + "." + randomUUID() + ".tmp";
    mkdirSync(dirname(configPath), { recursive: true });
    writeFileSync(temp, JSON.stringify(config, null, 2) + "\n");
    renameSync(temp, configPath);
  }
}

console.log(JSON.stringify({ ok: true, removed, target, configPath }, null, 2));
