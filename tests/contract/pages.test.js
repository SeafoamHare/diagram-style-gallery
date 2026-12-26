import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { SITE } from "../../core/project.js";
import { describe, filesIn } from "./pages.js";

const DIST = fileURLToPath(new URL("../../site/dist", import.meta.url));
const SKILL = "skills/styled-diagrams/SKILL.md";
const recorded = JSON.parse(readFileSync(new URL("addresses.json", import.meta.url), "utf8"));
const OWN = /^_astro\//;
const wholeLinks = (seen, path) => (seen.spec ? { ...seen, spec: new URL(seen.spec, `${SITE}${path}`).href } : seen);

test("every address of the old site is there and holds the same", (t) => {
  assert.ok(existsSync(DIST), 'Run "npm --prefix site run build" first.');
  assert.deepEqual(filesIn(DIST).filter((path) => !OWN.test(path)), Object.keys(recorded).sort(), "the addresses");
  for (const [path, before] of Object.entries(recorded)) assert.deepEqual(wholeLinks(describe(DIST, path), path), wholeLinks(before, path), path);
  t.diagnostic(`${Object.keys(recorded).length} addresses match`);
});

test("the skill that agents install is the one on the site", () => {
  const now = readFileSync(`${DIST}/${SKILL}`, "utf8");
  const kept = readFileSync(new URL(`../../${SKILL}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
  assert.ok(now === kept, `Run "cp site/dist/${SKILL} ${SKILL}" after the build.`);
});
