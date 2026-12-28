import { isDarkHex } from "../../../../core/draw/colour.js";
import { isGround } from "../../../../core/draw/material.js";
import { isSkyline, skylineIcon } from "../../../../core/draw/skyline.js";
import { optionsOf, shortLabel } from "../../../../core/style/labels.js";
import type { Recipe } from "../../../../core/types";
import { byId, closest, keepFocus } from "../dom";
import { language, t } from "../language";
import { claim } from "./diagram";
import { COLOURS, type ColourField, type Layer, PAIRS, chooseColour, chooseGlass, choosePair, colourWith, isLocked, shuffle, toggleLock } from "./materials";
import { changed, onChange, pictureChanged, state } from "./state";
import { changeRecipe, recipeWith, remember } from "./style";

type Choice = [value: string | number, label: string];
const WALLS: [id: string, label: string, preview: string][] = [
  ["none", "素面紙", ""],
  ["pcone", "P-cone 清水模", "radial-gradient(circle,var(--sw-ink) 1.4px,transparent 1.5px) 0 0/14px 14px,linear-gradient(90deg,var(--sw-line) 1px,transparent 1px) 0 0/28px 28px,"],
  ["cedar", "杉板紋板模", "repeating-linear-gradient(180deg,rgba(255,255,255,0.22) 0 7px,var(--sw-line) 7px 8px,rgba(25,25,24,0.04) 8px 15px,var(--sw-line) 15px 16px),"],
  ["grid", "工程格線", "linear-gradient(var(--sw-line) 1px,transparent 1px) 0 0/10px 10px,linear-gradient(90deg,var(--sw-line) 1px,transparent 1px) 0 0/10px 10px,"],
  ["dots", "點陣紙", "radial-gradient(circle,var(--sw-ink) 1px,transparent 1.1px) 0 0/8px 8px,"],
  ["washi", "和紙纖維", "repeating-linear-gradient(0deg,transparent 0 5px,var(--sw-line) 5px 6px,transparent 6px 11px),"],
  ["crt", "CRT 掃描", "repeating-linear-gradient(180deg,rgba(0,0,0,0.28) 0 2px,transparent 2px 4px),"],
];
const GLASSES: [id: string, label: string, preview: string][] = [
  ["none", "無玻璃細線", "border:1px dashed rgba(30,32,36,0.35);background:transparent"],
  ["fluted", "長虹玻璃", "background:repeating-linear-gradient(90deg,rgba(255,255,255,0.85) 0 2px,rgba(210,220,220,0.6) 2px 4px,rgba(35,45,50,0.22) 4px 5px);border-top:2px solid #2b2e31;border-bottom:2px solid #2b2e31"],
  ["bronze", "茶色玻璃", "background:linear-gradient(135deg,rgba(139,105,72,0.52),rgba(105,77,52,0.28));border:1px solid rgba(104,74,46,0.55)"],
  ["frosted", "玉砂霧玻", "background:linear-gradient(135deg,rgba(255,255,255,0.88),rgba(232,232,226,0.65));border:1px solid rgba(90,94,98,0.35)"],
  ["clear", "超白清玻", "background:linear-gradient(135deg,rgba(210,238,238,0.55) 0 38%,rgba(255,255,255,0.85) 42% 50%,rgba(210,238,238,0.35) 54% 100%);border:1px solid rgba(24,88,97,0.55)"],
  ["smoked", "煙燻黑玻", "background:linear-gradient(135deg,rgba(34,42,46,0.62),rgba(18,22,26,0.42));border:1px solid rgba(180,205,212,0.45)"],
  ["zone", "路網分區", "background:linear-gradient(90deg,#dfe4ea 0 48%,transparent 48% 52%,#dfe4ea 52%);border-radius:5px"],
  ["market", "市場大棚", "background:radial-gradient(ellipse 9px 8px at 50% 100%,#bfd8e2 88%,#6b7683 90% 99%,transparent) 0 0/18px 8px repeat-x,linear-gradient(#dfe4ea,#dfe4ea) 0 8px/100% 100% no-repeat;border-radius:0 0 5px 5px"],
  ["platform", "月台警戒線", "background:linear-gradient(0deg,transparent 0 3px,#ffd21f 3px 6px,#f6f8f7 6px);border:1px solid #7d8583"],
  ["fence", "鐵柵圍欄", "background:repeating-linear-gradient(90deg,#22302c 0 1px,transparent 1px 6px) 0 0/100% 7px no-repeat,#f0e7d4;border:1px solid #22302c;border-top:0"],
  ["mosaic", "地鐵馬賽克", "background:repeating-linear-gradient(90deg,#e9e6dc 0 4px,#24282d 4px 5px,#5fa8e6 5px 9px,#24282d 9px 10px) 0 0/100% 5px no-repeat,#3a4047;border:1px solid #7b848d"],
  ["garden", "花園樹籬", "background:radial-gradient(ellipse 8px 7px at 50% 100%,#6fae8a 96%,transparent) 0 100%/14px 8px repeat-x,#d8ecdb;border-radius:5px"],
  ["stone-gate", "石庫門", "background:radial-gradient(ellipse 14px 7px at 50% 100%,#d9c3af 82%,#6b4f45 84% 98%,transparent 100%) 50% 0/32px 7px no-repeat,linear-gradient(transparent 0 7px,#6b4f45 7px 9px,transparent 9px),linear-gradient(90deg,#6b4f45 0 1px,#ead9c8 1px 3px,#6b4f45 3px 4px,#ead9c8 4px calc(100% - 4px),#6b4f45 calc(100% - 4px) calc(100% - 3px),#ead9c8 calc(100% - 3px) calc(100% - 1px),#6b4f45 0) 0 9px/100% 100% no-repeat"],
  ["scaffold", "竹棚", "background:repeating-linear-gradient(90deg,#b99a5b 0 15px,#5f4e2c 15px 16px) 0 4px/100% 3px no-repeat,repeating-linear-gradient(90deg,#b99a5b 0 15px,#5f4e2c 15px 16px) 0 calc(100% - 4px)/100% 3px no-repeat,linear-gradient(90deg,transparent 6px,#b99a5b 6px 9px,transparent 9px calc(100% - 9px),#b99a5b calc(100% - 9px) calc(100% - 6px),transparent calc(100% - 6px)),#1d2f33"],
  ["palace-wall", "宮牆", "background:radial-gradient(circle at 50% 0,#e0a92e 3.4px,transparent 3.6px) 0 3px/7px 5px repeat-x,linear-gradient(#e0a92e 0 3px,#a8322a 3px 11px,#e4ddcd 11px);border:1px solid #a8322a;border-top:0"],
  ["rug", "流蘇織毯", "background:repeating-linear-gradient(0deg,#9a3f2b 0 1px,transparent 1px 4px) 0 0/4px 100% no-repeat,repeating-linear-gradient(0deg,#9a3f2b 0 1px,transparent 1px 4px) 100% 0/4px 100% no-repeat,conic-gradient(from 135deg at 50% 0,#9a3f2b 90deg,transparent 0) 4px 100%/10px 5px repeat-x,linear-gradient(90deg,transparent 4px,#ecd3b0 4px calc(100% - 4px),transparent calc(100% - 4px))"],
  ["bridge", "鋼拱橋", "background:radial-gradient(ellipse 50% 13px at 50% 14px,transparent 82%,#4a6273 84% 98%,transparent 100%) 0 0/100% 14px no-repeat,linear-gradient(transparent 0 13px,#4a6273 13px 15px,#c6e2ef 15px)"],
  ["arcade", "紅磚騎樓", "background:radial-gradient(ellipse 7px 6px at 50% 100%,#43466a 94%,transparent) 2px 3px/18px 7px repeat-x,linear-gradient(90deg,#b65c40 0 4px,transparent 4px calc(100% - 4px),#b65c40 calc(100% - 4px)),linear-gradient(#b65c40 0 10px,#43466a 10px)"],
];
const LIGHTS: Choice[] = [["none", "無光束"], ["skylight", "斜射晨光"], ["dual-beam", "雙束天光"], ["gallery-cone", "藝廊頂光"]];
const SHADOWS: Choice[] = [["none", "無陰影"], ["soft", "離牆軟陰影"], ["hard", "硬邊日照影"], ["riso", "Riso 錯版"]];
const HARDWARE: Choice[] = [["none", "無五金"], ["rail", "上下鋁框軌"], ["pins", "點支角釘"]];
const NODES: Choice[] = [
  ["gallery", "美術館掛畫"], ["shelf", "實木層板底"], ["wood-core", "檜木紋核心"], ["stripe", "左側模組條"],
  ["flat", "極簡扁平框"], ["solid-hero", "實心焦點塊"], ["color-block", "角色色塊"], ["sketchy", "手繪白板框"],
  ["interchange", "轉乘站框"], ["station-sign", "站名牌"], ["balcony", "鐵欄杆陽台"],
  ["subway-sign", "地下鐵指示牌"], ["peranakan", "娘惹花磚"], ["stepped", "階梯切角框"], ["neon-sign", "霓虹招牌"],
  ["palace-gate", "琉璃瓦屋簷"], ["lattice", "幾何窗花"], ["surf", "海浪"], ["tower-tier", "高樓斗形層"],
];
const CORNERS: Choice[] = [[0, "純直角 0px"], [2, "微倒角 2px"], [6, "柔圓角 6px"]];
const STROKES: Choice[] = [[0.9, "極細 0.9"], [1.1, "標準 1.1"], [1.6, "粗線 1.6"], [2.1, "地鐵 2.1"]];
const FONTS: Choice[] = [["sans", "現代無襯線"], ["serif", "編輯部襯線"], ["mono", "工程等寬"]];
const LAYER_OF: Record<string, Layer> = { wall: "wall", glass: "glass", nodes: "nodes", connectors: "colors", heading: "colors" };

