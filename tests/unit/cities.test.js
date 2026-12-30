import assert from "node:assert/strict";
import { test } from "node:test";
import { inkOf, renderConnector } from "../../core/draw/connector.js";
import { renderExample } from "../../core/draw/examples/index.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { isGround, renderGlassPane } from "../../core/draw/material.js";
import { renderNodeBox } from "../../core/draw/node.js";
import { decorateExample, planExample, planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { buildPromptFromRecipe } from "../../core/style/prompt.js";
import { decorationsOn } from "../../core/draw/decorations.js";
import { asText, example, gallery, json, recipeOf } from "../content.js";

const CITIES = gallery.styles.filter((id) => json(`styles/${id}/style.json`).category === "city");
const BLUEPRINT = recipeOf("blueprint");
const FLAWED = /NaN|undefined|Infinity/;
const SHAPES = "flowchart TD\n subgraph shop\n p([pill]) --> b[box<br/>more]:::core\n b --> d{ok?}\n end\n d -->|yes| s[(store)]\n d -.-> h{{hex}}\n h ==> r(round):::sandbox\n s --> p";

test("no two cities share a box, a line, a group or a title", () => {
  assert.equal(CITIES.length, 11);
  for (const field of ["nodeStyle", "lineStyle", "glassType", "headerBar", "wallTexture"]) {
    assert.equal(new Set(CITIES.map((id) => recipeOf(id)[field])).size, CITIES.length, field);
  }
});

test("every kind of box is drawn in every box style, at every size", () => {
  for (const nodeStyle of optionsOf("nodeStyle")) for (const nodeRadius of [0, 6, 24]) {
    const recipe = { ...BLUEPRINT, nodeStyle, nodeRadius };
    for (const kind of ["primary", "hero", "input", "ext", "opt", "sandbox", "store"]) for (const h of [24, 52, 96]) for (const tag of ["", "TAG"]) {
      assert.doesNotMatch(renderNodeBox(recipe, "t", { x: 10, y: 10, w: 132, h, kind, tag, title: "x", sub: "y" }), FLAWED, `${nodeStyle} ${kind} ${h}`);
    }
    assert.doesNotMatch(renderUserDiagram(recipe, "t", { plan: planOf(SHAPES).plan, title: "x" }), FLAWED, nodeStyle);
  }
});

test("a group reaches no further than 10px above its box, however wide it is", () => {
  for (const glassType of optionsOf("glassType")) {
    const recipe = { ...BLUEPRINT, glassType };
    if (!isGround(recipe)) continue;
    for (const w of [40, 132, 900]) {
      const svg = renderGlassPane(recipe, "t", 40, 100, w, 60);
      assert.doesNotMatch(svg, FLAWED, glassType);
      const tops = [...svg.matchAll(/[ML](-?[\d.]+)[ ,](-?[\d.]+)/g)].map(([, , y]) => Number(y));
      assert.ok(Math.min(100, ...tops) >= 90, `${glassType} ${w}: ${Math.min(...tops)}`);
    }
  }
});

test("everything on a line stays within the room that is kept clear for it", () => {
  for (const lineStyle of optionsOf("lineStyle").filter((id) => id !== "none")) for (const strokeWeight of [1, 2, 4]) for (const kind of ["solid", "dashed", "thick"]) {
    const recipe = { ...BLUEPRINT, lineStyle, strokeWeight };
    const link = { points: [[0, 100], [120, 100]] };
    const [{ y, h }] = inkOf(recipe, link);
    const svg = renderConnector(recipe, { ...link, color: "#123456", kind });
    const widths = [...svg.matchAll(/stroke-width="([\d.]+)"/g)].map(([, width]) => Number(width) / 2);
    const ys = [...svg.replaceAll(/Q-?[\d.]+ -?[\d.]+ /g, "L").matchAll(/[ML](-?[\d.]+)[ ,](-?[\d.]+)/g)].map(([, , at]) => Number(at));
    assert.ok(Math.max(...widths) <= h / 2 + 0.1, `${lineStyle} ${strokeWeight} ${kind}`);
    assert.ok(Math.min(...ys) >= y - 0.1 && Math.max(...ys) <= y + h + 0.1, `${lineStyle} ${strokeWeight} ${kind}`);
  }
});

test("the examples and the prompt of every city are complete", () => {
  for (const id of CITIES) {
    const recipe = recipeOf(id);
    for (const kind of ["architecture", "flowchart", "sequence"]) assert.doesNotMatch(renderExample(kind, recipe, "t"), FLAWED, `${id} ${kind}`);
    for (const lang of ["zh", "en"]) assert.doesNotMatch(buildPromptFromRecipe(recipe, id, lang), FLAWED, `${id} ${lang}`);
  }
});

test("every decoration written for a city's everyday example is drawn on its step, in both languages", () => {
  const zh = planExample(asText(example.zh));
  const en = planExample(asText(example.en));
  assert.equal(en.plan.nodes.length, zh.plan.nodes.length);
  for (const [id, chosen] of Object.entries(example.decorations)) {
    assert.ok(CITIES.includes(id), id);
    for (const picture of [zh, en]) {
      const { plan } = decorateExample(picture, zh, chosen);
      const drawn = decorationsOn(recipeOf(id), plan).map(({ kind, node }) => [node.id, kind]);
      assert.deepEqual(new Map(drawn), new Map(Object.entries(plan.decorations)), id);
    }
    assert.deepEqual(Object.keys(decorateExample(en, zh, chosen).plan.decorations), Object.keys(chosen).map((step) => en.plan.nodes[zh.plan.nodes.findIndex((n) => n.id === step)].id), id);
  }
  assert.equal(decorateExample(zh, zh, undefined), zh);
});
