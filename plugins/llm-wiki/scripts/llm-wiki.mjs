#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { homedir, platform } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_REPOSITORY = "https://github.com/znhisme/llm-wiki.git";
const DEFAULT_REF = "main";
const scriptDir = dirname(fileURLToPath(import.meta.url));
const authoringRoot = resolve(scriptDir, "..");

function fail(message) {
  throw new Error(message);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd,
    encoding: "utf8",
    stdio: options.capture ? "pipe" : "inherit",
    shell: false,
  });
  if (result.error) fail(`${command} is required: ${result.error.message}`);
  if (result.status !== 0) {
    const detail = options.capture ? (result.stderr || result.stdout || "").trim() : "";
    fail(`Command failed: ${command} ${args.join(" ")}${detail ? `\n${detail}` : ""}`);
  }
  return options.capture ? result.stdout.trim() : "";
}

function cacheRoot() {
  if (process.env.LLM_WIKI_CACHE) return resolve(process.env.LLM_WIKI_CACHE);
  if (platform() === "win32") {
    return join(process.env.LOCALAPPDATA || join(homedir(), "AppData", "Local"), "llm-wiki");
  }
  if (platform() === "darwin") return join(homedir(), "Library", "Caches", "llm-wiki");
  return join(process.env.XDG_CACHE_HOME || join(homedir(), ".cache"), "llm-wiki");
}

function isInside(parent, child) {
  const value = relative(resolve(parent), resolve(child));
  return value === "" || (!value.startsWith(`..${sep}`) && value !== "..");
}

function safeRemove(parent, target) {
  if (!isInside(parent, target) || resolve(parent) === resolve(target)) {
    fail(`Refusing to remove path outside the expected directory: ${target}`);
  }
  rmSync(target, { recursive: true, force: true });
}

function parseOptions(args) {
  const values = [];
  const options = {};
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (!arg.startsWith("--")) {
      values.push(arg);
      continue;
    }
    const key = arg.slice(2);
    if (["all", "offline", "json"].includes(key)) {
      options[key] = true;
      continue;
    }
    const value = args[index + 1];
    if (!value || value.startsWith("--")) fail(`Missing value for --${key}`);
    options[key] = value;
    index += 1;
  }
  return { values, options };
}

function currentCommit(repository) {
  return run("git", ["-C", repository, "rev-parse", "HEAD"], { capture: true });
}

function bundledVersion() {
  const manifestPath = join(authoringRoot, ".codex-plugin", "plugin.json");
  if (existsSync(manifestPath)) {
    try {
      return `plugin:${JSON.parse(readFileSync(manifestPath, "utf8")).version}`;
    } catch {
      return "plugin:unknown";
    }
  }
  if (existsSync(join(authoringRoot, ".git"))) return currentCommit(authoringRoot);
  return "bundled:unknown";
}

function syncLatest({ ref = DEFAULT_REF, offline = false } = {}) {
  const root = cacheRoot();
  const repository = join(root, "repository");
  const marker = join(root, ".llm-wiki-cache");
  const markerValue = `${SOURCE_REPOSITORY}\n`;
  mkdirSync(root, { recursive: true });
  if (existsSync(repository) && !existsSync(marker)) {
    fail(`Refusing to use an unowned cache repository: ${repository}`);
  }
  if (existsSync(marker) && readFileSync(marker, "utf8") !== markerValue) {
    fail(`Unexpected llm-wiki cache marker: ${marker}`);
  }
  if (!existsSync(marker)) writeFileSync(marker, markerValue, "utf8");

  if (!existsSync(join(repository, ".git"))) {
    if (offline && existsSync(join(authoringRoot, "knowledge-map.yml"))) {
      return {
        repository: authoringRoot,
        ref: "bundled",
        commit: bundledVersion(),
        updatedAt: new Date().toISOString(),
        offline: true,
      };
    }
    if (offline) fail("No cached or plugin-bundled llm-wiki knowledge is available for offline use.");
    if (existsSync(repository)) safeRemove(root, repository);
    run("git", ["clone", "--depth", "1", "--branch", ref, SOURCE_REPOSITORY, repository]);
  } else {
    const origin = run("git", ["-C", repository, "remote", "get-url", "origin"], { capture: true });
    const normalizedOrigin = origin.replace(/\\/g, "/").replace(/\.git$/, "").toLowerCase();
    if (!["https://github.com/znhisme/llm-wiki", "git@github.com:znhisme/llm-wiki"].includes(normalizedOrigin)) {
      fail(`Unexpected cache origin: ${origin}`);
    }
    if (!offline) {
      run("git", ["-C", repository, "fetch", "--depth", "1", "origin", ref]);
      run("git", ["-C", repository, "reset", "--hard", "FETCH_HEAD"]);
      run("git", ["-C", repository, "clean", "-fdx"]);
    }
  }

  const metadata = {
    repository,
    ref,
    commit: currentCommit(repository),
    updatedAt: new Date().toISOString(),
    offline,
  };
  writeFileSync(join(root, "state.json"), `${JSON.stringify(metadata, null, 2)}\n`, "utf8");
  return metadata;
}

