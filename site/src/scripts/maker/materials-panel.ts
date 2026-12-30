import { FACE_COLOURS, GLASS_HAZE, faceIdOf } from "../../../../core/draw/box-look.js";
import { edgeStyleOf, isDarkHex, isPaint } from "../../../../core/draw/colour.js";
import { edgeOf, isGlass, isGround } from "../../../../core/draw/material.js";
import { isSkyline, skylineIcon } from "../../../../core/draw/skyline.js";
import { menuLabel, optionsOf, shortLabel } from "../../../../core/style/labels.js";
import { escapeHtml } from "../../../../core/text.js";
import type { Recipe } from "../../../../core/types";
import { byId, closest, keepFocus } from "../dom";
import { language, t } from "../language";
import { COLOURS, type ColourField, NODE_FILLS, NODE_GROUPS, PAIRS, SIZES, limitsOf, nameOf } from "./choices";
import { claim } from "./diagram";
import { type Item, type Scope, changeItem, choicesFor, choose, chosenOf, coloursOf, itemIn, itemsIn, lookOf, resetItem, scopeOf } from "./item-look";
import { LOCKED, UNLOCKED } from "./padlock";
import { type Layer, TINT, chooseColour, chooseEdge, chooseFace, chooseFill, chooseNodeEdge, chooseNodeFill, choosePair, colourWith, fillOf, hasOwnFaces, isLocked, nodeFillOf, shuffle, toggleLock } from "./materials";
import { changed, onChange, onPictureChange, pictureChanged, state } from "./state";
import { changeRecipe, recipeWith, remember } from "./style";

type Choice = [value: string | number, label: string];
const LAYER_OF: Record<string, Layer> = { wall: "wall", glass: "glass", nodes: "nodes", connectors: "colors", heading: "colors" };

const opened = new Set<Layer>();
let active: Layer | "" = "";

const short = (field: keyof Recipe, id: string) => shortLabel(field, id, language());
const heading = (text: string, more = "") => `<div class="ctrl-label"${more}>${t(text)}</div>`;
const section = (text: string) => `<h4 class="ctrl-section">${t(text)}</h4>`;
const choicesOf = (field: keyof Recipe): Choice[] => (field === "nodeRadius" || field === "strokeWeight"
  ? SIZES[field].map((size) => [size.value, nameOf(size)])
  : optionsOf(field).map((id) => [id, menuLabel(field, id, language())]));
const pills = (field: keyof Recipe, more = "") => `<div class="pill-grid"${more}>${choicesOf(field).map(([value, label]) =>
  `<button class="pill-choice ${(state.recipe[field] ?? "none") === value ? "active" : ""}" ${typeof value === "number" ? "data-num-field" : "data-field"}="${field}" data-val="${value}">${label}</button>`).join("")}</div>`;
const tile = (isOn: boolean, data: string, label: string, look = "", picture = "") => `
  <button class="mat-tile ${isOn ? "active" : ""}" ${data}>
    <span class="mat-preview" style="${look}">${picture}</span>
    <span class="mat-label">${label}</span>
  </button>`;
