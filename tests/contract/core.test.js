import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { isDeepStrictEqual } from "node:util";
import { drawings } from "./drawings.js";
import { extra } from "./extra.js";
import { readLink } from "./subject.js";

const recorded = (part) => JSON.parse(readFileSync(new URL(`${part}.json`, import.meta.url), "utf8"));
const plain = (value) => JSON.parse(JSON.stringify(value));
const brief = (value) => { const text = String(JSON.stringify(value)); return text.length > 400 ? `${text.slice(0, 400)}…` : text; };
const different = (before, now) => Object.keys(before).filter((key) => !isDeepStrictEqual(before[key], now[key])).map((key) => `${key}\n    was ${brief(before[key])}\n    now ${brief(now[key])}`);
function same(found, of, advice) {
  assert.ok(!found.length, `${found.length} of ${of} differ:\n  ${found.slice(0, 12).join("\n  ")}${found.length > 12 ? "\n  …" : ""}\n${advice}`);
}

test("every style draws every template exactly as the old site did", (t) => {
  const before = recorded("drawings");
  const now = plain(drawings());
  const count = Object.values(before).reduce((n, group) => n + Object.keys(group).length, 0);
  same(Object.keys(before).flatMap((group) => different(before[group], now[group] ?? {}).map((line) => `${group} › ${line}`)), count, "Old pictures and new ones have to match until the switch.");
  t.diagnostic(`${count} drawings and texts match`);
});

test("what no recorded picture shows is the same as well", () => {
  const before = recorded("extra");
  const now = plain(extra());
  same(Object.keys(before).flatMap((part) => different(before[part], now[part] ?? []).map((line) => `${part} › ${line}`)), "the extra results", "They were recorded while the old code still gave the same results.");
});

test("links that were shared before are still read the same", (t) => {
  const before = recorded("links");
  const now = plain(Object.fromEntries(Object.keys(before).map((link) => [link, readLink(link)])));
  same(different(before, now), Object.keys(before).length, "People have saved such links, so they have to keep working.");
  t.diagnostic(`${Object.keys(before).length} links match`);
});
