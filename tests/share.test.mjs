import assert from "node:assert/strict";
import { test } from "node:test";

globalThis.window = globalThis;
globalThis.location = new URL("https://example.test/gallery/index.html?lang=en#composer");
await import("../flow-layout.js");
await import("../templates.js");
await import("../draw.js");
await import("../share.js");
const { DiagramEngine: E, ShareKit: S } = globalThis;

const RECIPE = {
  wallTexture: "pcone", wallColor: "#dad9d4", wallIntensity: 0.13,
  lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.24, shadowMode: "soft", shadowStrength: 0.13,
  glassType: "fluted", glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail",
  nodeStyle: "gallery", nodeSurface: "#faf9f5", nodeSecondary: "#f1f0eb", nodeHeroFill: "#faf4ea", nodeRadius: 0, trimColor: "#cfc9be",
  inkColor: "#1c1d1f", mutedColor: "#404347", accentColor: "#85421a", linkColor: "#27475e",
  strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · 清水模", headerBar: "fluted",
};
const encode = (data) => Buffer.from(JSON.stringify(data)).toString("base64url");

test("every recipe field has a slot in the link, and old links keep working", () => {
  assert.deepEqual([...S.LINK_KEYS].sort(), [...E.RECIPE_KEYS].sort());
  // Links store values by position. Add new fields at the end; never reorder.
  assert.deepEqual(S.LINK_KEYS.slice(0, 27), [
    "wallTexture", "wallColor", "wallIntensity", "lightMode", "lightColor", "lightOpacity", "shadowMode", "shadowStrength",
    "glassType", "glassColor", "glassOpacity", "glassBorderColor", "glassHardware", "nodeStyle", "nodeSurface", "nodeSecondary",
    "nodeHeroFill", "nodeRadius", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor", "strokeWeight",
    "titleFont", "eyebrowTag", "headerBar",
  ]);
});

test("a recipe and a diagram survive the round trip", () => {
  const mine = { source: "flowchart LR\n a[顧客 😀] --> b", title: "訂單 & <系統>" };
  const code = S.encodeRecipe({ name: "我的風格", diagram: "mine", recipe: RECIPE, mine });
  assert.match(code, /^[\w-]+$/);
  assert.deepEqual(S.decodeRecipe(code, {}), { name: "我的風格", diagram: "mine", recipe: RECIPE, mine });
});

test("the diagram text is left out unless it is on screen", () => {
  const code = S.encodeRecipe({ name: "", diagram: "flowchart", recipe: RECIPE, mine: { source: "secret", title: "" } });
  assert.ok(!Buffer.from(code, "base64url").toString().includes("secret"));
  assert.equal(S.decodeRecipe(code, {}).mine, null);
});

test("damaged or hostile links are refused", () => {
  const values = S.LINK_KEYS.map((k) => RECIPE[k]);
  const evil = [...values];
  evil[1] = '#fff"><script>alert(1)</script>';
  for (const code of ["", "%%%", "abc", encode(null), encode([2, "", 0, values]), encode([1, "", 0, "x"]), encode([1, "", 0, evil])]) {
    assert.equal(S.decodeRecipe(code, RECIPE), null, code.slice(0, 20));
  }
  assert.equal(S.decodeRecipe(encode([1, "", 9, values]), RECIPE).diagram, "architecture");
});

test("user text is escaped wherever it is drawn", () => {
  const bad = '<img src=x onerror=alert(1)>"\'&';
  const parsed = globalThis.FlowLayout.parse(`flowchart LR\n subgraph s ["${bad.replace(/"/g, "")}"]\n a["${bad.replace(/"/g, "")}"] -->|"${bad.replace(/"/g, "")}"| b\n end`);
  assert.ok(parsed.ok);
  const mine = { plan: globalThis.FlowLayout.layout(parsed.graph), title: bad };
  for (const out of [E.renderDiagramSVG("mine", RECIPE, "t", mine), E.buildStandaloneHTML("mine", RECIPE, bad, mine)]) {
    assert.ok(!/<img/i.test(out));
  }
});

test("submission links open the prefilled issue form", () => {
  const url = new URL(S.submissionUrl({ name: "孟菲斯", inspiration: "1981", author: "octocat", recipe: RECIPE }));
  assert.equal(url.pathname, "/SeafoamHare/diagram-style-gallery/issues/new");
  assert.equal(url.searchParams.get("template"), "submit-style.yml");
  assert.deepEqual(JSON.parse(url.searchParams.get("recipe")).recipe, RECIPE);
  assert.ok(url.href.length < 8000, `${url.href.length} characters`);
});
