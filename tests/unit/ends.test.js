import assert from "node:assert/strict";
import { test } from "node:test";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { inkOf } from "../../core/draw/connector.js";
import { endsOf, renderEnds } from "../../core/draw/ends.js";
import { planOf } from "../../core/plan.js";
import { buildPromptFromRecipe } from "../../core/style/prompt.js";
import { recipeOf, templates } from "../content.js";
import { tangles } from "../contract/extra.js";

const LONDON = recipeOf("london");
const TOKYO = recipeOf("tokyo");
const LEAN = /rotate\((-?36)\)/g;
const VEHICLE = /<rect x="[\d.-]+" y="[\d.-]+" width="34" height="19.5"|<path d="M2 0.8H35.4/g;
const planned = (text, options) => planOf(text, options).plan;
const hatsOn = (text, { recipe = LONDON, ...options } = {}) => {
  const plan = planned(text, options);
  const hats = endsOf(recipe, plan);
  assert.deepEqual([...renderEnds(recipe, plan).matchAll(LEAN)].map(([, lean]) => Number(lean)), hats.map((hat) => hat.lean));
  return Object.fromEntries(hats.map(({ side, node }) => [side, node.id]));
};
const meets = (a, b, room = 0) => a.x < b.x + b.w + room && a.x + a.w > b.x - room && a.y < b.y + b.h + room && a.y + a.h > b.y - room;

test("a bowler hangs on the top left of where a diagram starts", () => {
  assert.deepEqual(hatsOn("flowchart TD\n a[one] --> b\n s([start]) --> a\n t([also]) --> a"), { left: "s" });
  assert.deepEqual(hatsOn("flowchart LR\n s([start]) --> a[one]\n a --> s"), { left: "s" });
  assert.deepEqual(hatsOn("sequenceDiagram\n participant W as web\n actor U as user\n actor V as other\n U->>W: hi\n W->>V: hi"), { left: "U" });
});

test("a flowered hat hangs on the last end box, whichever way the diagram runs", () => {
  for (const way of ["TD", "BT", "LR", "RL"]) {
    assert.deepEqual(hatsOn(`flowchart ${way}\n s([start]) --> b{ok?}\n b -->|no| x([sent back])\n b -->|yes| c[one] --> e([end])`), { left: "s", right: "e" }, way);
  }
  const long = `flowchart LR\n s([start])${Array.from({ length: 9 }, (_, i) => ` --> n${i}[step number ${i}]`).join("")} --> e([end])\n n6 --> x([early])`;
  assert.deepEqual(hatsOn(long, { paper: "a4" }), { left: "s", right: "e" });
  assert.deepEqual(hatsOn("stateDiagram-v2\n [*] --> A\n A --> B\n B --> A\n B --> [*]"), { left: "__start_0", right: "__end_0" });
  assert.deepEqual(hatsOn("flowchart TD\n s([start]) --> a[one]\n a --> d[(store)]"), { left: "s" });
});

test("the hats hang where the whole diagram starts and ends, not on a loose box or an inner state", () => {
  assert.deepEqual(hatsOn("flowchart TD\n note([legend])\n s([start]) --> a[one] --> e([end])"), { left: "s", right: "e" });
  assert.deepEqual(hatsOn("stateDiagram-v2\n state Order {\n [*] --> New\n New --> [*]\n }\n [*] --> Order\n Order --> [*]"), { left: "__start_0", right: "__end_0" });
});

test("plain steps start and end with a hat, whatever shape the last box has", () => {
  assert.deepEqual(hatsOn("one\ntwo\nthree"), { left: "one", right: "three" });
  assert.deepEqual(hatsOn("one\ntwo\nthree", { focus: "three" }), { left: "one", right: "three" });
  assert.deepEqual(hatsOn("one\ntwo\nthree", { paper: "a4" }), { left: "one", right: "three" });
  assert.deepEqual(hatsOn("one -> ok?\nok? -> early: no\nok? -> two: yes\ntwo -> three"), { left: "one", right: "three" });
  assert.deepEqual(hatsOn("one -> two\ntwo -> one"), { left: "one" });
});

test("each marker is chosen on its own", () => {
  const both = "flowchart TD\n s([start]) --> a[one] --> e([end])";
  assert.deepEqual(hatsOn(both, { recipe: { ...LONDON, startMark: "none" } }), { right: "e" });
  assert.deepEqual(hatsOn(both, { recipe: { ...LONDON, endMark: "none" } }), { left: "s" });
  const mixed = renderEnds({ ...recipeOf("blueprint"), startMark: "ticket", endMark: "flower-hat" }, planned(both));
  assert.equal([...mixed.matchAll(/rotate\(-22\)/g)].length, 1);
  assert.deepEqual([...mixed.matchAll(LEAN)].map(([, lean]) => lean), ["36"]);
});