function skillNames(repository) {
  const root = join(repository, "skills");
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(root, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();
}

function validateSkillName(name) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) fail(`Invalid skill name: ${name}`);
}

function atomicReplaceDirectory(source, target, targetRoot) {
  if (!isInside(targetRoot, target)) fail(`Invalid skill target: ${target}`);
  const token = `${process.pid}-${Date.now()}`;
  const staging = join(targetRoot, `.${target.split(sep).at(-1)}.staging-${token}`);
  const backup = join(targetRoot, `.${target.split(sep).at(-1)}.backup-${token}`);
  safeRemove(targetRoot, staging);
  cpSync(source, staging, { recursive: true });
  let backedUp = false;
  try {
    if (existsSync(target)) {
      renameSync(target, backup);
      backedUp = true;
    }
    renameSync(staging, target);
    if (backedUp) safeRemove(targetRoot, backup);
  } catch (error) {
    if (existsSync(staging)) safeRemove(targetRoot, staging);
    if (backedUp && !existsSync(target) && existsSync(backup)) renameSync(backup, target);
    throw error;
  }
}

function readProjectState(statePath) {
  if (!existsSync(statePath)) return {};
  try {
    return JSON.parse(readFileSync(statePath, "utf8"));
  } catch {
    fail(`Invalid existing llm-wiki state file: ${statePath}`);
  }
}

function installSkills(repository, names, projectPath, commit, mode) {
  const project = resolve(projectPath || process.cwd());
  if (!existsSync(project) || !statSync(project).isDirectory()) fail(`Project directory not found: ${project}`);
  const sourceCli = join(repository, "scripts", "llm-wiki.mjs");
  if (!existsSync(sourceCli)) fail(`The synchronized llm-wiki snapshot is incomplete: ${sourceCli}`);
  const available = new Set(skillNames(repository));
  for (const name of names) {
    validateSkillName(name);
    if (!available.has(name)) fail(`Unknown llm-wiki skill: ${name}`);
    if (!existsSync(join(repository, "skills", name, "agents", "openai.yaml"))) {
      fail(`The synchronized skill is incomplete: ${name}`);
    }
  }

  const projectAgents = join(project, ".agents");
  const targetRoot = join(projectAgents, "skills");
  const runtimeRoot = join(projectAgents, "llm-wiki");
  const statePath = join(projectAgents, "llm-wiki.json");
  const state = readProjectState(statePath);
  const recordedSkills = new Set(state.skills || []);
  for (const name of names) {
    const target = join(targetRoot, name);
    if (mode === "install" && existsSync(target)) {
      fail(`Refusing to overwrite an existing project skill during install: ${target}`);
    }
    if (mode === "update" && (!existsSync(target) || !recordedSkills.has(name))) {
      fail(`Refusing to update a skill not recorded as installed by llm-wiki: ${name}`);
    }
  }
  mkdirSync(targetRoot, { recursive: true });
  mkdirSync(runtimeRoot, { recursive: true });

  for (const name of names) {
    atomicReplaceDirectory(join(repository, "skills", name), join(targetRoot, name), targetRoot);
  }
  cpSync(sourceCli, join(runtimeRoot, "llm-wiki.mjs"));

  const installed = [...new Set([...(state.skills || []), ...names])].sort();
  writeFileSync(statePath, `${JSON.stringify({
    source: SOURCE_REPOSITORY,
    ref: DEFAULT_REF,
    commit,
    installedAt: new Date().toISOString(),
    skills: installed,
  }, null, 2)}\n`, "utf8");
  return { project, installed: names, commit, statePath };
}

function copyTree(source, target, parent) {
  if (existsSync(target)) safeRemove(parent, target);
  cpSync(source, target, { recursive: true });
}

