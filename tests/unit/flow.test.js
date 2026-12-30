import test from "node:test";
import assert from "node:assert/strict";
import { arrange } from "../../core/layout/flow.js";
import { fit, layout } from "../../core/layout/index.js";
import { parse } from "../../core/parse/index.js";
import { isWholeDiagram } from "../../core/parse/source.js";
import { templates } from "../content.js";

const ok = (src) => {
  const res = parse(src);
  assert.ok(res.ok, `expected to parse: ${JSON.stringify(res.error)}\n${src}`);
  return res.graph;
};
const edgeList = (g) => g.edges.map((e) => `${e.from}>${e.to}`);
const node = (g, id) => g.nodes.find((n) => n.id === id);

test("shapes, labels and roles", () => {
  const g = ok(`flowchart LR
    U([使用者]) --> A[API Gateway<br/>TLS :443]
    A --> D[(PostgreSQL)]
    A --> Q{已登入?}
    A --> S("round")
    A --> X["quoted (with) [brackets]"]:::ext`);
  assert.equal(g.direction, "LR");
  assert.deepEqual(node(g, "A").lines, ["API Gateway", "TLS :443"]);
  assert.equal(node(g, "D").role, "store");
  assert.equal(node(g, "Q").shape, "diamond");
  assert.equal(node(g, "U").shape, "pill");
  assert.deepEqual(node(g, "X").lines, ["quoted (with) [brackets]"]);
  assert.equal(node(g, "X").role, "ext");
});

test("every link syntax", () => {
  const cases = {
    "A-->B": ["solid", "", "arrow", ""],
    "A --- B": ["solid", "", "", ""],
    "A ----> B": ["solid", "", "arrow", ""],
    "A -.-> B": ["dashed", "", "arrow", ""],
    "A -.- B": ["dashed", "", "", ""],
    "A ==> B": ["thick", "", "arrow", ""],
    "A <--> B": ["solid", "", "arrow", "arrow"],
    "A -->|yes| B": ["solid", "yes", "arrow", ""],
    'A -->|"a | b"| B': ["solid", "a | b", "arrow", ""],
    "A -- text here --> B": ["solid", "text here", "arrow", ""],
    "A--text-->B": ["solid", "text", "arrow", ""],
    "A -- text --- B": ["solid", "text", "", ""],
    "A -. async .-> B": ["dashed", "async", "arrow", ""],
    "A == big ==> B": ["thick", "big", "arrow", ""],
    "A ~~~ B": ["hidden", "", "", ""],
    "A --x B": ["solid", "", "x", ""],
    "A x-- no --x B": ["solid", "no", "x", "x"],
    "A o--o B": ["solid", "", "o", "o"],
  };
  for (const [src, [kind, label, head, tail]] of Object.entries(cases)) {
    const [e] = ok(`graph TD\n${src}`).edges;
    assert.deepEqual([e.kind, e.label, e.head, e.tail, e.from, e.to], [kind, label, head, tail, "A", "B"], src);
  }
});

test("chains, groups, semicolons, hyphenated ids, comments, fences, front matter", () => {
  assert.deepEqual(edgeList(ok("graph LR; A-->B-->C; A-->C")), ["A>B", "B>C", "A>C"]);
  assert.deepEqual(edgeList(ok("graph LR\nA & B --> C & D")), ["A>C", "A>D", "B>C", "B>D"]);
  assert.deepEqual(edgeList(ok("graph LR\norder-svc-->user.db %% note")), ["order-svc>user.db"]);
  const g = ok("```mermaid\n---\ntitle: 訂單系統\n---\nflowchart TB\n%% hi\nA-->B\n```");
  assert.equal(g.title, "訂單系統");
  assert.equal(g.direction, "TD");
});

test("subgraphs, including nested ones and edges that point at them", () => {
  const g = ok(`flowchart TD
    subgraph core [核心服務]
      A --> B
      subgraph inner
        C
      end
    end
    subgraph Data
      D[(db)]
    end
    B --> Data
    style A fill:#f00
    classDef x fill:#fff`);
  assert.deepEqual(g.clusters.map((c) => c.title), ["核心服務", "inner", "Data"]);
  assert.equal(g.clusters[1].parent, g.clusters[0].index);
  assert.equal(node(g, "C").cluster, g.clusters[1].index);
  assert.equal(g.edges[1].toGroup, g.clusters[2].index);
  assert.equal(g.edges[1].fromGroup, undefined);
  assert.equal(g.ignored, 2);
});

test("focal node: explicit role wins, otherwise the best-connected box", () => {
  const src = "flowchart LR\nA-->H\nB-->H\nH-->C";
  assert.equal(node(ok(src), "H").role, "core");
  assert.ok(!ok("flowchart LR\nA-->H\nB-->H\nH-->Q{ok?}\nQ-->C").nodes.some((n) => n.role === "core"), "a process with decisions highlights nothing by itself");
  assert.ok(!ok("flowchart LR\nA-->H\nB-->H\nH-->I\nI-->C\nI-->D").nodes.some((n) => n.role === "core"), "two equal hubs: no guess");
  const g = ok(`${src}\nclass A core`);
  assert.equal(node(g, "A").role, "core");
  assert.equal(node(g, "H").role, "service");
});

test("common class names, hexagons and cross or circle ends keep their meaning", () => {
  const g = ok(`flowchart LR
    a[(DB)] --> h{{Kafka}}
    h --x s[Stripe]
    s --o a
    h <--> s
    h --- s
    classDef external fill:#fff
    class s external
    class a fancy`);
  assert.equal(node(g, "h").shape, "hex");
  assert.equal(node(g, "s").role, "ext");
  assert.equal(node(g, "a").role, "store");
  assert.deepEqual(g.edges.map((e) => [e.tail, e.head]), [["", "arrow"], ["", "x"], ["", "o"], ["arrow", "arrow"], ["", ""]]);
  assert.equal(g.ignored, 2);
});

