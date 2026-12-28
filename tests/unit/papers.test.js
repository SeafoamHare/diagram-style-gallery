import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { decodeDraw } from "../../core/link.js";
import { TARGET, paperData, paperFile } from "../../scripts/paper-data.js";

const { media, papers } = paperFile();
const isText = (value) => typeof value === "string" && value.trim() !== "";
const slots = (text) => text.match(/\{\d\}/g) ?? [];

test("core/ lays out pages in the shapes of content/papers.json", () => {
  assert.ok(readFileSync(TARGET, "utf8").replace(/\r\n/g, "\n") === paperData(), 'Run "npm run generate" after a change to content/papers.json.');
});

test("a link can name every page shape", () => {
  for (const { id } of papers) assert.equal(decodeDraw(`#draw/blueprint@${id}/A%20-%3E%20B`).paper, id, id);
});

test("every page shape has a size and a name in both languages", () => {
  assert.equal(new Set(papers.map(({ id }) => id)).size, papers.length, "an id is used twice");
  for (const { id, ratio, least, name } of papers) {
    assert.ok(ratio.length === 2 && ratio.every((side) => side > 0), `${id} has no ratio of two sides`);
    assert.ok(least > 0, `${id} has no least width`);
    assert.ok(isText(name.zh) && isText(name.en), `${id} lacks a name`);
  }
});

test("a page that is printed warns in both languages when the words get too small", () => {
  const printed = papers.filter(({ print }) => print);
  assert.deepEqual([...new Set(printed.map(({ print }) => print.medium))].sort(), Object.keys(media).sort(), "a medium is unused or missing");
  for (const { id, print } of printed) assert.ok(print.width > 0, `${id} has no width`);
  for (const [medium, { smallest, warning }] of Object.entries(media)) {
    assert.ok(smallest > 0, `${medium} has no smallest size`);
    for (const lang of ["zh", "en"]) assert.ok(isText(warning[lang]) && slots(warning[lang]).join() === "{0}", `${medium} › ${lang} does not say the size`);
  }
});