function pluginSync() {
  const pluginRoot = join(authoringRoot, "plugins", "llm-wiki");
  if (!existsSync(join(pluginRoot, ".codex-plugin", "plugin.json"))) {
    fail("Plugin scaffold not found. Run this command from the llm-wiki authoring repository.");
  }
  const mappings = ["playbooks", "principles", "preferences", "tools", "templates"];
  for (const legacy of ["mcp"]) {
    const legacyPath = join(pluginRoot, legacy);
    if (existsSync(legacyPath)) safeRemove(pluginRoot, legacyPath);
  }
  for (const name of mappings) {
    copyTree(join(authoringRoot, name), join(pluginRoot, name), pluginRoot);
  }
  const pluginSkills = join(pluginRoot, "skills");
  safeRemove(pluginRoot, pluginSkills);
  mkdirSync(pluginSkills, { recursive: true });
  for (const name of skillNames(authoringRoot)) {
    cpSync(join(authoringRoot, "skills", name), join(pluginSkills, name), { recursive: true });
  }
  mkdirSync(join(pluginRoot, "scripts"), { recursive: true });
  cpSync(join(authoringRoot, "scripts", "llm-wiki.mjs"), join(pluginRoot, "scripts", "llm-wiki.mjs"));
  for (const name of ["knowledge-map.yml", "knowledge-workflow.md", "LICENSE"]) {
    cpSync(join(authoringRoot, name), join(pluginRoot, name));
  }
  return pluginRoot;
}

function initializeProject(repository, name, projectPath) {
  validateSkillName(name);
  const project = resolve(projectPath || join(process.cwd(), name));
  if (existsSync(project)) fail(`Project path already exists: ${project}`);
  const template = readFileSync(join(repository, "templates", "project-brief.md"), "utf8")
    .replaceAll("<Project Name>", name);
  mkdirSync(project, { recursive: true });
  try {
    writeFileSync(join(project, "README.md"), template, "utf8");
  } catch (error) {
    safeRemove(dirname(project), project);
    throw error;
  }
  return { project, name };
}

function removeSkills(names, projectPath) {
  const project = resolve(projectPath || process.cwd());
  const projectAgents = join(project, ".agents");
  const targetRoot = join(projectAgents, "skills");
  const statePath = join(projectAgents, "llm-wiki.json");
  if (!existsSync(targetRoot)) fail(`Project skill directory not found: ${targetRoot}`);
  const state = readProjectState(statePath);
  const recordedSkills = new Set(state.skills || []);
  const targets = names.map((name) => {
    validateSkillName(name);
    const target = join(targetRoot, name);
    if (!existsSync(target)) fail(`Project skill is not installed: ${name}`);
    if (!recordedSkills.has(name)) fail(`Refusing to remove a skill not recorded as installed by llm-wiki: ${name}`);
    return target;
  });
  for (const target of targets) safeRemove(targetRoot, target);
  state.skills = (state.skills || []).filter((name) => !names.includes(name));
  state.updatedAt = new Date().toISOString();
  writeFileSync(statePath, `${JSON.stringify(state, null, 2)}\n`, "utf8");
  return { project, removed: names, statePath };
}

