import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const copy = join(mkdtempSync(join(tmpdir(), "dsg-community-")), "site");
after(() => rmSync(join(copy, ".."), { recursive: true }));
const LARGE = ["thumbs", "node_modules", ".git", "tests", "test-results"];
cpSync(ROOT, copy, { recursive: true, filter: (from) => !LARGE.includes(basename(from)) });
symlinkSync(join(ROOT, "thumbs"), join(copy, "thumbs"));
const run = (tool, ...args) => spawnSync(process.execPath, [join(copy, "tools", tool), ...args], { encoding: "utf8", env: { PATH: process.env.PATH, LC_ALL: "C" } });
const read = (path) => readFileSync(join(copy, path), "utf8");

globalThis.window = globalThis;
await import("../flow-layout.js");
await import("../templates.js");
await import("../draw.js");
const recipe = { ...globalThis.DrawKit.PRESET_RECIPES.matcha, wallColor: "#fff7f0", eyebrowTag: "NIGHT MARKET" };
const submit = (entry) => { writeFileSync(join(copy, "community/night-market.json"), JSON.stringify(entry)); return run("build.mjs"); };

test("an accepted style gets a page with its maker's name, and works everywhere", () => {
  const built = submit({ name: "夜市 <1981>", inspiration: "夜市招牌", author: "octocat", recipe });
  assert.equal(built.status, 0, built.stderr);
  const page = read("styles/night-market.html");
  assert.match(page, /夜市 &lt;1981&gt;/);
  assert.match(page, /https:\/\/github\.com\/octocat/);
  assert.match(page, /#composer\/mine\/night-market/);
  assert.match(page, /badge\.svg\)\]\(https:\S+styles\/night-market\.html\)/);
  assert.equal(page.match(/<svg /g).length, 2);
  assert.doesNotMatch(page, /undefined|NaN/);
  for (const file of ["sitemap.xml", "index.html", "en/index.html"]) assert.match(read(file), /styles\/night-market\.html/, file);
  assert.match(run("draw.mjs", "--list").stdout, /night-market\s+light\s+夜市 <1981> \(@octocat\)/);
  writeFileSync(join(copy, "a.mmd"), "flowchart LR\na-->b");
  assert.equal(run("draw.mjs", join(copy, "a.mmd"), "--style", "night-market").status, 0);
  assert.match(read("a.svg"), /#fff7f0/);
});

test("a submission with a mistake is refused with a reason", () => {
  for (const [entry, reason] of [
    [{ name: "x", inspiration: "y", recipe: { ...recipe, inkColor: "#fff7f0" } }, /contrast/],
    [{ name: "x", inspiration: "y", recipe: { ...recipe, wallColor: "red" } }, /invalid values in wallColor/],
    [{ name: "", inspiration: "y", author: "not a handle", recipe }, /"name"[\s\S]*GitHub handle/],
  ]) {
    const { status, stderr } = submit(entry);
    assert.equal(status, 1);
    assert.match(stderr, reason);
  }
});
