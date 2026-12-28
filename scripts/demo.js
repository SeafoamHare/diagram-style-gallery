import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { choose, inTurn } from "../core/choose.js";
import { decorationIcon } from "../core/draw/decorations.js";
import { renderUserDiagram } from "../core/draw/diagram.js";
import { FONT_MONO, FONT_SANS, GOOGLE_FONTS_LINK } from "../core/draw/fonts.js";
import { isSkyline, skylineIcon } from "../core/draw/skyline.js";
import { planExample } from "../core/plan.js";
import { SITE } from "../core/project.js";
import { optionsOf, shortLabel } from "../core/style/labels.js";
import { sanitizeRecipe } from "../core/style/recipe.js";

const USAGE = `Usage: node scripts/demo.js [--out folder] [--mp4] [--frames 0,5.5,9]

  Records the demonstration at the top of the READMEs, in both languages,
  as .github/assets/demo.zh.webp and demo.en.webp. Needs ffmpeg.
  --out      write somewhere else
  --mp4      also write an MP4 of each, for posts
  --frames   only take pictures at these seconds, to look at, and say when each part begins`;

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CONTENT = join(ROOT, "content");
const LANGS = ["zh", "en"];
const STAGE = { width: 1200, height: 675 };
const FPS = 24;
const FLIPS = 15;
const ICONS = 7;
const CITIES = 4;
const WALLS = 12;

const args = process.argv.slice(2);
const valueOf = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const stop = (message) => { console.error(message); process.exit(2); };
const known = ["--out", "--mp4", "--frames"];
if (args.some((arg, i) => arg.startsWith("--") ? !known.includes(arg) : !["--out", "--frames"].includes(args[i - 1]))) stop(USAGE);
const out = valueOf("--out") ?? join(ROOT, ".github", "assets");
const stills = valueOf("--frames")?.split(",").map(Number);
if (stills?.some(Number.isNaN)) stop(USAGE);
if (!stills && spawnSync("ffmpeg", ["-version"]).status !== 0) stop("ffmpeg is needed to make the animation.");

const json = (...path) => JSON.parse(readFileSync(join(CONTENT, ...path), "utf8"));
const gallery = json("gallery.json");
const config = JSON.parse(readFileSync(join(ROOT, "config.json"), "utf8"));
const settings = config.demo ?? {};
const example = json("example.json");
const pages = json("i18n", "pages.json");
const english = json("i18n", "interface.en.json");
const { mainColor: MAIN_COLOURS } = json("maker", "colour.json");
const { wallColor: WALL_COLOURS } = json("maker", "wall.json");
const say = (lang, zh, ...values) => (lang === "en" ? english[zh] ?? stop(`"${zh}" has no English in content/i18n/interface.en.json`) : zh)
  .replace(/\{(\d)\}/g, (_, i) => values[i]);
const including = (all, wanted, count) => (all.slice(0, count).includes(wanted) ? all.slice(0, count) : [...all.slice(0, count - 1), wanted]);

const drawable = gallery.styles.map((id) => ({ id, ...json("styles", id, "style.json") })).filter((style) => style.recipe);
const inMix = inTurn(drawable, (style) => style.category, gallery.categories.map(({ id }) => id), config.gallery?.mix);
const named = new Set((settings.styles ?? []).filter((id) => drawable.some((style) => style.id === id))).size;
const all = choose(inMix, FLIPS + 2, settings.styles).slice(0, FLIPS + 2);
const ending = named > 2 ? all[named - 1] : all.at(-1);
const [typingStyle, luckyStyle] = all;
const flipping = [...all.slice(2).filter((style) => style !== ending), ending];
const shownTotal = `${Math.floor(drawable.length / 10) * 10}+`;

const cities = optionsOf("wallTexture").filter(isSkyline);
const city = settings.wallTexture ?? cities[0];
if (!cities.includes(city)) stop(`config.json, demo.wallTexture: "${city}" is not a city skyline`);
const wallColour = settings.wallColor ?? WALL_COLOURS[0].hex;
if (!WALL_COLOURS.some(({ hex }) => hex === wallColour)) stop(`config.json, demo.wallColor: ${wallColour} is not in content/maker/wall.json`);
const kinds = optionsOf("decoration").filter((kind) => kind !== "none");
const decoration = settings.decoration ?? kinds[0];
if (!kinds.includes(decoration)) stop(`config.json, demo.decoration: there is no "${decoration}"`);
const withSkyline = sanitizeRecipe({ wallTexture: city }, typingStyle.recipe).recipe;
const withWall = sanitizeRecipe({ wallColor: wallColour }, withSkyline).recipe;
const cityTiles = including(cities, city, CITIES);
const wallSwatches = including(WALL_COLOURS.map(({ hex }) => hex), wallColour, WALLS);
const icons = including(kinds, decoration, ICONS);