test("plain steps work without knowing Mermaid", () => {
  const read = (src) => {
    const g = ok(src);
    const name = (id) => node(g, id).lines.join("/");
    return g.edges.map((e) => `${name(e.from)}>${name(e.to)}${e.label ? `:${e.label}` : ""}`).join(" ") || g.nodes.map((n) => n.lines[0]).join(" ");
  };
  const chain = "下單>查庫存 查庫存>出貨";
  for (const src of [
    "下單 -> 查庫存 -> 出貨", "下單 → 查庫存 → 出貨", "下單 －－＞ 查庫存 => 出貨", "下單 > 查庫存 > 出貨",
    "下單\n查庫存\n出貨", "- 下單\n- 查庫存\n- 出貨", "1. 下單\n2. 查庫存\n3. 出貨", "下單，查庫存，出貨",
    "flowchart LR\n下單 -> 查庫存 -> 出貨", "［下單］ --> ［查庫存］ --> ［出貨］", "flowchart LR\n［下單］ --> ［查庫存］ --> ［出貨］",
  ]) assert.equal(read(src), chain, src);
  assert.equal(read("下單，查庫存，有貨就出貨，否則通知客戶"), "下單>查庫存 查庫存>有貨就出貨 查庫存>否則通知客戶");
  assert.equal(read("有貨？ -> 出貨: 有\n有貨？ -> 通知客戶：沒有"), "有貨？>出貨:有 有貨？>通知客戶:沒有");
  assert.equal(node(ok("下單 -> 有貨？"), "有貨？").shape, "diamond");
  assert.equal(read("Check stock > Ship to R&D"), "Check stock>Ship to R&D");
  assert.equal(read("hello"), "hello");
});

test("a pasted chat answer is reduced to its diagram, with the right line numbers", () => {
  const chat = (code) => `好的，這是流程圖：\n\n\`\`\`mermaid\n${code}\n\`\`\`\n\n希望有幫助！`;
  assert.deepEqual(edgeList(ok(chat("flowchart TD\nA --> B"))), ["A>B"]);
  assert.deepEqual(edgeList(ok("如下：\nflowchart LR\nA --> B")), ["A>B"]);
  assert.deepEqual(parse(chat("flowchart TD\nA[oops --> B")).error.line, 5);
  assert.equal(parse(chat("erDiagram\nA ||--o{ B : has")).error.code, "unsupported");
});

test("no text is dropped from names with brackets, and labels keep their arrows", () => {
  const g = ok("flowchart LR\n出貨(黑貓) --> B[x -> y]\ndb(Postgres) --> B");
  assert.deepEqual(g.nodes.map((n) => n.lines[0]), ["出貨(黑貓)", "x -> y", "Postgres"]);
});

test("steps with a stray bracket are blamed on the line with the bracket, not on a name with a space before it", () => {
  const blamed = (src) => { const r = parse(src); assert.equal(r.ok, false, src); return [r.error.line, r.error.code, r.error.detail]; };
  assert.deepEqual(blamed("Order -> Check stock\nCheck stock -> ["), [2, "syntax", "["]);
  assert.deepEqual(blamed("客戶下單 -> 確認庫存\n確認庫存 -> ["), [2, "syntax", "["]);
  assert.deepEqual(blamed("Order -> Check stock\nCheck stock -> Ship\nShip -> B[出貨"), [3, "syntax", "B[出貨"]);
  assert.deepEqual(blamed("Order -> Check stock\nsubgraph x"), [1, "syntax", "stock"]);
});

test("errors name the line and the reason", () => {
  const fail = (src) => { const r = parse(src); assert.equal(r.ok, false, src); return [r.error.line, r.error.code]; };
  assert.deepEqual(fail(""), [1, "empty"]);
  assert.deepEqual(fail("erDiagram\nA ||--o{ B : has"), [1, "unsupported"]);
  assert.deepEqual(fail("graph TD\nA-->B\nA-->[oops"), [3, "syntax"]);
  assert.deepEqual(fail("A[x] --> B\nB --> Check stock"), [2, "syntax"]);
  assert.deepEqual(fail("graph TD\nOrder --> Check stock\nA[x]"), [2, "syntax"]);
  assert.deepEqual(fail("graph TD\nA[no close-->B"), [2, "unclosed"]);
  assert.deepEqual(fail("graph TD\nA-->"), [2, "dangling"]);
  assert.deepEqual(fail("graph TD\nsubgraph X\nA"), [3, "noend"]);
  assert.deepEqual(fail("---\ntitle: t\n---\ngraph TD\nA[no close"), [5, "unclosed"]);
  assert.equal(fail(`graph TD\n${Array.from({ length: 90 }, (_, i) => `n${i}-->n${i + 1}`).join("\n")}`)[1], "toobig");
});

const overlap = (a, b, slack = 0) =>
  a.x < b.x + b.w - slack && b.x < a.x + a.w - slack && a.y < b.y + b.h - slack && b.y < a.y + a.h - slack;
const inside = (a, b) => a.x >= b.x - 0.01 && a.y >= b.y - 0.01 && a.x + a.w <= b.x + b.w + 0.01 && a.y + a.h <= b.y + b.h + 0.01;

