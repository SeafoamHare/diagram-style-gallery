import assert from "node:assert/strict";
import { test } from "node:test";
import { CITIES } from "../../core/draw/cities.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { renderExample } from "../../core/draw/examples/index.js";
import { roomIn, skylineHeight, skylineIcon } from "../../core/draw/skyline.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { gallery, json, recipeOf } from "../content.js";

const walls = Object.keys(CITIES);
const sizeOf = (svg) => svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const draw = (recipe, options) => renderUserDiagram(recipe, "t", { plan: planOf("Start -> Ready?\nReady? -> Go: yes\nReady? -> Wait: no", options).plan, title: "Trip" });
const skylineIn = (svg) => {
  const drawn = svg.match(/<g id="t-skyline"[\s\S]*?<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="8"[^>]*><\/g>/);
  const [x, y, width] = drawn.slice(1).map(Number);
  return { markup: drawn[0], x, width, bottom: y + 8 };
};

test("every skyline is a wall that can be chosen, and the city styles start with their own", () => {
  assert.deepEqual(optionsOf("wallTexture").filter((wall) => wall.startsWith("skyline-")), walls);
  const cities = gallery.styles.filter((id) => json(`styles/${id}/style.json`).category === "city");
  assert.deepEqual(cities.map((id) => recipeOf(id).wallTexture), cities.map((id) => `skyline-${id}`));
});

test("plain paper takes the skyline away again", () => {
  for (const id of ["london", "tokyo", "paris"]) {
    const recipe = { ...recipeOf(id), wallTexture: "none" };
    assert.match(draw(recipeOf(id)), /-skyline"/);
    assert.doesNotMatch(draw(recipe), /-skyline"/);
    const [W, H] = sizeOf(draw(recipe));
    assert.deepEqual(sizeOf(draw(recipeOf(id))), [W, H + skylineHeight(recipeOf(id), W)], id);
  }
});

test("the back row of houses is as wide as it says and ends at the height it starts at", () => {
  const steps = { h: ([x]) => [x, 0], v: ([y]) => [0, y], l: (n) => n, c: (n) => n.slice(4) };
  const sizes = { h: 1, v: 1, l: 2, c: 6 };
  for (const [wall, { row }] of Object.entries(CITIES)) {
    let [x, y] = [0, 0];
    for (const [, step, numbers] of row.path.matchAll(/([hvlc])([^a-z]*)/g)) {
      const all = numbers.match(/-?[\d.]+/g).map(Number);
      for (let i = 0; i < all.length; i += sizes[step]) {
        const [dx, dy] = steps[step](all.slice(i, i + sizes[step]));
        [x, y] = [x + dx, y + dy];
      }
    }
    assert.deepEqual([x, y], [row.width, 0], wall);
  }
});

test("landmarks stay inside pictures of every width and never overlap", () => {
  for (const wallTexture of walls) for (const options of [{ prefer: "TD", page: 380 }, {}, { page: 2400 }, { paper: "9:16" }, { paper: "16:9" }]) {
    const where = `${wallTexture} ${JSON.stringify(options)}`;
    const { markup, width } = skylineIn(draw({ ...recipeOf("blueprint"), frame: "none", wallTexture }, options));
    const scale = Number(markup.match(/ scale\(([\d.]+)\)">/)[1]);
    const { landmarks } = CITIES[wallTexture];
    const places = [...markup.matchAll(/<g transform="translate\(([\d.-]+) 0\)">/g)].map(([, x]) => Number(x));
    assert.equal(places.length, landmarks.length, where);
    let end = 0;
    landmarks.forEach((landmark, i) => {
      assert.ok(places[i] >= end, `${where}: landmark ${i + 1} overlaps`);
      end = places[i] + landmark.width;
    });
    assert.ok(end * scale <= width, `${where}: ends at ${end * scale} of ${width}`);
    assert.doesNotMatch(markup, /undefined|NaN/, where);
  }
});

test("a skyline stands inside every frame, on ground of its own", () => {
  for (const frame of optionsOf("frame")) for (const wallTexture of walls) {
    const plain = { ...recipeOf("london"), frame, wallTexture: "none" };
    const recipe = { ...plain, wallTexture };
    const { side, below } = roomIn(frame);
    const [W, H] = sizeOf(draw(recipe));
    const { x, width, bottom } = skylineIn(draw(recipe));
    const titleBlock = frame === "coordinates" ? 26 : 0;
    assert.deepEqual([x, x + width, bottom], [side, W - side, H - below - titleBlock], `${frame} ${wallTexture}`);
    assert.deepEqual([W, H], [sizeOf(draw(plain))[0], sizeOf(draw(plain))[1] + skylineHeight(recipe, W - side * 2)], `${frame} ${wallTexture}`);
  }
});

test("the examples get the same skyline below them", () => {
  for (const wallTexture of walls) for (const kind of ["architecture", "flowchart", "sequence"]) {
    const recipe = { ...recipeOf("london"), wallTexture };
    const svg = renderExample(kind, recipe, "t");
    assert.deepEqual(sizeOf(svg), [960, 600 + skylineHeight(recipe, 960)], wallTexture);
    assert.equal(skylineIn(svg).bottom, sizeOf(svg)[1]);
    assert.doesNotMatch(svg, /-wall-tex/);
  }
});

test("a picture with a skyline keeps the shape of its page", () => {
  const { plan } = planOf("Start -> End", { prefer: "TD", page: 380 });
  for (const frame of ["none", "double", "tactile"]) for (const wallTexture of walls) for (const ratio of [16 / 9, 297 / 210, 1120 / 860, 1, 210 / 297, 9 / 16]) {
    const [w, h] = sizeOf(renderUserDiagram({ ...recipeOf("blueprint"), frame, wallTexture }, "t", { plan, title: "Trip", ratio }));
    assert.ok(Math.abs(w - h * ratio) <= 1.5, `${wallTexture} in ${frame}: ${w}x${h} is not ${ratio.toFixed(2)}`);
  }
});

test("each skyline has a small picture and survives a shared link", () => {
  for (const wallTexture of walls) {
    const recipe = { ...recipeOf("paris"), wallTexture };
    assert.match(skylineIcon(recipe, wallTexture), /^<svg [^>]*>(<g transform="translate\(\d+ 0\)">(<path d="[^"]+" [^>]+\/>)+<\/g>)+<\/svg>$/);
    const link = encodeRecipe({ name: "Trip", diagram: "flowchart", recipe });
    assert.equal(decodeRecipe(link, recipeOf("blueprint")).recipe.wallTexture, wallTexture);
  }
});