function collectFiles(root, predicate, output = [], current = root) {
  for (const entry of readdirSync(current, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const fullPath = join(current, entry.name);
    if (entry.isDirectory()) collectFiles(root, predicate, output, fullPath);
    else if (predicate(fullPath)) output.push(fullPath);
  }
  return output;
}

function assertEqualFiles(left, right, label) {
  if (!existsSync(left) || !existsSync(right)) fail(`Missing synchronized file: ${label}`);
  const normalize = (path) => readFileSync(path, "utf8").replace(/\r\n/g, "\n").trimEnd();
  if (normalize(left) !== normalize(right)) fail(`Synchronized files differ: ${label}`);
}

function assertEqualTree(leftRoot, rightRoot, label) {
  const leftFiles = collectFiles(leftRoot, () => true)
    .map((path) => relative(leftRoot, path))
    .sort();
  const rightFiles = collectFiles(rightRoot, () => true)
    .map((path) => relative(rightRoot, path))
    .sort();
  if (JSON.stringify(leftFiles) !== JSON.stringify(rightFiles)) {
    fail(`Synchronized trees have different files: ${label}`);
  }
  for (const name of leftFiles) {
    assertEqualFiles(join(leftRoot, name), join(rightRoot, name), `${label}/${name}`);
  }
}

function validateRepository() {
  const required = [
    "README.md",
    "AGENTS.md",
    "package.json",
    "knowledge-workflow.md",
    "knowledge-map.yml",
    "scripts/llm-wiki.mjs",
    ".agents/plugins/marketplace.json",
    "plugins/llm-wiki/.codex-plugin/plugin.json",
  ];
  for (const name of required) if (!existsSync(join(authoringRoot, name))) fail(`Missing required file: ${name}`);
  const packageMetadata = JSON.parse(readFileSync(join(authoringRoot, "package.json"), "utf8"));
  if (packageMetadata.engines?.node !== ">=18") fail("package.json must require Node.js >=18.");
  if (packageMetadata.bin?.["llm-wiki"] !== "./scripts/llm-wiki.mjs") fail("package.json CLI entry is invalid.");

  const platformScripts = collectFiles(join(authoringRoot, "scripts"), (path) => /\.(ps1|bat|cmd|sh)$/i.test(path));
  if (platformScripts.length > 0) fail(`Platform-specific script entrypoints are not allowed: ${platformScripts.join(", ")}`);

  const skills = skillNames(authoringRoot);
  const expectedSkills = ["extract-project-experience", "install-project-tools"];
  if (JSON.stringify(skills) !== JSON.stringify(expectedSkills)) {
    fail(`Plugin must publish exactly these explicit skills: ${expectedSkills.join(", ")}`);
  }
  for (const name of skills) {
    const root = join(authoringRoot, "skills", name);
    const body = readFileSync(join(root, "SKILL.md"), "utf8");
    if (!new RegExp(`^name:\\s+${name}\\s*$`, "m").test(body)) fail(`Skill name mismatch: ${name}`);
    if (!/^description:\s+\S+/m.test(body)) fail(`Skill description missing: ${name}`);
    const metadataPath = join(root, "agents", "openai.yaml");
    if (!existsSync(metadataPath)) fail(`Skill UI metadata missing: ${name}`);
    const metadata = readFileSync(metadataPath, "utf8");
    if (!/allow_implicit_invocation:\s+false/.test(metadata)) fail(`Skill must require explicit invocation: ${name}`);
  }

  const toolFiles = collectFiles(join(authoringRoot, "tools"), () => true);
  for (const path of toolFiles) if (!path.endsWith(".md")) fail(`tools/ may contain documentation only: ${path}`);

  const plugin = JSON.parse(readFileSync(join(authoringRoot, "plugins", "llm-wiki", ".codex-plugin", "plugin.json"), "utf8"));
  if (plugin.version.split("+")[0] !== packageMetadata.version) {
    fail("Plugin and package base versions must match.");
  }
  if (plugin.repository !== "https://github.com/znhisme/llm-wiki" || plugin.homepage !== "https://github.com/znhisme/llm-wiki") {
    fail("Plugin publication URLs must point at znhisme/llm-wiki.");
  }
  if (plugin.author?.name !== "znhisme" || plugin.interface?.developerName !== "znhisme") {
    fail("Plugin publisher identity must be znhisme.");
  }
  for (const forbidden of ["mcpServers", "apps", "hooks"]) {
    if (Object.hasOwn(plugin, forbidden)) fail(`Skill-only plugin must not declare ${forbidden}`);
  }
  for (const forbiddenPath of [".mcp.json", ".app.json", join("hooks", "hooks.json")]) {
    if (existsSync(join(authoringRoot, "plugins", "llm-wiki", forbiddenPath))) {
      fail(`Skill-only plugin contains forbidden runtime component: ${forbiddenPath}`);
    }
  }
  const marketplace = JSON.parse(readFileSync(join(authoringRoot, ".agents", "plugins", "marketplace.json"), "utf8"));
  const entry = marketplace.plugins?.find((item) => item.name === "llm-wiki");
  if (!entry || entry.policy?.installation !== "AVAILABLE" || entry.policy?.authentication !== "ON_USE") {
    fail("Marketplace must keep llm-wiki opt-in with authentication ON_USE.");
  }
  if (entry.source?.source !== "local" || entry.source?.path !== "./plugins/llm-wiki") {
    fail("Marketplace llm-wiki source must point at ./plugins/llm-wiki.");
  }

  for (const name of skills) {
    const rootFiles = collectFiles(join(authoringRoot, "skills", name), () => true);
    for (const rootFile of rootFiles) {
      const relativePath = relative(join(authoringRoot, "skills", name), rootFile);
      assertEqualFiles(rootFile, join(authoringRoot, "plugins", "llm-wiki", "skills", name, relativePath), `plugin skill ${name}/${relativePath}`);
    }
  }
  assertEqualFiles(join(authoringRoot, "scripts", "llm-wiki.mjs"), join(authoringRoot, "plugins", "llm-wiki", "scripts", "llm-wiki.mjs"), "plugin CLI");
  for (const name of ["playbooks", "principles", "preferences", "tools", "templates"]) {
    assertEqualTree(join(authoringRoot, name), join(authoringRoot, "plugins", "llm-wiki", name), `plugin ${name}`);
  }
  for (const name of ["knowledge-map.yml", "knowledge-workflow.md", "LICENSE"]) {
    assertEqualFiles(join(authoringRoot, name), join(authoringRoot, "plugins", "llm-wiki", name), `plugin ${name}`);
  }

  const ignoredKnowledgeRoots = [
    join(authoringRoot, ".agents", "skills"),
    join(authoringRoot, ".agents", "llm-wiki"),
    join(authoringRoot, ".codex"),
  ];
  const markdown = collectFiles(authoringRoot, (path) =>
    path.endsWith(".md") &&
    !path.includes(`${sep}plugins${sep}llm-wiki${sep}`) &&
    !ignoredKnowledgeRoots.some((root) => isInside(root, path)),
  );
  const linkPattern = /\[[^\]]+\]\(([^)]+)\)/g;
  for (const path of markdown) {
    const content = readFileSync(path, "utf8");
    for (const match of content.matchAll(linkPattern)) {
      const target = match[1].split("#")[0];
      if (!target || /^(https?:\/\/|mailto:)/.test(target)) continue;
      const decoded = decodeURIComponent(target);
      if (!existsSync(resolve(dirname(path), decoded))) fail(`Broken local link in ${relative(authoringRoot, path)}: ${target}`);
    }
  }
  return { skills: skills.length, markdown: markdown.length };
}