function assertClean(src, what = src, g = ok(src), L = layout(g)) {
  const page = { x: 0, y: 0, w: L.width, h: L.height };
  const byId = new Map(L.nodes.map((n) => [n.id, n]));
  const within = (c, outer) => c !== null && (c === outer || within(g.clusters.find((k) => k.index === c).parent, outer));
  for (const v of [L.width, L.height]) assert.ok(Number.isFinite(v), what);

  L.nodes.forEach((a, i) => {
    assert.ok(inside(a, page), `${what}: ${a.id} leaves the page`);
    L.nodes.slice(i + 1).forEach((b) => assert.ok(!overlap(a, b), `${what}: ${a.id} overlaps ${b.id}`));
  });
  L.clusters.forEach((c, i) => {
    assert.ok(inside(c, page), `${what}: cluster ${c.title} leaves the page`);
    L.clusters.slice(i + 1).forEach((d) => {
      const [p, q] = [c, d].map((x) => g.clusters.find((k) => k.title === x.title).index);
      if (within(q, p)) assert.ok(inside(d, c), `${what}: ${d.title} sticks out of ${c.title}`);
      else assert.ok(within(p, q) || !overlap(c, d), `${what}: clusters ${c.title}/${d.title} overlap`);
    });
    const id = g.clusters.find((k) => k.title === c.title).index;
    for (const n of g.nodes) {
      const box = byId.get(n.id);
      if (within(n.cluster, id)) assert.ok(inside(box, c), `${what}: ${n.id} outside its cluster`);
      else assert.ok(!overlap(box, c), `${what}: ${n.id} intrudes into ${c.title}`);
    }
  });

  const labels = L.edges.filter((e) => e.label).map((e) => e.label);
  labels.forEach((a, i) => {
    labels.slice(i + 1).forEach((b) => assert.ok(!overlap(a, b), `${what}: labels "${a.text}" / "${b.text}" overlap`));
    L.nodes.forEach((n) => assert.ok(!overlap(a, n), `${what}: label "${a.text}" covers ${n.id}`));
  });

  for (const e of L.edges) {
    for (let i = 1; i < e.points.length; i++) {
      const [x1, y1] = e.points[i - 1];
      const [x2, y2] = e.points[i];
      assert.ok(Math.abs(x1 - x2) < 0.01 || Math.abs(y1 - y2) < 0.01, `${what}: ${e.from}>${e.to} is not orthogonal`);
      const seg = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x1 - x2), h: Math.abs(y1 - y2) };
      for (const n of L.nodes) {
        if (n.id === e.from || n.id === e.to) continue;
        assert.ok(!overlap(seg, n), `${what}: ${e.from}>${e.to} runs through ${n.id}`);
      }
    }
  }
  return L;
}

const SAMPLES = {
  order: `flowchart LR
    C([顧客 App]) -->|HTTPS| G[API Gateway]
    subgraph svc [訂單領域]
      G --> O[訂單服務<br/>order-svc]
      O --> P[付款服務]
    end
    O --> D[(PostgreSQL)]
    O -.->|事件| K[[Kafka]]
    K -.-> N[通知服務]
    N --> C`,
  decision: `flowchart TD
    A([開始]) --> B{需要核准?}
    B -->|是| C[送主管審核]
    B -->|否，自動放行| D[執行]
    C --> E{核准?}
    E -->|是| D
    E -->|否| F([結束])
    D --> F
    D --> D`,
  mesh: `flowchart TD
    A --> D & E & F
    B --> D & E & F
    C --> D & E & F
    A --> G
    F --> G`,
};

test("sample diagrams have no overlaps in any direction", () => {
  for (const [name, src] of Object.entries(SAMPLES)) {
    for (const dir of ["LR", "RL", "TD", "BT"]) assertClean(src.replace(/flowchart \w+/, `flowchart ${dir}`), `${name}/${dir}`);
  }
});

test("direction controls which way edges advance", () => {
  const at = (dir) => { const L = layout(ok(`flowchart ${dir}\nA-->B`)); return L.nodes; };
  assert.ok(at("LR")[0].x < at("LR")[1].x);
  assert.ok(at("RL")[0].x > at("RL")[1].x);
  assert.ok(at("TD")[0].y < at("TD")[1].y);
  assert.ok(at("BT")[0].y > at("BT")[1].y);
});

test("random graphs with clusters, cycles and labels stay clean", () => {
  let seed = 20261224;
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
  for (let round = 0; round < 240; round++) {
    const count = 2 + rnd(16);
    const dir = ["LR", "RL", "TD", "BT"][rnd(4)];
    const lines = [`flowchart ${dir}`];
    const shapes = [["[", "]"], ["(", ")"], ["{", "}"], ["[(", ")]"], ["([", "])"], ["{{", "}}"]];
    for (let i = 0; i < count; i++) {
      const [o, c] = shapes[rnd(shapes.length)];
      lines.push(`n${i}${o}${["服務", "Gateway", "很長很長的中文節點名稱需要自動換行才放得下", "x"][rnd(4)]} ${i}${c}`);
    }
    const groups = rnd(4);
    for (let k = 0; k < groups; k++) {
      lines.push(`subgraph g${k} [群組 ${k}]`);
      for (let i = 0; i < count; i++) if (i % 4 === k) lines.push(`n${i}`);
      lines.push("end");
    }
    for (let k = 0; k < count + rnd(count); k++) {
      lines.push(`n${rnd(count)} ${["-->", "-.->", "-->|標籤|", "-->|a longer label|", "<-->"][rnd(5)]} n${rnd(count)}`);
    }
    assertClean(lines.join("\n"), `round ${round}\n${lines.join("\n")}\n`);
  }
});

const sharedStretches = (L) => {
  const runs = L.edges.flatMap((e, i) => e.points.slice(1).map(([x2, y2], k) => ({ i, x1: e.points[k][0], y1: e.points[k][1], x2, y2 })));
  const common = (a, b, p, q) => Math.min(Math.max(a[p], a[q]), Math.max(b[p], b[q])) - Math.max(Math.min(a[p], a[q]), Math.min(b[p], b[q]));
  const together = (a, b) => (a.x1 === a.x2 && b.x1 === b.x2 && Math.abs(a.x1 - b.x1) < 3 && common(a, b, "y1", "y2") > 6)
    || (a.y1 === a.y2 && b.y1 === b.y2 && Math.abs(a.y1 - b.y1) < 3 && common(a, b, "x1", "x2") > 6);
  return runs.flatMap((a) => runs.filter((b) => a.i < b.i && together(a, b)).map((b) => `${a.i}/${b.i}`));
};