function slider(field: Parameters<typeof limitsOf>[0], label: string) {
  const { minimum, maximum } = limitsOf(field);
  const value = state.recipe[field] ?? GLASS_HAZE;
  return `
  <div class="slider-row">
    <span>${t(label)}</span>
    <input type="range" min="${minimum}" max="${maximum}" step="0.01" value="${value}" data-range="${field}" aria-label="${t(label)}" />
    <span class="slider-val">${Math.round(value * 100)}%</span>
  </div>`;
}
function swatches(field: ColourField) {
  const now = state.recipe[field];
  return `
    <div class="c-swatch-row">
      ${COLOURS[field].map(({ hex, ...names }) => `<button class="c-swatch ${now.toLowerCase() === hex ? "selected" : ""}" style="background:${hex}" title="${nameOf(names)} ${hex}" aria-label="${nameOf(names)} ${hex}" data-swatch-field="${field}" data-swatch-val="${hex}"></button>`).join("")}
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
  const wall = ([id, label]: Choice, picture = "") =>
    tile(wallTexture === id, `data-field="wallTexture" data-val="${id}"`, label, `--sw-bg:${wallColor};--sw-ink:${ink};--sw-line:${line}`, picture);
  const cities = optionsOf("wallTexture").filter(isSkyline);
  return `<div class="mat-grid">${choicesOf("wallTexture").filter(([id]) => !isSkyline(id)).map((choice) => wall(choice)).join("")}</div>
    ${heading("城市天際線")}<div class="mat-grid mat-grid-cities">${cities.map((id) => wall([id, cityOf(id)], skylineIcon(state.recipe, id))).join("")}</div>
    ${heading("底牆色彩（選深色自動切換暗室文字）")}${swatches("wallColor")}
    ${wallTexture === "none" ? "" : slider("wallIntensity", isSkyline(wallTexture) ? "天際線深淺" : "紋理濃淡")}`;
}
const lightBody = ({ lightMode, shadowMode }: Recipe) => `
  ${heading("自然採光光束")}${pills("lightMode")}
  ${lightMode === "none" ? "" : `${heading("光束色溫")}${swatches("lightColor")}${slider("lightOpacity", "光束強度")}`}
  ${heading("物件離牆陰影 / 錯版", ' style="margin-top:0.55rem"')}${pills("shadowMode")}
  ${shadowMode === "none" ? "" : slider("shadowStrength", "陰影濃度")}`;
const FILLS = () => optionsOf("heroFace");
const fillLabel = (id: string) => menuLabel("heroFace", id, language());
const dotOf = (r: Recipe, id: string) => {
  const field = FACE_COLOURS[id as keyof typeof FACE_COLOURS] as keyof Recipe | undefined;
  return field ? `<i class="face-dot" style="background:${r[field]}"></i>` : "";
};
const faceSwatch = (r: Recipe, id: string) => {
  const field = FACE_COLOURS[id as keyof typeof FACE_COLOURS] as keyof Recipe | undefined;
  return field ? r[field] : r.glassColor;
};
const SOLID_NOTE = "實心的顏色在「色彩、動線與字體」裡改";
const isHazy = (id: string) => id === TINT || isGlass(id);
const zoneColour = (fill: string) => (fill in FACE_COLOURS ? `<p class="face-note">${t(SOLID_NOTE)}</p>`
  : isPaint(fill) ? `${heading("分區面色")}${swatches("glassColor")}`
  : `${heading("玻璃著色")}${swatches("glassColor")}${slider("glassOpacity", "玻璃霧度")}`);
const zoneRound = (r: Recipe) => `${heading("導角造型")}${choicePills([["", t("跟著節點")], ...choicesOf("nodeRadius")], (id) => String(r.zoneRadius ?? "") === id, "data-zone-radius")}`;
const glassBody = (recipe: Recipe) => {
  const [fill, edge] = [fillOf(recipe), edgeOf(recipe)];
  const edges: Choice[] = [...(fill === TINT ? [] : [["none", t("不加造型")] as Choice]), ...choicesOf("glassType").filter(([id]) => isGround({ glassType: id }))];
  return `
  ${heading("底色")}
  <div class="mat-grid mat-grid-3">${FILLS().map((id) => tile(fill === id, `data-glass-fill="${id}"`, fillLabel(id), isPaint(id) ? `--sw-face:${faceSwatch(recipe, id)}` : "")).join("")}</div>
  ${fill === "none" ? "" : zoneColour(fill)}
  ${heading("邊框樣式", ' style="margin-top:0.55rem"')}
  <div class="mat-grid mat-grid-3">${edges.map(([id, label]) => tile((edge || "none") === id, `data-glass-edge="${id}"`, label)).join("")}</div>
  ${isGlass(fill) && !edge ? `${heading("隔間五金樣式")}${pills("glassHardware")}` : ""}
  ${!isGlass(fill) && !edge ? "" : `${heading(edge ? "邊框色彩" : "玻璃框／五金色彩")}${swatches("glassBorderColor")}`}
  ${edge ? "" : zoneRound(recipe)}`;
};
const faceName = (r: Recipe, kind: "primary" | "hero") => menuLabel("heroFace", faceIdOf(r, kind), language());
function nodesSummary(r: Recipe) {
  const fill = hasOwnFaces(r) ? `${faceName(r, "primary")} / ${faceName(r, "hero")}` : fillNamed(nodeFillOf(r)) && nameOf(fillNamed(nodeFillOf(r))!);
  return `${short("nodeStyle", edgeStyleOf(r.nodeStyle))}${fill ? ` + ${fill}` : ""} · rx ${r.nodeRadius}`;
}
function glassSummary(r: Recipe) {
  if (isPaint(r.zoneFace)) return `${fillLabel(r.zoneFace as string)}${edgeOf(r) ? ` + ${short("glassType", edgeOf(r))}` : ""}`;
  const edge = isGround(r) ? "" : edgeOf(r);
  if (r.glassType === "none") return edge ? short("glassType", edge) : t("極簡細線（無玻璃）");
  return `${short("glassType", r.glassType)}${edge ? ` + ${short("glassType", edge)}` : ""} · ${r.glassColor}`;
}
const fillNamed = (id = "") => NODE_FILLS.find(({ value }) => value === id);
const choicePills = (choices: Choice[], isOn: (id: string) => boolean, data: string) => `<div class="pill-grid">${choices.map(([id, label]) =>
  `<button class="pill-choice ${isOn(String(id)) ? "active" : ""}" ${data}="${id}">${label}</button>`).join("")}</div>`;
interface Group { zh: string; en: string; ids: string[] }
const grouped = (groups: Group[], choices: Choice[], isOn: (id: string) => boolean, data: string, lead: Choice[] = []) => {
  const rows: [string, Choice[]][] = [...(lead.length ? [["", lead] as [string, Choice[]]] : []), ...groups.map((group): [string, Choice[]] => [nameOf(group), choices.filter(([id]) => group.ids.includes(String(id)))])];
  return `<div class="pill-sets">${rows.map(([name, some]) => `<span class="pill-set-name">${name}</span>${choicePills(some, isOn, data)}`).join("")}</div>`;
};
const nodeEdges = (): Choice[] => choicesOf("nodeStyle").filter(([id]) => edgeStyleOf(id) === id);
const withDots = (r: Recipe, choices: Choice[]) => choices.map(([id, name]): Choice => [id, `${dotOf(r, String(id))}${name}`]);
type FaceKind = "primary" | "hero";
const FACE_KINDS: Record<FaceKind, [name: string, colour: string]> = { primary: ["一般節點", "一般節點面色（避免被牆吃掉）"], hero: ["重點節點", "重點節點面色"] };
let faceKind: FaceKind = "primary";
const faceSwitch = () => `<div class="diagram-switch face-switch" role="group">${(Object.keys(FACE_KINDS) as FaceKind[]).map((kind) =>
  `<button class="${kind === faceKind ? "active" : ""}" data-face-kind="${kind}" aria-pressed="${kind === faceKind}">${t(FACE_KINDS[kind][0])}</button>`).join("")}</div>`;
const faces = (r: Recipe, kind: FaceKind) => grouped(NODE_GROUPS.heroFace, withDots(r, FILLS().map((id): Choice => [id, fillLabel(id)])),
  (id) => faceIdOf(r, kind) === id, kind === "hero" ? "data-hero-face" : "data-box-face");
const faceColour = (r: Recipe, kind: FaceKind, text: string) => {
  const id = faceIdOf(r, kind);
  if (id in FACE_COLOURS) return `<p class="face-note">${t(SOLID_NOTE)}</p>`;
  return id === "none" ? "" : `${heading(text)}${swatches(kind === "hero" ? "nodeHeroFill" : "nodeSurface")}`;
};
const nodesBody = (r: Recipe) => `
  ${section("外形")}
  ${heading("邊框樣式")}${grouped(NODE_GROUPS.nodeStyle, nodeEdges(), (id) => edgeStyleOf(r.nodeStyle) === id, "data-node-edge")}
  ${heading("層板／模組條／收邊色")}${swatches("trimColor")}
  ${heading("導角造型")}${pills("nodeRadius")}
  ${section("底色")}
  ${heading("快速套用")}${choicePills([["", t("跟著邊框樣式")], ...NODE_FILLS.map((fill): Choice => [fill.value, nameOf(fill)])], (id) => !hasOwnFaces(r) && nodeFillOf(r) === id, "data-node-fill")}
  <div class="face-group">
    ${faceSwitch()}
    ${faces(r, faceKind)}
    ${faceColour(r, faceKind, FACE_KINDS[faceKind][1])}
    ${isHazy(faceIdOf(r, faceKind)) ? slider("nodeGlassOpacity", "玻璃霧度") : ""}
  </div>`;
const coloursBody = () => `
  ${heading("建築策展主題配色組合")}
  <div class="pair-grid">${PAIRS.map(({ accentColor, linkColor, ...names }, i) => `
    <button class="pair-btn" data-pair-idx="${i}" title="${nameOf(names)}">
      <span class="pair-dots"><i style="background:${accentColor}"></i><i style="background:${linkColor}"></i></span>
      <span>${nameOf(names)}</span>
    </button>`).join("")}</div>
  ${heading("重點色")}${swatches("accentColor")}
  ${heading("遠端 API 連線色")}${swatches("linkColor")}
  ${heading("主墨文字色")}${swatches("inkColor")}
  ${heading("連線樣式")}${pills("lineStyle")}
  ${heading("連線線寬")}${pills("strokeWeight")}
  ${heading("標題字體與頁首飾條")}${pills("titleFont")}${pills("headerBar", ' style="margin-top:0.35rem"')}
  ${heading("圖的外框")}${pills("frame")}`;

const ALL_OF: Record<Scope, string> = { glass: "全部分區", nodes: "全部節點" };
function scopePicker(scope: Scope) {
  const items = itemsIn(scope);
  if (!items.length) return "";
  const now = itemIn(scope)?.id ?? "";
  const options: Choice[] = [["", t(ALL_OF[scope])], ...items.map(({ id, name }): Choice => [id, name.slice(0, 40)])];
  return `<label class="look-scope"><span>${t("改哪裡")}</span><select data-look-scope="${scope}">${options.map(([id, name]) =>
    `<option value="${escapeHtml(id)}"${id === now ? " selected" : ""}>${escapeHtml(name)}</option>`).join("")}</select></label>`;
}
type ItemColour = "fillColour" | "edgeColour";
const ITEM_COLOURS: Record<Scope, Record<ItemColour, ColourField>> = {
  glass: { fillColour: "glassColor", edgeColour: "glassBorderColor" },
  nodes: { fillColour: "nodeSurface", edgeColour: "trimColor" },
};
const COLOUR_NAMES: Record<ItemColour, string> = { fillColour: "底色顏色", edgeColour: "邊框顏色" };
const ofItem = (item: Item, data: string) => `data-scope="${scopeOf(item.isZone)}" ${data}`;
function itemSwatches(item: Item, part: ItemColour) {
  const now = coloursOf(item)[part];
  const own = lookOf(item.id)[part]?.toLowerCase();
  return `
    ${heading(COLOUR_NAMES[part])}
    <div class="c-swatch-row">
      ${COLOURS[ITEM_COLOURS[scopeOf(item.isZone)][part]].map(({ hex, ...names }) => `<button class="c-swatch ${own === hex ? "selected" : ""}" style="background:${hex}" title="${nameOf(names)} ${hex}" aria-label="${nameOf(names)} ${hex}" ${ofItem(item, `data-item-swatch="${part}" data-val="${hex}"`)}></button>`).join("")}
      <label class="c-picker-btn" title="${t("自訂任意顏色")}">
        <input type="color" value="${now}" aria-label="${t(COLOUR_NAMES[part])}" ${ofItem(item, `data-item-colour="${part}"`)} />
        <span>+</span>
      </label>
      <span class="c-hex-readout">${now}</span>
    </div>`;
}
const asWhole = (): [string, string] => ["", t("跟著全圖")];
const resetButton = (item: Item) => (Object.keys(lookOf(item.id)).length
  ? `<button class="btn btn-sm look-reset" ${ofItem(item, "data-look-reset")}>${t("改回全圖樣式")}</button>` : "");
function zoneLookBody(item: Item) {
  const { fill, edge } = choicesFor(true);
  const tiles = (part: "fill" | "edge", choices: [string, string][]) => `<div class="mat-grid mat-grid-3">${choices.map(([id, name]) =>
    tile(chosenOf(item, part) === id, ofItem(item, `data-item-${part}="${id}"`), name, part === "fill" && isPaint(id) ? `--sw-face:${faceSwatch(state.recipe, id)}` : "")).join("")}</div>`;
  return `
  ${heading("底色")}${tiles("fill", [asWhole(), ...fill])}
  ${itemSwatches(item, "fillColour")}
  ${heading("邊框樣式", ' style="margin-top:0.55rem"')}${tiles("edge", [asWhole(), ...edge])}
  ${itemSwatches(item, "edgeColour")}
  ${resetButton(item)}`;
}
function nodeLookBody(item: Item) {
  const { fill, edge } = choicesFor(false);
  const groupsOf = (part: "fill" | "edge", choices: Choice[]) => grouped(NODE_GROUPS[part === "fill" ? "heroFace" : "nodeStyle"], choices,
    (id) => chosenOf(item, part) === id, ofItem(item, `data-item-${part}`), [asWhole()]);
  return `
  ${section("外形")}
  ${heading("邊框樣式")}${groupsOf("edge", edge)}
  ${itemSwatches(item, "edgeColour")}
  ${section("底色")}
  ${groupsOf("fill", withDots(state.recipe, fill))}
  ${itemSwatches(item, "fillColour")}
  ${resetButton(item)}`;
}
const scoped = (scope: Scope, body: (r: Recipe) => string) => (r: Recipe) => {
  const item = itemIn(scope);
  return `${scopePicker(scope)}${!item ? body(r) : item.isZone ? zoneLookBody(item) : nodeLookBody(item)}`;
};
const scopedSummary = (scope: Scope, summary: (r: Recipe) => string) => (r: Recipe) => {
  const item = itemIn(scope);
  return item ? escapeHtml(t("只改「{0}」", item.name.slice(0, 40))) : summary(r);
};

interface LayerView { id: Layer; name: string; summary(recipe: Recipe): string; body(recipe: Recipe): string; isDrawn?(recipe: Recipe): boolean }
const LAYERS: LayerView[] = [
  { id: "wall", name: "底牆材質", body: wallBody, summary: (r) => `${short("wallTexture", r.wallTexture)} · ${r.wallColor}`, isDrawn: (r) => r.wallTexture !== "none" },
  { id: "light", name: "空間光影", body: lightBody, summary: (r) => `${short("lightMode", r.lightMode)} · ${short("shadowMode", r.shadowMode)}`, isDrawn: (r) => r.lightMode !== "none" || r.shadowMode !== "none" },
  { id: "glass", name: "分區", body: scoped("glass", glassBody), summary: scopedSummary("glass", glassSummary), isDrawn: (r) => fillOf(r) !== "none" || Boolean(edgeOf(r)) },
  { id: "nodes", name: "節點", body: scoped("nodes", nodesBody), summary: scopedSummary("nodes", nodesSummary) },
  { id: "colors", name: "色彩、動線與字體", body: coloursBody, summary: (r) => `${r.accentColor} / ${r.linkColor} · ${r.titleFont}` },
];
const drawnLayers = (recipe: Recipe) => LAYERS.filter(({ isDrawn }) => !isDrawn || isDrawn(recipe)).length;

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
          <button class="rocker-switch ${isLocked(id) ? "locked" : ""}" role="switch" data-lock="${id}" title="${t(isLocked(id) ? "已鎖定（混搭時不變更）" : "未鎖定")}" aria-label="${t("鎖住這層，隨機混搭時不換")}" aria-checked="${isLocked(id)}"><span class="rocker-icon" aria-hidden="true">${isLocked(id) ? LOCKED : UNLOCKED}</span><span class="rocker-track" aria-hidden="true"><span class="rocker-knob"></span></span></button>
          <span class="chev">${isOpen ? "▾" : "▸"}</span>
        </div>
      </div>
      ${isOpen ? `<div class="layer-body">${body(state.recipe)}</div>` : ""}
    </section>`;
}
const FOCUSABLE = ["data-face-kind", "data-look-scope", "data-item-fill", "data-item-edge", "data-item-swatch", "data-item-colour", "data-toggle-layer", "data-lock"];
function focusedIn(drawer: HTMLElement) {
  const now = document.activeElement;
  if (!(now instanceof HTMLElement) || !drawer.contains(now)) return "";
  const name = FOCUSABLE.find((one) => now.hasAttribute(one));
  if (name) return `[${name}="${CSS.escape(now.getAttribute(name) ?? "")}"]${now.dataset.scope ? `[data-scope="${now.dataset.scope}"]` : ""}`;
  return now.hasAttribute("data-look-reset") ? `[data-look-scope="${now.dataset.scope}"]` : "";
}
let drawn = "";
let isDragging = false;
function render() {
  byId("layersBadge").textContent = `${drawnLayers(state.recipe)} / ${LAYERS.length} LAYERS · ACTIVE`;
  const drawer = byId("composerDrawer");
  const html = LAYERS.map(layerCard).join("");
  if (html === drawn) return;
  const { scrollTop } = drawer;
  const focused = focusedIn(drawer);
  drawer.innerHTML = drawn = html;
  drawer.scrollTop = scrollTop;
  if (focused) drawer.querySelector<HTMLElement>(focused)?.focus({ preventScroll: true });
}
const renderUnlessDragging = () => { if (!isDragging) render(); };

