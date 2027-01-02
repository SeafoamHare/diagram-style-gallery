import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { COMMAND } from "../../core/project.js";
import { gallery, read as readContent, recipeOf } from "../content.js";

const ROOT = new URL("../../", import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), "utf8");
const READMES = ["README.md", "README.zh-TW.md"];
const drawable = gallery.styles.filter(recipeOf).length;

test("both READMEs show the workflow of the guide", () => {
  for (const file of READMES) assert.ok(read(file).includes(readContent("guides/workflow.yml").trim()), file);
});

test("both READMEs list the same options, and the command knows them", () => {
  const help = spawnSync(process.execPath, [fileURLToPath(new URL("cli/index.js", ROOT)), "--help"], { encoding: "utf8" }).stdout;
  const [english, chinese] = READMES.map((file) => [...read(file).matchAll(/^\| `(--[a-z]+)/gm)].map(([, option]) => option));
  assert.ok(english.length > 5);
  assert.deepEqual(chinese, english);
  for (const option of english) assert.ok(help.includes(option), option);
});

test("the numbers in the READMEs are right", () => {
  assert.match(read("README.md"), new RegExp(`one of ${gallery.templates.length} \\[templates\\]`));
  assert.match(read("README.zh-TW.md"), new RegExp(`等 ${gallery.templates.length} 份`));
  assert.match(read("README.md"), new RegExp(`pick one of ${drawable} styles`));
  assert.match(read("README.zh-TW.md"), new RegExp(`從 ${drawable} 套風格`));
});

test("what the READMEs link to in this repository exists", () => {
  for (const file of READMES) {
    const paths = [...read(file).matchAll(/\]\((?!https?:|#)([^)#]+)/g)].map(([, path]) => path);
    const folders = read(file).match(/```text\ncore\/[\s\S]*?```/)[0].match(/^[a-z]+\/(?= )/gm);
    assert.ok(paths.length && folders.length);
    for (const path of [...paths, ...folders]) assert.ok(existsSync(new URL(path, ROOT)), `${file}: ${path}`);
  }
});

test("the plugin file points at the skill", () => {
  const { plugins } = JSON.parse(read(".claude-plugin/marketplace.json"));
  for (const plugin of plugins) for (const skill of plugin.skills) assert.ok(existsSync(new URL(`${skill}/SKILL.md`, ROOT)), skill);
  for (const file of READMES) assert.ok(read(file).includes(`/plugin install ${plugins[0].name} --marketplace SeafoamHare/diagram-style-gallery`), file);
});

test("the Cursor plugin is the Claude Code plugin", () => {
  const [claude] = JSON.parse(read(".claude-plugin/marketplace.json")).plugins;
  const cursor = JSON.parse(read(".cursor-plugin/plugin.json"));
  assert.equal(cursor.name, claude.name);
  assert.equal(cursor.description, claude.description);
  assert.equal(cursor.license, JSON.parse(read("package.json")).license);
  assert.deepEqual(claude.skills, ["./skills/styled-diagrams"]);
  assert.equal(cursor.skills, "./skills/");
});

test("the plugin file and the package have the same version", () => {
  assert.equal(JSON.parse(read(".claude-plugin/marketplace.json")).metadata.version, JSON.parse(read("package.json")).version);
});

test("every command that people are told to run is one that npm 12 accepts", () => {
  assert.match(COMMAND, / --allow-git=root github:/);
  for (const file of [...READMES, "skills/styled-diagrams/SKILL.md", "content/guides/mermaid-in-readme.json", "content/templates/pull-request.json", "site/src/components/GalleryView.astro"]) {
    const told = read(file).match(/npx [^`\n]*?github:SeafoamHare\/diagram-style-gallery/g);
    assert.ok(told, file);
    for (const command of told) assert.equal(command, COMMAND, file);
  }
});
