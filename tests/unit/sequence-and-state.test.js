import assert from "node:assert/strict";
import { test } from "node:test";
import { layout } from "../../core/layout/index.js";
import { parse } from "../../core/parse/index.js";
import { declaredKind } from "../../core/parse/source.js";

const ok = (src) => {
  const r = parse(src);
  assert.ok(r.ok, `${JSON.stringify(r.error)}\n${src}`);
  return r.graph;
};
const fail = (src) => { const r = parse(src); assert.equal(r.ok, false, src); return [r.error.line, r.error.code]; };
const sequence = (body) => ok(`sequenceDiagram\n${body}`);
const names = (g) => g.nodes.map((n) => n.lines.join("/"));

test("participants, in the order Mermaid gives them", () => {
  const g = sequence(`participant B as 店家<br/>shop
    actor 顧客
    participant DB@{ "type": "database" }
    顧客->>B: 下單
    order-svc->>DB: save`);
  assert.equal(g.kind, "sequence");
  assert.deepEqual(names(g), ["店家/shop", "顧客", "DB", "order-svc"]);
  assert.deepEqual(g.nodes.map((n) => n.shape), ["box", "pill", "store", "box"]);
});

test("every arrow", () => {
  const g = sequence("A->B: 1\nA-->B: 2\nA->>B: 3\nA-->>B: 4\nA-xB: 5\nA--xB: 6\nA-)B: 7\nA--)B: 8\nA<<->>B: 9\nA<<-->>B: 10\na-xray->>b: 11");
  assert.deepEqual(g.edges.map((e) => [e.kind, e.head, e.tail]), [
    ["solid", "", ""], ["dashed", "", ""], ["solid", "arrow", ""], ["dashed", "arrow", ""], ["solid", "x", ""], ["dashed", "x", ""],
    ["solid", "open", ""], ["dashed", "open", ""], ["solid", "arrow", "arrow"], ["dashed", "arrow", "arrow"], ["solid", "arrow", ""],
  ]);
  assert.deepEqual([g.edges[10].from, g.edges[10].to], ["a-xray", "b"]);
});

test("text after the colon is left alone", () => {
  const g = sequence("A->>B: GET /a?b=1 -> 200: ok\nB-->>A: 好<br>的");
  assert.deepEqual(g.edges.map((e) => e.lines), [["GET /a?b=1 -> 200: ok"], ["好", "的"]]);
});

test("numbers, notes, titles and settings", () => {
  const g = ok(`---
title: 登入
---
sequenceDiagram
  autonumber 10 5
  A->>B: x
  Note over A,B: 說明
  autonumber off
  B->>A: y
  link A: Docs @ https://example.test`);
  assert.equal(g.title, "登入");
  assert.deepEqual(g.edges.map((e) => e.number), [10, undefined]);
  assert.equal(g.ignored, 1);
  assert.equal(sequence("title: 甲\nA->>B: x").title, "甲");
});

test("mistakes in a sequence diagram name their line", () => {
  assert.deepEqual(fail("sequenceDiagram"), [1, "empty"]);
  assert.deepEqual(fail("sequenceDiagram\nA->>B: x\nwhat is this"), [3, "syntax"]);
  assert.deepEqual(fail("sequenceDiagram\nalt ok\nA->>B: x"), [2, "noblockend"]);
  assert.deepEqual(fail("sequenceDiagram\nA->>B: x\nend"), [3, "end"]);
  assert.deepEqual(fail("sequenceDiagram\nA->>B: x\nelse no"), [3, "syntax"]);
  assert.equal(fail(`sequenceDiagram\n${Array.from({ length: 20 }, (_, i) => `a${i}->>b: x`).join("\n")}`)[1], "toobig");
});

const overlap = (a, b) => a.x < b.x + b.w - 0.5 && b.x < a.x + a.w - 0.5 && a.y < b.y + b.h - 0.5 && b.y < a.y + a.h - 0.5;
function assertClean(src) {
  const L = layout(ok(src));
  const labels = L.messages.filter((m) => m.label).map((m) => ({ ...m.label, text: m.lines.join(" ") }));
  const all = [...L.nodes, ...L.foot, ...labels, ...L.notes, ...L.blocks, ...L.bars, ...L.groups];
  for (const b of all) assert.ok(b.x >= 0 && b.y >= 0 && b.x + b.w <= L.width + 0.5 && b.y + b.h <= L.height + 0.5, `${JSON.stringify(b)} leaves the page\n${src}`);
  const solid = [...L.nodes, ...L.foot, ...labels, ...L.notes];
  solid.forEach((a, i) => solid.slice(i + 1).forEach((b) => assert.ok(!overlap(a, b), `${JSON.stringify(a)}\n${JSON.stringify(b)}\n${src}`)));
  for (const m of L.messages) assert.ok(m.points.flat().every(Number.isFinite), src);
  for (const a of L.blocks) {
    for (const b of L.blocks) {
      if (a === b || !overlap(a, b)) continue;
      const [outer, inner] = a.depth < b.depth ? [a, b] : [b, a];
      assert.ok(inner.x > outer.x && inner.x + inner.w < outer.x + outer.w && inner.y + inner.h < outer.y + outer.h, `blocks cross\n${src}`);
    }
  }
}

