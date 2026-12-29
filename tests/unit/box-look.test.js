import assert from "node:assert/strict";
import { test } from "node:test";
import { FACE_COLOURS, KIND_OF_ROLE, SOLID_FACES, boxLook, faceOf } from "../../core/draw/box-look.js";
import { edgeStyleOf } from "../../core/draw/colour.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { boxRecipe } from "../../core/draw/looks.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { autoFixContrast, evaluateRecipeContrast } from "../../core/style/contrast.js";
import { label, optionsOf } from "../../core/style/labels.js";
import { buildPromptFromRecipe } from "../../core/style/prompt.js";
import { json, recipeOf } from "../content.js";

const BASE = recipeOf("matcha");
const FILLS = [undefined, ...json("maker/node.json").nodeFill.map(({ value }) => value)];

test("every role of a box has one face, solid, wood or light, and that face is what is drawn", () => {
  for (const nodeStyle of optionsOf("nodeStyle")) for (const nodeFill of FILLS) for (const kind of Object.values(KIND_OF_ROLE)) {
    const r = { ...BASE, nodeStyle, nodeFill };
    const { fill, colour } = faceOf(r, kind);
    const style = nodeFill ?? nodeStyle;
    if (kind === "primary") assert.equal(colour, r.nodeSurface, style);
    assert.equal(fill, SOLID_FACES[style]?.[kind] ? "solid" : kind === "hero" && style === "wood-core" ? "wood" : "light", `${style} › ${kind}`);
    assert.match(colour, /^#[0-9a-f]{6}$/i, `${style} › ${kind}`);
    assert.equal(boxLook(r, kind, { p: "t" }).fill, fill === "wood" ? "url(#t-wood-grain)" : colour, `${style} › ${kind}`);
  }
});

const FACES = optionsOf("heroFace");
const PICTURE = { plan: planOf("flowchart TD\n a([start]) --> b[key]:::core\n b --> c{ok?}\n c --> d[plain]\n c --> e[other]").plan, title: "Order" };

test("the face chosen for highlighted and for regular boxes is drawn, whatever the edge and its fill", () => {
  for (const nodeStyle of optionsOf("nodeStyle")) for (const nodeFill of FILLS) for (const face of FACES) {
    const r = { ...BASE, nodeStyle, nodeFill, heroFace: face, boxFace: face };
    for (const [kind, own] of [["hero", r.nodeHeroFill], ["primary", r.nodeSurface]]) {
      const { fill, colour } = faceOf(r, kind);
      assert.equal(fill, FACE_COLOURS[face] ? "solid" : face, `${nodeStyle} › ${nodeFill} › ${face}`);
      assert.equal(colour, FACE_COLOURS[face] ? r[FACE_COLOURS[face]] : own, `${nodeStyle} › ${nodeFill} › ${face}`);
    }
    const drawn = renderUserDiagram(r, "t", PICTURE);
    assert.doesNotMatch(drawn, /NaN|undefined|\[object/);
    for (const id of drawn.match(/url\(#t-wood-grain[^)]*\)/g) ?? []) assert.match(drawn, new RegExp(`<pattern id="${id.slice(5, -1)}"`), id);
  }
});

test("a face of its own goes in the link and comes back, and an old link has none", () => {
  const recipe = { ...BASE, heroFace: "wood", boxFace: "trim" };
  const back = decodeRecipe(encodeRecipe({ name: "x", diagram: "flowchart", recipe }), {}).recipe;
  assert.deepEqual([back.heroFace, back.boxFace], ["wood", "trim"]);
  const old = decodeRecipe(encodeRecipe({ name: "x", diagram: "flowchart", recipe: BASE }), {}).recipe;
  assert.deepEqual([old.heroFace, old.boxFace], [undefined, undefined]);
  assert.equal(encodeRecipe({ name: "x", diagram: "flowchart", recipe: BASE }), encodeRecipe({ name: "x", diagram: "flowchart", recipe: { ...BASE, heroFace: undefined, boxFace: undefined } }));
});

test("a solid face of its own is made readable, and the prompt names each face", () => {
  for (const face of FACES) {
    const fixed = autoFixContrast({ ...BASE, boxFace: face, heroFace: face });
    assert.ok(evaluateRecipeContrast(fixed).ok, face);
    for (const lang of ["zh", "en"]) {
      const prompt = buildPromptFromRecipe({ ...BASE, boxFace: face }, "x", lang);
      assert.ok(prompt.includes(label("heroFace", face, lang)), `${face} › ${lang}`);
      assert.ok(prompt.includes(faceOf({ ...BASE, boxFace: face }, "primary").colour), `${face} › ${lang}`);
    }
  }
});

test("a box given an edge of its own keeps the fill of a fill-only style", () => {
  for (const nodeStyle of optionsOf("nodeStyle").filter((id) => edgeStyleOf(id) !== id)) {
    const { recipe } = boxRecipe({ ...BASE, nodeStyle, nodeFill: undefined }, { edge: "gallery" });
    for (const kind of ["hero", "primary", "input"]) assert.deepEqual(faceOf(recipe, kind), faceOf({ ...BASE, nodeStyle }, kind), `${nodeStyle} ${kind}`);
  }
});

test("a box given a light fill of its own is light, even when its group is solid", () => {
  const { recipe } = boxRecipe({ ...BASE, heroFace: "accent", boxFace: "ink" }, { fill: "flat" });
  assert.deepEqual(["hero", "primary"].map((kind) => faceOf(recipe, kind).fill), ["light", "light"]);
});
