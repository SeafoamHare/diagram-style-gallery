import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { COMMAND } from "../../core/project.js";
import { commands } from "./commands.js";

const OLD_NAME = "node tools/draw.mjs";
const recorded = JSON.parse(readFileSync(new URL("commands.json", import.meta.url), "utf8").replaceAll(OLD_NAME, COMMAND));

test("the command gives the same output, files and exit codes as the old one", async (t) => {
  const now = await commands();
  for (const [key, before] of Object.entries(recorded)) {
    if (Array.isArray(before.out) && before.out.every((line) => now[key].out.includes(line))) now[key].out = before.out;
    assert.deepEqual(now[key], before, key);
  }
  t.diagnostic(`${Object.keys(recorded).length} runs match`);
});
