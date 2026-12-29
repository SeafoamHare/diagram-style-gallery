import assert from "node:assert/strict";
import { test } from "node:test";
import { boxLook } from "../../core/draw/box-look.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { focusList, planOf, readFocus } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { buildPromptFromRecipe } from "../../core/style/prompt.js";
import { json, recipeOf } from "../content.js";

const TEXT = "flowchart LR\n a[one] --> b[two]:::core\n b --> c[three]\n c --> d[four]";
const cores = (focus) => planOf(TEXT, { focus }).graph.nodes.filter((n) => n.role === "core").map((n) => n.id);

test("several boxes can be highlighted, none can, and names that are not boxes leave the text as it is", () => {
  assert.deepEqual(cores(undefined), ["b"]);
  assert.deepEqual(cores("c"), ["c"]);
  assert.deepEqual(cores(["a", "d"]), ["a", "d"]);
  assert.deepEqual(cores(["a", "gone"]), ["a"]);
  assert.deepEqual(cores(""), []);
  assert.deepEqual(cores([]), []);
  assert.deepEqual(cores("gone"), ["b"]);
  assert.deepEqual(cores(["gone"]), ["b"]);
});

test("highlighted boxes go in a link, one of them as before, and what is read is kept short", () => {
  const send = (focus) => decodeRecipe(encodeRecipe({ name: "x", diagram: "mine", recipe: recipeOf("matcha"), mine: { source: TEXT, title: "", focus } }), {}).mine.focus;
  assert.equal(send("c"), "c");
  assert.deepEqual(send(["a", "d"]), ["a", "d"]);
  assert.equal(send(""), "");
  assert.equal(readFocus(["a"]), "a");
  assert.equal(readFocus([]), "");
  assert.deepEqual(readFocus(["a", "a", 3, "b"]), ["a", "b"]);
  assert.equal(readFocus(Array.from({ length: 900 }, (_, i) => `n${i}`)).length, 300);
  assert.equal(readFocus({}), undefined);
  assert.deepEqual(focusList(["a", "b"]), ["a", "b"]);
  assert.deepEqual(focusList(undefined), []);
});

test("the prompt gives the outline widths that are drawn", () => {
  const fills = [undefined, ...json("maker/node.json").nodeFill.map(({ value }) => value)];
  for (const nodeStyle of optionsOf("nodeStyle")) for (const nodeFill of fills) for (const strokeWeight of [1, 1.6, 2.4]) {
    const r = { ...recipeOf("matcha"), nodeStyle, nodeFill, strokeWeight };
    const [zh, en] = ["zh", "en"].map((lang) => buildPromptFromRecipe(r, "x", lang));
    assert.ok(en.includes(`outline ${boxLook(r, "primary").strokeWidth}px`), `${nodeStyle} › ${nodeFill} › ${strokeWeight}`);
    assert.ok(zh.includes(`外框 ${boxLook(r, "primary").strokeWidth}px`), `${nodeStyle} › ${nodeFill} › ${strokeWeight}`);
    assert.ok(en.includes(`${boxLook(r, "hero").stroke} ${boxLook(r, "hero").strokeWidth.toFixed(2)}px`), `${nodeStyle} › ${nodeFill} › ${strokeWeight}`);
  }
});
