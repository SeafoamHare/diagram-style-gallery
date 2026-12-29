import assert from "node:assert/strict";
import { test } from "node:test";
import { SOLID_FACES } from "../../core/draw/box-look.js";
import { autoFixContrast, evaluateRecipeContrast } from "../../core/style/contrast.js";
import { recipeOf } from "../content.js";

test("the button that fixes contrast can fix any colour", () => {
  for (const nodeStyle of Object.keys(SOLID_FACES)) {
    for (const hex of ["#e53935", "#1877f2", "#ee4d2d", "#e91e63", "#e8344e", "#7f7f7f", "#00a86b", "#ff8a00"]) {
      const recipe = { ...recipeOf("blueprint"), nodeStyle, accentColor: hex, linkColor: hex, trimColor: hex };
      assert.ok(evaluateRecipeContrast(autoFixContrast(recipe)).ok, `${nodeStyle} ${hex}`);
    }
  }
});

test("the button keeps every kind of text readable, whatever the wall and the boxes are", () => {
  const colours = ["#808080", "#c0392b", "#767676", "#1b1d1f", "#ffffff", "#2f6b47", "#e2a45c"];
  for (const style of ["blueprint", "blueprint-dark", "concrete-fluted", "mondrian"]) {
    for (const wallColor of colours) for (const nodeSurface of colours) for (const glassColor of ["#ffffff", "#111111"]) {
      const recipe = { ...recipeOf(style), wallColor, nodeSurface, glassColor, glassOpacity: 0.9 };
      const { ok, worst } = evaluateRecipeContrast(autoFixContrast(recipe));
      assert.ok(ok, `${style}, wall ${wallColor}, boxes ${nodeSurface}, glass ${glassColor}: ${worst.label} ${worst.ratio}`);
    }
  }
  assert.equal(autoFixContrast({ ...recipeOf("blueprint"), wallColor: "#c0392b" }).wallColor, "#c0392b", "the wall someone chose stays");
});
