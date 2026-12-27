import assert from "node:assert/strict";
import { test } from "node:test";
import { CITIES } from "../../core/draw/cities.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { renderExample } from "../../core/draw/examples/index.js";
import { skylineHeight } from "../../core/draw/skyline.js";
import { planOf } from "../../core/plan.js";
import { optionsOf } from "../../core/style/labels.js";
import { gallery, json, recipeOf } from "../content.js";

const frames = Object.keys(CITIES);
const sizeOf = (svg) => svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const draw = (recipe, options) => renderUserDiagram(recipe, "t", { plan: planOf("Start -> Ready?\nReady? -> Go: yes\nReady? -> Wait: no", options).plan, title: "Trip" });
const placesIn = (svg) => [...svg.matchAll(/<g transform="translate\(([\d.-]+) 0\)">/g)].map(([, x]) => Number(x));

test("every skyline can be chosen, and every city style has its own", () => {
  assert.deepEqual(optionsOf("frame").filter((frame) => frame.startsWith("skyline-")), frames);
  const cities = gallery.styles.filter((id) => json(`styles/${id}/style.json`).category === "city");
  assert.deepEqual(cities.map((id) => recipeOf(id).frame), cities.map((id) => `skyline-${id}`));
  assert.deepEqual(cities.map((id) => recipeOf(id).frame).sort(), [...frames].sort());
});

test("the back row of houses is as wide as it says and ends at the height it starts at", () => {
  const steps = { h: ([x]) => [x, 0], v: ([y]) => [0, y], l: (n) => n, c: (n) => n.slice(4) };
  const sizes = { h: 1, v: 1, l: 2, c: 6 };
  for (const [frame, { row }] of Object.entries(CITIES)) {
    let [x, y] = [0, 0];
    for (const [, step, numbers] of row.path.matchAll(/([hvlc])([^a-z]*)/g)) {
      const all = numbers.match(/-?[\d.]+/g).map(Number);
      for (let i = 0; i < all.length; i += sizes[step]) {
        const [dx, dy] = steps[step](all.slice(i, i + sizes[step]));
        [x, y] = [x + dx, y + dy];
      }
    }
    assert.deepEqual([x, y], [row.width, 0], frame);
  }
});

test("landmarks stay inside pictures of every width and never overlap", () => {
  for (const frame of frames) for (const options of [{ prefer: "TD", page: 380 }, {}, { page: 2400 }, { paper: "9:16" }, { paper: "16:9" }]) {
    const where = `${frame} ${JSON.stringify(options)}`;
    const svg = draw({ ...recipeOf("blueprint"), frame }, options);
    const [W] = sizeOf(svg);
    const scale = Number(svg.match(/<g transform="translate\(0 [\d.]+\) scale\(([\d.]+)\)">/)[1]);
    const { landmarks } = CITIES[frame];
    const places = placesIn(svg).slice(-landmarks.length);
    let end = 0;
    landmarks.forEach(({ width }, i) => {
      assert.ok(places[i] >= end, `${where}: landmark ${i + 1} overlaps`);
      end = places[i] + width;
    });
    assert.ok(end * scale <= W, `${where}: ends at ${end * scale} of ${W}`);
    assert.doesNotMatch(svg, /undefined|NaN/, where);
  }
});

test("a skyline gets room of its own below the diagram", () => {
  const plain = { ...recipeOf("london"), frame: "none" };
  const [W, H] = sizeOf(draw(plain));
  for (const frame of frames) {
    assert.deepEqual(sizeOf(draw({ ...plain, frame })), [W, H + skylineHeight(frame, W)], frame);
    assert.deepEqual(sizeOf(renderExample("sequence", { ...plain, frame }, "t")), [960, 600 + skylineHeight(frame, 960)], frame);
  }
});

test("a picture with a skyline keeps the shape of its page", () => {
  const { plan } = planOf("Start -> End", { prefer: "TD", page: 380 });
  for (const frame of frames) for (const ratio of [16 / 9, 297 / 210, 1120 / 860, 1, 210 / 297, 9 / 16]) {
    const [w, h] = sizeOf(renderUserDiagram({ ...recipeOf("blueprint"), frame }, "t", { plan, title: "Trip", ratio }));
    assert.ok(Math.abs(w - h * ratio) <= 1.5, `${frame}: ${w}x${h} is not ${ratio.toFixed(2)}`);
  }
});
