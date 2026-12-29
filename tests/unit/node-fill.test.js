import assert from "node:assert/strict";
import { test } from "node:test";
import { edgeStyleOf } from "../../core/draw/colour.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { renderDiamond, renderNodeBox } from "../../core/draw/node.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { autoFixContrast } from "../../core/style/contrast.js";
import { optionsOf } from "../../core/style/labels.js";
import { json, recipeOf } from "../content.js";

const GALLERY = { ...recipeOf("matcha"), nodeStyle: "gallery" };
const PICTURE = { plan: planOf("flowchart TD\n a([start]) --> b[key]:::core\n b --> c{ok?}\n c --> d[(store)]\n c --> e[mail]:::external").plan, title: "Order" };
const KINDS = ["primary", "hero", "input", "ext", "opt", "sandbox", "store"];
const box = (recipe, kind) => renderNodeBox(recipe, "t", { x: 10, y: 10, w: 132, h: 64, kind, tag: "TAG", title: "x", sub: "y" });
const FLAWED = /NaN|undefined|Infinity|\[object/;

test("a box keeps its look when its fill is that of its own style", () => {
  for (const nodeStyle of optionsOf("nodeStyle")) {
    const recipe = { ...GALLERY, nodeStyle };
    const drawn = renderUserDiagram(recipe, "t", PICTURE);
    assert.equal(renderUserDiagram({ ...recipe, nodeFill: nodeStyle }, "t", PICTURE), drawn, nodeStyle);
    assert.equal(renderUserDiagram({ ...recipe, nodeFill: undefined }, "t", PICTURE), drawn, nodeStyle);
  }
});

test("every edge can be drawn with every fill, in every kind of box", () => {
  for (const nodeStyle of optionsOf("nodeStyle")) for (const nodeFill of optionsOf("nodeStyle")) {
    const recipe = { ...GALLERY, nodeStyle, nodeFill };
    for (const kind of KINDS) assert.doesNotMatch(box(recipe, kind), FLAWED, `${nodeStyle} + ${nodeFill} › ${kind}`);
    for (const isHero of [false, true]) assert.doesNotMatch(renderDiamond(recipe, "t", 80, 80, 60, 40, "x", isHero), FLAWED, `${nodeStyle} + ${nodeFill} › diamond`);
    assert.doesNotMatch(renderUserDiagram(recipe, "t", PICTURE), FLAWED, `${nodeStyle} + ${nodeFill}`);
  }
});

test("the fill decides which boxes are solid, and the edge keeps its trim", () => {
  const solid = { ...GALLERY, nodeFill: "solid-hero" };
  assert.match(box(solid, "hero"), new RegExp(`fill="${GALLERY.accentColor}" stroke="${GALLERY.inkColor}"`));
  assert.match(box(solid, "input"), new RegExp(`fill="${GALLERY.inkColor}"`));
  assert.doesNotMatch(box(GALLERY, "hero"), new RegExp(`fill="${GALLERY.accentColor}" stroke`));
  const blocks = { ...GALLERY, nodeStyle: "color-block" };
  assert.match(box(blocks, "input"), new RegExp(`fill="${GALLERY.linkColor}"`));
  assert.doesNotMatch(box({ ...blocks, nodeFill: "flat" }, "input"), new RegExp(`fill="${GALLERY.linkColor}"`));
  const sign = { ...GALLERY, nodeStyle: "palace-gate", nodeFill: "flat" };
  assert.match(box(sign, "primary"), /stroke-linejoin="round"/);
});

test("a hinoki fill brings its grain to another edge", () => {
  const svg = renderUserDiagram({ ...GALLERY, nodeStyle: "surf", nodeFill: "wood-core" }, "t", PICTURE);
  assert.match(svg, /id="t-wood-grain"/);
  assert.match(svg, /fill="url\(#t-wood-grain\)"/);
});

test("the fill goes into the link, an old link has none, and solid fills stay readable", () => {
  const recipe = { ...GALLERY, nodeFill: "color-block" };
  assert.equal(decodeRecipe(encodeRecipe({ name: "", diagram: "flowchart", recipe }), {}).recipe.nodeFill, "color-block");
  assert.equal(decodeRecipe(encodeRecipe({ name: "", diagram: "flowchart", recipe: GALLERY }), {}).recipe.nodeFill, undefined);
  for (const linkColor of ["#8a8f96", "#3a6ea5", "#c9d4dc"]) {
    const fixed = (more) => autoFixContrast({ ...GALLERY, linkColor, ...more }).linkColor;
    assert.equal(fixed({ nodeFill: "color-block" }), fixed({ nodeStyle: "color-block" }), linkColor);
  }
});

test("each fill in the menu is a style of its own, and gives boxes another look", () => {
  const { nodeFill: fills } = json("maker/node.json");
  const drawn = fills.map(({ value: style }) => {
    assert.ok(optionsOf("nodeStyle").includes(style), style);
    return renderUserDiagram({ ...GALLERY, nodeStyle: "flat", nodeFill: style }, "t", PICTURE);
  });
  assert.equal(new Set(drawn).size, fills.length);
});

test("once the fill is chosen, a style drawn with the edge of another looks the same as it, and every other edge looks different", () => {
  const drawn = (nodeStyle, nodeFill) => renderUserDiagram({ ...GALLERY, nodeStyle, nodeFill }, "t", PICTURE);
  for (const { value: nodeFill } of json("maker/node.json").nodeFill) {
    const edges = optionsOf("nodeStyle").filter((id) => edgeStyleOf(id) === id);
    for (const id of optionsOf("nodeStyle").filter((one) => edgeStyleOf(one) !== one)) assert.equal(drawn(id, nodeFill), drawn(edgeStyleOf(id), nodeFill), `${id} › ${nodeFill}`);
    assert.equal(new Set(edges.map((id) => drawn(id, nodeFill))).size, edges.length, nodeFill);
  }
});

test("a style left out of the edges is offered as a fill, so the panel can still show it", () => {
  const fills = json("maker/node.json").nodeFill.map(({ value }) => value);
  for (const id of optionsOf("nodeStyle").filter((one) => edgeStyleOf(one) !== one)) assert.ok(fills.includes(id), id);
});
