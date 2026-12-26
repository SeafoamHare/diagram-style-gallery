import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { describe, filesIn } from "./pages.js";

const DIST = fileURLToPath(new URL("../../site/dist", import.meta.url));
const recorded = JSON.parse(readFileSync(new URL("addresses.json", import.meta.url), "utf8"));
const OWN = /^_astro\//;

test("every page that is built so far is the same as on the old site", (t) => {
  assert.ok(existsSync(DIST), 'Run "npm --prefix site run build" first.');
  const built = filesIn(DIST).filter((path) => !OWN.test(path));
  assert.deepEqual(built.filter((path) => !Object.hasOwn(recorded, path)), [], "addresses the old site did not have");
  for (const path of built) assert.deepEqual(describe(DIST, path), recorded[path], path);
  t.diagnostic(`${built.length} of ${Object.keys(recorded).length} addresses are built`);
});
