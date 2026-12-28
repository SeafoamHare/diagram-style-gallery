import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { json } from "../content.js";

const errors = json("i18n/errors.json");
const CORE = new URL("../../core/", import.meta.url);
const sources = readdirSync(CORE, { recursive: true }).filter((name) => name.endsWith(".js")).map((name) => readFileSync(new URL(name, CORE), "utf8"));
const isText = (value) => typeof value === "string" && value.trim() !== "";
const slots = (text) => (text.match(/\{\d\}/g) ?? []).sort().join();

test("every reason that core/ gives for a text it cannot draw has a message, and no message is left over", () => {
  const made = sources.flatMap((source) => source.match(/new ParseError\(/g) ?? []);
  const codes = sources.flatMap((source) => [...source.matchAll(/new ParseError\([^,]+, "(\w+)"/g)].map(([, code]) => code));
  assert.equal(codes.length, made.length, "a ParseError is made without a code written out");
  assert.deepEqual([...new Set(codes)].sort(), Object.keys(errors).sort());
});

test("every message says the same in both languages", () => {
  for (const [code, { zh, en }] of Object.entries(errors)) {
    assert.ok(isText(zh) && isText(en), `${code} lacks a language`);
    assert.equal(slots(zh), slots(en), `${code} fills in different parts`);
  }
});
