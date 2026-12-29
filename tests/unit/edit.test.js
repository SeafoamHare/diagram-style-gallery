import test from "node:test";
import assert from "node:assert/strict";
import { addAfter, connect, insertAfter, relabel, removeBox, rename, unlink } from "../../core/edit.js";
import { parse } from "../../core/parse/index.js";
import { templates } from "../content.js";

const read = (source) => parse(source).graph;

test("every box of every template can be renamed, and nothing else changes", () => {
  for (const x of templates) for (const lang of ["zh", "en"]) {
    const source = x[lang].text;
    const before = read(source);
    before.nodes.forEach((n, i) => {
      if (/^__/.test(n.id)) return;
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
  assert.equal(done.merged, true);
  assert.equal(rename("填單 -> 簽核", "簽核", "審核").merged, undefined);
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

test("a branch can carry words on its line", () => {
  const done = addAfter("有貨？ -> 出貨：有", "有貨？", "補貨", "沒有");
  assert.equal(done.source, "有貨？ -> 出貨：有\n有貨？ -> 補貨：沒有");
  const mermaid = addAfter("flowchart LR\n A{Ok?} -->|yes| B", "A", "Wait", "no");
  assert.deepEqual(read(mermaid.source).edges.map((e) => e.label), ["yes", "no"]);
});

const flows = (source) => read(source).edges.map((e) => `${e.from}>${e.to}${e.label ? `:${e.label}` : ""}`);

test("a step is put between a box and the one after it", () => {
  assert.equal(insertAfter("Order -> Pack -> Ship", "Pack", "Label").source, "Order -> Pack -> Label -> Ship");
  assert.equal(insertAfter("1. 收件\n2. 審核\n3. 歸檔", "審核", "簽核").source, "1. 收件\n2. 審核\n3. 簽核\n4. 歸檔");
  const mermaid = insertAfter("flowchart LR\n  A -->|go| B", "A", "Mid");
  assert.deepEqual(flows(mermaid.source), [`A>${mermaid.id}:go`, `${mermaid.id}>B`]);
  assert.equal(insertAfter("Ship", "Ship", "Close").id, "Close");
  assert.equal(insertAfter("有貨？ -> 出貨：有\n有貨？ -> 通知：沒有", "有貨？", "甲"), null);
});

test("every box with one line out of every template can have a step put after it", () => {
  for (const x of templates) for (const lang of ["zh", "en"]) {
    const source = x[lang].text;
    const before = read(source);
    if (before.kind) continue;
    for (const n of before.nodes) {
      const out = before.edges.filter((e) => e.from === n.id);
      if (out.length !== 1) continue;
      const done = insertAfter(source, n.id, "NEW");
      assert.ok(done, `${x.id} ${lang}: ${n.id}`);
      const after = read(done.source);
      assert.equal(after.nodes.length, before.nodes.length + 1);
      assert.ok(after.edges.some((e) => e.from === n.id && e.to === done.id));
      assert.ok(after.edges.some((e) => e.from === done.id && e.to === out[0].to));
      assert.ok(!after.edges.some((e) => e.from === n.id && e.to === out[0].to));
    }
  }
});

test("a box can be taken out, and the steps on either side are joined", () => {
  assert.equal(removeBox("Order -> Pack -> Ship", "Pack").source, "Order -> Ship");
  assert.equal(removeBox("1. Order\n2. Pack\n3. Ship\n4. Close", "Pack").source, "1. Order\n2. Ship\n3. Close");
  assert.equal(removeBox("flowchart LR\n  A[Login] --> B[Check]\n  B --> C[Home]", "B").source, "flowchart LR\n  A[Login] --> C[Home]");
  assert.equal(removeBox("flowchart LR\n  A & B --> C", "B").source, "flowchart LR\n  A --> C");
  assert.equal(removeBox("Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no", "Ship it").source,
    "Customer orders -> In stock?\nIn stock? -> Tell the customer: no");
  assert.deepEqual(flows(removeBox("stateDiagram-v2\n  [*] --> Draft\n  Draft --> Review\n  Review --> Done", "Review").source), ["__start_0>Draft", "Draft>Done"]);
  assert.equal(removeBox("stateDiagram-v2\n  [*] --> Draft", "__start_0"), null);
  assert.equal(removeBox("sequenceDiagram\n  A->>B: hi", "A"), null);
});

test("what is left after taking a box out of a template is the same diagram without it", () => {
  for (const x of templates) for (const lang of ["zh", "en"]) {
    const source = x[lang].text;
    const before = read(source);
    for (const n of before.nodes) {
      const done = removeBox(source, n.id);
      if (!done) continue;
      const after = read(done.source);
      const names = (nodes) => nodes.map((o) => o.lines.join("\n")).sort();
      assert.deepEqual(names(after.nodes), names(before.nodes.filter((o) => o.id !== n.id)), `${x.id} ${lang}: ${n.id}`);
      assert.ok(!after.edges.some((e) => e.from === n.id || e.to === n.id));
    }
  }
});

test("the words on a line can be written, changed and taken away", () => {
  const sample = "Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no";
  assert.equal(relabel(sample, 1, "Yes!").source, "Customer orders -> In stock?\nIn stock? -> Ship it: Yes!\nIn stock? -> Tell the customer: no");
  assert.equal(relabel(sample, 0, "online").source.split("\n")[0], "Customer orders -> In stock?: online");
  assert.equal(relabel(sample, 2, "").source.split("\n")[2], "In stock? -> Tell the customer");
  assert.equal(relabel("Order -> Pack -> Ship -> Close", 1, "fast").source, "Order -> Pack -> Ship: fast\nShip -> Close");
  assert.equal(relabel("flowchart LR\n  B -->|yes| C", 0, "ok").source, "flowchart LR\n  B -->|ok| C");
  assert.equal(relabel("flowchart LR\n  A -- maybe --> B", 0, "sure").source, "flowchart LR\n  A -->|sure| B");
  assert.equal(relabel("flowchart LR\n  A --> B --> C", 1, "then").source, "flowchart LR\n  A --> B -->|then| C");
  assert.equal(relabel("stateDiagram-v2\n  Draft --> Review : submit", 0, "send").source, "stateDiagram-v2\n  Draft --> Review : send");
});

test("a line can be taken away, and two boxes can be joined by a new one", () => {
  assert.deepEqual(flows(unlink("flowchart LR\n  A --> B\n  B --> C\n  A --> C", 2).source), ["A>B", "B>C"]);
  assert.deepEqual(flows(unlink("Order -> Pack -> Ship\nShip -> Order", 2).source), ["Order>Pack", "Pack>Ship"]);
  assert.equal(connect("A -> B\nB -> C", "C", "A", "again").source, "A -> B\nB -> C\nC -> A: again");
  assert.equal(connect("flowchart LR\n  A --> B", "B", "A").source, "flowchart LR\n  A --> B\n  B --> A");
  assert.equal(connect("flowchart LR\n  A --> B", "B", "B"), null);
});
