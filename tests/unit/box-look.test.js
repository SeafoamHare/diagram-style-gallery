import assert from "node:assert/strict";
import { test } from "node:test";
import { FACE_COLOURS, KIND_OF_ROLE, SOLID_FACES, boxLook, diamondLook, faceOf } from "../../core/draw/box-look.js";
import { contrastRatio, edgeStyleOf } from "../../core/draw/colour.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { renderNodeBox } from "../../core/draw/node.js";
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
      const isGlass = !["light", "wood", "tint", "none"].includes(face) && !FACE_COLOURS[face];
      assert.equal(fill, FACE_COLOURS[face] ? "solid" : isGlass ? "glass" : face, `${nodeStyle} › ${nodeFill} › ${face}`);
      if (fill === "glass" || fill === "tint") assert.ok(/^#[0-9a-f]{6}$/i.test(colour) && contrastRatio(colour, r.wallColor) <= contrastRatio(own, r.wallColor) + 0.01, `${nodeStyle} › ${nodeFill} › ${face}`);
      else assert.equal(colour, FACE_COLOURS[face] ? r[FACE_COLOURS[face]] : fill === "none" ? r.wallColor : own, `${nodeStyle} › ${nodeFill} › ${face}`);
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

test("a zone face, zone corners and glass haze go in the link and come back, even a corner of 0", () => {
  const recipe = { ...BASE, heroFace: "smoked", nodeGlassOpacity: 0.3, zoneFace: "wood", zoneRadius: 0 };
  const back = decodeRecipe(encodeRecipe({ name: "x", diagram: "flowchart", recipe }), {}).recipe;
  assert.deepEqual([back.heroFace, back.nodeGlassOpacity, back.zoneFace, back.zoneRadius], ["smoked", 0.3, "wood", 0]);
  const old = decodeRecipe(encodeRecipe({ name: "x", diagram: "flowchart", recipe: BASE }), {}).recipe;
  assert.deepEqual([old.nodeGlassOpacity, old.zoneFace, old.zoneRadius], [undefined, undefined, undefined]);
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

test("the words on a box stay readable whatever face colour is picked for it", () => {
  const { nodeSurface, nodeHeroFill } = json("maker/node.json");
  for (const nodeStyle of optionsOf("nodeStyle")) for (const surface of nodeSurface) for (const heroFill of nodeHeroFill) for (const heroFace of [undefined, "light", "wood"]) {
    const r = { ...BASE, nodeStyle, nodeSurface: surface.hex, nodeHeroFill: heroFill.hex, heroFace };
    for (const kind of ["hero", "primary"]) {
      const { fill, colour } = faceOf(r, kind);
      if (fill === "solid") continue;
      const said = `${nodeStyle} › ${surface.hex} › ${heroFill.hex} › ${kind}`;
      assert.ok(contrastRatio(boxLook(r, kind).title, colour) >= 4.5, said);
      const diamond = diamondLook(r, kind === "hero");
      if (/^#/.test(diamond.fill)) assert.ok(contrastRatio(diamond.title, diamond.fill) >= 4.5, said);
    }
  }
});

const TRIMS = {
  gallery: { hero: /stroke="(#\w{6})" stroke-width="2"\/>/, primary: /stroke="(#\w{6})" stroke-width="1.8"\/>/ },
  shelf: /stroke="(#\w{6})" stroke-width="2.4"\/>/,
  stripe: /stroke="(#\w{6})" stroke-width="4.5"\/>/,
  "station-sign": /Z" fill="(#\w{6})"\/><rect/,
};
test("a trim on a solid face of the same colour turns light or dark, so it still shows", () => {
  for (const [nodeStyle, found] of Object.entries(TRIMS)) for (const face of Object.keys(FACE_COLOURS)) for (const kind of ["hero", "primary"]) {
    const r = { ...BASE, nodeStyle, heroFace: face, boxFace: face };
    const drawn = renderNodeBox(r, "t", { x: 0, y: 0, w: 140, h: 60, kind, title: "A", titleLines: ["A"], subLines: [] });
    const trim = drawn.match(found[kind] ?? found)?.[1];
    assert.ok(trim, `${nodeStyle} › ${face} › ${kind}`);
    assert.ok(contrastRatio(trim, faceOf(r, kind).colour) >= 1.5, `${nodeStyle} › ${face} › ${kind}: ${trim}`);
  }
});

test("surf waves are blended from the face that is drawn", () => {
  for (const face of FACES) for (const kind of ["hero", "primary"]) {
    const r = { ...BASE, nodeStyle: "surf", heroFace: face, boxFace: face };
    const drawn = renderNodeBox(r, "t", { x: 0, y: 0, w: 140, h: 60, kind, title: "A", titleLines: ["A"], subLines: [] });
    const front = [...drawn.matchAll(/Z" fill="(#\w{6})"/g)].at(-1)?.[1];
    const colour = faceOf(r, kind).colour;
    assert.ok(front && contrastRatio(front, colour) >= 1.3, `${face} › ${kind}: ${front} on ${colour}`);
  }
});
