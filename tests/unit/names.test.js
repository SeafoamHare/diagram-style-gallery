import assert from "node:assert/strict";
import { test } from "node:test";
import { inkOf } from "../../core/draw/connector.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { namesOf } from "../../core/draw/names.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { recipeOf, templates } from "../content.js";

const LONDON = recipeOf("london");
const planned = (text) => planOf(text).plan;
const into = (name) => `flowchart TD\n a[one] --> k\n subgraph ${name}\n k[check]\n end\n k --> z[two]`;
const partsOf = (text, recipe = LONDON) => namesOf(recipe, planned(text))[0].map((plate) => plate.text);
const lettersOf = (text) => text.replaceAll(/\s/g, "");

test("a group name with a heavy connector running through it is written on both sides of it", () => {
  for (const lineStyle of optionsOf("lineStyle").filter((id) => id !== "none")) {
    const recipe = { ...LONDON, lineStyle };
    const plan = planned(into("倉庫管理與配送中心"));
    const [plates] = namesOf(recipe, plan);
    const inks = plan.edges.flatMap((e) => inkOf(recipe, e));
    assert.equal(plates.length, 2, lineStyle);
    assert.equal(plates.map((plate) => plate.text).join(""), "倉庫管理與配送中心", lineStyle);
    for (const { x, y, w, h } of plates) {
      assert.ok(!inks.some((ink) => x + 7 < ink.x + ink.w && x + w - 7 > ink.x && y + 3 < ink.y + ink.h && y + h - 3 > ink.y), lineStyle);
    }
  }
});

test("a group name stays whole where it fits, or where it cannot be shared out", () => {
  assert.deepEqual(partsOf(into("shop")), ["shop"]);
  assert.deepEqual(partsOf(into("倉庫管理與配送中心"), { ...LONDON, lineStyle: "none" }), ["倉庫管理與配送中心"]);
  assert.deepEqual(partsOf(into("Warehouse-and-delivery-centre")), ["Warehouse-and-delivery-centre"]);
  assert.deepEqual(partsOf("flowchart TD\n subgraph g[ ]\n k[check]\n end\n a --> k").filter(Boolean), []);
});

test("no group name loses a letter or leaves its group", () => {
  for (const text of templates.flatMap((x) => [x.zh.text, x.en.text, x.zh.variant.text, x.en.variant.text])) {
    const plan = planned(text);
    const groups = plan.kind === "sequence" ? plan.groups : plan.clusters;
    namesOf(LONDON, plan).forEach((plates, i) => {
      assert.equal(lettersOf(plates.map((plate) => plate.text).join("")), lettersOf(groups[i].title || ""), text);
      for (const { x, w } of plates) assert.ok(x >= groups[i].x && x + w - 7 <= groups[i].x + groups[i].w, text);
    });
  }
});

test("connectors are drawn in front of group names", () => {
  const svg = renderUserDiagram(LONDON, "t", { plan: planned(into("倉庫管理與配送中心")), title: "" });
  assert.ok(svg.indexOf(">配送中心</text>") > 0);
  assert.ok(svg.indexOf(">配送中心</text>") < svg.indexOf('data-layer="connectors"'));
  const talk = planned("sequenceDiagram\n box shop\n participant W as web\n end\n participant A as orders\n W->>A: hi");
  assert.match(renderUserDiagram(LONDON, "t", { plan: talk, title: "" }), />shop<\/text>/);
});
