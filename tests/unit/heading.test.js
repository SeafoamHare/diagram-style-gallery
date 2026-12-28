import assert from "node:assert/strict";
import { test } from "node:test";
import { renderHeader } from "../../core/draw/header.js";
import { textWidth } from "../../core/text.js";
import { recipeOf } from "../content.js";

const TITLE = "Order fulfilment and store transfer with refund handling for member points in all shops";
const PLATED = ["london", "tokyo", "paris", "new-york", "singapore", "shanghai", "hong-kong", "beijing"];
const linesOf = (svg) => [...svg.matchAll(/<text [^>]*font-size="(\d+)"[^>]*?(?:letter-spacing="([\d.]+)(?:em)?")?[^>]*>([^<]*)/g)]
  .map(([, size, spacing, words]) => ({ size: Number(size), width: textWidth(words, Number(size), 0.6) + words.length * Number(spacing || 0) * Number(size) }));
const plateOf = (svg) => {
  const [, left, right] = svg.match(/<path d="M([\d.]+) [\d.]+H([\d.]+)v7h7V[^"]*" fill="#/) || [];
  return left ? Number(right) - Number(left) + 14 : Number(svg.match(/<rect [^>]*?width="([\d.]+)"/)[1]);
};

for (const id of PLATED) test(`every title fits on the plate of ${id}`, () => {
  const recipe = recipeOf(id);
  const titles = [...Array.from(TITLE, (_, i) => TITLE.slice(0, i + 1).trim()), "倉庫出貨與門市調貨補貨流程以及退換貨客訴處理", "Internationalization", "electroencephalographically"];
  for (const width of [380, 620, 960, 1500]) for (const title of titles) {
    const { svg } = renderHeader(recipe, width, title);
    const lines = linesOf(svg);
    assert.ok(lines.length > 0);
    for (const line of lines) assert.ok(line.width <= plateOf(svg) - 32, `${width} ${title}`);
  }
});

test("only a word too long for its plate is written smaller", () => {
  for (const id of PLATED) {
    const sizes = (title) => linesOf(renderHeader(recipeOf(id), 380, title).svg).map((line) => line.size);
    assert.deepEqual(new Set(sizes("Order fulfilment")), new Set([24]), id);
    assert.ok(sizes("electroencephalographically")[0] < 24, id);
  }
});
