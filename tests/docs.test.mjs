import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { WORKFLOW } from "../tools/guide-pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const READMES = ["README.md", "README.zh-TW.md"];

test("both READMEs show the workflow of the guide, and it only sets inputs the action has", () => {
  for (const file of READMES) assert.ok(read(file).includes(WORKFLOW), file);
  const inputs = [...read("action.yml").split("runs:")[0].matchAll(/^ {2}([a-z]+):$/gm)].map(([, name]) => name);
  const used = [...WORKFLOW.split("with:")[1].split("- run:")[0].matchAll(/^ {10}([a-z]+):/gm)].map(([, name]) => name);
  assert.ok(used.length >= 3);
  for (const name of used) assert.ok(inputs.includes(name), name);
});

test("every option in the READMEs and the AI guide is one the command knows", () => {
  const help = execFileSync(process.execPath, [join(ROOT, "tools/draw.mjs"), "--help"], { encoding: "utf8" });
  for (const file of [...READMES, "llms.txt", "guides/mermaid-in-readme.html"]) {
    const about = read(file).split("\n").filter((line) => /^\| `--|npx --yes github|^- `--|<li><code>--/.test(line)).join("\n");
    const options = [...about.matchAll(/(?<![\w-])--(?!yes)[a-z]+/g)].map(([option]) => option);
    assert.ok(options.length > 5, file);
    for (const option of options) assert.ok(help.includes(option), `${file}: ${option}`);
  }
});

test("the files the READMEs list exist, and the numbers are right", () => {
  (0, eval)(read("samples.js").replace(/\bwindow\./g, "globalThis."));
  const samples = globalThis.FLOW_SAMPLES.length;
  assert.match(read("README.md"), new RegExp(`one of ${samples} \\[templates\\]`));
  assert.match(read("README.zh-TW.md"), new RegExp(`等 ${samples} 份`));
  for (const file of READMES) {
    const list = read(file).split("```text\nindex.html")[1].split("```")[0];
    for (const path of `index.html${list}`.split("\n").flatMap((line) => line.split(/ {3,}/)[0].split(/ {2}/)).map((p) => p.trim()).filter((p) => p && !p.includes("*"))) {
      assert.ok(existsSync(join(ROOT, path)), `${file}: ${path}`);
    }
  }
});

test("the plugin file points at the skill", () => {
  const { plugins } = JSON.parse(read(".claude-plugin/marketplace.json"));
  for (const plugin of plugins) for (const skill of plugin.skills) assert.ok(existsSync(join(ROOT, skill, "SKILL.md")), skill);
  assert.ok(read("README.md").includes(`/plugin install ${plugins[0].name} --marketplace SeafoamHare/diagram-style-gallery`));
});

test("links between the documents lead somewhere", () => {
  const documents = [...READMES, "CONTRIBUTING.md", "CONTRIBUTING.zh-TW.md", "CLAUDE.md", "docs/user-research.md", "docs/user-research.zh-TW.md", ".github/pull_request_template.md"];
  const prose = (path) => read(path).replace(/```[^]*?```/g, "");
  const anchors = (path) => [...prose(path).matchAll(/^#+ (.+)$/gm)].map(([, title]) => title.toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, "").replaceAll(" ", "-"));
  let count = 0;
  for (const file of documents) {
    for (const [, link] of prose(file).matchAll(/\]\(([^)\s]+)\)/g)) {
      const local = link.replace("https://github.com/SeafoamHare/diagram-style-gallery/blob/main/", "/");
      if (/^[a-z]+:/.test(local)) continue;
      const [path, anchor] = local.split("#");
      const target = !path ? file : path.startsWith("/") ? path.slice(1) : join(dirname(file), path);
      assert.ok(existsSync(join(ROOT, target)), `${file}: ${link}`);
      if (anchor) assert.ok(anchors(target).includes(decodeURIComponent(anchor)), `${file}: ${link}`);
      count++;
    }
  }
  assert.ok(count > 20);
});