test("no hat hangs in a group, or where nothing starts or ends", () => {
  assert.deepEqual(hatsOn("flowchart TD\n subgraph shop\n s([start]) --> a[one] --> e([end])\n end\n a --> b"), {});
  assert.deepEqual(hatsOn("flowchart TD\n a[one] --> b[two]"), {});
  assert.deepEqual(hatsOn("flowchart TD\n s([start]) --> e([end])", { recipe: { ...LONDON, startMark: "none", endMark: "none" } }), {});
});

for (const recipe of [LONDON, TOKYO]) test(`the ${recipe.startMark} and ${recipe.endMark} cover no connector, label, group or other box, and stay on the page`, () => {
  const crowd = (count) => `flowchart TD\n${Array.from({ length: count }, (_, i) => ` n${i}[box ${i}] --> e([end])`).join("\n")}`;
  const texts = [
    ...templates.flatMap((x) => [x.zh.text, x.en.text, x.zh.variant.text, x.en.variant.text]),
    ...["TD", "BT", "LR", "RL"].flatMap((way) => [3, 6].map((count) => crowd(count).replace("TD", way))),
    "flowchart TD\n s([start]) --> a[one]\n a --> s\n a -->|a long label| e([end])\n s --> e",
    "one\ntwo\nthree", "one -> ok?\nok? -> two: yes\nok? -> three: no", "one -> four\ntwo -> four\nthree -> four\none -> five",
  ];
  let seen = 0;
  for (const text of texts) {
    const plan = planned(text);
    for (const { node, box } of endsOf(recipe, plan)) {
      seen++;
      assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.w <= plan.width && box.y + box.h <= plan.height, text);
      for (const e of plan.edges || []) {
        e.points.slice(1).forEach(([x2, y2], i) => {
          const [x1, y1] = e.points[i];
          assert.ok(!meets(box, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) }, 2.5), text);
        });
        if (e.label) assert.ok(!meets(box, e.label), text);
      }
      for (const o of [...plan.nodes.filter((n) => n !== node), ...(plan.clusters || []), ...(plan.groups || [])]) assert.ok(!meets(box, o), text);
    }
  }
  assert.ok(seen > 15, `${seen}`);
  assert.deepEqual(endsOf(recipe, planned(crowd(3))).map(({ node }) => node.id), ["e"]);
  assert.deepEqual(endsOf(recipe, planned(crowd(6))), []);
});

test("markers keep clear of arrowheads and stops, however heavy the lines are", () => {
  let seen = 0;
  const plans = tangles.map((text) => planned(text.replaceAll("[(c)]", "([c])")));
  for (const recipe of [LONDON, TOKYO]) for (const lineStyle of ["none", "metro", "rail", "iron"]) for (const strokeWeight of [1, 4]) {
    const heavy = { ...recipe, lineStyle, strokeWeight };
    for (const plan of plans) {
      const inks = plan.edges.flatMap((e) => inkOf(heavy, e));
      for (const { box } of endsOf(heavy, plan)) {
        seen++;
        assert.ok(!inks.some((ink) => meets(box, ink)), `${lineStyle} ${strokeWeight}`);
      }
    }
  }
  assert.ok(seen > 100, `${seen}`);
});

test("an end box that is also the key box keeps its marker and gets no bus or train", () => {
  const draw = (recipe, key) => renderUserDiagram(recipe, "t", { plan: planned(`flowchart TD\n s([start]) --> a[one] --> e([end])\n class ${key} core`), title: "" });
  for (const recipe of [LONDON, TOKYO]) {
    assert.equal(endsOf(recipe, planned("flowchart TD\n s([start]) --> a[one] --> e([end]):::core")).length, 2);
    assert.equal([...draw(recipe, "a").matchAll(VEHICLE)].length, 1);
    assert.equal([...draw(recipe, "e").matchAll(VEHICLE)].length, 0);
  }
});

test("a ticket hangs on the first box and a stamp on the last one", () => {
  const marks = renderEnds(TOKYO, planned("flowchart TD\n s([start]) --> a[one] --> e([end])"));
  assert.equal([...marks.matchAll(/rotate\(-22\)/g)].length, 1);
  assert.equal([...marks.matchAll(/<circle r="13"/g)].length, 1);
  assert.ok(marks.includes("#c8402f"));
  assert.doesNotMatch(marks, /<text|NaN|undefined/);
});

test("the prompt describes each marker at the ends only where there is one", () => {
  assert.match(buildPromptFromRecipe(TOKYO, "Tokyo", "en"), /On the starting box: Punched ticket .*On the last box: Cherry blossom stamp .*no lettering or logo/);
  assert.match(buildPromptFromRecipe(TOKYO, "東京", "zh"), /起點方塊上：車票（.*最後一步上：紀念章（.*不含文字或標誌/);
  assert.doesNotMatch(buildPromptFromRecipe(recipeOf("blueprint"), "x", "en"), /starting box|last box/i);
  assert.match(buildPromptFromRecipe(LONDON, "London", "en"), /Bowler hat \(.*Flowered hat \(.* last box/);
  assert.match(buildPromptFromRecipe(LONDON, "倫敦", "zh"), /圓頂禮帽（.*花飾禮帽（/);
});
