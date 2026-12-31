import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { test } from "node:test";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { inkOf } from "../../core/draw/connector.js";
import { decodeRecipe, encodeRecipe } from "../../core/link.js";
import { planOf } from "../../core/plan.js";
import { buildPromptFromRecipe } from "../../core/style/prompt.js";
import { optionsOf } from "../../core/style/labels.js";
import { recipeOf, templates } from "../content.js";
import { tangles } from "../contract/extra.js";

const LONDON = recipeOf("london");
const TOKYO = recipeOf("tokyo");
const BODY = /<g style="pointer-events:none"><rect x="([\d.-]+)" y="([\d.-]+)" width="34" height="19.5"/g;
const CAR = /<g transform="translate\(([\d.-]+) ([\d.-]+)\)" style="pointer-events:none"><path d="M2 0.8H35.4/g;
const draw = (plan, recipe = LONDON) => renderUserDiagram(recipe, "t", { plan, title: "" });
const busesOn = (plan, recipe) => [...draw(plan, recipe).matchAll(BODY)].map(([, x, y]) => ({ x: Number(x), y: Number(y), w: 34, h: 22.5 }));
const carsOn = (plan) => [...draw(plan, TOKYO).matchAll(CAR)].map(([, x, y]) => ({ x: Number(x), y: Number(y), w: 40, h: 18.5 }));
const planned = (text, options) => planOf(text, options).plan;
const meets = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const parkedOn = (plan, bus) => plan.nodes.find((n) => bus.x >= n.x && bus.x + bus.w <= n.x + n.w && Math.abs(n.y - bus.y - bus.h - 1.4) < 0.2)?.id;

test("one bus is parked on the first key box, and none where nothing is marked", () => {
  const two = planned("flowchart TD\n s([start]) --> a[one]:::core\n a --> b[two]:::core\n b --> e([end])");
  assert.deepEqual(busesOn(two).map((bus) => parkedOn(two, bus)), ["a"]);
  assert.equal(busesOn(planned("flowchart TD\n a[one] --> b[two]")).length, 0);
  assert.equal(busesOn(planned("flowchart TD\n a[one] --> b{two}:::core")).length, 0);
  assert.equal(busesOn(two, { ...LONDON, focusMark: "none" }).length, 0);
  const talk = planned("sequenceDiagram\n participant W as web\n participant A as orders\n W->>A: hi", { focus: "A" });
  assert.deepEqual(busesOn(talk).map((bus) => parkedOn(talk, bus)), ["A"]);
});

test("a bus with no room above its box sits on the box's lower corner", () => {
  const crowded = planned("flowchart TD\n a[one] --> k[key]:::core\n b[two] --> k\n c[three] --> k");
  const key = crowded.nodes.find((n) => n.id === "k");
  const buses = busesOn(crowded);
  assert.equal(buses.length, 1);
  assert.equal(parkedOn(crowded, buses[0]), undefined);
  assert.ok(meets(buses[0], key) && buses[0].y + buses[0].h > key.y + key.h);
  assert.ok(buses[0].x + buses[0].w > key.x + key.w);
});

for (const [name, vehiclesOn] of [["bus", busesOn], ["train", carsOn]]) test(`the ${name} covers no connector, name, label or box`, () => {
  const texts = [
    ...templates.flatMap((x) => [x.zh.text, x.en.text, x.zh.variant.text, x.en.variant.text]),
    "flowchart TD\n subgraph a very long name for one group\n k[key]:::core\n end\n a[one] --> k",
    "flowchart TD\n a --> k[key]:::core\n b --> k\n c --> k\n d --> k\n e --> k\n k --> a",
    "flowchart LR\n a -->|a long label| k[key]:::core\n k --> b\n b --> k\n c --> k",
  ];
  let seen = 0;
  for (const text of texts) {
    const first = planned(text);
    for (const { id, shape } of first.nodes) {
      if (shape === "diamond") continue;
      const plan = planned(text, { focus: id });
      for (const bus of vehiclesOn(plan)) {
        seen++;
        assert.ok(bus.x >= 0 && bus.y >= 0, text);
        for (const e of plan.edges || []) {
          e.points.slice(1).forEach(([x2, y2], i) => {
            const [x1, y1] = e.points[i];
            assert.ok(!meets(bus, { x: Math.min(x1, x2) - 2.5, y: Math.min(y1, y2), w: Math.abs(x2 - x1) + 5, h: Math.abs(y2 - y1) }), `${id} in ${text}`);
          });
          if (e.label) assert.ok(!meets(bus, e.label), `${id} in ${text}`);
        }
        for (const n of plan.nodes) assert.ok(!meets(bus, n) || (n.id === id && bus.y + bus.h > n.y + n.h), `${id} in ${text}`);
      }
    }
  }
  assert.ok(seen > 50, `${seen}`);
  const grouped = planned("flowchart TD\n subgraph a very long name for one group\n k[key]:::core\n end\n a[one] --> k");
  const [group] = grouped.clusters;
  assert.deepEqual(vehiclesOn(grouped).map((bus) => bus.x >= group.x && bus.y >= group.y && bus.x + bus.w <= group.x + group.w && bus.y + bus.h <= group.y + group.h), [true]);
});