const opened = new Set<Layer>();
let active: Layer | "" = "";

const short = (field: keyof Recipe, id: string) => shortLabel(field, id, language());
const heading = (text: string, more = "") => `<div class="ctrl-label"${more}>${t(text)}</div>`;
const pills = (field: keyof Recipe, choices: Choice[], more = "") => `<div class="pill-grid"${more}>${choices.map(([value, label]) =>
  `<button class="pill-choice ${(state.recipe[field] ?? "none") === value ? "active" : ""}" ${typeof value === "number" ? "data-num-field" : "data-field"}="${field}" data-val="${value}">${t(label)}</button>`).join("")}</div>`;
const allOf = (field: "headerBar" | "frame" | "lineStyle"): Choice[] => optionsOf(field).map((id) => [id, short(field, id)]);
const tile = (isOn: boolean, data: string, preview: string, label: string, picture = "") => `
  <button class="mat-tile ${isOn ? "active" : ""}" ${data}>
    <span class="mat-preview" style="${preview}">${picture}</span>
    <span class="mat-label">${t(label)}</span>
  </button>`;
const slider = (field: "wallIntensity" | "lightOpacity" | "shadowStrength" | "glassOpacity", label: string, [min, max, step]: number[]) => `
  <div class="slider-row">
    <span>${t(label)}</span>
    <input type="range" min="${min}" max="${max}" step="${step}" value="${state.recipe[field]}" data-range="${field}" aria-label="${t(label)}" />
    <span class="slider-val">${Math.round(state.recipe[field] * 100)}%</span>
  </div>`;
