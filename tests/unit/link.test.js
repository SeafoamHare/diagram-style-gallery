import assert from "node:assert/strict";
import { test } from "node:test";
import { buildStandaloneHTML } from "../../core/draw/file.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { layout } from "../../core/layout/index.js";
import { LINK_KEYS, decodeDraw, decodeRecipe, encodeRecipe, submissionUrl } from "../../core/link.js";
import { parse } from "../../core/parse/index.js";
import { findStyleId, searchWords } from "../../core/style/find.js";
import { optionsOf } from "../../core/style/labels.js";
import { RECIPE_FIELDS } from "../../core/style/recipe.js";
import { gallery, json } from "../content.js";

const RECIPE = {
  wallTexture: "pcone", wallColor: "#dad9d4", wallIntensity: 0.13,
  lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.24, shadowMode: "soft", shadowStrength: 0.13,
  glassType: "fluted", glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail",
  nodeStyle: "gallery", nodeSurface: "#faf9f5", nodeSecondary: "#f1f0eb", nodeHeroFill: "#faf4ea", nodeRadius: 0, trimColor: "#cfc9be",
  inkColor: "#1c1d1f", mutedColor: "#404347", accentColor: "#85421a", linkColor: "#27475e",
  strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · 清水模", headerBar: "fluted", frame: "double",
};
const encode = (data) => Buffer.from(JSON.stringify(data)).toString("base64url");

test("every recipe field has a slot in the link, and old links keep working", () => {
  assert.deepEqual([...LINK_KEYS].sort(), [...Object.keys(RECIPE_FIELDS)].sort());
  assert.deepEqual(LINK_KEYS.slice(0, 27), [
    "wallTexture", "wallColor", "wallIntensity", "lightMode", "lightColor", "lightOpacity", "shadowMode", "shadowStrength",
    "glassType", "glassColor", "glassOpacity", "glassBorderColor", "glassHardware", "nodeStyle", "nodeSurface", "nodeSecondary",
    "nodeHeroFill", "nodeRadius", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor", "strokeWeight",
    "titleFont", "eyebrowTag", "headerBar",
  ]);
});

test("a recipe and a diagram survive the round trip", () => {
  const mine = { source: "flowchart LR\n a[顧客 😀] --> b", title: "訂單 & <系統>" };
  const code = encodeRecipe({ name: "我的風格", diagram: "mine", recipe: RECIPE, mine });
  assert.match(code, /^[\w-]+$/);
  assert.deepEqual(decodeRecipe(code, {}), { name: "我的風格", diagram: "mine", recipe: RECIPE, mine });
});

test("the diagram text is left out unless it is on screen", () => {
  const code = encodeRecipe({ name: "", diagram: "flowchart", recipe: RECIPE, mine: { source: "secret", title: "" } });
  assert.ok(!Buffer.from(code, "base64url").toString().includes("secret"));
  assert.equal(decodeRecipe(code, {}).mine, null);
});

test("damaged or hostile links are refused", () => {
  const values = LINK_KEYS.map((k) => RECIPE[k]);
  const evil = [...values];
  evil[1] = '#fff"><script>alert(1)</script>';
  for (const code of ["", "%%%", "abc", encode(null), encode([2, "", 0, values]), encode([1, "", 0, "x"]), encode([1, "", 0, evil])]) {
    assert.equal(decodeRecipe(code, RECIPE), null, code.slice(0, 20));
  }
  assert.equal(decodeRecipe(encode([1, "", 9, values]), RECIPE).diagram, "architecture");
});

test("user text is escaped wherever it is drawn", () => {
  const bad = '<img src=x onerror=alert(1)>"\'&';
  const parsed = parse(`flowchart LR\n subgraph s ["${bad.replace(/"/g, "")}"]\n a["${bad.replace(/"/g, "")}"] -->|"${bad.replace(/"/g, "")}"| b\n end`);
  assert.ok(parsed.ok);
  const mine = { plan: layout(parsed.graph), title: bad };
  for (const out of [renderUserDiagram(RECIPE, "t", mine), buildStandaloneHTML("mine", RECIPE, { title: bad, mine, lang: "en" })]) {
    assert.ok(!/<img/i.test(out));
  }
});

test("submission links open the prefilled issue form", () => {
  const url = new URL(submissionUrl({ name: "孟菲斯", inspiration: "1981", author: "octocat", recipe: RECIPE }));
  assert.equal(url.pathname, "/SeafoamHare/diagram-style-gallery/issues/new");
  assert.equal(url.searchParams.get("template"), "submit-style.yml");
  assert.deepEqual(JSON.parse(url.searchParams.get("recipe")).recipe, RECIPE);
  assert.deepEqual(decodeRecipe(url.searchParams.get("preview").split("#r/")[1], RECIPE).recipe, RECIPE);
  assert.ok(url.href.length < 8000, `${url.href.length} characters`);
});