const STEP = /^(.+?)\s*->\s*(.+?)(?:\s*[:：]\s*.+)?$/;
function scriptOf(lang) {
  const lines = example[lang];
  const picture = planExample(lines.join("\n"));
  const { edges, nodes } = picture.plan;
  const decorated = { ...picture, plan: { ...picture.plan, decorations: { [nodes[0].id]: decoration } } };
  const shown = new Set();
  const steps = lines.map((line) => {
    const [, from, to] = line.match(STEP) ?? [];
    if (!from) return { line, heading: true, nodes: [], edges: [] };
    const edge = edges.findIndex((e) => e.from === from.trim() && e.to === to.trim());
    if (edge < 0) stop(`content/example.json: "${line}" is not a line of the picture`);
    const added = [from.trim(), to.trim()].filter((id) => !shown.has(id) && shown.add(id));
    return { line, heading: false, nodes: added, edges: [edge] };
  });
  const draw = (recipe, name, plan = decorated) => ({ wall: recipe.wallColor, svg: renderUserDiagram(recipe, `demo-${name}`, plan) });
  const short = (field, value) => shortLabel(field, value, lang);
  const card = pages[lang].home.card;
  return {
    steps,
    labelled: edges.map((e, i) => (e.label ? i : -1)).filter((i) => i >= 0),
    edgeCount: edges.length,
    decorated: nodes[0].id,
    looks: [
      draw(typingStyle.recipe, "typing", picture),
      draw(withSkyline, "skyline", picture),
      draw(withWall, "wall", picture),
      draw(withWall, "decorated"),
      draw(luckyStyle.recipe, luckyStyle.id),
      ...flipping.map((style) => draw(style.recipe, style.id)),
    ],
    mainColours: MAIN_COLOURS.map(({ hex }) => hex),
    cities: cityTiles.map((id) => ({ svg: skylineIcon(typingStyle.recipe, id), name: short("wallTexture", id).replace(/天際線$| skyline$/i, "") })),
    city: cityTiles.indexOf(city),
    walls: wallSwatches,
    wall: wallSwatches.indexOf(wallColour),
    icons: icons.map((kind) => decorationIcon(withWall, kind)),
    iconLook: { wall: withWall.wallColor, ink: withWall.inkColor },
    decoration: icons.indexOf(decoration),
    layers: ["底牆材質", "空間光影", "玻璃隔間", "家具與掛飾", "色彩、動線與字體"].map((name) => say(lang, name)),
    wallBefore: `${short("wallTexture", typingStyle.recipe.wallTexture)} · ${typingStyle.recipe.wallColor}`,
    wallAfter: [`${short("wallTexture", city)} · ${typingStyle.recipe.wallColor}`, `${short("wallTexture", city)} · ${wallColour}`],
    texts: {
      typed: say(lang, "你打的字"),
      advanced: say(lang, "進階設定"),
      main: say(lang, "主色"),
      original: say(lang, "原色"),
      decorations: say(lang, "小裝飾"),
      materials: say(lang, "五層材質"),
      cities: say(lang, "城市天際線"),
      walls: say(lang, "底牆色彩（選深色自動切換暗室文字）").replace(/（.*|\s*\(.*/, ""),
      lucky: say(lang, "隨便換一套"),
      count: say(lang, "{0} 套風格", "{0}"),
      total: shownTotal,
      heading: card.heading,
      lead: card.lead.replace("{0}", shownTotal),
      address: SITE.replace(/^https:\/\//, "").replace(/\/$/, ""),
    },
  };
}

const page = (script) => `<!doctype html>
<link rel="stylesheet" href="${GOOGLE_FONTS_LINK}">
<style>
*{box-sizing:border-box;margin:0}
body{width:${STAGE.width}px;height:${STAGE.height}px;overflow:hidden}
#stage{position:relative;width:100%;height:100%;overflow:hidden;color:#17181a;font-family:${FONT_SANS}}
#camera{position:absolute;inset:0;transform-origin:0 0}
#typedLabel{position:absolute;left:48px;top:104px;font-size:16px;color:#4b4e54}
#typed{position:absolute;left:48px;top:134px;width:412px;height:318px;padding:18px 20px;border:1px solid rgba(23,24,26,.22);border-radius:12px;background:#fff;font:17.5px/1.72 ${FONT_MONO};white-space:pre-wrap;overflow:hidden}
#caret{display:inline-block;width:2px;height:1.15em;margin-bottom:-.2em;background:#17181a}
#panel{position:absolute;left:48px;top:44px;width:412px;height:507px;padding:16px 18px;border:1px solid rgba(23,24,26,.22);border-radius:12px;background:#fff;overflow:hidden}
#panel h3{font-size:14px;font-weight:600;margin-bottom:8px}
#panel h4{font-size:12px;font-weight:500;color:#5e6168;margin:10px 0 6px}
.dots{display:flex;gap:6px;align-items:center}
.original{padding:5px 11px;border-radius:99px;font-size:12.5px;font-weight:600;background:#17181a;color:#fff}
.main{width:26px;height:26px;border-radius:50%}
#summary{display:flex;align-items:center;gap:8px;margin-top:14px;padding:10px 0 4px;border-top:1px solid rgba(23,24,26,.13);font-size:15px;font-weight:600}
.turn{display:inline-block;font-size:11px;transition:none}
#more,#wallBody{overflow:hidden}
#more section{padding-top:12px}
.icons{display:flex;gap:6px}
.icon{width:42px;height:42px;border-radius:9px;border:1px solid rgba(23,24,26,.18);display:grid;place-items:center;outline:2px solid transparent;outline-offset:2px}
.icon svg{width:30px;height:30px}
.row{display:flex;align-items:center;gap:9px;padding:5px 9px;border:1px solid rgba(23,24,26,.13);border-radius:8px;margin-top:5px;font-size:13.5px}
.row b{font:600 11px ${FONT_MONO};color:#4b4e54;background:#f1f0ec;border-radius:4px;padding:2px 5px}
.row span{font-weight:600;white-space:nowrap}
.row em{margin-left:auto;font:11px ${FONT_MONO};font-style:normal;color:#5e6168;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px}
#wallBody{padding:0 2px}
.cities{display:flex;gap:6px}
.city{width:84px;border-radius:8px;border:1px solid rgba(23,24,26,.18);padding:4px;text-align:center;font-size:11.5px;outline:2px solid transparent;outline-offset:1px}
.city span{display:block;height:34px;border-radius:5px;background:#f4f7fb;overflow:hidden}
.city svg{width:100%;height:100%}
.walls{display:flex;gap:5px}
.wall{width:24px;height:24px;border-radius:50%;border:1px solid rgba(23,24,26,.2);outline:2px solid transparent;outline-offset:2px}
#arrow{position:absolute;left:465px;top:279px;font-size:24px;line-height:1;color:#1d4d57}
#picture{position:absolute;left:492px;top:44px;width:660px;height:507px;border-radius:14px;overflow:hidden;box-shadow:0 10px 28px rgba(20,22,26,.14)}
.look{position:absolute;inset:0}
.look svg{display:block;width:100%;height:100%}
#lucky{position:absolute;left:492px;top:574px;padding:9px 16px;border-radius:9px;border:1px solid rgba(23,24,26,.25);background:#fff;font-size:15px;font-weight:600}
#scrim{position:absolute;inset:0;z-index:6;background:linear-gradient(90deg,rgba(14,15,18,.9) 0%,rgba(14,15,18,.82) 36%,rgba(14,15,18,.35) 58%,rgba(14,15,18,0) 72%)}
#promo{position:absolute;z-index:6;left:72px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center;color:#fff}
#big{font-size:34px;font-weight:600;line-height:1;transform-origin:0 70%;white-space:nowrap}
#big b{display:inline-block;font-size:150px;font-weight:700;letter-spacing:-.04em;margin-right:10px;font-variant-numeric:tabular-nums;transform-origin:0 80%}
#heading{margin-top:22px;font-size:36px;font-weight:700;line-height:1.3;white-space:pre-line}
#lead{margin-top:14px;font-size:18px;line-height:1.6;color:#d4d6da;white-space:pre-line}
#address{margin-top:22px;align-self:flex-start;padding:9px 16px;border-radius:99px;background:#f4f3ef;color:#17181a;font:600 16px ${FONT_MONO}}
.ripple{position:absolute;left:0;top:0;border-radius:50%;border:2px solid #1d4d57;background:rgba(29,77,87,.12)}
#cursor{position:absolute;z-index:7;left:0;top:0;width:26px;height:26px;margin:-3px 0 0 -4px;transform-origin:4px 3px}
</style>
<div id="stage"><div id="camera">
  <p id="typedLabel"></p><div id="typed"><span id="text"></span><span id="caret"></span></div>
  <div id="panel">
    <h3 id="mainTitle"></h3><div class="dots" id="mains"></div>
    <div id="summary"><span class="turn" id="turn">▶</span><span id="advanced"></span></div>
    <div id="more">
      <section><h3 id="iconTitle"></h3><div class="icons" id="icons"></div></section>
      <section><h3 id="layerTitle"></h3><div id="rows"></div></section>
    </div>
  </div>
  <span id="arrow">→</span>
  <div id="picture"></div>
  <div id="lucky"></div>
  <div id="scrim"></div>
  <div id="promo"><p id="big"><b></b></p><p id="heading"></p><p id="lead"></p><p id="address"></p></div>
  <svg id="cursor" viewBox="0 0 24 24"><path d="M3 2l7 19 2.6-7.4L20 11z" fill="#17181a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>
</div></div>
<script>
const S = ${JSON.stringify(script)};
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
const out = (x) => 1 - (1 - clamp(x)) ** 3;
const bounce = (x) => { x = clamp(x) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; };
const spring = (dt, depth) => (dt < 0 ? 1 : dt < 0.07 ? 1 - depth * dt / 0.07 : 1 - depth * Math.exp(-(dt - 0.07) * 6) * Math.cos((dt - 0.07) * 16));
const between = (t, from, to) => clamp((t - from) / (to - from));
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (x, y, k) => x.map((v, i) => v + (y[i] - v) * k);
const BG = rgb("#f4f3ef");
const TINT = 0.1;
const T = S.texts;

$("typedLabel").textContent = T.typed;
$("mainTitle").textContent = T.main;
$("advanced").textContent = T.advanced;
$("iconTitle").textContent = T.decorations;
$("layerTitle").textContent = T.materials;
$("lucky").textContent = "🎲 " + T.lucky;
const [before, after] = T.count.split("{0}");
$("big").append(after.trim());
$("heading").textContent = T.heading;
$("lead").textContent = T.lead;
$("address").textContent = T.address;
$("mains").innerHTML = '<span class="original">' + T.original + "</span>" + S.mainColours.map((hex) => '<span class="main" style="background:' + hex + '"></span>').join("");
$("icons").innerHTML = S.icons.map((svg) => '<span class="icon" style="background:' + S.iconLook.wall + ";color:" + S.iconLook.ink + '">' + svg + "</span>").join("");
$("rows").innerHTML = S.layers.map((name, i) => '<div class="row"><b>0' + (i + 1) + "</b><span>" + name + '</span><em></em><span class="turn">▶</span></div>'
  + (i === 0 ? '<div id="wallBody"><h4>' + T.cities + '</h4><div class="cities">' + S.cities.map((c) => '<div class="city"><span>' + c.svg + "</span>" + c.name + "</div>").join("")
    + "</div><h4>" + T.walls + '</h4><div class="walls">' + S.walls.map((hex) => '<span class="wall" style="background:' + hex + '"></span>').join("") + "</div></div>" : "")).join("");
for (const look of S.looks) $("picture").insertAdjacentHTML("beforeend", '<div class="look" style="background:' + look.wall + '">' + look.svg + "</div>");

const looks = [...document.querySelectorAll(".look")].map((el) => {
  const svg = el.querySelector("svg");
  svg.setAttribute("preserveAspectRatio", "xMaxYMid meet");
  const connectors = svg.querySelector('[data-layer="connectors"]');
  const paths = [...connectors.querySelectorAll("path")];
  const group = connectors.parentElement;
  const ornaments = [...group.children].filter((child) => child.style.pointerEvents === "none");
  const labels = [...group.children].filter((child) => child.tagName === "text")
    .map((text) => [text, text.previousElementSibling?.tagName === "rect" ? text.previousElementSibling : undefined]);
  const extras = [...group.children].filter((child) => child !== connectors && !child.dataset.node && !ornaments.includes(child) && !labels.flat().includes(child));
  const isTraced = paths.length === S.edgeCount && !paths.some((p) => p.getAttribute("stroke-dasharray"));
  if (isTraced) for (const p of paths) { p.setAttribute("pathLength", "1"); p.dataset.marker = p.getAttribute("marker-end") ?? ""; }
  const nodes = Object.fromEntries([...svg.querySelectorAll("[data-node]")].map((g) => [g.dataset.node, g]));
  for (const g of Object.values(nodes)) { g.style.transformBox = "fill-box"; g.style.transformOrigin = "center"; }
  return { el, heading: svg.querySelector('[data-layer="heading"]'), connectors, paths, labels, extras, ornaments, nodes, isTraced };
});
const icons = [...document.querySelectorAll(".icon")];
const cityTiles = [...document.querySelectorAll(".city")];
const walls = [...document.querySelectorAll(".wall")];
const rows = [...document.querySelectorAll(".row")];
const PICTURE_AT = { left: 492, top: 44, width: 660, height: 507 };
const FULL = { left: 0, top: 0, width: ${STAGE.width}, height: ${STAGE.height} };

const typedLines = S.steps.map((s) => s.line);
const chars = typedLines.join("\\n").length;
const TYPE_START = 0.3, TYPING = 1.5, LINE_PAUSE = 0.03;
const perChar = (TYPING - LINE_PAUSE * typedLines.length) / chars;
let clock = TYPE_START;
const lineEnds = typedLines.map((line) => { clock += line.length * perChar; const end = clock; clock += LINE_PAUSE; return end; });
const charAt = (t) => {
  let shown = 0, at = TYPE_START;
  for (const [i, line] of typedLines.entries()) {
    const n = clamp((t - at) / (line.length * perChar)) * line.length;
    shown += Math.floor(n);
    if (n < line.length) return shown;
    at = lineEnds[i] + LINE_PAUSE;
    if (t >= lineEnds[i]) shown += 1;
  }
  return shown;
};
const typed = lineEnds.at(-1);
const reveals = { heading: [], nodes: {}, edges: {} };
S.steps.forEach((step, i) => {
  if (step.heading) reveals.heading.push(lineEnds[i]);
  for (const id of step.nodes) reveals.nodes[id] = lineEnds[i];
  for (const e of step.edges) reveals.edges[e] = lineEnds[i] + 0.04;
});

const SWAP = typed + 0.2;
const ADVANCED = SWAP + 0.35;
const openAt = ADVANCED + 0.35, layerAt = ADVANCED + 0.85, cityAt = ADVANCED + 1.4, wallAt = ADVANCED + 1.9, iconAt = ADVANCED + 2.45, decoratedAt = ADVANCED + 2.95;
const LUCKY = ADVANCED + 3.4;
const luckyAt = LUCKY + 0.4;
const FLIP = LUCKY + 1.9;
const FIRST_FLIP = 5;
const GAP_COUNT = S.looks.length - FIRST_FLIP - 1;
const gaps = Array.from({ length: GAP_COUNT }, (_, i) => 0.36 * (0.07 / 0.36) ** (i / (GAP_COUNT - 1)));
const flips = [];
for (let k = 0, at = FLIP + 0.3; k <= GAP_COUNT; at += gaps[k] ?? 0, k++) flips.push(at);
const landed = flips.at(-1);
const ENDING = landed + 0.15;
const RESET = landed + 2.7;
const END = RESET + 0.9;

const moreHeight = $("more").scrollHeight, wallHeight = $("wallBody").scrollHeight;
const opened = (t) => [ease(between(t, openAt, openAt + 0.4)), ease(between(t, layerAt, layerAt + 0.35))];
const at = (el, t) => {
  const [more, wall] = opened(t);
  $("more").style.height = moreHeight * more + "px";
  $("wallBody").style.height = wallHeight * wall + "px";
  return box(el);
};
const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
const LUCKY_SPOT = box($("lucky"));
const SUMMARY_SPOT = at($("summary"), 0), ROW_SPOT = at(rows[0], openAt + 1);
const CITY_SPOT = at(cityTiles[S.city], layerAt + 1), WALL_SPOT = at(walls[S.wall], layerAt + 1), ICON_SPOT = at(icons[S.decoration], layerAt + 1);
const BOX_SPOT = box(looks[0].nodes[S.decorated]);
const NUMBER_SPOT = { x: 190, y: 250 };

const switches = [
  { at: cityAt, look: 1, length: 0.55, from: CITY_SPOT },
  { at: wallAt, look: 2, length: 0.55, from: WALL_SPOT },
  { at: decoratedAt, look: 3, length: 0 },
  ...[[3, 0], [7, 0.14], [11, 0.34]].map(([flip, after]) => ({ at: luckyAt + after, look: FIRST_FLIP + flip, length: 0.13, from: LUCKY_SPOT })),
  { at: luckyAt + 0.62, look: 4, length: 0.4, from: LUCKY_SPOT },
  ...flips.map((at, k) => ({ at, look: FIRST_FLIP + k, length: Math.min(0.32, (gaps[k] ?? 0.4) * 0.85), from: NUMBER_SPOT })),
];

const restSpot = { x: 1080, y: 640 };
const moves = [
  { at: 0.1, length: 0.3, to: box($("typed")), click: true },
  { at: openAt - 0.4, length: 0.4, to: SUMMARY_SPOT, click: true },
  { at: layerAt - 0.32, length: 0.32, to: ROW_SPOT, click: true },
  { at: cityAt - 0.32, length: 0.32, to: CITY_SPOT, click: true },
  { at: wallAt - 0.32, length: 0.32, to: WALL_SPOT, click: true },
  { at: iconAt - 0.35, length: 0.35, to: ICON_SPOT, click: true },
  { at: decoratedAt - 0.4, length: 0.4, to: BOX_SPOT, click: true },
  { at: luckyAt - 0.45, length: 0.45, to: LUCKY_SPOT, click: true },
  { at: RESET, length: 0.6, to: restSpot },
];
function cursorAt(t) {
  let from = restSpot, pressed = 0;
  for (const m of moves) {
    if (t < m.at) break;
    const p = ease((t - m.at) / m.length);
    from = { x: from.x + (m.to.x - from.x) * p, y: from.y + (m.to.y - from.y) * p };
    if (m.click) pressed = Math.max(pressed, 1 - Math.abs((t - m.at - m.length - 0.03) / 0.07));
  }
  return { ...from, pressed: clamp(pressed) };
}
const ripples = moves.filter((m) => m.click).map((m) => {
  const el = document.createElement("div");
  el.className = "ripple";
  $("camera").insertBefore(el, $("scrim"));
  return { el, at: m.at + m.length, spot: m.to };
});

const CENTRE = { x: 600, y: 338 }, TYPED = box($("typed")), SETTINGS = { x: 420, y: 300 };
const shots = [
  { at: 0.12, zoom: 1, on: CENTRE },
  { at: 0.7, zoom: 1.035, on: TYPED },
  { at: typed + 0.05, zoom: 1.035, on: TYPED },
  { at: ADVANCED + 0.1, zoom: 1, on: CENTRE },
  { at: openAt + 0.2, zoom: 1.05, on: SETTINGS },
  { at: decoratedAt + 0.2, zoom: 1.05, on: SETTINGS },
  { at: LUCKY + 0.3, zoom: 1, on: CENTRE },
];
const framing = ({ zoom, on }) => [on.x * (1 - zoom), on.y * (1 - zoom), zoom];
function cameraAt(t) {
  const next = shots.findIndex((shot) => shot.at > t);
  if (next <= 0) return framing(shots.at(next === 0 ? 0 : -1));
  const [a, b] = [framing(shots[next - 1]), framing(shots[next])];
  const p = ease((t - shots[next - 1].at) / (shots[next].at - shots[next - 1].at));
  return a.map((v, i) => v + (b[i] - v) * p);
}

const growthAt = (t) => ease(between(t, FLIP, FLIP + 0.8)) * (1 - ease(between(t, RESET, RESET + 0.7)));
const pictureAt = (t) => {
  const k = growthAt(t);
  return Object.fromEntries(Object.keys(FULL).map((key) => [key, PICTURE_AT[key] + (FULL[key] - PICTURE_AT[key]) * k]));
};
function lookAt(t) {
  if (t >= RESET) return { current: 0, previous: S.looks.length - 1, wipe: ease((t - RESET) / 0.7), isFade: true };
  let current = 0, previous = 0, wipe = 1, from;
  for (const s of switches) if (t >= s.at) { previous = current; current = s.look; wipe = s.length ? out((t - s.at) / s.length) : 1; from = s.from; }
  return { current, previous, wipe, from, isFade: false };
}
const reach = (from, r) => Math.max(...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => Math.hypot(r.left + x * r.width - from.x, r.top + y * r.height - from.y))) + 90;

function render(t) {
  t = ((t % END) + END) % END;
  const gone = ease((t - RESET) / 0.45);
  const back = between(t, RESET + 0.2, RESET + 0.6);
  const { current, previous, wipe, from, isFade } = lookAt(t);

  const [x, y, zoom] = cameraAt(t);
  $("camera").style.transform = "translate(" + x + "px," + y + "px) scale(" + zoom + ")";

  $("text").textContent = typedLines.join("\\n").slice(0, charAt(t));
  $("text").style.opacity = String(1 - gone);
  $("caret").style.opacity = t < 0.25 || t > typed + 0.3 ? "0" : t <= typed + 0.05 || Math.floor(t * 2.2) % 2 === 0 ? "1" : "0";
  const swapped = ease(between(t, SWAP, SWAP + 0.3)) * (1 - back);
  for (const id of ["typed", "typedLabel"]) {
    $(id).style.opacity = String(1 - swapped);
    $(id).style.transform = "translateX(" + -24 * swapped + "px)";
  }
  const panelIn = between(t, SWAP + 0.08, SWAP + 0.5) * (1 - between(t, RESET, RESET + 0.3));
  $("panel").style.opacity = String(clamp(panelIn * 2));
  $("panel").style.transform = "translateY(" + 26 * (1 - bounce(panelIn)) + "px)";

  const [more, wall] = opened(t);
  $("more").style.height = moreHeight * more + "px";
  $("more").style.opacity = String(clamp(more * 1.6));
  $("wallBody").style.height = wallHeight * wall + "px";
  $("turn").style.transform = "rotate(" + 90 * more + "deg)";
  rows[0].querySelector(".turn").style.transform = "rotate(" + 90 * wall + "deg)";
  $("summary").style.transform = "scale(" + spring(t - openAt, 0.04) + ")";
  rows[0].style.transform = "scale(" + spring(t - layerAt, 0.04) + ")";
  rows[0].style.borderColor = "rgba(29,77,87," + (0.13 + 0.5 * wall) + ")";
  rows[0].style.background = "rgba(29,77,87," + 0.06 * wall + ")";
  rows.forEach((row, i) => { row.querySelector("em").textContent = i ? "" : t >= wallAt ? S.wallAfter[1] : t >= cityAt ? S.wallAfter[0] : S.wallBefore; });
  const pick = (els, chosen, when) => els.forEach((el, i) => {
    el.style.outlineColor = i === chosen && t >= when ? "#17181a" : "transparent";
    el.style.transform = "scale(" + (i === chosen ? spring(t - when, 0.15) : 1) + ")";
  });
  pick(cityTiles, S.city, cityAt);
  pick(walls, S.wall, wallAt);
  pick(icons, t < decoratedAt + 0.3 ? S.decoration : -1, iconAt);

  const frame = pictureAt(t);
  const picture = $("picture").style;
  for (const key of Object.keys(frame)) picture[key] = frame[key] + "px";
  const grow = growthAt(t);
  picture.borderRadius = 14 * (1 - grow) + "px";
  picture.zIndex = grow > 0 ? "5" : "";

  looks.forEach((look, i) => {
    const isOn = i === current || (i === previous && wipe < 1);
    look.el.style.display = isOn ? "" : "none";
    if (!isOn) return;
    look.el.style.zIndex = i === current ? "2" : "1";
    const radius = wipe * (from ? reach(from, frame) : 0);
    const mask = i === current && wipe < 1 && !isFade
      ? "radial-gradient(circle at " + (from.x - frame.left) + "px " + (from.y - frame.top) + "px, #000 " + (radius - 90) + "px, transparent " + radius + "px)"
      : "";
    look.el.style.webkitMaskImage = look.el.style.maskImage = mask;
    look.el.style.opacity = i === current && isFade ? String(wipe) : "1";
    const shown = (at) => clamp((t - at) / 0.3) * (1 - gone);
    if (look.heading) look.heading.style.opacity = String(Math.min(...reveals.heading.map(shown), 1));
    for (const [id, g] of Object.entries(look.nodes)) {
      const p = clamp((t - (reveals.nodes[id] ?? Infinity)) / 0.32);
      g.style.opacity = String(clamp(p * 2.5) * (1 - gone));
      g.style.transform = "scale(" + (0.5 + 0.5 * bounce(p)) + ")";
    }
    const dropped = clamp((t - decoratedAt) / 0.45);
    for (const el of look.ornaments) {
      el.style.opacity = String(clamp(dropped * 4) * (1 - gone));
      el.style.translate = "0 " + -46 * (1 - bounce(dropped)) + "px";
    }
    let labelIndex = 0;
    for (let e = 0; e < S.edgeCount; e++) {
      const at = reveals.edges[e] ?? Infinity;
      const p = clamp((t - at) / 0.28);
      const label = S.labelled.includes(e) ? look.labels[labelIndex++] : undefined;
      for (const part of label ?? []) if (part) part.style.opacity = String(shown(at + 0.18));
      if (look.extras.length === S.edgeCount) look.extras[e].style.opacity = String(shown(at + 0.22));
      if (!look.isTraced) continue;
      const path = look.paths[e];
      path.style.strokeDasharray = "1 1";
      path.style.strokeDashoffset = String(1 - out(p));
      path.style.opacity = p > 0 ? String(1 - gone) : "0";
      if (p >= 1 && path.dataset.marker) path.setAttribute("marker-end", path.dataset.marker); else path.removeAttribute("marker-end");
    }
    if (look.extras.length !== S.edgeCount) for (const el of look.extras) el.style.opacity = String(shown(typed));
    if (!look.isTraced) look.connectors.style.opacity = String(Math.max(0, ...Object.values(reveals.edges).map(shown)));
  });

  const tinted = (i) => mix(BG, rgb(S.looks[i].wall), TINT);
  $("stage").style.background = "rgb(" + mix(tinted(previous), tinted(current), wipe).map(Math.round) + ")";

  $("lucky").style.transform = "scale(" + spring(t - luckyAt, 0.08) + ")";

  const promo = 1 - between(t, RESET, RESET + 0.35);
  $("scrim").style.opacity = String(between(t, FLIP + 0.2, FLIP + 0.8) * promo);
  const enter = (id, at) => {
    const p = between(t, at, at + 0.45);
    $(id).style.opacity = String(clamp(p * 2.5) * promo);
    return p;
  };
  const shownFlips = flips.filter((at) => t >= at).length;
  const lastFlip = flips[Math.max(0, shownFlips - 1)];
  const isLanded = t >= landed;
  const count = isLanded ? T.total : String(Math.round(FIRST_FLIP + (parseInt(T.total) - FIRST_FLIP) * Math.max(0, shownFlips - 1) / (flips.length - 1)));
  $("big").firstChild.textContent = before + count;
  $("big").style.transform = "scale(" + (0.55 + 0.45 * bounce(enter("big", FLIP + 0.3))) + ")";
  const tick = shownFlips ? Math.exp(-(t - lastFlip) * 11) : 0;
  const land = isLanded ? 0.3 * Math.exp(-(t - landed) * 4.5) * Math.sin((t - landed) * 13) : 0;
  $("big").firstChild.style.transform = "scale(" + (1 + (isLanded ? 0 : 0.14 * tick) + land) + ") translateY(" + (isLanded ? 0 : -10 * tick) + "px)";
  for (const [id, delay] of [["heading", 0.2], ["lead", 0.4], ["address", 0.6]]) {
    $(id).style.transform = "translateY(" + 18 * (1 - out(enter(id, ENDING + delay))) + "px)";
  }

  for (const r of ripples) {
    const p = (t - r.at) / 0.5;
    r.el.style.display = p >= 0 && p <= 1 ? "" : "none";
    const size = 10 + 44 * out(p);
    r.el.style.width = r.el.style.height = size + "px";
    r.el.style.transform = "translate(" + (r.spot.x - size / 2) + "px," + (r.spot.y - size / 2) + "px)";
    r.el.style.opacity = String(0.55 * (1 - p));
  }

  const c = cursorAt(t);
  $("cursor").style.transform = "translate(" + c.x + "px," + c.y + "px) scale(" + (1 - 0.18 * c.pressed) + ")";
  $("cursor").style.opacity = String(Math.max(1 - between(t, FLIP - 0.2, FLIP + 0.1), between(t, RESET + 0.2, RESET + 0.5)));
}
window.END = END;
window.MARKS = { typing: TYPE_START, advanced: ADVANCED, lucky: LUCKY, flip: FLIP, landed, reset: RESET };
window.render = render;
</script>`;

const { chromium } = createRequire(new URL("../site/package.json", import.meta.url))("playwright");
const browser = await chromium.launch();
mkdirSync(out, { recursive: true });
for (const lang of LANGS) {
  const tab = await browser.newPage({ viewport: STAGE, deviceScaleFactor: 2 });
  tab.on("pageerror", (error) => stop(`The stage could not be drawn: ${error.message}`));
  await tab.setContent(page(scriptOf(lang)), { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  const end = await tab.evaluate(() => window.END);
  if (stills) {
    const marks = await tab.evaluate(() => window.MARKS);
    console.log(`demo.${lang}:`, Object.entries(marks).map(([name, at]) => `${name} ${at.toFixed(2)} s`).join(", "), `, end ${end.toFixed(2)} s`);
    for (const at of stills) {
      await tab.evaluate((t) => window.render(t), at);
      await tab.screenshot({ path: join(out, `demo.${lang}.${at}s.png`) });
    }
    continue;
  }
  const frames = mkdtempSync(join(tmpdir(), "demo-"));
  const count = Math.round(end * FPS);
  for (let i = 0; i < count; i++) {
    await tab.evaluate((t) => window.render(t), i / FPS);
    await tab.screenshot({ path: join(frames, `${String(i).padStart(4, "0")}.png`) });
  }
  const encode = (height, ...more) => {
    const scale = `scale=${STAGE.width}:${height}:flags=lanczos`;
    const result = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", join(frames, "%04d.png"), "-vf", scale, ...more], { stdio: "inherit" });
    if (result.status !== 0) stop("ffmpeg could not make the animation.");
  };
  encode(STAGE.height, "-c:v", "libwebp_anim", "-quality", "86", "-compression_level", "6", "-loop", "0", join(out, `demo.${lang}.webp`));
  if (args.includes("--mp4")) encode(-2, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", join(out, `demo.${lang}.mp4`));
  rmSync(frames, { recursive: true });
  console.log(`demo.${lang}: ${count} frames, ${end.toFixed(1)} s`);
}
await browser.close();