test("folded into columns or rows, a diagram stays clean and its lines never share a stretch", () => {
  let seed = 7;
  const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
  let folded = 0;
  for (let round = 0; round < 120; round++) {
    const count = 5 + rnd(14);
    const lines = [`flowchart ${["LR", "TD"][round % 2]}`];
    for (let i = 1; i < count; i++) lines.push(`n${rnd(4) ? i - 1 : rnd(i)} ${["-->", "-->|標籤|", "-.->"][rnd(3)]} n${i}[${["步驟", "很長很長的中文節點名稱需要自動換行", "Gateway"][rnd(3)]} ${i}]`);
    for (let k = rnd(4); k > 0; k--) lines.push(`n${rnd(count)} --> n${rnd(count)}`);
    if (rnd(2)) lines.push("subgraph g [群組]", "n1", "n2", "end");
    const src = lines.join("\n");
    const g = ok(src);
    const made = arrange(g);
    const cuts = made.cuttable.filter(() => rnd(3) === 0);
    folded += cuts.length ? 1 : 0;
    const L = made.emit(cuts);
    assert.deepEqual([L.width, L.height], Object.values(made.size(cuts)));
    assertClean(src, `round ${round}, cut after ${cuts}\n${src}\n`, g, L);
    if (!cuts.length) continue;
    const already = sharedStretches(made.emit());
    assert.deepEqual(sharedStretches(L).filter((pair) => !already.includes(pair)), [], `round ${round}, cut after ${cuts}\n${src}`);
  }
  assert.ok(folded > 60);
});

test("folded, a line goes out and in by the side and a dead end stays under its step", () => {
  const src = `flowchart TD
    A[Client Request] --> B{Auth & Rate Limit}
    B -->|401 / 429| C[Return Error]
    B -->|Pass| D[API Gateway]
    subgraph Core["Core Pipeline"]
      D --> E[(Redis Cache)]
      E -->|Miss| F[LLM Inference]
      F --> G[Post-process & Log]
    end
    E -->|Hit| H[Stream Response]
    G --> H`;
  const g = ok(src);
  const L = fit(g, { ratio: 16 / 9, least: 880, top: 56, directions: ["TD"] });
  assertClean(src, "folded gateway", g, L);
  const box = (id) => L.nodes.find((n) => n.id === id);
  const line = (from, to) => L.edges.find((e) => e.from === from && e.to === to);
  const near = (a, b) => Math.abs(a - b) < 1;
  const [b, c, d, e, h] = ["B", "C", "D", "E", "H"].map(box);
  const pass = line("B", "D");
  assert.ok(near(pass.points[0][0], b.x + b.w) && near(pass.points[0][1], b.y + b.h / 2), "Pass leaves by the tip of the diamond");
  assert.ok(near(pass.points.at(-1)[0], d.x) && near(pass.points.at(-1)[1], d.y + d.h / 2), "Pass comes into the side of API Gateway");
  assert.ok(pass.points.every(([, y]) => y >= d.y), "Pass never climbs above API Gateway");
  assert.ok(near(c.x + c.w / 2, b.x + b.w / 2) && c.y > b.y + b.h, "Return Error stays under the diamond");
  assert.equal(line("B", "C").points.length, 2);
  const hit = line("E", "H");
  assert.ok(near(hit.points[0][0], e.x + e.w) && near(hit.points.at(-1)[0], h.x), "Hit goes out of Redis and into Stream Response by the side");
  const frame = L.clusters[0];
  const label = pass.label;
  assert.ok(label.x + label.w + 4 < frame.x || label.y > frame.y + frame.h + 4 || label.y + label.h + 4 < frame.y, "the Pass label keeps away from the frame");
});

test("a page shape decides how a diagram runs and where it is folded", () => {
  const steps = Array.from({ length: 14 }, (_, i) => `${i + 1}. 第 ${i + 1} 件事情`).join("\n");
  const pages = [[16 / 9, 960], [210 / 297, 600], [1, 600], [9 / 16, 420]];
  for (const [ratio, least] of pages) {
    const g = ok(steps);
    const plain = Math.max(...["LR", "TD"].map((direction) => { const L = layout({ ...g, direction }); return Math.min(ratio / L.width, 1 / L.height); }));
    const L = fit(g, { ratio, least, directions: ["LR", "TD"] });
    assert.ok(L.folds > 0 && Math.min(ratio / L.width, 1 / L.height) > plain * 1.3, `${ratio}: ${L.width}×${L.height}`);
  }
  const short = fit(ok("甲 -> 乙 -> 丙"), { ratio: 16 / 9, least: 960, directions: ["LR", "TD"] });
  assert.deepEqual([short.folds, short.direction], [0, "LR"]);
});

const story = (src) => {
  const g = ok(src);
  const name = (id) => node(g, id).lines.join("/");
  return g.edges.map((e) => `${name(e.from)} -${e.label}-> ${name(e.to)}`).join(", ");
};

test("small talk around a pasted answer is left out and counted", () => {
  const answer = "好的！以下是客戶下單的流程：\n\n1. **下單**：在網站送出\n2. 確認付款\n3. 揀貨\n   - 核對品項\n   - 貼標籤\n\n希望對你有幫助！";
  assert.equal(story(answer), "下單/在網站送出 --> 確認付款, 確認付款 --> 揀貨/核對品項、貼標籤");
  assert.equal(ok(answer).skipped, 2);
  assert.equal(story("Hi 大家,\n先收到訂單，然後確認庫存，最後出貨。\n謝謝！\nAmy"), "先收到訂單 --> 確認庫存, 確認庫存 --> 出貨");
  assert.equal(ok("新人報到流程：\n1. 繳資料\n2. 開帳號").title, "新人報到流程");
  assert.equal(ok("## 部署流程\n**Step 1:** 打包\n**Step 2:** 上傳").title, "部署流程");
  assert.equal(story("flowchart TD\n A[下單] --> B[出貨]\n\n你可以貼到任何支援 Mermaid 的工具。"), "下單 --> 出貨");
});

