import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { SOLID_FACES } from "../../core/draw/box-look.js";
import { isGround } from "../../core/draw/material.js";
import { isSkyline } from "../../core/draw/skyline.js";
import { planOf } from "../../core/plan.js";
import { RECIPE } from "../../core/style/generated.js";
import { optionsOf } from "../../core/style/labels.js";
import { recipeOf } from "../content.js";

const MATCHA = recipeOf("matcha");
const PICTURE = {
  plan: planOf("flowchart TD\n a([start]) --> b[key]:::core\n subgraph g [shop]\n b --> c{ok?}\n c --> d[(store)]:::db\n end\n d --> e([end])\n c --> f[mail]:::external").plan,
  title: "Order",
};
const UNKNOWN = "not-an-option";
const PLAIN = { glassHardware: "none", nodeStyle: "flat", heroFace: "light", boxFace: "light", titleFont: "sans", headerBar: "rule", focusMark: "none", endMarks: "none" };
const hasOwnFill = (id) => Object.hasOwn(SOLID_FACES, id) || id === "wood-core";
const isQuiet = (field, id) => id === PLAIN[field] || (field === "glassEdge" && !isGround({ glassType: id })) || (field === "nodeFill" && !hasOwnFill(id));

function drawn(field, id) {
  try { return renderUserDiagram({ ...MATCHA, [field]: id }, "t", PICTURE); } catch { return "nothing"; }
}

for (const field of Object.keys(RECIPE.properties).filter((key) => RECIPE.properties[key].enum)) {
  test(`every option of ${field} is drawn in core/draw/`, () => {
    const unknown = drawn(field, UNKNOWN);
    const undrawn = optionsOf(field).filter((id) => !isQuiet(field, id) && drawn(field, id) === unknown.replaceAll(UNKNOWN, id));
    assert.deepEqual(undrawn, [], `core/draw/ does not know ${undrawn.join(", ")}`);
  });
}

const PREVIEWS = "site/src/css/home/materials.css";

test("every wall, glass and edge of a zone has a preview in the menu", () => {
  const css = readFileSync(new URL(`../../${PREVIEWS}`, import.meta.url), "utf8");
  const glass = optionsOf("glassType");
  for (const [attribute, wanted] of [
    ["data-val", optionsOf("wallTexture").filter((id) => id !== "none" && !isSkyline(id))],
    ["data-glass-fill", [...glass.filter((id) => !isGround({ glassType: id })), "tint"]],
    ["data-glass-edge", ["none", ...glass.filter((id) => isGround({ glassType: id }))]],
  ]) {
    const shown = [...css.matchAll(new RegExp(`^\\[${attribute}="([^"]+)"\\] \\.mat-preview \\{`, "gm"))].map(([, id]) => id);
    const [missing, unknown] = [wanted.filter((id) => !shown.includes(id)), shown.filter((id) => !wanted.includes(id))];
    assert.deepEqual(missing, [], `${PREVIEWS} has no preview of ${missing.join(", ")}`);
    assert.deepEqual(unknown, [], `${PREVIEWS} has a preview of ${unknown.join(", ")}, which is not in the menu of ${attribute}`);
  }
});
