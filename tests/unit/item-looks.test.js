import assert from "node:assert/strict";
import { test } from "node:test";
import { KIND_OF_ROLE, boxLook } from "../../core/draw/box-look.js";
import { contrastRatio } from "../../core/draw/colour.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { FILLS, boxRecipe, readLooks, zoneRecipe } from "../../core/draw/looks.js";
import { MATERIALS } from "../../core/style/generated.js";
import { TINT, isGround } from "../../core/draw/material.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { recipeOf } from "../content.js";

const SOURCE = "flowchart LR\n subgraph shop [Shop]\n a[Order] --> b[Pay]\n end\n subgraph back [Back]\n c[(Store)]\n end\n b --> c\n a --> d[Ship]";
const draw = (recipe, looks, source = SOURCE) => renderUserDiagram(recipe, "t", { plan: planOf(source, { looks }).plan, title: "Order", marksItems: true });
const boxIn = (svg, id) => svg.match(new RegExp(`<g data-layer="nodes" data-node="${id}"[\\s\\S]*?(?=<g data-layer="nodes"|$)`))[0];
const zoneIn = (svg, id) => svg.match(new RegExp(`<g data-zone="${id}">[\\s\\S]*?(?=<g data-zone|<path|<g data-layer="nodes")`))[0];
const unwrapped = (svg) => svg.replace(/<g data-zone="[^"]*">([\s\S]*?)<\/g>(?=<g data-zone|<path|<g |\s)/g, "$1")
  .replace(/<path data-edge="\d+" [^>]*stroke="transparent"[^>]*\/>/g, "").replace(/ data-edge="\d+"/g, "");
const STYLES = ["concrete-fluted", "matcha", "blueprint", "crt"].map(recipeOf);
const ZONE_FILLS = [TINT, ...FILLS];
const ZONE_EDGES = ["none", ...optionsOf("glassType").filter((id) => isGround({ glassType: id }))];

test("only the parts of a look that make sense are kept", () => {
  const read = readLooks({
    a: { fill: "solid", edge: "sketchy", fillColour: "#ABCDEF", edgeColour: "red", more: 1 },
    shop: { fill: TINT, edge: "palace-wall" },
    b: { fill: "nothing", edge: 3 },
    c: "solid",
    [`${"x".repeat(1001)}`]: { fill: "solid" },
  });
  assert.deepEqual(read, { a: { fill: "solid", edge: "sketchy", fillColour: "#abcdef" }, shop: { fill: TINT, edge: "palace-wall" } });
  for (const raw of [undefined, null, [], "x", 5]) assert.equal(readLooks(raw), undefined);
});

test("without looks the picture is drawn as before, and zones and lines are only marked on the live preview", () => {
  for (const recipe of STYLES) {
    const plain = renderUserDiagram(recipe, "t", { plan: planOf(SOURCE).plan, title: "Order" });
    assert.ok(!plain.includes("data-zone") && !plain.includes("data-edge"));
    assert.ok(draw(recipe, {}).includes('data-edge="2"'));
    assert.equal(unwrapped(draw(recipe, {})), plain);
    assert.equal(renderUserDiagram(recipe, "t", { plan: planOf(SOURCE, { looks: {} }).plan, title: "Order" }), plain);
    assert.equal(planOf(SOURCE).plan.clusters.some((c) => "id" in c), false);
  }
});

test("a look changes its own box and nothing else", () => {
  for (const recipe of STYLES) {
    const plain = draw(recipe, {});
    const looked = draw(recipe, { b: { fill: "solid", edge: "sketchy", fillColour: "#1f4e79", edgeColour: "#e0a030" } });
    assert.notEqual(boxIn(looked, "b"), boxIn(plain, "b"));
    for (const id of ["a", "c", "d"]) assert.equal(boxIn(looked, id), boxIn(plain, id), id);
    assert.ok(boxIn(looked, "b").includes('stroke="#e0a030"'));
    assert.ok(looked.includes('id="t-hatch"'));
  }
});

test("a look changes its own zone and nothing else, with patterns of its own", () => {
  for (const recipe of STYLES) {
    const plain = draw(recipe, {});
    const looked = draw(recipe, { back: { fill: "fluted", edge: "market", fillColour: "#88aabb" } });
    assert.equal(zoneIn(looked, "shop"), zoneIn(plain, "shop"));
    assert.ok(zoneIn(looked, "back").includes("url(#t-z1-glass-fill)"), recipe.glassType);
    assert.ok(looked.includes('id="t-z1-glass-fill"'));
    assert.ok(looked.includes("<path") && looked.length > plain.length);
  }
});

