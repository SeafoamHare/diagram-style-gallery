import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const action = readFileSync(`${ROOT}action.yml`, "utf8");
const [about, steps] = action.split("\nruns:\n");
const inputs = [...about.matchAll(/^ {2}([a-z]+):\n {4}description:.*\n {4}default: (.*)$/gm)].map(([, name, value]) => ({ name, value: value.replace(/^"(.*)"$/, "$1") }));
const script = steps.split("      run: |\n")[1].replace(/^ {8}/gm, "");

function given(values) {
  const env = Object.fromEntries(inputs.map(({ name, value }) => [name.toUpperCase(), values[name] ?? value]));
  const seen = spawnSync("bash", ["-c", `node() { printf '%s\\n' "$@"; }\n${script}`], { encoding: "utf8", env: { PATH: process.env.PATH, GITHUB_ACTION_PATH: "/action", ...env } });
  assert.equal(seen.status, 0, seen.stderr);
  return seen.stdout.trim().split("\n");
}

test("every input of the action reaches the command", () => {
  assert.deepEqual(inputs.map(({ name }) => name), ["files", "style", "dark", "page", "out", "write", "check"]);
  for (const { name } of inputs) assert.match(steps, new RegExp(`${name.toUpperCase()}: \\$\\{\\{ inputs\\.${name} \\}\\}`), name);
  assert.deepEqual(given({}), ["/action/cli/index.js", "README.md", "--style", "blueprint"]);
  assert.deepEqual(given({ files: "README.md docs", style: "swiss", dark: "crt", page: "a4", out: "my pictures", write: "true", check: "true" }),
    ["/action/cli/index.js", "README.md", "docs", "--style", "swiss", "--dark", "crt", "--page", "a4", "--out", "my pictures", "--write", "--check"]);
});

test("files may be on lines of their own", () => {
  assert.deepEqual(given({ files: "README.md\ndocs  more\n" }), ["/action/cli/index.js", "README.md", "docs", "more", "--style", "blueprint"]);
});

test("what someone puts into an input is not run", () => {
  assert.deepEqual(given({ files: "$(id) `id`", style: '"; id; "' }), ["/action/cli/index.js", "$(id)", "`id`", "--style", '"; id; "']);
});

test("the action runs a file that exists, and the workflow in the guide only sets inputs it has", () => {
  const file = script.match(/\$GITHUB_ACTION_PATH\/(\S+)"/)[1];
  assert.equal(file, JSON.parse(readFileSync(`${ROOT}package.json`, "utf8")).bin);
  assert.equal(spawnSync(process.execPath, [`${ROOT}${file}`, "--list"]).status, 0);
  const workflow = readFileSync(`${ROOT}content/guides/workflow.yml`, "utf8");
  const used = [...workflow.split("with:")[1].split("- run:")[0].matchAll(/^ {10}([a-z]+):/gm)].map(([, name]) => name);
  assert.ok(used.length >= 3);
  for (const name of used) assert.ok(inputs.some((input) => input.name === name), name);
});
