import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const cli = join(root, "scripts", "llm-wiki.mjs");
const testRoot = mkdtempSync(join(tmpdir(), "llm-wiki-smoke-"));
const project = join(testRoot, "project");
const initialized = join(testRoot, "initialized-project");
const env = { ...process.env, LLM_WIKI_CACHE: join(testRoot, "cache") };

function run(args) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    env,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    throw new Error(`${args.join(" ")} failed\n${result.stdout}\n${result.stderr}`);
  }
  return result.stdout;
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

run(["project", "init", "smoke-project", "--path", initialized, "--offline", "--json"]);
assert(existsSync(join(initialized, "README.md")), "project init did not create README.md");

run(["project", "init", "skill-target", "--path", project, "--offline", "--json"]);
run(["skill", "install", "deploy-project-vps", "--project", project, "--offline", "--json"]);
assert(existsSync(join(project, ".agents", "skills", "deploy-project-vps", "SKILL.md")), "skill install failed");
assert(existsSync(join(project, ".agents", "llm-wiki", "llm-wiki.mjs")), "project CLI was not installed");

run(["skill", "update", "deploy-project-vps", "--project", project, "--offline", "--json"]);
const installedState = JSON.parse(readFileSync(join(project, ".agents", "llm-wiki.json"), "utf8"));
assert(installedState.skills.includes("deploy-project-vps"), "installed skill is missing from state");

run(["skill", "remove", "deploy-project-vps", "--project", project, "--json"]);
assert(!existsSync(join(project, ".agents", "skills", "deploy-project-vps")), "skill remove failed");
const removedState = JSON.parse(readFileSync(join(project, ".agents", "llm-wiki.json"), "utf8"));
assert(removedState.skills.length === 0, "removed skill remains in state");

console.log(`Smoke test passed: ${testRoot}`);