function usage() {
  console.log(`llm-wiki commands:
  sync [--ref main] [--offline] [--json]
  skill list [--offline] [--json]
  skill install <name...> [--all] [--project PATH] [--offline] [--json]
  skill update <name...> [--all] [--project PATH] [--offline] [--json]
  skill remove <name...> [--project PATH] [--json]
  project init <name> [--path PATH] [--offline] [--json]
  plugin sync
  validate`);
}

function print(value, json) {
  if (json) console.log(JSON.stringify(value, null, 2));
  else if (typeof value === "string") console.log(value);
  else console.log(Object.entries(value).map(([key, item]) => `${key}: ${Array.isArray(item) ? item.join(", ") : item}`).join("\n"));
}

async function main() {
  const [command, subcommand, ...rest] = process.argv.slice(2);
  if (!command || ["help", "--help", "-h"].includes(command)) return usage();

  if (command === "sync") {
    const { options } = parseOptions([subcommand, ...rest].filter(Boolean));
    return print(syncLatest({ ref: options.ref || DEFAULT_REF, offline: options.offline }), options.json);
  }
  if (command === "skill" && ["list", "install", "update", "remove"].includes(subcommand)) {
    const { values, options } = parseOptions(rest);
    if (subcommand === "remove") {
      if (values.length === 0) fail("Specify one or more installed skill names to remove.");
      return print(removeSkills(values, options.project), options.json);
    }
    const source = syncLatest({ ref: options.ref || DEFAULT_REF, offline: options.offline });
    const available = skillNames(source.repository);
    if (subcommand === "list") return print(options.json ? { ...source, skills: available } : available.join("\n"), options.json);
    const selected = options.all ? available : values;
    if (selected.length === 0) fail("Specify one or more skill names, or use --all.");
    return print(installSkills(source.repository, selected, options.project, source.commit, subcommand), options.json);
  }
  if (command === "project" && subcommand === "init") {
    const { values, options } = parseOptions(rest);
    if (values.length !== 1) fail("Specify exactly one project name.");
    const source = syncLatest({ ref: options.ref || DEFAULT_REF, offline: options.offline });
    return print({ ...initializeProject(source.repository, values[0], options.path), commit: source.commit }, options.json);
  }
  if (command === "plugin" && subcommand === "sync") return print({ plugin: pluginSync() }, false);
  if (command === "validate") return print(validateRepository(), false);
  fail(`Unknown command: ${[command, subcommand].filter(Boolean).join(" ")}`);
}

main().catch((error) => {
  console.error(`llm-wiki: ${error.message}`);
  process.exitCode = 1;
});