test("title, bar and frame are part of the picture itself", () => {
  const { graph } = parse("甲 -> 乙");
  const draw = (patch, title = "退貨 <流程>") => renderUserDiagram({ ...RECIPE, ...patch }, "t", { plan: layout(graph), title });
  const size = (svg) => svg.match(/viewBox="0 0 (\S+) (\S+)"/).slice(1).map(Number);
  const plain = draw({ headerBar: "none", frame: "none" }, "");
  for (const headerBar of optionsOf("headerBar")) {
    for (const frame of optionsOf("frame")) {
      const svg = draw({ headerBar, frame });
      assert.ok(svg.includes("退貨 &lt;流程&gt;</text>"), `${headerBar} ${frame}: the title is drawn and escaped`);
      assert.ok(!/NaN|undefined/.test(svg), `${headerBar} ${frame}`);
      assert.ok(size(svg)[1] > size(plain)[1], `${headerBar} ${frame}: the picture grows with its title`);
    }
  }
  const { frame, ...older } = RECIPE;
  assert.equal(renderUserDiagram(older, "t", { plan: layout(graph), title: "" }), draw({ frame: "none" }, ""));
  assert.ok(frame);
});

test("a hand-written link is read even when its encoding is slightly wrong", () => {
  const text = "flowchart TD\n  A[Order arrives] --> B{In stock?}\n  B -->|yes| C[付款]";
  const code = encodeURIComponent;
  for (const written of [
    code(text),
    code(text.replace(/\n/g, "\\n")),
    code(text).replace(/%20/g, "+"),
    code(code(text)),
    code(text.replace(/>/g, "&gt;")),
  ]) assert.deepEqual(decodeDraw(`#draw/crt/${written}`), { styleId: "crt", source: text }, written.slice(0, 60));
  assert.equal(decodeDraw("#draw/crt/付 50% 訂金 -> 出貨%0A出貨 -> C++ 課").source, "付 50% 訂金 -> 出貨\n出貨 -> C++ 課");
  assert.equal(decodeDraw(`#draw/crt/${code("申請退貨 -> 退款").slice(0, -4)}`).source, "申請退貨 -> 退");
  assert.deepEqual(decodeDraw(`#draw/${code("甲 -> 乙\n乙 -> 丙")}`), { styleId: "", source: "甲 -> 乙\n乙 -> 丙" });
  assert.deepEqual(decodeDraw("#draw/"), { styleId: "", source: "" });
  assert.deepEqual(decodeDraw("#draw/crt/GET /a -> 200%0A"), { styleId: "crt", source: "GET /a -> 200\n" }, "slashes need no encoding");
  assert.equal(decodeDraw("#draw/crt/100%").source, "100%");
});

test("a style that was remembered roughly is still found", () => {
  const search = json("search.json");
  const all = gallery.styles.map((id) => ({ id, words: searchWords(id, json(`styles/${id}/style.json`), search) }));
  for (const [asked, id] of [["Blueprint", "blueprint"], ["blue-print", "blueprint"], ["ukiyo-e", "ukiyoe"], ["CRT", "crt"], ["japanese", "ukiyoe"], ["no-such-style", ""], ["", ""]]) {
    assert.equal(findStyleId(asked, all, search.words), id, asked);
  }
});

test("a link shows the same words as the text it was made from", () => {
  for (const text of [
    'flowchart LR\n  A["List&lt;String&gt; items"] --> B',
    "flowchart LR; A[first\\nsecond] --> B[ok]",
    'flowchart LR\n  A["a -&gt; b"] --> C{x &amp; y}',
  ]) assert.equal(decodeDraw(`#draw/crt/${encodeURIComponent(text)}`).source, text);
  const read = (text) => decodeDraw(`#draw/crt/${encodeURIComponent(text)}`).source;
  assert.equal(read("flowchart TD\\n  A[x\\ny] --> B\\n  B -->|a\\nb| C"), "flowchart TD\n  A[x\\ny] --> B\n  B -->|a\\nb| C", "a break inside a name is not the end of a line");
  assert.equal(read("stateDiagram-v2\\nstate A {\\nB\\nC\\n}\\nA --> D"), "stateDiagram-v2\nstate A {\nB\nC\n}\nA --> D");
  assert.equal(read("| a | b |\\n|---|---|\\n| 1 | x |"), "| a | b |\n|---|---|\n| 1 | x |");
});