test("every common way of numbering steps", () => {
  for (const src of ["一、甲\n二、乙", "（一）甲\n（二）乙", "① 甲\n② 乙", "第一步：甲\n第二步：乙", "- [ ] 甲\n- [x] 乙", "1、甲\n2、乙", "Step 1: 甲\nStep 2: 乙", "甲 ▶ 乙", "甲,乙"]) {
    assert.equal(story(src), "甲 --> 乙", src);
  }
  assert.equal(story("9:00 開會\n10:30 訪客"), "9:00 開會 --> 10:30 訪客");
  assert.equal(story("升級到 2.0\n營收 1,000 元"), "升級到 2.0 --> 營收 1,000 元");
});

test("a step's name and its explanation, in Chinese and in longer English words", () => {
  const boxes = (src) => ok(src).nodes.map((n) => n.lines.join("/"));
  for (const id of ["onboarding", "research"]) {
    const { zh, en } = templates.find((x) => x.id === id);
    for (const { text } of [zh, en]) {
      assert.deepEqual(boxes(text), text.split("\n").slice(1).map((l) => l.replace(/^\d+\. /, "").replace(/[:：]\s*/, "/")), id);
    }
  }
  assert.deepEqual(boxes("- Prepare the laptop and accounts：IT\n- Meet the team：manager"), ["Prepare the laptop and accounts/IT", "Meet the team/manager"]);
  assert.deepEqual(boxes("1. Pay: card\n2. Collect the goods: bring your ID\n3. Done"), ["Pay/card", "Collect the goods/bring your ID", "Done"], "most steps are enough");

  const whole = (...steps) => assert.deepEqual(boxes(steps.map((s, i) => `${i + 1}. ${s}`).join("\n")), steps);
  whole("Open the parcel", "Check these three things: size, colour and label", "Ship it");
  whole("Unpack", "Look for two problems: dents and scratches");
  whole("訂閱電子報", "Newsletter sign-up page: 填寫信箱");
  const among = (sentence) => boxes(`1. Send the offer: HR\n2. ${sentence}\n3. Sign the contract: HR`)[1];
  for (const s of ["Ask the new colleague for one of these: passport or licence", "Check the staff list: is the name there?", "Open the form at https://example.com"]) assert.equal(among(s), s);
  whole("Email the customer: ask for photos", "Study the photos closely: support", "Email the customer: send the refund");
});

test("if and otherwise become a decision with two labelled ways", () => {
  const two = "有貨？ -是-> 出貨, 有貨？ -否-> 通知客戶";
  assert.equal(story("如果有貨就出貨，否則通知客戶"), two);
  assert.equal(story("如果有貨，則出貨\n否則，就通知客戶"), two);
  assert.equal(story("有貨？\n出貨\n否則通知客戶"), two);
  assert.equal(story("如果有貨就出貨，否則通知客戶\n結案"), `${two}, 出貨 --> 結案, 通知客戶 --> 結案`);
  assert.equal(story("If paid, ship it, otherwise send a reminder"), "paid? -yes-> ship it, paid? -no-> send a reminder");
});

test("spreadsheet rows and chat tables", () => {
  assert.equal(story("步驟\t負責人\t期限\n收單\t業務\t當天\n出貨\t物流\t2 天"), "收單/業務 · 當天 --> 出貨/物流 · 2 天");
  assert.equal(story("編號\t步驟\n1\t收單\n2\t出貨"), "收單 --> 出貨");
  assert.equal(story("從\t到\t條件\n首頁\t登入\t\n登入\t後台\t成功"), "首頁 --> 登入, 登入 -成功-> 後台");
  assert.equal(story("| 步驟 | 負責人 |\n|---|---|\n| 收單 | 業務 |\n| 出貨 | 倉庫 |"), "收單/業務 --> 出貨/倉庫");
});

test("a link label between single dashes", () => {
  assert.equal(story("C -是-> D\nC -否-> E"), "C -是-> D, C -否-> E");
});

test("odd input neither throws nor hangs", () => {
  const bits = ["如果", "否則", "就", "，", "。", "\n", "\t", "|", "-", "->", "- ", "1. ", "一、", "？", "[", "]", "**", "# ", "甲", "if ", " then ", "flowchart LR\n", "```", " "];
  let seed = 7;
  const next = (n) => (seed = (seed * 48271) % 2147483647) % n;
  for (let i = 0; i < 4000; i++) {
    const src = Array.from({ length: 1 + next(30) }, () => bits[next(bits.length)]).join("");
    const res = parse(src);
    if (res.ok) layout(res.graph);
  }
  for (const bit of bits) {
    const start = performance.now();
    parse(bit.repeat(4000));
    assert.ok(performance.now() - start < 1500, `${JSON.stringify(bit)} repeated took ${Math.round(performance.now() - start)} ms`);
  }
});

test("a table with a next-step column is drawn as it says, not row by row", () => {
  const table = "步驟\t部門\t下一步\t條件\n申請\t業務\t審核\t\n審核\t主管\t付款\t核准\n審核\t主管\t申請\t退件\n付款\t財務\t\t";
  assert.equal(story(table), "申請/業務 --> 審核/主管, 審核/主管 -核准-> 付款/財務, 審核/主管 -退件-> 申請/業務");
  assert.equal(node(ok(table), "審核").shape, "diamond");
  assert.equal(story("No.\tStep\tNext\n1\tOrder\t2, 3\n2\tPack\t\n3\tBill\t"), "Order --> Pack, Order --> Bill");
});

test("who does a step stays part of its name", () => {
  assert.equal(story("業務：接單 -> 倉庫：有貨？\n倉庫：有貨？ -> 倉庫：出貨：有"), "業務：接單 --> 倉庫：有貨？, 倉庫：有貨？ -有-> 倉庫：出貨");
});

test("both sides of a decision meet again, unless one ends or goes back", () => {
  assert.equal(story("如果超過 50 萬就審查，否則直接開單\n付款"), "超過 50 萬？ -是-> 審查, 超過 50 萬？ -否-> 直接開單, 審查 --> 付款, 直接開單 --> 付款");
  assert.equal(story("如果齊全就審核，否則退回補件\n核發"), "齊全？ -是-> 審核, 齊全？ -否-> 退回補件, 審核 --> 核發");
  assert.equal(story("1. Run tests\n2. If tests fail, fix and rerun, otherwise tag\n3. Publish"), "Run tests --> tests fail?, tests fail? -yes-> fix and rerun, tests fail? -no-> tag, tag --> Publish");
});

