import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { addresses, commands, drawings, links } from "./contract/collect.mjs";

const recorded = (part) => JSON.parse(readFileSync(new URL(`contract/${part}.json`, import.meta.url), "utf8"));
const plain = (value) => JSON.parse(JSON.stringify(value ?? null));
const brief = (value) => { const text = JSON.stringify(value); return text.length > 400 ? `${text.slice(0, 400)}…` : text; };

function differences(before, now, path = "") {
  if (isDeepStrictEqual(before, now)) return [];
  const both = [before, now].every((v) => v && typeof v === "object" && !Array.isArray(v));
  if (!both) return [`${path}\n    was ${brief(before)}\n    now ${brief(now)}`];
  return Object.keys(before).flatMap((key) => differences(before[key], now[key], path ? `${path} › ${key}` : key));
}
function unchanged(part, now, advice = `If the change is meant, run "node tests/contract/record.mjs ${part}" and say so in the PR.`) {
  const found = differences(recorded(part), plain(now));
  const shown = found.slice(0, 12).join("\n  ");
  assert.ok(!found.length, `${found.length} differ from tests/contract/${part}.json:\n  ${shown}${found.length > 12 ? "\n  …" : ""}\n${advice}`);
}
const keepOld = (before, now) => (before.every((x) => now.includes(x)) ? before : now);

test("every style draws every template exactly as recorded", () => unchanged("drawings", drawings()));

test("every published address keeps its content", () => {
  const now = addresses();
  now["sitemap.xml"] = keepOld(recorded("addresses")["sitemap.xml"], now["sitemap.xml"]);
  unchanged("addresses", now);
});

test("links that were shared before are still read the same", () => {
  unchanged("links", links(Object.keys(recorded("links"))), "People have saved such links, so they have to keep working.");
});

test("the command gives the same output, files and exit codes", async () => {
  const now = await commands();
  for (const [key, before] of Object.entries(recorded("commands"))) if (Array.isArray(before.out)) now[key].out = keepOld(before.out, now[key].out);
  unchanged("commands", now);
});