test("a bus keeps clear of the whole connector, however heavy it is", () => {
  let seen = 0;
  const plans = tangles.flatMap((text) => {
    const key = planned(text).nodes.find((n) => n.shape === "box");
    return key ? [planned(text, { focus: key.id })] : [];
  });
  for (const lineStyle of optionsOf("lineStyle")) for (const strokeWeight of [1, 4]) {
    const recipe = { ...LONDON, lineStyle, strokeWeight };
    for (const plan of plans) {
      for (const bus of busesOn(plan, recipe)) {
        seen++;
        assert.ok(!plan.edges.flatMap((e) => inkOf(recipe, e)).some((ink) => meets(bus, ink)), `${lineStyle} ${strokeWeight}`);
      }
    }
  }
  assert.ok(seen > 100, `${seen}`);
});

test("one railway car stops on the first key box, behind the connectors", () => {
  const two = planned("flowchart TD\n s([start]) --> a[one]:::core\n a --> b[two]:::core\n b --> e([end])");
  assert.deepEqual(carsOn(two).map((car) => parkedOn(two, car)), ["a"]);
  assert.equal(carsOn(planned("flowchart TD\n a[one] --> b[two]")).length, 0);
  const svg = draw(two, TOKYO);
  assert.ok(svg.search(CAR) < svg.indexOf('data-layer="connectors"'));
});

test("the bus is drawn behind the connectors", () => {
  const svg = draw(planned("flowchart TD\n a --> k[key]:::core"));
  assert.ok(svg.search(BODY) > 0 && svg.search(BODY) < svg.indexOf('data-layer="connectors"'));
});

test("a marker travels in a link with or without a line style, and other links stay as they were", () => {
  const code = (recipe) => encodeRecipe({ name: "", diagram: "mine", recipe });
  const values = (recipe) => JSON.parse(Buffer.from(code(recipe), "base64url").toString())[3];
  const blueprint = recipeOf("blueprint");
  const marked = { ...blueprint, focusMark: "bus" };
  assert.deepEqual(decodeRecipe(code(marked), {}).recipe, marked);
  assert.deepEqual(decodeRecipe(code(LONDON), {}).recipe, LONDON);
  assert.equal(values(marked).length, 30);
  const ended = { ...blueprint, endMarks: "ticket" };
  assert.deepEqual(decodeRecipe(code(ended), {}).recipe, ended);
  assert.deepEqual(decodeRecipe(code(TOKYO), {}).recipe, TOKYO);
  assert.equal(values(ended).length, 31);
  assert.equal(code({ ...blueprint, endMarks: "none" }), code(blueprint));
  assert.equal(values({ ...blueprint, lineStyle: "metro" }).length, 29);
  assert.equal(code({ ...blueprint, focusMark: "none" }), code(blueprint));
});

test("the prompt describes the marker only where there is one, and asks for no particular model", () => {
  assert.match(buildPromptFromRecipe(LONDON, "London", "en"), /Double-decker bus .*no logo, lettering or particular model/);
  assert.match(buildPromptFromRecipe(LONDON, "倫敦", "zh"), /不含標誌、文字或特定車款/);
  assert.match(buildPromptFromRecipe(TOKYO, "Tokyo", "en"), /Railway car .*no logo, lettering or particular model/);
  assert.doesNotMatch(buildPromptFromRecipe(recipeOf("blueprint"), "x", "en"), /key box/i);
});
