import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { recipeOf } from "../content.js";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const copy = mkdtempSync(join(tmpdir(), "dsg-submitted-"));
after(() => rmSync(copy, { recursive: true }));
for (const path of ["package.json", "config.json", "core", "cli", "content"]) cpSync(join(ROOT, path), join(copy, path), { recursive: true, filter: (from) => basename(from) !== "specimens" });
const run = (...args) => spawnSync(process.execPath, [join(copy, "cli/index.js"), ...args], { encoding: "utf8", env: { PATH: process.env.PATH, LC_ALL: "C" } });

test("the command draws in a style that someone submitted", () => {
  const recipe = { ...recipeOf("matcha"), wallColor: "#fff7f0", eyebrowTag: "NIGHT MARKET" };
  writeFileSync(join(copy, "content/community/night-market.json"), JSON.stringify({ name: "夜市 <1981>", inspiration: "夜市招牌", author: "octocat", recipe }));
  assert.match(run("--list").stdout, /night-market\s+light\s+夜市 <1981> \(@octocat\)/);
  writeFileSync(join(copy, "a.mmd"), "flowchart LR\na-->b");
  const drawn = run(join(copy, "a.mmd"), "--style", "night-market");
  assert.equal(drawn.status, 0, drawn.stderr);
  assert.match(readFileSync(join(copy, "a.svg"), "utf8"), /#fff7f0/);
});