function swatches(field: ColourField) {
  const now = state.recipe[field];
  return `
    <div class="c-swatch-row">
      ${COLOURS[field].map(({ name, hex }) => `<button class="c-swatch ${now.toLowerCase() === hex ? "selected" : ""}" style="background:${hex}" title="${t(name)} ${hex}" aria-label="${t(name)} ${hex}" data-swatch-field="${field}" data-swatch-val="${hex}"></button>`).join("")}
      <label class="c-picker-btn" title="${t("自訂任意顏色")}">
        <input type="color" value="${now}" data-color-field="${field}" />
        <span>+</span>
      </label>
      <span class="c-hex-readout">${now}</span>
    </div>`;
}

const cityOf = (id: string) => short("wallTexture", id).replace(/天際線$| skyline$/, "");
function wallBody({ wallTexture, wallColor }: Recipe) {
  const [ink, line] = isDarkHex(wallColor) ? ["rgba(255,255,255,0.34)", "rgba(255,255,255,0.18)"] : ["rgba(25,27,30,0.32)", "rgba(25,27,30,0.13)"];
  const tiles = WALLS.map(([id, label, preview]) =>
    tile(wallTexture === id, `data-field="wallTexture" data-val="${id}"`, `--sw-bg:${wallColor};--sw-ink:${ink};--sw-line:${line};background:${preview}var(--sw-bg)`, label));
  const cities = optionsOf("wallTexture").filter(isSkyline).map((id) =>
    tile(wallTexture === id, `data-field="wallTexture" data-val="${id}"`, `background:${wallColor}`, cityOf(id), skylineIcon(state.recipe, id)));
  return `<div class="mat-grid">${tiles.join("")}</div>
    ${heading("城市天際線")}<div class="mat-grid mat-grid-cities">${cities.join("")}</div>
    ${heading("底牆色彩（選深色自動切換暗室文字）")}${swatches("wallColor")}
    ${wallTexture === "none" ? "" : slider("wallIntensity", isSkyline(wallTexture) ? "天際線深淺" : "紋理濃淡", [0.04, 0.28, 0.01])}`;
}
const lightBody = ({ lightMode, shadowMode }: Recipe) => `
  ${heading("自然採光光束")}${pills("lightMode", LIGHTS)}
  ${lightMode === "none" ? "" : `${heading("光束色溫")}${swatches("lightColor")}${slider("lightOpacity", "光束強度", [0.06, 0.48, 0.02])}`}
  ${heading("物件離牆陰影 / 錯版", ' style="margin-top:0.55rem"')}${pills("shadowMode", SHADOWS)}
  ${shadowMode === "none" ? "" : slider("shadowStrength", "陰影濃度", [0.05, 0.42, 0.01])}`;
