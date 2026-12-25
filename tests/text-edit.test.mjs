import test from "node:test";
import assert from "node:assert/strict";
import "../flow-layout.js";
import "../other-diagrams.js";
import "../samples.js";
import "../text-edit.js";

const { rename, addAfter } = globalThis.TextEdit;
const read = (source) => globalThis.FlowLayout.parse(source).graph;

test("every box of every template can be renamed, and nothing else changes", () => {
  for (const x of globalThis.FLOW_SAMPLES) for (const lang of ["zh", "en"]) {
    const source = x[lang].text;
    const before = read(source);
    before.nodes.forEach((n, i) => {
      if (/^__/.test(n.id)) return; // the start and end dots have no name
      const name = lang === "zh" ? "付款（現金）" : "Pay (cash)";
      const done = rename(source, n.id, name);
      assert.ok(done, `${x.id} ${lang}: ${n.id}`);
      const after = read(done.source);
      assert.equal(after.nodes[i].lines[0], name);
      assert.equal(after.nodes[i].id, done.id);
      assert.equal(after.edges.length, before.edges.length);
      assert.deepEqual(after.nodes.filter((o, k) => k !== i).map((o) => o.lines), before.nodes.filter((o, k) => k !== i).map((o) => o.lines));
    });
  }
});

test("a name is changed everywhere it is written, but not inside longer names", () => {
  assert.equal(rename("填單 -> 簽核\n簽核 -> 經理簽核\n經理簽核 -> 歸檔", "簽核", "審核").source, "填單 -> 審核\n審核 -> 經理簽核\n經理簽核 -> 歸檔");
  assert.equal(rename("flowchart LR\n A --> C[Same]\n A --> D[Same]", "D", "Other").source, "flowchart LR\n A --> C[Same]\n A --> D[Other]");
  assert.equal(rename("flowchart LR\n A --> B", "B", "New one").source, "flowchart LR\n A --> B[New one]");
});

test("a slip is mended by giving the step the name of the other one", () => {
  const done = rename("填單 -> 總經理簽核\n經理簽核 -> 歸檔", "經理簽核", "總經理簽核");
  assert.equal(done.source, "填單 -> 總經理簽核\n總經理簽核 -> 歸檔");
  assert.equal(done.id, "總經理簽核");
});

test("what would change more than the name is refused", () => {
  assert.equal(rename("填單 -> 簽核", "簽核", "甲 -> 乙"), null);
  assert.equal(rename("填單 -> 簽核", "簽核", "  "), null);
  assert.equal(rename("填單 -> 簽核", "沒有這一步", "甲"), null);
});

test("a step can be added after any box, with a name of its own", () => {
  const one = addAfter("1. 收件\n2. 審核", "審核", "新步驟");
  assert.equal(one.source, "1. 收件\n2. 審核\n審核 -> 新步驟");
  const two = addAfter(one.source, "審核", "新步驟");
  assert.equal(two.id, "新步驟 2");
  const mermaid = addAfter("flowchart LR\n A --> B[Two]", "B", "New step");
  assert.deepEqual(read(mermaid.source).edges.map((e) => `${e.from}>${e.to}`), ["A>B", `B>${mermaid.id}`]);
});
