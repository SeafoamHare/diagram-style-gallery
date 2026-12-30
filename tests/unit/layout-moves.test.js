import assert from "node:assert/strict";
import { test } from "node:test";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { readLayout, route } from "../../core/layout/adjust.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { recipeOf } from "../content.js";

const SOURCE = "flowchart TD\n subgraph shop [Shop]\n a[Order] --> b[Pay]\n end\n s{Paid?} -->|yes| c[Ship]\n s -->|no| shop\n c --> c\n c --> d[(Store)]\n b --> d";
const planned = (layout, source = SOURCE) => planOf(source, { looks: {}, layout }).plan;
const moved = (nodes) => planned({ dir: "TD", nodes });
const nodeOf = (plan, id) => plan.nodes.find((n) => n.id === id);
const edgeOf = (plan, from, to) => plan.edges.find((e) => e.from === from && e.to === to);
const onBorder = ([x, y], n) => {
  const inX = x >= n.x - 0.5 && x <= n.x + n.w + 0.5;
  const inY = y >= n.y - 0.5 && y <= n.y + n.h + 0.5;
  return inX && inY && (Math.abs(x - n.x) < 0.5 || Math.abs(x - n.x - n.w) < 0.5 || Math.abs(y - n.y) < 0.5 || Math.abs(y - n.y - n.h) < 0.5);
};
const isSquare = (points) => points.slice(1).every(([x, y], i) => Math.abs(x - points[i][0]) < 0.01 || Math.abs(y - points[i][1]) < 0.01);

test("only a layout that can be drawn is kept from a link or a saved diagram", () => {
  assert.deepEqual(readLayout({ dir: "LR", paper: "16:9", nodes: { a: [12.4, -3.6], b: [0, 0], c: [1, "2"], d: [1], e: [Infinity, 1], f: [99999, -99999] }, more: 1 }),
    { dir: "LR", paper: "16:9", nodes: { a: [12, -4], f: [4000, -4000] } });
  assert.deepEqual(readLayout({ dir: "TD", paper: "A0", nodes: { a: [1, 1] } }), { dir: "TD", nodes: { a: [1, 1] } });
  for (const raw of [undefined, null, [], "x", { dir: "up", nodes: { a: [1, 1] } }, { dir: "TD", nodes: {} }, { dir: "TD", nodes: { a: [0, 0] } }, { dir: "TD" }]) {
    assert.equal(readLayout(raw), undefined);
  }
  const many = Object.fromEntries(Array.from({ length: 400 }, (_, i) => [`n${i}`, [1, 1]]));
  assert.equal(Object.keys(readLayout({ dir: "TD", nodes: many }).nodes).length, 300);
});

test("a layout for another direction, another page shape or no box at all leaves the picture as it was", () => {
  const plain = planned(undefined);
  assert.deepEqual(planned({ dir: "LR", nodes: { a: [40, 0] } }), plain);
  assert.deepEqual(planned({ dir: "TD", paper: "16:9", nodes: { a: [40, 0] } }), plain);
  assert.deepEqual(moved({ gone: [40, 0] }), plain);
  const sequence = "sequenceDiagram\nA->>B: hi";
  assert.deepEqual(planned({ dir: "TD", nodes: { A: [40, 0] } }, sequence), planned(undefined, sequence));
});

test("a moved box takes its lines along, and they still leave and reach the borders at right angles", () => {
  const plain = planned(undefined);
  const plan = moved({ c: [180, 60] });
  const [was, now] = [nodeOf(plain, "c"), nodeOf(plan, "c")];
  assert.deepEqual([now.x - was.x, now.y - was.y], [180, 60]);
  for (const [from, to] of [["s", "c"], ["c", "d"]]) {
    const { points } = edgeOf(plan, from, to);
    assert.ok(isSquare(points), `${from} to ${to} is square`);
    assert.ok(onBorder(points.at(-1), nodeOf(plan, to)) || nodeOf(plan, to).shape === "store", `${from} to ${to} reaches ${to}`);
    assert.notDeepEqual(points, edgeOf(plain, from, to).points);
  }
  assert.ok(onBorder(edgeOf(plan, "c", "d").points[0], now));
  assert.deepEqual(edgeOf(plan, "a", "b").points, edgeOf(plain, "a", "b").points);
  const loop = edgeOf(plan, "c", "c");
  assert.deepEqual(loop.points, edgeOf(plain, "c", "c").points.map(([x, y]) => [x + 180, y + 60]));
  const label = edgeOf(plan, "s", "c").label;
  assert.equal(label.text, "yes");
  assert.ok(plan.width > plain.width);
});

test("a box moved out past the top or the left pushes the picture over, never off the page", () => {
  const plan = moved({ s: [-400, -300] });
  const least = (list) => Math.min(...list);
  assert.equal(least([...plan.nodes.map((n) => n.x), ...plan.clusters.map((c) => c.x)]), 36);
  assert.equal(least([...plan.nodes.map((n) => n.y), ...plan.clusters.map((c) => c.y)]), 36);
  assert.ok(plan.edges.every((e) => e.points.every(([x, y]) => x >= 36 && y >= 36)));
});

test("a zone grows to hold a box moved out of it, and a line into the zone follows its new edge", () => {
  const plain = planned(undefined);
  const plan = moved({ b: [-160, 120] });
  const [was, now] = [plain.clusters[0], plan.clusters[0]];
  const b = nodeOf(plan, "b");
  assert.ok(now.x <= b.x - 18 && now.y + now.h >= b.y + b.h + 18);
  assert.ok(now.w > was.w && now.h > was.h);
  const into = edgeOf(plan, "s", "a");
  assert.ok(onBorder(into.points.at(-1), now), "the line still ends on the zone");
});

test("a line goes straight when the two boxes face each other, and bends once when they are apart", () => {
  const box = (x, y) => ({ x, y, w: 100, h: 40, shape: "box", l: x, r: x + 100, t: y, b: y + 40, cx: x + 50, cy: y + 20 });
  assert.deepEqual(route(box(0, 0), box(20, 120), "bottom"), [[60, 40], [60, 120]]);
  assert.deepEqual(route(box(0, 0), box(300, 120), "bottom"), [[50, 40], [50, 80], [350, 80], [350, 120]]);
  assert.deepEqual(route(box(0, 0), box(300, 10), "bottom"), [[100, 25], [300, 25]]);
  assert.deepEqual(route(box(0, 200), box(0, 0), "bottom"), [[50, 200], [50, 40]]);
  assert.deepEqual(route(box(0, 0), box(200, 50), "bottom"), [[50, 40], [50, 70], [200, 70]]);
});

test("a moved box travels in a shared link, and old links are read as before", () => {
  const layout = { dir: "TD", nodes: { c: [180, 60] } };
  const recipe = recipeOf("blueprint");
  const shared = decodeRecipe(encodeRecipe({ name: "", diagram: "mine", recipe, mine: { source: SOURCE, title: "", layout } }), recipe);
  assert.deepEqual(shared.mine.layout, layout);
  const plain = decodeRecipe(encodeRecipe({ name: "", diagram: "mine", recipe, mine: { source: SOURCE, title: "" } }), recipe);
  assert.equal(plain.mine.layout, undefined);
  assert.equal(JSON.parse(Buffer.from(encodeRecipe({ name: "", diagram: "mine", recipe, mine: { source: SOURCE, title: "" } }), "base64url").toString()).length, 8);
  const svg = renderUserDiagram(recipe, "t", { plan: moved({ c: [180, 60] }), title: "" });
  assert.ok(svg.startsWith("<svg"));
});
