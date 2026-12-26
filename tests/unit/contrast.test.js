import assert from "node:assert/strict";
import { test } from "node:test";
import { autoFixContrast, evaluateRecipeContrast } from "../../core/style/contrast.js";
import { recipeOf } from "../content.js";

test("the button that fixes contrast can fix any colour", () => {
  for (const nodeStyle of ["color-block", "solid-hero"]) {
    for (const hex of ["#e53935", "#1877f2", "#ee4d2d", "#e91e63", "#e8344e", "#7f7f7f", "#00a86b", "#ff8a00"]) {
      const recipe = { ...recipeOf("blueprint"), nodeStyle, accentColor: hex, linkColor: hex, trimColor: hex };
      assert.ok(evaluateRecipeContrast(autoFixContrast(recipe)).ok, `${nodeStyle} ${hex}`);
    }
  }
});
