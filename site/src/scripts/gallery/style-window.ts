import { buildStandaloneHTML } from "../../../../core/draw/file.js";
import { encodeRecipe } from "../../../../core/link.js";
import { buildPromptFromRecipe } from "../../../../core/style/prompt.js";
import { escapeHtml } from "../../../../core/text.js";
import { local, localIn, specimenPath, stylePath } from "../../addresses";
import { specimenIn, stylePrompt } from "../../documents/prompt";
import { diagramWords, drawSample } from "../../pictures";
import { DIAGRAMS, type Diagram, SPECIMENS, diagramName } from "../../styles";
import { setGlobalAccent } from "../accent";
import { promptForAI, siteAddress, specAddress } from "../ask-ai";
import { byId, closest, isNarrow } from "../dom";
import { savePNG, saveSVG, svgInPage } from "../export";
import { isEnglish, language, t } from "../language";
import { styleById } from "../own-styles";
import { drawInStyle, leaveWindow, updateAddress } from "../router";
import { type ShownStyle, accentOf, isDrawn } from "../shown-styles";
import { pictureIn } from "../style-picture";
import { copyText, shareLink, toast } from "../toast";
import { count } from "../visits";
import { openZoom } from "../zoom";
import { makerOf } from "./cards";
import { isCompared, toggleCompared } from "./compared";
import { isFavourite, setFavourite } from "./favourites";
import { chosenDiagram, foundStyles, renderGrid } from "./grid";
import { closeWindow, openWindow } from "./window";

let shown: { style: ShownStyle; diagram: Diagram } | null = null;

export const isStyleOpen = () => shown !== null;
export const styleAddress = () => (shown ? `#style/${shown.style.id}/${shown.diagram}` : "");
const isStill = (style: ShownStyle, diagram: Diagram) => shown?.style.id === style.id && shown.diagram === diagram;

const pages = new Map<string, Promise<string>>();
async function load(address: string) {
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`HTTP ${answer.status}`);
  return answer.text();
}
function specimenPage(style: ShownStyle, diagram: Diagram) {
  const address = local(specimenPath(style.id, diagram));
  const page = pages.get(address) ?? load(address);
  pages.set(address, page);
  page.catch(() => pages.delete(address));
  return page;
}
async function promptOf(style: ShownStyle) {
  if (style.builtIn) return stylePrompt(style.builtIn, language(), await specimenPage(style, style.builtIn.specimens[0]));
  return style.recipe ? buildPromptFromRecipe(style.recipe, style.name[language()], language()) : "";
}
async function svgOf({ style, diagram }: { style: ShownStyle; diagram: Diagram }, prefix: string) {
  if (style.recipe && isDrawn(style, diagram)) return drawSample(diagram, style.recipe, prefix, language());
  return svgInPage(specimenIn(await specimenPage(style, diagram), language(), style));
}

export function showStyle(id: string, wanted: Diagram = chosenDiagram()) {
  const style = styleById(id);
  if (!style) return false;
  if (!shown) openWindow(byId("inspectorModal"));
  shown = { style, diagram: style.diagrams.includes(wanted) ? wanted : style.diagrams[0] };
  renderStyle();
  return true;
}
export function hideStyle() {
  if (!shown) return;
  shown = null;
  byId("inspectorStageWrap").innerHTML = "";
  closeWindow(byId("inspectorModal"));
}
export const closeStyle = () => leaveWindow(hideStyle);

export function chooseDiagram(diagram: Diagram) {
  if (!shown?.style.diagrams.includes(diagram)) return;
  showStyle(shown.style.id, diagram);
  updateAddress("replace");
}
export function step(by: 1 | -1) {
  const all = foundStyles();
  if (!shown || !all.length) return;
  const at = all.findIndex((s) => s.id === shown?.style.id);
  showStyle(all[(at + by + all.length) % all.length].id, shown.diagram);
  updateAddress("replace");
}

async function showSpecimen(stage: HTMLElement, style: ShownStyle, diagram: Diagram) {
  const title = `${escapeHtml(style.name[language()])}, ${diagramName(diagram, language())}`;
  if (!isEnglish()) {
    stage.innerHTML = `<iframe src="${local(specimenPath(style.id, diagram))}" title="${title}"></iframe>`;
    return;
  }
  stage.innerHTML = pictureIn(style, diagram, "full", language());
  try {
    const page = specimenIn(await specimenPage(style, diagram), language(), style);
    if (isStill(style, diagram)) stage.innerHTML = `<iframe srcdoc="${escapeHtml(page)}" title="${title}"></iframe>`;
  } catch { }
}