test("random sequence diagrams have no overlaps and nothing leaves the page", () => {
  let seed = 7;
  const rnd = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };
  const word = () => ["ok", "查詢會員資料並確認庫存數量", "POST /orders/{id}/items?expand=all", "退回", "a much longer explanation of what is being sent across here", "200 + token<br/>set-cookie"][rnd(6)];
  for (let k = 0; k < 150; k++) {
    const who = Array.from({ length: 2 + rnd(5) }, (_, i) => ["顧客", "網站", "API", "db", "寄信服務", "Payment provider"][i]);
    const pick = () => who[rnd(who.length)];
    const out = ["sequenceDiagram", ...(rnd(2) ? ["autonumber"] : []), ...(rnd(3) ? [] : [`box ${who[0]}群組`, `participant ${who[0]}`, "end"])];
    const open = [];
    for (let i = 0; i < 6 + rnd(18); i++) {
      const roll = rnd(12);
      if (roll === 0 && open.length < 3) { const kind = ["loop", "alt", "opt", "par", "rect"][rnd(5)]; open.push(kind); out.push(`${kind} ${kind === "rect" ? "rgb(1,2,3)" : word()}`); }
      else if (roll === 1 && open.length) { open.pop(); out.push("end"); }
      else if (roll === 2 && /alt|par/.test(open.at(-1))) out.push(`${open.at(-1) === "alt" ? "else" : "and"} ${word()}`);
      else if (roll === 3) out.push(`Note ${["left of", "right of", "over"][rnd(3)]} ${pick()}: ${word()}`);
      else if (roll === 4) out.push(`Note over ${pick()},${pick()}: ${word()}`);
      else out.push(`${pick()}${["->>", "-->>", "-x", "-)"][rnd(4)]}${["", "", "+", "-"][rnd(4)]}${pick()}: ${word()}`);
    }
    assertClean([...out, ...open.map(() => "end")].join("\n"));
  }
});

test("states, their descriptions, starts and ends", () => {
  const g = ok(`stateDiagram-v2
    [*] --> Still
    Still --> Moving : go
    Moving --> [*]
    Moving : 移動中
    state "等待 付款" as wait
    Still --> wait`);
  assert.equal(g.kind, "state");
  assert.deepEqual(names(g), ["開始", "Still", "移動中", "結束", "等待 付款"]);
  assert.deepEqual(g.edges.map((e) => `${e.from}>${e.to}${e.label ? `:${e.label}` : ""}`), ["__start_0>Still", "Still>Moving:go", "Moving>__end_0", "Still>wait"]);
  assert.equal(g.direction, "TD");
  assert.ok(!g.nodes.some((n) => n.role === "core"), "no state is highlighted by itself");
  assert.deepEqual(names(ok("stateDiagram\n[*] --> A")), ["Start", "A"]);
});

test("composite states, choices, forks, notes and directions", () => {
  const g = ok(`stateDiagram-v2
    direction LR
    state 審核 {
      direction TB
      [*] --> 主管
      主管 --> [*]
    }
    [*] --> 審核
    state c <<choice>>
    審核 --> c
    c --> 退回 : 不同意
    state f <<fork>>
    c --> f : 同意
    note right of 退回
      寫明原因
      三天內
    end note`);
  assert.equal(g.direction, "LR");
  assert.deepEqual(g.clusters.map((c) => c.title), ["審核"]);
  assert.deepEqual(["c", "f"].map((id) => g.nodes.find((n) => n.id === id).shape), ["diamond", "bar"]);
  assert.deepEqual(g.nodes.find((n) => n.role === "opt").lines, ["寫明原因", "三天內"]);
  assert.ok(g.edges.some((e) => e.toGroup === 0) && g.edges.some((e) => e.fromGroup === 0), "links stop at the frame");
  const L = layout(g);
  assert.ok(L.nodes.every((n) => n.x >= 0 && n.x + n.w <= L.width && n.y >= 0 && n.y + n.h <= L.height));
});