test("a zone takes the colours of the glass or edge chosen for it, unless its own colours are picked", () => {
  const r = recipeOf("blueprint");
  const garden = MATERIALS.glassType.garden.look;
  assert.equal(zoneRecipe(r, { edge: "garden" }).glassBorderColor, garden.glassBorderColor);
  assert.equal(zoneRecipe(r, { edge: "garden", edgeColour: "#123456" }).glassBorderColor, "#123456");
  assert.equal(zoneRecipe(r, { fill: TINT, edge: "garden" }).glassColor, garden.glassColor);
  assert.equal(zoneRecipe(r, { fill: TINT, edge: "garden", fillColour: "#fafafa" }).glassColor, "#fafafa");
  assert.equal(zoneRecipe(r, {}).glassColor, r.glassColor);
});

test("every fill goes with every edge, on boxes and zones, and the words stay readable", () => {
  for (const recipe of STYLES) {
    for (const fill of [...FILLS, "flat", "solid"]) for (const edge of optionsOf("nodeStyle")) {
      const looks = { a: { fill, edge }, b: { fill, edge, fillColour: "#141517" }, d: { fill, edge, fillColour: "#fde2e4" } };
      const svg = draw(recipe, looks, "a --> b\nb --> d");
      assert.ok(!/undefined|NaN/.test(svg), `${fill} ${edge}`);
      const roles = Object.fromEntries(planOf("a --> b\nb --> d").plan.nodes.map((n) => [n.id, n.role]));
      for (const id of ["a", "b", "d"]) {
        const ink = boxIn(svg, id).match(/<text[^>]* fill="(#[\da-f]{6})"/)[1];
        const { recipe: own, paint } = boxRecipe(recipe, looks[id]);
        const look = boxLook(own, KIND_OF_ROLE[roles[id]], { p: "t", paint });
        assert.ok(contrastRatio(ink, /^#/.test(look.fill) ? look.fill : look.face) >= 4.5, `${fill} ${edge} ${id}`);
      }
    }
    for (const fill of ZONE_FILLS) for (const edge of ZONE_EDGES) {
      const svg = draw(recipe, { shop: { fill, edge, edgeColour: "#8a2b1d" } });
      assert.ok(!/undefined|NaN/.test(svg), `${fill} ${edge}`);
    }
  }
});

test("one box takes any fill a zone takes, and the old names of a fill still work", () => {
  const r = recipeOf("matcha");
  assert.deepEqual(readLooks({ a: { fill: "flat" }, b: { fill: "solid" }, c: { fill: "smoked" }, d: { fill: "tint" } }), { a: { fill: "flat" }, b: { fill: "solid" }, c: { fill: "smoked" }, d: { fill: "tint" } });
  assert.deepEqual(boxRecipe(r, { fill: "flat" }), boxRecipe(r, { fill: "light" }));
  assert.deepEqual(boxRecipe(r, { fill: "solid" }), boxRecipe(r, { fill: "accent" }));
  const { glassColor, glassOpacity } = MATERIALS.glassType.smoked.look;
  assert.deepEqual(boxRecipe(r, { fill: "smoked" }).paint, { face: undefined, line: undefined, fill: "smoked", colour: glassColor, haze: glassOpacity });
  assert.equal(boxRecipe(r, { fill: "smoked", fillColour: "#123456" }).paint.colour, "#123456");
  const svg = draw(r, { a: { fill: "wood", fillColour: "#aa7744" }, c: { fill: "smoked" } });
  assert.match(boxIn(svg, "a"), /url\(#t-grain-aa7744\)/);
  assert.match(svg, /<pattern id="t-grain-aa7744"/);
  assert.match(boxIn(svg, "c"), /url\(#t-pane-smoked-/);
  assert.equal(zoneRecipe(r, { fill: "wood" }).zoneFace, "wood");
  assert.equal(zoneRecipe(r, { fill: "smoked" }).zoneFace, undefined);
  assert.ok(draw(r, { shop: { fill: "wood" } }).includes('<pattern id="t-z0-zone-grain"'));
});

test("looks go into a shared link and come back, and links without them stay as they were", () => {
  const recipe = recipeOf("matcha");
  const looks = { b: { fill: "solid", edgeColour: "#e0a030" }, shop: { fill: TINT, edge: "garden" } };
  const mine = { source: SOURCE, title: "Order" };
  const before = encodeRecipe({ name: "x", diagram: "mine", recipe, mine });
  assert.equal(encodeRecipe({ name: "x", diagram: "mine", recipe, mine: { ...mine, looks: {} } }), before);
  const back = decodeRecipe(encodeRecipe({ name: "x", diagram: "mine", recipe, mine: { ...mine, looks } }), recipe);
  assert.deepEqual(back.mine.looks, looks);
  assert.equal(back.mine.decorations, undefined);
  assert.equal(decodeRecipe(before, recipe).mine.looks, undefined);
  const decorated = decodeRecipe(encodeRecipe({ name: "x", diagram: "mine", recipe, mine: { ...mine, decorations: { a: "bowler" }, looks } }), recipe);
  assert.deepEqual(decorated.mine.looks, looks);
});