const glassBody = ({ glassType }: Recipe) => `
  <div class="mat-grid mat-grid-3">${GLASSES.map(([id, label, preview]) => tile(glassType === id, `data-glass-preset="${id}"`, preview, label)).join("")}</div>
  ${glassType === "none" ? "" : `${heading("玻璃著色")}${swatches("glassColor")}${slider("glassOpacity", "玻璃霧度", [0.08, 0.86, 0.02])}
  ${isGround(state.recipe) ? "" : `${heading("隔間五金樣式")}${pills("glassHardware", HARDWARE)}`}
  ${heading("玻璃框／五金色彩")}${swatches("glassBorderColor")}`}`;
const nodesBody = () => `
  ${heading("物件語彙與收邊工藝")}${pills("nodeStyle", NODES)}
  ${heading("主物件表面色（避免被牆吃掉）")}${swatches("nodeSurface")}
  ${heading("核心主件面色")}${swatches("nodeHeroFill")}
  ${heading("層板／模組條／收邊色")}${swatches("trimColor")}
  ${heading("導角造型")}${pills("nodeRadius", CORNERS)}`;
const coloursBody = () => `
  ${heading("建築策展主題配色組合")}
  <div class="pair-grid">${PAIRS.map(({ name, accent, link }, i) => `
    <button class="pair-btn" data-pair-idx="${i}" title="${t(name)}">
      <span class="pair-dots"><i style="background:${accent}"></i><i style="background:${link}"></i></span>
      <span>${t(name)}</span>
    </button>`).join("")}</div>
  ${heading("核心焦點主色")}${swatches("accentColor")}
  ${heading("遠端 API 連線色")}${swatches("linkColor")}
  ${heading("主墨文字色")}${swatches("inkColor")}
  ${heading("連線樣式")}${pills("lineStyle", allOf("lineStyle"))}
  ${heading("連線線寬")}${pills("strokeWeight", STROKES)}
  ${heading("標題字體與頁首飾條")}${pills("titleFont", FONTS)}${pills("headerBar", allOf("headerBar"), ' style="margin-top:0.35rem"')}
  ${heading("圖的外框")}${pills("frame", allOf("frame"))}`;

interface LayerView { id: Layer; name: string; summary(recipe: Recipe): string; body(recipe: Recipe): string }
const LAYERS: LayerView[] = [
  { id: "wall", name: "底牆材質", body: wallBody, summary: (r) => `${short("wallTexture", r.wallTexture)} · ${r.wallColor}` },
  { id: "light", name: "空間光影", body: lightBody, summary: (r) => `${short("lightMode", r.lightMode)} · ${short("shadowMode", r.shadowMode)}` },
  { id: "glass", name: "玻璃隔間", body: glassBody, summary: (r) => (r.glassType === "none" ? t("極簡細線（無玻璃）") : `${short("glassType", r.glassType)} · ${r.glassColor}`) },
  { id: "nodes", name: "家具與掛飾", body: nodesBody, summary: (r) => `${short("nodeStyle", r.nodeStyle)} · rx ${r.nodeRadius}` },
  { id: "colors", name: "色彩、動線與字體", body: coloursBody, summary: (r) => `${r.accentColor} / ${r.linkColor} · ${r.titleFont}` },
];

