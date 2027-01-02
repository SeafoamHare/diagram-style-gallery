import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { COMMAND } from "../../core/project.js";
import { commands } from "./commands.js";

const OLD_NAME = "node tools/draw.mjs";
const recorded = JSON.parse(readFileSync(new URL("commands.json", import.meta.url), "utf8").replaceAll(OLD_NAME, COMMAND));

const BUNDLED = fileURLToPath(new URL("../../skills/styled-diagrams/scripts/draw.mjs", import.meta.url));

async function matchesRecorded(t, tool) {
  const now = await commands(tool);
  for (const [key, before] of Object.entries(recorded)) {
    if (Array.isArray(before.out) && before.out.every((line) => now[key].out.includes(line))) now[key].out = before.out;
    assert.deepEqual(now[key], before, key);
  }
  t.diagnostic(`${Object.keys(recorded).length} runs match`);
}

test("the command gives the same output, files and exit codes as the old one", (t) => matchesRecorded(t, undefined));
test("the command in the skill gives them too", (t) => matchesRecorded(t, BUNDLED));