export function renderStyle() {
  if (!shown) return;
  const { style, diagram } = shown;
  const accent = accentOf(style);
  setGlobalAccent(accent, style.id);
  byId("inspectorModal").style.setProperty("--modal-accent", accent);
  byId("inspectorTitle").textContent = style.name[language()];
  byId("inspectorDiagramSwitch").innerHTML = DIAGRAMS.map((d) =>
    `<button class="${d === diagram ? "active" : ""}" aria-pressed="${d === diagram}" data-insp-diag="${d}" ${style.diagrams.includes(d) ? "" : "disabled"}>${diagramName(d, language())}</button>`).join("");

  const stage = byId("inspectorStageWrap");
  const picture = () => pictureIn(style, diagram, "full", language());
  if (isNarrow()) stage.innerHTML = `<button class="stage-tap" data-zoom-inspected aria-label="${t("放大")}">${picture()}<span class="btn btn-sm">⤢ ${t("放大")}</span></button>`;
  else if (diagram === "everyday") stage.innerHTML = picture();
  else if (style.origin === "built-in") void showSpecimen(stage, style, diagram);
  else if (style.recipe) {
    const page = buildStandaloneHTML(diagram, style.recipe, { title: style.name[language()], lang: language(), english: diagramWords(language()) });
    stage.innerHTML = `<iframe srcdoc="${escapeHtml(page)}" title="${escapeHtml(style.name[language()])}"></iframe>`;
  }
  renderSidebar();
}

function creditOf({ builtIn }: ShownStyle) {
  if (!builtIn?.source) return "";
  const { url, holder, name } = builtIn.source;
  return `<p class="side-text"><a class="card-author" href="${url}" target="_blank" rel="noopener">${t("改作自 {0} 的 {1}（MIT 授權）", holder, name)}</a></p>`;
}

export function renderSidebar() {
  if (!shown) return;
  const { style, diagram } = shown;
  const isInComparison = isCompared(style.id);
  const isKept = isFavourite(style.id);
  const swatches = style.swatches.map((colour) => {
    const name = escapeHtml(colour[language()]);
    return `
      <button class="palette-item" data-copy-hex="${colour.hex}" data-copy-name="${name}">
        <span class="palette-dot" style="background:${colour.hex}"></span>
        <span class="palette-info">
          <span class="palette-name">${name}</span>
          <span class="palette-hex">${colour.hex}</span>
        </span>
      </button>`;
  }).join("");
  const maker = makerOf(style, language());
  const button = (id: string, label: string, more = "") => `<button class="btn btn-sm" id="${id}"${more}>${t(label)}</button>`;

  byId("inspectorSidebar").innerHTML = `
    <div class="side-btns side-primary">
      <button class="btn btn-accent" id="btnSideMine">${t("用這套畫我的圖")}</button>
      <button class="btn" id="btnSideCopyPrompt">${t("複製給 AI")}</button>
    </div>
    <div class="side-section">
      <p class="side-text"><strong style="color:var(--ink)">${escapeHtml(style.inspiration[language()])}</strong></p>
      <p class="side-text">${escapeHtml(style.summary[language()])}</p>
      <p class="side-text"><strong>${t("適用情境：")}</strong>${escapeHtml(style.bestFor[language()])}</p>
      ${style.builtIn?.hasStory ? `<p class="side-text"><a href="${localIn(language(), stylePath(style.id))}#story">${t("設計理念")}</a></p>` : ""}
      ${maker && `<p class="side-text">${maker}</p>`}
      ${creditOf(style)}
    </div>
    <div class="side-section">
      <h4>${t("色票（點一下複製）")}</h4>
      <div class="palette-list">${swatches}</div>
    </div>
    <div class="side-pair">
      <button class="btn btn-sm" id="btnSideFav" aria-pressed="${isKept}">${t(isKept ? "★ 已收藏" : "☆ 收藏")}</button>
      <button class="btn btn-sm ${isInComparison ? "active" : ""}" id="btnSideCmp" aria-pressed="${isInComparison}">${t(isInComparison ? "✓ 已在對比" : "＋ 加入對比")}</button>
    </div>
    <details class="side-more" id="sideMore" ${document.querySelector("#sideMore[open]") ? "open" : ""}>
      <summary>${t("下載與開發者選項")}</summary>
      <div class="side-pair">
        ${button("btnSideSvg", "下載 SVG")}
        ${button("btnSidePng", "下載 PNG")}
        ${style.builtIn ? button("btnSideSpec", "複製完整規格", ` title="${t("含尺寸、字級、線寬與可直接貼用的 SVG 定義")}"`) : ""}
        ${isDrawn(style, diagram) ? "" : button("btnSideRaw", "開原始 HTML")}
        ${button("btnSideCss", "複製 CSS 變數")}
        ${button("btnSideCopyJson", "複製 JSON")}
      </div>
    </details>`;
  if (style.builtIn) void promptOf(style).catch(() => "");
}

