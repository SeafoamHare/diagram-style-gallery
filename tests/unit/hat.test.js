import assert from "node:assert/strict";
import { test } from "node:test";
import { renderHat } from "../../core/draw/frame.js";
import { planOf } from "../../core/plan.js";
import { recipeOf } from "../content.js";

const LONDON = recipeOf("london");
const PLACE = /translate\(([\d.-]+) ([\d.-]+)\)/g;
const hatsOn = (text, recipe = LONDON) => {
  const { plan } = planOf(text);
  const hats = [...renderHat(recipe, plan).matchAll(PLACE)].map(([, x, y]) => [Number(x), Number(y)]);
  return hats.map(([x, y]) => plan.nodes.find((n) => x > n.x && x < n.x + n.w / 2 && y >= n.y && y < n.y + n.h / 2)?.id);
};

test("one hat hangs on the top left of where a diagram starts", () => {
  assert.deepEqual(hatsOn("flowchart TD\n a[one] --> b\n s([start]) --> a\n t([also]) --> a\n b --> e([end])"), ["s"]);
  assert.deepEqual(hatsOn("flowchart LR\n s([start]) --> a[one]\n a --> e([end])\n a --> s"), ["s"]);
  assert.deepEqual(hatsOn("sequenceDiagram\n participant W as web\n actor U as user\n actor V as other\n U->>W: hi\n W->>V: hi"), ["U"]);
});

test("no hat covers the name of a group, or hangs where nothing starts", () => {
  assert.deepEqual(hatsOn("flowchart TD\n subgraph shop\n s([start]) --> a[one]\n end\n a --> b"), []);
  assert.deepEqual(hatsOn("flowchart TD\n a[one] --> b[two]"), []);
  assert.deepEqual(hatsOn("flowchart TD\n s([start]) --> a[one]", { ...LONDON, frame: "none" }), []);
});
