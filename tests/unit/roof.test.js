import assert from "node:assert/strict";
import { test } from "node:test";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { renderRoofs } from "../../core/draw/material.js";
import { planOf } from "../../core/plan.js";
import { recipeOf } from "../content.js";

const LONDON = recipeOf("london");
const roofsOn = (groups, recipe = LONDON) => renderRoofs(recipe, groups).split("<g ").length - 1;
const archesOn = (group) => renderRoofs(LONDON, [group]).match(/<path d="([^"]*)" fill="none"/)[1].split("M").length - 1;

test("only outer groups get a roof, and only in a market hall", () => {
  const { plan } = planOf("flowchart TD\n subgraph one\n subgraph two\n a --> b\n end\n subgraph three\n c\n end\n end\n subgraph four\n d\n end\n b --> c --> d");
  assert.equal(plan.clusters.length, 4);
  assert.equal(roofsOn(plan.clusters), 2);
  assert.equal(roofsOn(plan.clusters, { ...LONDON, glassType: "zone" }), 0);
  assert.equal(roofsOn([]), 0);
});

test("a roof has an odd number of arches between the rounded corners of its group", () => {
  for (const w of [60, 132, 177, 260, 338, 900]) {
    const group = { x: 40, y: 50, w, h: 120 };
    assert.equal(archesOn(group) % 2, 1, `${w}`);
    const xs = [...renderRoofs(LONDON, [group]).matchAll(/[ML]([\d.]+) [\d.]+/g)].map(([, x]) => Number(x));
    assert.ok(Math.min(...xs) >= 50 && Math.max(...xs) <= 40 + w - 10, `${w}`);
    assert.doesNotMatch(renderRoofs(LONDON, [group]), /NaN|undefined/);
  }
});

test("connectors are drawn in front of the roofs", () => {
  for (const text of ["flowchart TD\n a --> b\n subgraph shop\n b\n end", "sequenceDiagram\n box shop\n participant A\n end\n participant B\n A->>B: hi"]) {
    const { plan } = planOf(text);
    const svg = renderUserDiagram(LONDON, "t", { plan, title: "" });
    const roof = renderRoofs(LONDON, plan.groups || plan.clusters);
    assert.ok(roof && svg.includes(roof));
    assert.ok(svg.indexOf(roof) < svg.indexOf('data-layer="connectors"'));
  }
});