test("nothing is invented and nothing goes missing in newer or rarer Mermaid", () => {
  const g = ok("---\ntitle: T\nconfig:\n  layout: elk\n---\nflowchart LR\naccTitle: Short\naccDescr {\n Two\n lines\n}\nA e1@--> B\ne1@{ animate: true }\nB --> C@{ shape: das, label: \"Queue\" }\nC --> u(fa:fa-user Customer)\nu --> m[\"`**Bold**\n second`\"] --> A");
  assert.deepEqual(g.nodes.map((n) => n.lines.join("/")), ["A", "B", "Queue", "Customer", "Bold/second"]);
  assert.deepEqual(edgeList(g), ["A>B", "B>C", "C>u", "u>m", "m>A"]);
  assert.deepEqual(g.alt, { title: "Short", desc: "Two lines" });
  assert.equal(node(g, "C").shape, "hex");
  const fail = (src) => { const r = parse(src); assert.equal(r.ok, false, src); return [r.error.line, r.error.code]; };
  assert.deepEqual(fail("flowchart LR\nA-->B\nend"), [3, "end"]);
  assert.deepEqual(fail("flowchart LR\nsubgraph g\na\nend\na-->g"), [5, "inside"]);
  assert.deepEqual(fail("flowchart LR\nA-->B\nthis is a typo\nB-->C"), [3, "syntax"]);
  assert.deepEqual(ok("flowchart LR\nsubgraph s1\na\nend\nsubgraph s2\na\nend\na-->b").nodes.map((n) => n.id), ["a", "b"]);
  assert.deepEqual(ok("flowchart LR\nx-->g\nsubgraph g[Later]\nend").nodes.map((n) => n.lines[0]), ["x", "Later"]);
});

test("frames inside frames, and links that stop at a frame", () => {
  const src = (dir) => `flowchart ${dir}
    cdn --> vpc
    subgraph vpc[VPC]
      web --> pay
      subgraph pci[PCI zone]
        pay --> vault
        subgraph hsm[HSM]
          key
        end
        vault --> hsm
      end
      web --> log
    end
    vpc -.->|traces| dog
    dog --> cdn`;
  for (const dir of ["LR", "TD", "RL", "BT"]) {
    const L = assertClean(src(dir));
    const frame = (title) => L.clusters.find((c) => c.title === title);
    const touches = ([x, y], f) => (Math.min(Math.abs(x - f.x), Math.abs(x - f.x - f.w)) < 0.1 && y >= f.y && y <= f.y + f.h)
      || (Math.min(Math.abs(y - f.y), Math.abs(y - f.y - f.h)) < 0.1 && x >= f.x && x <= f.x + f.w);
    const [into, , , deep] = L.edges;
    assert.ok(touches(into.points.at(-1), frame("VPC")), `${dir}: stops at the frame`);
    assert.ok(touches(L.edges.find((e) => e.label).points[0], frame("VPC")), `${dir}: leaves from the frame`);
    assert.ok(touches(L.edges.find((e) => e.from === "vault").points.at(-1), frame("HSM")), `${dir}: ${deep.from}`);
  }
});

test("unrelated parts keep the order they were written in and sit close together", () => {
  const L = assertClean("flowchart LR\nsubgraph now[Today]\na-->b-->c{ok?}\nc-->d\nc-->e-->d\nend\nsubgraph next[Tomorrow]\nf-->g-->h{ok?}\nh-->i\nh-->j-->i\nend");
  const [now, next] = L.clusters;
  assert.equal(now.title, "Today");
  assert.ok(next.y > now.y + now.h && next.y - now.y - now.h < 60);
});