export function followLook(id: string, isZone: boolean) {
  if (choose(scopeOf(isZone), id)) renderUnlessDragging();
}
export function showLook(id: string, isZone: boolean, isTyping: boolean) {
  const layer = scopeOf(isZone);
  choose(layer, id);
  byId<HTMLDetailsElement>("advanced").open = true;
  active = layer;
  opened.add(layer);
  render();
  const picker = byId("composerDrawer").querySelector<HTMLElement>(`[data-look-scope="${layer}"]`);
  (picker ?? byId(`layer-${layer}`)).scrollIntoView({ block: "nearest", behavior: "smooth" });
  if (isTyping) picker?.focus({ preventScroll: true });
}
const itemOf = (scope = "") => itemIn(scope as Scope);
function withItem(scope: string | undefined, run: (item: Item) => void) {
  const item = itemOf(scope);
  if (item) run(item);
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
  ["[data-face-kind]", ({ faceKind: kind }) => { faceKind = kind as FaceKind; render(); }],
  ["[data-look-reset]", ({ scope }) => withItem(scope, resetItem)],
  ["[data-item-fill]", ({ scope, itemFill = "" }) => withItem(scope, (item) => changeItem(item, "fill", itemFill))],
  ["[data-item-edge]", ({ scope, itemEdge = "" }) => withItem(scope, (item) => changeItem(item, "edge", itemEdge))],
  ["[data-item-swatch]", ({ scope, itemSwatch = "", val = "" }) => withItem(scope, (item) => changeItem(item, itemSwatch as ItemColour, val))],
  ["[data-glass-fill]", ({ glassFill = "" }) => chooseFill(glassFill)],
  ["[data-glass-edge]", ({ glassEdge = "" }) => chooseEdge(glassEdge)],
  ["[data-node-fill]", ({ nodeFill = "" }) => chooseNodeFill(nodeFill)],
  ["[data-node-edge]", ({ nodeEdge = "" }) => chooseNodeEdge(nodeEdge)],
  ["[data-zone-radius]", ({ zoneRadius = "" }) => changeRecipe({ zoneRadius: zoneRadius ? Number(zoneRadius) : undefined })],
  ["[data-hero-face]", ({ heroFace = "" }) => chooseFace("hero", heroFace)],
  ["[data-box-face]", ({ boxFace = "" }) => chooseFace("primary", boxFace)],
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
  const { range, colorField, itemColour, scope } = input.dataset;
  if (itemColour || range || colorField) isDragging = true;
  if (itemColour) {
    withItem(scope, (item) => changeItem(item, itemColour as ItemColour, input.value));
    input.closest(".c-swatch-row")?.querySelector(".c-hex-readout")?.replaceChildren(input.value);
    return;
  }
  const field = range ?? colorField;
  if (!field) return;
  const from = held?.now === state.recipe ? held.from : takeHold(field);
  if (field === "nodeHeroFill") state.ownHeroFill = true;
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
  const target = e.target as HTMLInputElement;
  const { range, colorField, itemColour, lookScope } = target.dataset;
  if (lookScope) {
    choose(lookScope as Scope, target.value);
    render();
    return;
  }
  isDragging = false;
  if (itemColour) {
    render();
    return;
  }
  held = null;
  keepFocus(range ? `[data-range="${range}"]` : `[data-color-field="${colorField}"]`, changed);
}

export function startMaterialsPanel() {
  const drawer = byId("composerDrawer");
  onChange(render);
  onPictureChange(renderUnlessDragging);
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
