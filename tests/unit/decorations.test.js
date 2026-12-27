import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { test } from "node:test";
import { inkOf } from "../../core/draw/connector.js";
import { DECORATIONS, decorationIcon, decorationsOn, readDecorations } from "../../core/draw/decorations.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { LINE } from "../../core/text.js";
import { recipeOf, templates } from "../content.js";
import { tangles } from "../contract/extra.js";

const LINES = optionsOf("lineStyle");
const BLUEPRINT = recipeOf("blueprint");
const LONDON = recipeOf("london");
const SHAPES = "flowchart LR\n p([pill]) --> b[box]\n b --> d{ok?}\n d --> s[(store)]\n d --> h{{hex}}\n h --> r(round)";
const planned = (text, options) => planOf(text, options).plan;
const placedOn = (recipe, plan) => Object.fromEntries(decorationsOn(recipe, plan).map(({ node, kind }) => [node.id, kind]));
const meets = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

test("every decoration goes on every shape of box", () => {
  for (const kind of DECORATIONS) {
    const decorations = Object.fromEntries(["p", "b", "d", "s", "h", "r"].map((id) => [id, kind]));
    for (const dir of ["LR", "TD"]) assert.deepEqual(placedOn(BLUEPRINT, planned(SHAPES.replace("LR", dir), { decorations })), decorations, `${kind} ${dir}`);
  }
  assert.deepEqual(optionsOf("decoration").filter((id) => id !== "none").sort(), [...DECORATIONS].sort());
});

test("a decoration on a diamond stays clear of the words inside it", () => {
  for (const words of ["ok?", "a question long enough to be written on four or even five lines of the diamond?"]) for (const kind of ["bowler", "flower-hat"]) {
    const plan = planned(`flowchart TD\n a{"${words}"}\n b[b]\n a --> b`, { decorations: { a: kind } });
    const [{ node, ...hat }] = decorationsOn(BLUEPRINT, plan);
    const wordsTop = node.y + (node.h - node.titleLines.length * LINE.title) / 2;
    const brim = hat.y + 18 * Math.sin((Math.abs(hat.lean) * Math.PI) / 180);
    assert.ok(brim <= wordsTop + 0.1, `${kind} on ${node.titleLines.length} lines: ${brim} ${wordsTop}`);
  }
});

test("only the chosen boxes are decorated, inside a group as well", () => {
  const text = "flowchart TD\n subgraph shop\n s([start]) --> a[one]:::core\n end\n a --> e([end])";
  assert.deepEqual(placedOn(LONDON, planned(text, { decorations: { a: "stamp" } })), { a: "stamp" });
  assert.deepEqual(placedOn(LONDON, planned(text, { decorations: {} })), {});
  assert.deepEqual(placedOn(LONDON, planned(text, { decorations: { gone: "bus", constructor: "bus" } })), {});
  assert.deepEqual(placedOn(BLUEPRINT, planned("one\ntwo", { decorations: { constructor: "bus" } })), {});
  assert.deepEqual(placedOn(BLUEPRINT, planned("constructor\n__proto__", { decorations: JSON.parse('{"__proto__":"bus","constructor":"ticket"}') })), JSON.parse('{"constructor":"ticket","__proto__":"bus"}'));
  assert.deepEqual(placedOn(BLUEPRINT, planned("sequenceDiagram\n participant A\n participant B\n A->>B: hi", { decorations: { A: "bus", B: "bowler" } })), { A: "bus", B: "bowler" });
});

test("no decoration touches a connector, a label, a name, another box or another decoration", () => {
  let [seen, wanted] = [0, 0];
  const texts = [SHAPES, ...templates.flatMap((x) => [x.zh.text, x.en.variant.text]), ...tangles];
  texts.forEach((text, i) => {
    const first = planned(text);
    const decorations = Object.fromEntries(first.nodes.map((n, k) => [n.id, DECORATIONS[(i + k) % DECORATIONS.length]]));
    const recipe = { ...LONDON, lineStyle: LINES[i % LINES.length], strokeWeight: [1, 4][i % 2] };
    const plan = planned(text, { decorations });
    const links = [...(plan.edges || []), ...(plan.messages || [])];
    const drawn = decorationsOn(recipe, plan);
    wanted += plan.nodes.length;
    for (const { box, node } of drawn) {
      seen++;
      assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.w <= plan.width && box.y + box.h <= plan.height, text);
      for (const ink of links.flatMap((e) => [...inkOf(recipe, e), ...(e.label ? [e.label] : [])])) assert.ok(!meets(box, ink), text);
      for (const o of [...plan.nodes.filter((n) => n !== node), ...drawn.filter((d) => d.node !== node).map((d) => d.box), ...(plan.notes || []), ...(plan.blocks || [])]) assert.ok(!meets(box, o), text);
      for (const g of [...(plan.clusters || []), ...(plan.groups || [])]) {
        const isInside = box.x >= g.x && box.y >= g.y && box.x + box.w <= g.x + g.w && box.y + box.h <= g.y + g.h;
        assert.ok(isInside || !meets(box, g), text);
      }
    }
    assert.doesNotMatch(renderUserDiagram(recipe, "t", { plan, title: "" }), /NaN|undefined/);
  });
  assert.ok(seen > wanted * 0.8, `${seen} of ${wanted}`);
});

test("choosing what a style already shows leaves the picture as it was", () => {
  for (const recipe of [LONDON, recipeOf("tokyo")]) for (const { zh } of templates) {
    const plan = planned(zh.text);
    const chosen = planned(zh.text, { decorations: placedOn(recipe, plan) });
    assert.equal(renderUserDiagram(recipe, "t", { plan: chosen, title: "" }), renderUserDiagram(recipe, "t", { plan, title: "" }));
  }
});

test("decorations travel in a link, and links without them stay as they were", () => {
  const mine = { source: "one -> two", title: "" };
  const code = (more) => encodeRecipe({ name: "", diagram: "mine", recipe: BLUEPRINT, mine: { ...mine, ...more } });
  const read = (text) => decodeRecipe(text, {}).mine;
  assert.deepEqual(read(code({ decorations: { two: "bus" } })), { ...mine, decorations: { two: "bus" } });
  assert.deepEqual(read(code({ decorations: {}, paper: "a4" })), { ...mine, paper: "a4", decorations: {} });
  assert.deepEqual(read(code({})), mine);
  const length = (text) => JSON.parse(Buffer.from(text, "base64url").toString()).length;
  assert.deepEqual([length(code({})), length(code({ paper: "a4" })), length(code({ decorations: {} }))], [8, 9, 10]);
  assert.deepEqual(readDecorations({ one: "bus", two: "dragon", three: 4 }), { one: "bus" });
  for (const bad of [undefined, null, "bus", ["bus"], 3]) assert.equal(readDecorations(bad), undefined);
});

test("every decoration has a small picture for its button", () => {
  for (const kind of DECORATIONS) assert.match(decorationIcon(LONDON, kind), /^<svg viewBox="[\d. -]+" aria-hidden="true"><g/);
});
