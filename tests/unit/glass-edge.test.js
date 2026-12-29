import assert from "node:assert/strict";
import { test } from "node:test";
import { renderExample } from "../../core/draw/examples/index.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { edgeOf, isGround, renderGlassPane, renderRoofs } from "../../core/draw/material.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { buildPromptFromRecipe } from "../../core/style/prompt.js";
import { recipeOf } from "../content.js";

const FROSTED = { ...recipeOf("matcha"), glassType: "frosted", glassHardware: "rail" };
const EDGES = optionsOf("glassType").filter((id) => isGround({ glassType: id }));
const pane = (recipe) => renderGlassPane(recipe, "t", 40, 100, 200, 80);
const PICTURE = { plan: planOf("flowchart LR\n subgraph shop\n a --> b\n end\n b --> c").plan, title: "Order" };

test("a glass keeps its look when it has no edge of a zone", () => {
  for (const glassEdge of [undefined, "none", "fluted", "not-an-option"]) {
    assert.equal(pane({ ...FROSTED, glassEdge }), pane(FROSTED), String(glassEdge));
    assert.equal(edgeOf({ ...FROSTED, glassEdge }), "");
  }
});

test("a zone chosen as glassType keeps its own edge, whatever glassEdge says", () => {
  const platform = { ...FROSTED, glassType: "platform" };
  assert.equal(pane({ ...platform, glassEdge: "fence" }), pane(platform));
  assert.equal(edgeOf({ ...platform, glassEdge: "fence" }), "platform");
});

test("every edge of a zone goes round a glass, in place of its hardware", () => {
  const glass = pane(FROSTED);
  for (const glassEdge of EDGES) {
    const svg = pane({ ...FROSTED, glassEdge });
    assert.match(svg, /url\(#t-glass-fill\)/, glassEdge);
    assert.match(svg, /url\(#t-glass-sheen\)/, glassEdge);
    assert.notEqual(svg, glass, glassEdge);
    assert.ok(!svg.includes(`stroke="${FROSTED.glassBorderColor}" stroke-width="2"/>`), `${glassEdge} still has the rails`);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/, glassEdge);
  }
});

test("an edge without glass is drawn on a clear zone", () => {
  for (const glassEdge of EDGES) {
    const svg = pane({ ...FROSTED, glassType: "none", glassEdge });
    assert.doesNotMatch(svg, /glass-fill|glass-sheen/, glassEdge);
    assert.notEqual(svg, pane({ ...FROSTED, glassType: "none" }), glassEdge);
  }
});

test("a glass in a market hall gets the roof, and a plain glass does not", () => {
  const groups = [{ x: 40, y: 100, w: 200, h: 80 }];
  assert.equal(renderRoofs(FROSTED, groups), "");
  assert.notEqual(renderRoofs({ ...FROSTED, glassEdge: "market" }, groups), "");
});

test("a diagram and the examples can be drawn with glass and an edge", () => {
  const recipe = { ...FROSTED, glassEdge: "palace-wall" };
  const svg = renderUserDiagram(recipe, "t", PICTURE);
  assert.notEqual(svg, renderUserDiagram(FROSTED, "t", PICTURE));
  for (const kind of ["architecture", "flowchart", "sequence"]) assert.doesNotMatch(renderExample(kind, recipe, "t"), /NaN|undefined/, kind);
});

test("the edge goes into the link and the prompt, and an old link has none", () => {
  const recipe = { ...FROSTED, glassEdge: "rug" };
  assert.equal(decodeRecipe(encodeRecipe({ name: "", diagram: "flowchart", recipe }), {}).recipe.glassEdge, "rug");
  assert.equal(decodeRecipe(encodeRecipe({ name: "", diagram: "flowchart", recipe: FROSTED }), {}).recipe.glassEdge, undefined);
  assert.match(buildPromptFromRecipe(recipe, "", "zh"), /邊框造型：織毯/);
  assert.match(buildPromptFromRecipe(recipe, "", "en"), /edge: Woven rug/);
  assert.doesNotMatch(buildPromptFromRecipe(recipe, "", "en"), /hardware:/);
  assert.doesNotMatch(buildPromptFromRecipe(FROSTED, "", "en"), /edge:/);
});