test("mistakes in a state diagram name their line", () => {
  assert.deepEqual(fail("stateDiagram-v2"), [1, "empty"]);
  assert.deepEqual(fail("stateDiagram-v2\nA --> B\nA -> -> B"), [3, "syntax"]);
  assert.deepEqual(fail("stateDiagram-v2\nstate A {\nB --> C"), [3, "noblockend"]);
  assert.deepEqual(fail("stateDiagram-v2\nA --> B\n}"), [3, "syntax"]);
});

test("both are found inside a chat answer", () => {
  const chat = (code) => `好的，如下：\n\n\`\`\`mermaid\n${code}\n\`\`\`\n\n希望有幫助！`;
  assert.equal(ok(chat("sequenceDiagram\nA->>B: 你好。")).edges.length, 1);
  assert.equal(ok(chat("stateDiagram-v2\nA --> B")).edges.length, 1);
  assert.equal(ok("sequenceDiagram\nA->>B: x\nB->>A: 你好。").edges.length, 2, "a last message that ends like a sentence stays");
  assert.deepEqual(fail(chat("sequenceDiagram\nA->>B: x\noops")), [6, "syntax"]);
});

test("participants and states may be called like a keyword", () => {
  const g = sequence("Client->>Link: open\nLink->>Client: 200\nBox->>Client: a\nTitle->>Box: b\nLoop ->> Box: c\nopt-in->>Box: d\nActor ->> Box: e");
  assert.deepEqual(g.edges.map((e) => `${e.from}>${e.to}`), ["Client>Link", "Link>Client", "Box>Client", "Title>Box", "Loop>Box", "opt-in>Box", "Actor>Box"]);
  assert.deepEqual([g.title, g.ignored], ["", 0]);
  const settings = sequence('title A->B\nlinks api-xray: {"a": "b"}\nlink A: Home @ https://example.com\nloop A->>B again\nA->>B: x\nend');
  assert.deepEqual([settings.title, settings.ignored, settings.edges.length], ["A->B", 2, 1]);

  const s = ok("stateDiagram-v2\nScale --> Done\nStyle : how it looks\nDone --> Style\nclick --> direction\nclassDef x fill:#fff\nclass Done x\nscale 350 width");
  assert.deepEqual(names(s), ["Scale", "Done", "how it looks", "click", "direction"]);
  assert.deepEqual([s.edges.length, s.ignored], [3, 3]);
});

test("a state is written the way it was typed, and close names stay apart", () => {
  const g = ok("stateDiagram-v2\n[*] --> wait-for-payment\na-b --> a_b\na_b --> a.b");
  assert.deepEqual(names(g).slice(1), ["wait-for-payment", "a-b", "a_b", "a.b"]);
  assert.ok(g.edges.every((e) => e.from !== e.to));
});

test("a description at the end is kept, and a remark after the diagram is not", () => {
  assert.deepEqual(names(ok("stateDiagram-v2\ns1 --> s2\ns2 : Is it done?")), ["s1", "Is it done?"]);
  assert.deepEqual(names(ok("stateDiagram-v2\ns1 --> s2\n\n說明：以上是流程。")), ["s1", "s2"]);
  assert.deepEqual(names(ok("flowchart LR\nA[Order] --> B\n\nA: the order arrives.\nB: it ships.")), ["Order", "B"]);
  assert.deepEqual(names(sequence("A->>B: x\nparticipant C as Who?")), ["A", "B", "Who?"]);
});

test("character codes in a message do not cut it in two", () => {
  assert.deepEqual(sequence("A->>B: I #9829; you\nB->>A: 1 &lt; 2 &amp; 3").edges.map((e) => e.lines), [["I ♥ you"], ["1 < 2 & 3"]]);
});

test("the line that names the kind of diagram is found, also below a title or in a Mermaid block", () => {
  assert.equal(declaredKind("sequenceDiagram\n  A->>B: hi"), "sequence");
  assert.equal(declaredKind("---\ntitle: 訂單狀態\n---\nstateDiagram-v2\n  [*] --> A"), "state");
  assert.equal(declaredKind("```mermaid\nflowchart LR\n  A --> B\n```"), "flow");
  assert.equal(declaredKind("graph TD\n  A --> B"), "flow");
  assert.equal(declaredKind("客戶下單 -> 有庫存？\n有庫存？ -> 出貨：有"), undefined);
  assert.equal(declaredKind("graph 的畫法：先列步驟"), undefined);
});
