import assert from "node:assert/strict";
import { test } from "node:test";
import { translateDiagram, translatePage } from "../../core/draw/examples/index.js";
import { renderTitleStrip } from "../../core/draw/header.js";
import { textWidth } from "../../core/text.js";
import { json, read, recipeOf } from "../content.js";

const english = json("i18n/diagrams.en.json");
const KINDS = ["architecture", "flowchart", "sequence"];
const pageOf = (id, kind) => read(`styles/${id}/specimens/${kind}.html`);

test("a title plate is as wide as the English title on it", () => {
  for (const id of ["london", "paris"]) for (const kind of KINDS) {
    const heading = translatePage(pageOf(id, kind), english, recipeOf(id)).match(/<h1>([\s\S]*?)<\/h1>/)[1];
    const plate = Number(heading.match(/<rect [^>]* width="([\d.]+)"/)[1]);
    const title = heading.match(/<text [^>]*>([^<]+)</)[1];
    assert.doesNotMatch(title, /[\u4e00-\u9fff]/);
    assert.equal(heading, renderTitleStrip(recipeOf(id), title));
    assert.ok(plate >= textWidth(title, 24, 0.6) + 40, `${id} ${kind}: ${plate} for ${title}`);
  }
});

test("the pages of other styles are translated as before", () => {
  for (const id of ["tokyo", "blueprint", "mondrian"]) for (const kind of KINDS) {
    let page;
    try { page = pageOf(id, kind); } catch { continue; }
    assert.equal(translatePage(page, english, recipeOf(id)), translateDiagram(page, english), `${id} ${kind}`);
  }
  assert.equal(translatePage(pageOf("london", "sequence"), english), translateDiagram(pageOf("london", "sequence"), english));
});