function layerCard({ id, name, summary, body }: LayerView, index: number) {
  const isOpen = opened.has(id);
  return `
    <section class="layer-card ${active === id ? "highlight" : ""}" id="layer-${id}">
      <div class="layer-head ${active === id ? "is-active" : ""}" data-toggle-layer="${id}">
        <div class="layer-head-left">
          <span class="layer-num">0${index + 1}</span>
          <div>
            <div class="layer-name">${t(name)}</div>
            <div class="layer-mini">${summary(state.recipe)}</div>
          </div>
        </div>
        <div class="layer-head-right">
          <button class="lock-btn ${isLocked(id) ? "locked" : ""}" data-lock="${id}" title="${t(isLocked(id) ? "已鎖定（混搭時不變更）" : "未鎖定")}">${isLocked(id) ? "🔒" : "🔓"}</button>
          <span class="chev">${isOpen ? "▾" : "▸"}</span>
        </div>
      </div>
      ${isOpen ? `<div class="layer-body">${body(state.recipe)}</div>` : ""}
    </section>`;
}
function render() {
  const drawer = byId("composerDrawer");
  const { scrollTop } = drawer;
  drawer.innerHTML = LAYERS.map(layerCard).join("");
  drawer.scrollTop = scrollTop;
}

export function openLayerOf(part: string) {
  const layer = LAYER_OF[part];
  if (!layer || !byId<HTMLDetailsElement>("advanced").open) return;
  active = layer;
  opened.add(layer);
  render();
  byId(`layer-${layer}`).scrollIntoView({ behavior: "smooth", block: "nearest" });
}

const ON_CLICK: [selector: string, run: (data: DOMStringMap) => void][] = [
  ["[data-lock]", ({ lock }) => { toggleLock(lock as Layer); render(); }],
  ["[data-toggle-layer]", ({ toggleLayer }) => {
    active = toggleLayer as Layer;
    if (!opened.delete(active)) opened.add(active);
    render();
  }],
  ["[data-glass-preset]", ({ glassPreset = "" }) => chooseGlass(glassPreset)],
  ["[data-field]", ({ field = "", val }) => changeRecipe({ [field]: val })],
  ["[data-num-field]", ({ numField = "", val }) => changeRecipe({ [numField]: Number(val) })],
  ["[data-pair-idx]", ({ pairIdx }) => choosePair(PAIRS[Number(pairIdx)])],
  ["[data-swatch-field]", ({ swatchField, swatchVal = "" }) => chooseColour(swatchField as ColourField, swatchVal)],
];

let isPointing = false;
let held: { from: Recipe; now: Recipe } | null = null;
function takeHold(field: string) {
  claim();
  remember(isPointing ? "" : field);
  isPointing = false;
  return state.recipe;
}
function follow(e: Event) {
  const input = e.target as HTMLInputElement;
  const { range, colorField } = input.dataset;
  const field = range ?? colorField;
  if (!field) return;
  const from = held?.now === state.recipe ? held.from : takeHold(field);
  if (range) {
    state.recipe = { ...from, [range]: Number(input.value) };
    input.parentElement?.querySelector(".slider-val")?.replaceChildren(`${Math.round(Number(input.value) * 100)}%`);
  } else {
    state.recipe = recipeWith(from, colourWith(field as ColourField, input.value, from));
    input.closest(".c-swatch-row")?.querySelector(".c-hex-readout")?.replaceChildren(input.value);
  }
  held = { from, now: state.recipe };
  pictureChanged();
}
function letGo(e: Event) {
  const { range, colorField } = (e.target as HTMLElement).dataset;
  held = null;
  keepFocus(range ? `[data-range="${range}"]` : `[data-color-field="${colorField}"]`, changed);
}

export function startMaterialsPanel() {
  const drawer = byId("composerDrawer");
  onChange(render);
  drawer.addEventListener("click", (e) => {
    for (const [selector, run] of ON_CLICK) {
      const el = closest(e, selector);
      if (!el) continue;
      run(el.dataset);
      return;
    }
  });
  drawer.addEventListener("pointerdown", () => { isPointing = true; });
  drawer.addEventListener("keydown", () => { isPointing = false; });
  drawer.addEventListener("input", follow);
  drawer.addEventListener("change", letGo);
  byId("btnCompShuffle").onclick = shuffle;
}