function cssVariables({ builtIn, swatches }: ShownStyle) {
  const colours = Object.entries(builtIn?.colours ?? {}).map(([name, value]) => `  ${name}: ${value};`);
  return `:root {\n${[...colours, ...swatches.map((x, i) => `  --swatch-${i + 1}: ${x.hex}; /* ${x[language()]} */`)].join("\n")}\n}`;
}
async function styleJson(style: ShownStyle) {
  const { id, name, mode, swatches, tags, builtIn, recipe } = style;
  return JSON.stringify(builtIn ? {
    id, name: name.zh, enName: name.en, mode, swatches: swatches.map(({ zh, hex }) => ({ name: zh, hex })), cssVars: builtIn.colours, tags, prompt: await promptOf(style),
  } : recipe, null, 2);
}

async function download(save: typeof saveSVG | typeof savePNG) {
  if (!shown) return;
  try {
    const name = `${shown.style.id}-${shown.diagram}`;
    toast(t("已下載 {0}", await save(name, await svgOf(shown, "dsg"))));
    count("download-sample");
  } catch { toast(t("匯出失敗，請改用線上版網站再試")); }
}
async function openSpecimen({ style, diagram }: { style: ShownStyle; diagram: Diagram }) {
  const address = local(specimenPath(style.id, diagram));
  const tab = window.open("", "_blank");
  if (!tab) return;
  try {
    tab.location.href = isEnglish() ? URL.createObjectURL(new Blob([specimenIn(await specimenPage(style, diagram), language(), style)], { type: "text/html" })) : address;
  } catch { tab.location.href = address; }
}
function shareStyle({ style, diagram }: { style: ShownStyle; diagram: Diagram }) {
  const { id, origin, name, recipe } = style;
  const own = origin === "own" && recipe
    ? encodeRecipe({ name: name.zh, diagram: SPECIMENS.find((d) => d === diagram) ?? "architecture", recipe }) : "";
  const page = origin === "built-in" ? localIn(language(), stylePath(id)) : local(stylePath(id));
  return shareLink(own ? `${siteAddress()}#r/${own}` : `${location.origin}${page}`, name[language()]);
}

async function press(id: string, open: { style: ShownStyle; diagram: Diagram }) {
  const { style } = open;
  switch (id) {
    case "btnSideMine": return drawInStyle(style.id);
    case "btnSideCopyPrompt": return copyText(
      promptForAI(await promptOf(style), { styleId: style.id, spec: style.builtIn && specAddress(style.id) }),
      t("「{0}」的說明，貼給 AI 就能照著畫", style.name[language()]),
    );
    case "btnSideCss": return copyText(cssVariables(style), t("CSS 變數"));
    case "btnSideSpec": return copyText(await load(specAddress(style.id)).catch(() => specAddress(style.id)), t("完整規格"));
    case "btnSideRaw": return openSpecimen(open);
    case "btnSideSvg": return download(saveSVG);
    case "btnSidePng": return download(savePNG);
    case "btnSideCopyJson": return copyText(await styleJson(style), `${style.id} JSON`);
    case "btnSideCmp": toggleCompared(style.id); break;
    case "btnSideFav": setFavourite(style.id, !isFavourite(style.id)); break;
    default: return;
  }
  renderGrid();
  renderSidebar();
  byId(id).focus();
}

export async function zoomIntoStyle() {
  if (!shown) return;
  const { style, diagram } = shown;
  const wall = style.builtIn?.colours["--color-paper"] ?? style.recipe?.wallColor ?? style.swatches[0].hex;
  const markup = await svgOf(shown, "zoom").catch(() => pictureIn(style, diagram, "zoom", language()));
  if (isStill(style, diagram)) openZoom(markup, wall);
}

export function startStyleWindow() {
  byId("btnCloseInspector").onclick = closeStyle;
  byId("btnInspPrev").onclick = () => step(-1);
  byId("btnInspNext").onclick = () => step(1);
  byId("btnInspShare").onclick = () => { if (shown) void shareStyle(shown); };
  byId("inspectorModal").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeStyle(); });
  byId("inspectorSidebar").onclick = (e) => {
    const button = closest(e, "button[id]");
    if (button && shown) void press(button.id, shown);
  };
}
