import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { TARGET, dataFiles, drawBundle } from "../../scripts/draw-bundle.js";

const TOOL = fileURLToPath(new URL("../../cli/index.js", import.meta.url));
const list = (tool, cwd) => spawnSync(process.execPath, [tool, "--list", "--json"], { cwd, encoding: "utf8", env: { PATH: process.env.PATH, LC_ALL: "C.UTF-8" } });

test("the skill carries the command as it is now", () => {
  assert.ok(readFileSync(TARGET, "utf8").replace(/\r\n/g, "\n") === drawBundle(), 'Run "npm run generate" after a change to core/, cli/ or the files the command reads.');
});

test("the command in the skill works on its own, away from the project", () => {
  const alone = mkdtempSync(join(tmpdir(), "dsg-skill-"));
  try {
    copyFileSync(TARGET, join(alone, "draw.mjs"));
    const copied = list(join(alone, "draw.mjs"), alone);
    assert.equal(copied.status, 0, copied.stderr);
    assert.equal(copied.stdout, list(TOOL, alone).stdout);
  } finally { rmSync(alone, { recursive: true }); }
});

test("the skill carries what npx installs, or says why it cannot", () => {
  assert.deepEqual(dataFiles(["content/styles/*/style.json", "LICENSES"]), dataFiles(["content/styles"]).filter((path) => path.endsWith("/style.json")));
  assert.throws(() => dataFiles(["content/i18n/*.json"]), /use \* only as a whole part/);
  assert.throws(() => dataFiles(["content/**/style.json"]), /use \* only as a whole part/);
  assert.throws(() => dataFiles(["content/no-such-file.json"]), /matches no file/);
});