test("steps pasted the way people and chat assistants write them keep their meaning", () => {
  const cases = {
    "收到訂單\n↓\n確認庫存\n⬇️\n出貨": "收到訂單 --> 確認庫存, 確認庫存 --> 出貨",
    "Tokenizer\n   ↓\nSoftmax\n   ↓\nNext token": "Tokenizer --> Softmax, Softmax --> Next token",
    "有庫存？\n↓ 是\n出貨": "有庫存？ -是-> 出貨",
    "[User]\n  |\n  v\n[Server]": "User --> Server",
    "┌───────┐\n│ User  │\n└───┬───┘\n    ▼\n┌───────┐\n│ API   │\n│ :443  │\n└───────┘": "User --> API/:443",
    "在 7 天內？\n├─ 是 → 檢查商品\n└─ 否 → 拒絕退貨\n  ↓\n結束": "在 7 天內？ -是-> 檢查商品, 在 7 天內？ -否-> 拒絕退貨, 檢查商品 --> 結束",
    "1.\t接獲客訴\n2.\t建立案件": "接獲客訴 --> 建立案件",
    "•\t收到訂單\n•\t出貨": "收到訂單 --> 出貨",
    "1. 是否在 7 天內？\n   是 → 進入步驟 2\n   否 → 拒絕退款\n2. 檢查商品": "是否在 7 天內？ -否-> 拒絕退款, 是否在 7 天內？ -是-> 檢查商品",
    "1. In stock?\n   - Yes: go to step 2\n   - No: refuse\n2. Ship it": "In stock? -No-> refuse, In stock? -Yes-> Ship it",
    "有沒有超過七天？\n有：拒絕退貨\n沒有：檢查商品\n退款": "有沒有超過七天？ -有-> 拒絕退貨, 有沒有超過七天？ -沒有-> 檢查商品, 檢查商品 --> 退款",
    "有貨？ -> 有 -> 出貨\n有貨？ -> 沒有 -> 退款": "有貨？ -有-> 出貨, 有貨？ -沒有-> 退款",
    "如果未滿7天就可以退，否則不能退\n收回商品": "未滿7天？ -是-> 可以退, 未滿7天？ -否-> 不能退, 可以退 --> 收回商品",
    "1. 申請\n2. 如果超過7天，不受理\n3. 退款": "申請 --> 超過7天？, 超過7天？ -是-> 不受理, 超過7天？ -否-> 退款",
    "如果有瑕疵，全額退款；如果沒有瑕疵，收手續費\n結案": "有瑕疵？ -是-> 全額退款, 有瑕疵？ -否-> 收手續費, 全額退款 --> 結案, 收手續費 --> 結案",
    "主管簽核 → 若核准則登錄，若不核准則退回": "主管簽核 --> 核准？, 核准？ -是-> 登錄, 核准？ -否-> 退回",
    "填寫姓名、電話、地址\n送出": "填寫姓名、電話、地址 --> 送出",
    "報名>繳費>上課": "報名 --> 繳費, 繳費 --> 上課",
    "1.填表2.簽核3.完成": "填表 --> 簽核, 簽核 --> 完成",
    "階段\t事項\n報到前\t寄通知\n報到前\t備電腦\n當天\t簽約": "寄通知/報到前 --> 備電腦/報到前, 備電腦/報到前 --> 簽約/當天",
    "1. 收件\n2. 歸檔\n\n如果你需要，我也可以幫你做成表格喔！": "收件 --> 歸檔",
    "Final artwork -> Print & ship": "Final artwork --> Print & ship",
    "Terms & conditions -> Sign": "Terms & conditions --> Sign",
    "金額>1000 -> 主管簽核": "金額>1000 --> 主管簽核",
    "校長\n 教務處\n  教學組\n 學務處": "校長 --> 教務處, 校長 --> 學務處, 教務處 --> 教學組",
  };
  for (const [src, expected] of Object.entries(cases)) assert.equal(story(src), expected, src);
  for (const src of ["水循環：\n蒸發 -> 降雨", "水循環\n1. 蒸發\n2. 降雨", "水循環\n蒸發 → 降雨"]) assert.equal(ok(src).title, "水循環", src);
  assert.deepEqual(edgeList(ok("A --> B & C")), ["A>B", "A>C"]);
});

test("what cannot be read is refused instead of drawn wrong", () => {
  const code = (src) => { const r = parse(src); assert.equal(r.ok, false, src); return r.error.code; };
  assert.equal(code("┌───┐   ┌───┐\n│ A │──▶│ B │\n└───┘   └───┘"), "boxart");
  assert.equal(code('<svg viewBox="0 0 1 1"><rect/></svg>'), "picture");
  assert.equal(code("幫我畫一個請假流程圖"), "wish");
  assert.equal(code("flowchart TD\nA[Start --> B[End]\nB --> C"), "unclosed");
  assert.equal(ok("# Doc\n```mermaid\ngraph TD\nA-->B\n```\n```mermaid\ngraph TD\nC-->D\n```").others, 1);
});

const told = (src) => ok(src).edges.map((e) => `${e.from}>${e.to}${e.label ? `:${e.label}` : ""}`).join(" ");

test("SOP tables are read whatever their columns are called", () => {
  assert.equal(told("項次\t作業內容\t權責單位\n1\t提出請購\t需求單位\n2\t審核\t主管"), "提出請購>審核");
  assert.equal(told("步驟\t承辦人\t辦理期限\n填單\t王小明\t1 天\n審核\t李經理\t2 天"), "填單>審核");
  assert.equal(told("作業流程\t權責\t相關表單\n填單\t申請人\t請購單\n審核\t主管\t請購單"), "填單>審核");
});

test("a list of remarks after the steps is not part of the process", () => {
  const g = ok("卡紙處理\n1. 關閉電源\n2. 取出卡紙\n\n注意事項：\n1. 不可用力拉扯\n2. 請聯絡廠商");
  assert.equal(g.nodes.length, 2);
  assert.equal(g.skipped, 3);
});

test("going back or on to a step works however the steps are numbered", () => {
  assert.equal(told("1. 填單\n2. 審核\n 同意：進行步驟 3\n 不同意：退回步驟 1\n3. 登錄"), "填單>審核 審核>登錄:同意 審核>填單:不同意");
  assert.equal(told("一、加溶液\n二、變色了嗎？\n  是：記錄\n  否：回到步驟一\n三、取平均"), "加溶液>變色了嗎？ 變色了嗎？>記錄:是 記錄>取平均 變色了嗎？>加溶液:否");
  assert.equal(told("(一) 收件\n(二) 審核\n 通過：到(三)\n 不通過：回到(一)\n(三) 歸檔"), "收件>審核 審核>歸檔:通過 審核>收件:不通過");
  assert.equal(told("蒸發 -> 凝結 -> 降水\n降水 -> 回到蒸發"), "蒸發>凝結 凝結>降水 降水>蒸發");
  assert.match(told("1. 填單\n2. 可以嗎？\n 可以：到步驟 3\n 不可以：回到步驟 9\n3. 結案"), /可以嗎？>回到步驟 9:不可以/);
});

test("a way back may follow what is done first", () => {
  assert.equal(told("1. 下訂單\n2. 驗收合格？\n   不合格 → 退貨，回到下訂單\n   合格 → 入庫\n3. 入庫"), "下訂單>驗收合格？ 驗收合格？>退貨，回到下訂單:不合格 驗收合格？>入庫:合格 退貨，回到下訂單>下訂單");
});

test("one step is one box however its spaces and marks are typed", () => {
  assert.equal(ok("填單 -> 超過 3 天？\n超過3天? -> 簽核：是\n超過 3 天？ -> 登記：否").nodes.length, 4);
});

test("a step renamed in one place only is pointed out", () => {
  const g = ok("填單 -> 超過 3 天？\n超過 3 天？ -> 總經理簽核：是\n超過 3 天？ -> 人資登記：否\n經理簽核 -> 人資登記");
  assert.deepEqual(g.renamed, [{ lost: "經理簽核", like: "總經理簽核" }]);
  assert.deepEqual(ok("填單 -> 審核\n審核 -> 歸檔").renamed, []);
});

