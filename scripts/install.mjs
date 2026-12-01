import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 20 || (major === 20 && minor < 19)) {
  throw new Error("需要 Node.js 20.19 或更高版本");
}

const args = process.argv.slice(2);
const homeIndex = args.indexOf("--home");
const home = resolve(homeIndex >= 0 ? args[homeIndex + 1] : homedir());
const source = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(readFileSync(join(source, "plugin.json"), "utf8"));
if (manifest.name !== "html-ui-studio") {
  throw new Error("plugin.json 名称不正确");
}

const root = join(home, ".gemini");
const target = join(root, "config", "plugins", "html-ui-studio");
const data = join(root, "antigravity", "plugin_data", "html-ui-studio");
mkdirSync(data, { recursive: true });

const stage = join(data, "staging", randomUUID());
mkdirSync(dirname(stage), { recursive: true });

cpSync(source, stage, {
  recursive: true,
  filter: (p) => {
    const rel = relative(source, p);
    return !/(^|[\\/])(?:\.git|release|imported|staging|\.npm-install\.lock)(?:[\\/]|$)/.test(rel);
  },
});

const devtoolsBin = join(
  stage,
  "node_modules",
  "chrome-devtools-mcp",
  "out",
  "Default",
  "gen",
  "src",
  "bin",
  "chrome-devtools-mcp.js"
);
if (!existsSync(devtoolsBin)) {
  const npmBin = process.platform === "win32" ? "npm.cmd" : "npm";
  const res = spawnSync(
    npmBin,
    ["install", "--omit=dev", "--no-audit", "--no-fund"],
    {
      cwd: stage,
      shell: process.platform === "win32",
      stdio: "inherit",
      windowsHide: true,
    }
  );
  if (res.status !== 0) {
    rmSync(stage, { recursive: true, force: true });
    throw new Error(`安装运行时依赖失败（exit ${res.status ?? "unknown"}）`);
  }
}

if (existsSync(target)) {
  const existingManifestPath = join(target, "plugin.json");
  if (existsSync(existingManifestPath)) {
    const existing = JSON.parse(readFileSync(existingManifestPath, "utf8"));
    if (existing.name !== "html-ui-studio") {
      rmSync(stage, { recursive: true, force: true });
      throw new Error("目标目录属于其他插件");
    }
  }
}

const existingImported = join(target, "imported");
if (existsSync(existingImported)) {
  cpSync(existingImported, join(stage, "imported"), { recursive: true });
}

const backup = join(data, "backups", randomUUID());
if (existsSync(target)) {
  mkdirSync(dirname(backup), { recursive: true });
  renameSync(target, backup);
}
mkdirSync(dirname(target), { recursive: true });
renameSync(stage, target);

writeFileSync(
  join(target, ".agy-install.json"),
  JSON.stringify(
    {
      name: manifest.name,
      version: manifest.version,
      source,
      installedAt: new Date().toISOString(),
    },
    null,
    2
  ) + "\n"
);

const configPath = join(root, "config", "config.json");
let config = {};
if (existsSync(configPath)) {
  config = JSON.parse(readFileSync(configPath, "utf8"));
}
config.plugins ||= {};
config.plugins["html-ui-studio"] = {
  ...(config.plugins["html-ui-studio"] || {}),
  enabled: true,
};
const temp = configPath + "." + randomUUID() + ".tmp";
mkdirSync(dirname(configPath), { recursive: true });
writeFileSync(temp, JSON.stringify(config, null, 2) + "\n");
renameSync(temp, configPath);

console.log(
  JSON.stringify(
    {
      ok: true,
      name: manifest.name,
      version: manifest.version,
      target,
      configPath,
      backup: existsSync(backup) ? backup : null,
    },
    null,
    2
  )
);
