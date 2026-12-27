import assert from "node:assert/strict";
import { test } from "node:test";
import { renderConnector, routeColours } from "../../core/draw/connector.js";
import { contrastRatio } from "../../core/draw/colour.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { gallery, json, recipeOf } from "../content.js";

const LONDON = recipeOf("london");
const LINES = optionsOf("lineStyle").filter((id) => id !== "none");
const draw = (recipe, text) => { const { plan, graph } = planOf(text); return renderUserDiagram(recipe, "t", { plan, title: graph.title }); };
const coloursOf = (text) => {
  const { plan } = planOf(`flowchart TD\n${text}`);
  const colours = routeColours(LONDON, plan.edges);
  return Object.fromEntries(plan.edges.map((e) => [`${e.from}${e.to}`, colours.get(e)]));
};
const { inkColor: trunk, linkColor: first, accentColor: second, trimColor: third } = LONDON;

test("a style without a line style is drawn as it always was", () => {
  const text = "flowchart LR\n a --> b{x}\n b -.->|no| c\n b ==>|yes| d";
  assert.equal(recipeOf("blueprint").lineStyle, undefined);
  assert.equal(draw({ ...recipeOf("blueprint"), lineStyle: "none" }, text), draw(recipeOf("blueprint"), text));
});

test("every line style shows which way a line goes, and how it ends", () => {
  const points = [[0, 0], [0, 40], [60, 40], [60, 100]];
  for (const lineStyle of LINES) {
    const recipe = { ...LONDON, lineStyle };
    const line = (more) => renderConnector(recipe, { points, color: "#123456", ...more });
    const plain = line({});
    const drawn = ["arrow", "open", "x", "o"].map((head) => line({ head }));
    assert.equal(new Set([plain, ...drawn]).size, 5, lineStyle);
    assert.notEqual(line({ head: "arrow" }), line({ tail: "arrow" }), lineStyle);
    assert.equal(new Set(["solid", "dashed", "thick"].map((kind) => line({ kind }))).size, lineStyle === "rail" ? 2 : 3, lineStyle);
    for (const svg of [plain, ...drawn, line({ points: [[0, 0], [0, 3]], head: "arrow", tail: "arrow" })]) assert.doesNotMatch(svg, /NaN|undefined/, lineStyle);
  }
});

test("a branch keeps its colour until it meets another", () => {
  assert.deepEqual(coloursOf("a --> b\n b --> c & d & e\n c --> f\n d --> f\n e --> f\n f --> g"), {
    ab: trunk, bc: first, bd: second, be: third, cf: first, df: second, ef: third, fg: trunk,
  });
});

test("a branch that splits again goes on in its own colour", () => {
  const { bd, de, df } = coloursOf("a --> b\n b --> c & d\n d --> e & f");
  assert.equal(de, bd);
  assert.notEqual(df, de);
});

test("a way back does not recolour the way there", () => {
  const { ab, bc } = coloursOf("a --> b --> c\n c --> d & e\n e --> a");
  assert.deepEqual([ab, bc], [trunk, trunk]);
});

test("branches can be told from the wall, whichever style the route lines are put on", () => {
  const { plan } = planOf("flowchart TD\n a --> b & c & d & e");
  for (const recipe of gallery.styles.map(recipeOf).filter(Boolean)) {
    for (const colour of routeColours({ ...recipe, lineStyle: "metro" }, plan.edges).values()) {
      assert.ok(contrastRatio(colour, recipe.wallColor) >= 3, `${colour} on ${recipe.wallColor}`);
    }
  }
});

test("a line style travels in a link, and other links stay as they were", () => {
  const roundTrip = (recipe) => decodeRecipe(encodeRecipe({ name: "x", diagram: "mine", recipe }), {}).recipe;
  assert.deepEqual(roundTrip(LONDON), LONDON);
  const blueprint = recipeOf("blueprint");
  const code = (recipe) => encodeRecipe({ name: "", diagram: "mine", recipe });
  assert.equal(code({ ...blueprint, lineStyle: "none" }), code(blueprint));
  assert.equal(JSON.parse(Buffer.from(code(blueprint), "base64url").toString())[3].length, 28);
});

test("only a style that needs a line style names one, because the ids in a picture follow from the recipe", () => {
  for (const id of gallery.styles) assert.notEqual(json(`styles/${id}/style.json`).recipe?.lineStyle, "none", id);
});
