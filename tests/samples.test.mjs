import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import "../flow-layout.js";
import "../other-diagrams.js";
import "../samples.js";

const texts = [["everyday", globalThis.FLOW_EVERYDAY.zh, globalThis.FLOW_EVERYDAY.en], ...globalThis.FLOW_SAMPLES.map((x) => [x.id, x.zh.text, x.en.text])];

test("every template is read completely, and says the same in both languages", () => {
  const shapes = (g) => [g.nodes.map((n) => [n.shape, n.role]), g.edges.map((e) => [e.kind, Boolean(e.label || (e.lines && e.lines.length))])];
  for (const [id, zh, en] of texts) {
    const [a, b] = [zh, en].map((text) => {
      const res = globalThis.FlowLayout.parse(text);
      assert.ok(res.ok, `${id}: ${JSON.stringify(res.error)}`);
      assert.ok(res.graph.title, `${id} has a title`);
      assert.deepEqual([res.graph.skipped || 0, res.graph.ignored || 0], [0, 0], `${id}: every line is used`);
      return res.graph;
    });
    assert.deepEqual(shapes(a), shapes(b), id);
    assert.doesNotMatch(en, /[\u4e00-\u9fff]/, id);
  }
});

test("the command is installed with every file it needs", () => {
  const root = new URL("../", import.meta.url);
  const { files } = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));
  const list = readFileSync(new URL("tools/draw.mjs", root), "utf8").match(/for \(const file of (\[.*?\])\)/)[1];
  const needed = JSON.parse(list).map((name) => `${name}.js`);
  assert.ok(needed.length > 4);
  assert.deepEqual(needed.filter((f) => !files.includes(f)), []);
});

test("the link shown to AI assistants opens a diagram", async () => {
  globalThis.location = new URL("https://example.com/?lang=en");
  globalThis.window = globalThis;
  for (const file of ["i18n", "catalog", "templates", "draw", "share"]) await import(`../${file}.js`);
  const { decodeDraw } = globalThis.ShareKit;
  for (const file of ["llms.txt", "skills/styled-diagrams/SKILL.md"]) {
    const link = readFileSync(new URL(`../${file}`, import.meta.url), "utf8").match(/https:\S+#draw\/blueprint\/\S+/)[0];
    const { styleId, source } = decodeDraw(new URL(link).hash);
    const { graph } = globalThis.FlowLayout.parse(source);
    assert.deepEqual([styleId, graph.nodes.length, graph.edges.length], ["blueprint", 4, 3]);
  }
  assert.deepEqual(decodeDraw("#draw/crt/GET /a -> 200%0A"), { styleId: "crt", source: "GET /a -> 200\n" }, "slashes need no encoding");
  assert.equal(decodeDraw("#draw/crt/100%"), null);
});
