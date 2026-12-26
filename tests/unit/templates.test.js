import assert from "node:assert/strict";
import { test } from "node:test";
import { parse } from "../../core/parse/index.js";
import { asText, example, templates } from "../content.js";

const texts = [
  ["everyday", asText(example.zh), asText(example.en)],
  ...templates.map((x) => [x.id, x.zh.text, x.en.text]),
  ...templates.map(({ id, zh, en }) => [`${id} (variant)`, zh.variant.text, en.variant.text]),
];

test("every template is read completely, and says the same in both languages", () => {
  const shapes = (g) => [g.nodes.map((n) => [n.shape, n.role]), g.edges.map((e) => [e.kind, Boolean(e.label || (e.lines && e.lines.length))])];
  for (const [id, zh, en] of texts) {
    const [a, b] = [zh, en].map((text) => {
      const res = parse(text);
      assert.ok(res.ok, `${id}: ${JSON.stringify(res.error)}`);
      assert.ok(res.graph.title, `${id} has a title`);
      assert.deepEqual([res.graph.skipped || 0, res.graph.ignored || 0], [0, 0], `${id}: every line is used`);
      return res.graph;
    });
    assert.deepEqual(shapes(a), shapes(b), id);
    assert.doesNotMatch(en, /[\u4e00-\u9fff]/, id);
  }
});

test("every template has a page of its own in both languages, with nothing left in Chinese", () => {
  const titles = new Set();
  for (const { id, zh, en } of templates) {
    assert.equal(zh.page.decide.length, en.page.decide.length, id);
    assert.doesNotMatch(JSON.stringify(en), /[\u4e00-\u9fff]/, id);
    for (const { page } of [zh, en]) titles.add(page.title).add(page.lead);
  }
  assert.equal(titles.size, 4 * templates.length, "search results tell the pages apart");
});
