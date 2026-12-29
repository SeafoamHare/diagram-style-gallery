import assert from "node:assert/strict";
import { test } from "node:test";
import { KIND_OF_ROLE, SOLID_FACES, boxLook, faceOf } from "../../core/draw/box-look.js";
import { optionsOf } from "../../core/style/labels.js";
import { json, recipeOf } from "../content.js";

const BASE = recipeOf("matcha");
const FILLS = [undefined, ...json("maker/node.json").nodeFill.map(({ value }) => value)];

test("every role of a box has one face, solid, wood or light, and that face is what is drawn", () => {
  for (const nodeStyle of optionsOf("nodeStyle")) for (const nodeFill of FILLS) for (const kind of Object.values(KIND_OF_ROLE)) {
    const r = { ...BASE, nodeStyle, nodeFill };
    const { fill, colour } = faceOf(r, kind);
    const style = nodeFill ?? nodeStyle;
    assert.equal(fill, SOLID_FACES[style]?.[kind] ? "solid" : kind === "hero" && style === "wood-core" ? "wood" : "light", `${style} › ${kind}`);
    assert.match(colour, /^#[0-9a-f]{6}$/i, `${style} › ${kind}`);
    assert.equal(boxLook(r, kind, { p: "t" }).fill, fill === "wood" ? "url(#t-wood-grain)" : colour, `${style} › ${kind}`);
  }
});
