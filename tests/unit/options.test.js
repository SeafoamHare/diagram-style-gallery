import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { renderUserDiagram } from "../../core/draw/diagram.js";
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
const PLAIN = { glassHardware: "none", nodeStyle: "flat", titleFont: "sans", headerBar: "rule", focusMark: "none", endMarks: "none" };

function drawn(field, id) {
  try { return renderUserDiagram({ ...MATCHA, [field]: id }, "t", PICTURE); } catch { return "nothing"; }
}

for (const field of Object.keys(RECIPE.properties).filter((key) => RECIPE.properties[key].enum)) {
  test(`every option of ${field} is drawn in core/draw/`, () => {
    const unknown = drawn(field, UNKNOWN);
    const undrawn = optionsOf(field).filter((id) => id !== PLAIN[field] && drawn(field, id) === unknown.replaceAll(UNKNOWN, id));
    assert.deepEqual(undrawn, [], `core/draw/ does not know ${undrawn.join(", ")}`);
  });
}

const PANEL = "site/src/scripts/maker/materials-panel.ts";
const MENUS = { wallTexture: "WALLS", lightMode: "LIGHTS", shadowMode: "SHADOWS", glassType: "GLASSES", glassHardware: "HARDWARE", nodeStyle: "NODES", titleFont: "FONTS" };

test("the menus that the site writes out offer every option", () => {
  const panel = readFileSync(new URL(`../../${PANEL}`, import.meta.url), "utf8");
  for (const [field, menu] of Object.entries(MENUS)) {
    const [, rows] = panel.match(new RegExp(`^const ${menu}: [^=]*= \\[(.*?)\\];$`, "ms"));
    const offered = [...rows.matchAll(/\["([\w-]+)", "/g)].map(([, id]) => id);
    const options = optionsOf(field).filter((id) => !isSkyline(id));
    const [missing, unknown] = [options.filter((id) => !offered.includes(id)), offered.filter((id) => !options.includes(id))];
    assert.deepEqual(missing, [], `${menu} in ${PANEL} lacks ${missing.join(", ")}`);
    assert.deepEqual(unknown, [], `${menu} in ${PANEL} has ${unknown.join(", ")}, which ${field} does not`);
  }
});
