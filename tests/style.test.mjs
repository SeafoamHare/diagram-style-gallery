import assert from "node:assert/strict";
import { test } from "node:test";

globalThis.window = globalThis;
globalThis.location = new URL("https://example.com/");
for (const file of ["i18n", "catalog", "flow-layout", "other-diagrams", "templates", "draw", "share"]) await import(`../${file}.js`);
const { DiagramEngine: Engine, DrawKit: Draw, ShareKit: Share } = globalThis;

test("the button that fixes contrast can fix any colour", () => {
  for (const nodeStyle of ["color-block", "solid-hero"]) {
    for (const hex of ["#e53935", "#1877f2", "#ee4d2d", "#e91e63", "#e8344e", "#7f7f7f", "#00a86b", "#ff8a00"]) {
      const recipe = { ...Draw.PRESET_RECIPES.blueprint, nodeStyle, accentColor: hex, linkColor: hex, trimColor: hex };
      assert.ok(Engine.evaluateRecipeContrast(Engine.autoFixContrast(recipe)).ok, `${nodeStyle} ${hex}`);
    }
  }
});