test("an arrow inside one item does not break a numbered list, and a step never leads to itself", () => {
  assert.equal(told("1. 分組\n2. 選主題 → 老師同意？\n3. 找資料"), "分組>選主題 選主題>老師同意？ 老師同意？>找資料");
  assert.equal(told("1. 來信\n2. 超過三萬嗎？\n   有 → 開會\n   沒有 → 婉拒\n3. 開會\n4. 報價"), "來信>超過三萬嗎？ 超過三萬嗎？>開會:有 超過三萬嗎？>婉拒:沒有 開會>報價");
});

test("answers followed by a space, outlines and comparison tables", () => {
  assert.equal(told("會買嗎？\n會 購買\n不會 再觀望"), "會買嗎？>購買:會 會買嗎？>再觀望:不會");
  assert.equal(told("行銷\n市場\n  品牌\n  通路\n消費者\n  意識\n  價格"), "行銷>市場 行銷>消費者 市場>品牌 市場>通路 消費者>意識 消費者>價格");
  assert.equal(parse("\t植物\t動物\n細胞壁\t有\t沒有\n葉綠體\t有\t沒有").error.code, "compare");
});

test("the words of a link that stops at a frame stay on the part that is drawn", () => {
  const plan = layout(ok("flowchart TD\n subgraph W[Work]\n A --> B\n B --> C\n C --> D\n end\n B --> R{retry?}\n R -->|attempts under 3| W\n R -->|else| X"));
  const [frame] = plan.clusters;
  const { label } = plan.edges.find((e) => e.label && e.label.text === "attempts under 3");
  assert.ok(label.x + label.w / 2 < frame.x || label.x + label.w / 2 > frame.x + frame.w);
});

test("a group whose boxes belong to other groups still has something to link to", () => {
  assert.deepEqual(edgeList(ok("flowchart TD\nsubgraph one\nA\nend\nS --> B\nsubgraph S\nA\nend")), ["A>B"]);
  assert.deepEqual(edgeList(ok("flowchart TD\nsubgraph one\nS\nend\nS --> B\nsubgraph S\nS\nend")), ["S>B"]);
  const names = ["A", "B", "C", "D", "S", "T", "U"];
  for (let seed = 1; seed <= 3000; seed++) {
    let n = seed * 7919;
    const roll = (sides) => { n = (n * 48271) % 2147483647; return n % sides; };
    const lines = ["flowchart TD"];
    let depth = 0;
    for (let i = 0; i < 12; i++) {
      const what = roll(6);
      if (what === 0) { lines.push(`subgraph ${names[3 + roll(4)]}`); depth++; }
      else if (what === 1 && depth) { lines.push("end"); depth--; }
      else if (what === 2) lines.push(names[roll(7)]);
      else lines.push(`${names[roll(7)]} --> ${names[roll(7)]}`);
    }
    while (depth--) lines.push("end");
    const res = parse(lines.join("\n"));
    if (!res.ok) continue;
    const known = new Set(res.graph.nodes.map((x) => x.id));
    for (const e of res.graph.edges) assert.ok(known.has(e.from) && known.has(e.to), lines.join("\n"));
    layout(res.graph);
  }
});

test("character codes are read, and do not end a statement", () => {
  const g = ok("flowchart LR\nA -->|x &gt; 1| B\nA -- y &lt; 2 --> C[I #9829; you]\nstyle A fill:#f00; C --> D");
  assert.deepEqual(g.edges.map((e) => e.label), ["x > 1", "y < 2", ""]);
  assert.deepEqual(node(g, "C").lines, ["I ♥ you"]);
  assert.deepEqual(node(ok('flowchart LR\nA["#0; #55296; #99999999;"] --> B'), "A").lines, ["#0; #55296; #99999999;"], "what is no character stays as it is");
  assert.deepEqual(ok("Fix #12; deploy").nodes.map((x) => x.id), ["Fix #12", "deploy"]);
});

test("the words on a link from a box to itself are drawn next to it", () => {
  for (const direction of ["LR", "RL", "TD", "BT"]) {
    const plan = layout(ok(`flowchart ${direction}\nA[Send] -->|retry| A\nA -->|a much longer reason to do it again| A\nA --> B\nA --> C`));
    const labels = plan.edges.map((e) => e.label).filter(Boolean);
    assert.deepEqual(labels.map((l) => l.text), ["retry", "a much longer reason to do it again"]);
    const apart = (a, b) => a.x + a.w <= b.x || b.x + b.w <= a.x || a.y + a.h <= b.y || b.y + b.h <= a.y;
    for (const l of labels) {
      for (const other of [...plan.nodes, ...labels.filter((o) => o !== l)]) assert.ok(apart(l, other), direction);
      assert.ok(l.x >= 0 && l.y >= 0 && l.x + l.w <= plan.width && l.y + l.h <= plan.height, direction);
    }
  }
});

test("a frame is as wide as its title in every direction", () => {
  const title = "A very long name for the group that holds one box";
  for (const direction of ["LR", "RL", "TD", "BT"]) {
    const { clusters } = layout(ok(`flowchart ${direction}\nsubgraph outer\nsubgraph s ["${title}"]\nA\nend\nend\nA --> B`));
    assert.equal(clusters.length, 2);
    const [outer, inner] = clusters;
    assert.ok(inner.w > title.length * 7.4 && outer.w > inner.w, direction);
  }
});

test("a title is kept below an empty line, and a header may share its line", () => {
  assert.equal(ok("\n---\ntitle: Order system\n---\nflowchart LR\nA --> B").title, "Order system");
  assert.ok(isWholeDiagram("graph LR; A[Hello, world] --> B"));
  assert.ok(isWholeDiagram("flowchart LR %% first, the order\nA --> B"));
  assert.ok(!isWholeDiagram("flowchart, please: A then B"));
});
