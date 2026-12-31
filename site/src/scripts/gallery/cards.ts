import { onSolid } from "../../../../core/draw/colour.js";
import { escapeHtml } from "../../../../core/text.js";
import { type Lang, localIn, templatePath } from "../../addresses";
import { say } from "../../interface";
import { config } from "../../config";
import { DIAGRAMS, type Diagram, categories, diagramName, uses } from "../../styles";
import { homeTemplates } from "../../templates";
import { type ShownStyle, accentOf, homeStyles } from "../shown-styles";
import { pictureIn, savedPicture } from "../style-picture";


export const heroStyleButtons = (current: string, lang: Lang) => homeStyles.map((style, index) => {
  const { id, name, swatches } = style;
  const accent = accentOf(style);
  const isOn = id === current;
  return `<button data-hero="${id}" data-key="${String(index + 1).padStart(2, "0")}" aria-pressed="${isOn}" class="${isOn ? "active" : ""}" style="--key-accent:${accent}"><i style="background:linear-gradient(135deg, ${swatches[0].hex} 50%, ${accent} 50%)"></i><span>${escapeHtml(name[lang].split(/ · |（| × | \/ /)[0])}</span></button>`;
}).join("");

export const heroTemplates = (lang: Lang) => homeTemplates
  .map((x) => `<a class="chip" href="${localIn(lang, templatePath(x.id))}" data-sample="${x.id}">${escapeHtml(x[lang].name)}</a>`).join("")
  + `<a class="chip" href="${localIn(lang, "templates.html")}">${say(lang, "全部範本")} →</a>`;

export const OWN = { id: "custom-user", label: "✦ 我的自訂" };
const COMMUNITY = { id: "community", label: "社群投稿" };
const ZONES: Record<string, string> = Object.fromEntries([...categories, OWN, COMMUNITY].map(({ id, label }) => [id, label]));

export function categoriesOf(all: ShownStyle[]) {
  const [everything, ...others] = categories;
  const has = (category: string) => all.some((s) => s.category === category);
  return [everything, ...(has(OWN.id) ? [OWN] : []), ...others, ...(has(COMMUNITY.id) ? [COMMUNITY] : [])];
}

export const categoryTabs = (all: ShownStyle[], current: string, lang: Lang) => categoriesOf(all).map(({ id, label }) => {
  const drawable = all.filter((s) => s.recipe);
  const count = id === "all" ? drawable.filter((s) => !s.saved).length : drawable.filter((s) => s.category === id).length;
  const isOn = current === id;
  return `<button class="cat-tab ${isOn ? "active" : ""}" aria-pressed="${isOn}" data-cat="${id}">${say(lang, label)}<span class="n">${count}</span></button>`;
}).join("");
export const useOptions = (lang: Lang) => [{ id: "all", label: "用途不限" }, ...uses].map((use) => `<option value="${use.id}">${say(lang, use.label)}</option>`).join("");
export const diagramOptions = (lang: Lang) => DIAGRAMS.map((d) => `<option value="${d}">${say(lang, "看{0}", diagramName(d, lang))}</option>`).join("");

const byline = (author: string, lang: Lang) => `<a class="card-author" href="https://github.com/${author}" target="_blank" rel="noopener">${say(lang, "由 {0} 投稿", `@${author}`)}</a>`;
export const makerOf = ({ author }: ShownStyle, lang: Lang) => (author ? byline(author, lang) : "");

export type Span = "std" | "half" | "wide" | "tall" | "full";
const ROOMS: Span[][] = [["wide", "tall", "std", "std"], ["half", "half"], ["tall", "std", "std", "wide"], ["std", "std", "std"]];
const LAST_ROOM: Record<number, Span[]> = { 1: ["full"], 2: ["half", "half"], 3: ["std", "std", "std"] };
const FEW = 2;

export const CARDS_AT_A_TIME = config.gallery?.cardsAtATime ?? Infinity;
export function curatedSpans(total: number): Span[] {
  if (total <= FEW) return Array<Span>(total).fill("std");
  const spans: Span[] = [];
  for (let room = 0; spans.length < total; room++) {
    const next = ROOMS[room % ROOMS.length];
    spans.push(...(next.length <= total - spans.length ? next : LAST_ROOM[total - spans.length]));
  }
  return spans;
}

const kraft = config.gallery?.kraft ?? [];
const boards = config.gallery?.boards ?? [];
const taped = config.gallery?.tape ?? [];
const materialsOf = (id: string) => [
  boards.includes(id) || kraft.includes(id) ? "kraft-mat" : "",
  boards.includes(id) ? "kraft-board" : "",
].filter(Boolean).join(" ");

const paletteStrip = ({ swatches }: ShownStyle, lang: Lang) => `<div class="palette-strip" role="group" aria-label="${say(lang, "色票（點一下複製）")}">${swatches.map((swatch) => {
  const name = escapeHtml(swatch[lang]);
  return `<button class="strip-chip" style="--chip:${swatch.hex};--chip-ink:${onSolid(swatch.hex).title}" data-copy-hex="${swatch.hex}" data-copy-name="${name}" title="${name} ${swatch.hex}" aria-label="${name} ${swatch.hex}"><span>${swatch.hex.toUpperCase()}</span></button>`;
}).join("")}</div>`;

const specimen = ({ swatches }: ShownStyle, lang: Lang) => `<ul class="card-swatches" role="group" aria-label="${say(lang, "色票（點一下複製）")}">${swatches.map((swatch) => {
  const name = escapeHtml(swatch[lang]);
  return `<li><button class="swatch-row" style="--chip:${swatch.hex};--chip-ink:${onSolid(swatch.hex).title}" data-copy-hex="${swatch.hex}" data-copy-name="${name}"><span>${name}</span><code>${swatch.hex.toUpperCase()}</code></button></li>`;
}).join("")}</ul>`;

const fourCorners = (part: string) => ["tl", "tr", "bl", "br"].map((corner) => `<span class="${part} at-${corner}" aria-hidden="true"></span>`).join("");
const SCREWS = fourCorners("screw");

export interface CardState { index?: number; number?: number; span?: Span; diagram?: Diagram; isFavourite?: boolean; isCompared?: boolean }

export function card(style: ShownStyle, lang: Lang, { index = 0, number = index + 1, span = "std", diagram = "everyday", isFavourite = false, isCompared = false }: CardState = {}) {
  const t = (zh: string, ...values: (string | number)[]) => say(lang, zh, ...values);
  const { id, origin, diagrams, recipe } = style;
  const isOwn = Boolean(style.saved);
  const shown = isOwn ? diagram : diagrams.includes(diagram) ? diagram : diagrams[0];
  const opens = isOwn ? `data-open-own="${id}"` : `data-open-id="${id}" data-open-diag="${shown}"`;
  const badge = origin === "built-in" ? "" : `<span class="pill pill-custom">${t(origin === "own" ? "自訂" : "社群")}</span>`;
  const only = shown === diagram ? "" : `<span class="pill pill-note">${t("僅 {0}", diagrams.map((d) => diagramName(d, lang)).join("/"))}</span>`;
  const demo = recipe ? "" : `<span class="pill pill-note">${t("示範頁")}</span>`;
  const favourite = t(isFavourite ? "取消收藏" : "加入收藏");
  const accent = accentOf(style);
  const board = boards.indexOf(id);
  const zone = ZONES[style.category];
  return `<article class="card span-${span} ${isOwn ? "brass-mat" : materialsOf(id)} ${isCompared ? "in-compare" : ""}" data-code="${id}" data-accent="${accent}" style="--card-accent:${accent};--card-accent-ink:${onSolid(accent).title}">
${isOwn ? SCREWS : ""}${board < 0 ? "" : `<span class="corrugated-edge card-spine" aria-hidden="true"></span><span class="board-tag kraft-surface" aria-hidden="true">BOARD // ${String(board + 1).padStart(2, "0")}</span>`}
<div class="card-head">
<span class="led" aria-hidden="true"></span>
<span class="card-no">NO.${String(number).padStart(2, "0")}</span>
${zone ? `<span class="card-zone">${t(zone)}</span>` : ""}
<span class="card-tools">${isOwn ? "" : `
<button class="icon-btn ${isFavourite ? "fav-on" : ""}" data-fav="${id}" aria-pressed="${isFavourite}" title="${favourite}" aria-label="${favourite}">${t(isFavourite ? "★ 已收藏" : "☆ 收藏")}</button>
<button class="icon-btn ${isCompared ? "cmp-on" : ""}" data-cmp="${id}" aria-pressed="${isCompared}" title="${t("加入並排對比（最多 4 套）")}">${t(isCompared ? "✓ 對比中" : "＋ 對比")}</button>`}
</span>
</div>
<div class="card-stage">
<a class="stage-link" href="${isOwn ? "#composer" : `#style/${id}/${shown}`}" ${opens}>${isOwn ? savedPicture(style) : pictureIn(style, shown, "card", lang, index < 3)}</a>
<div class="stage-badges">${badge}${demo}${only}</div>
${taped.includes(id) ? `<span class="kraft-tape" aria-hidden="true"></span>` : ""}
</div>
<div class="card-body">
<div class="card-title-row">
<div>
<h2 class="card-title" ${opens}${style.builtIn?.added ? ` data-added="${style.builtIn.added}"` : ""}>${escapeHtml(style.name[lang])}</h2>
${makerOf(style, lang) || (origin === "own" ? `<div class="card-kept">${t("只在這台裝置，隨時可能會消失")}</div>` : `<div class="card-en">${escapeHtml(style.inspiration[lang])}</div>`)}
</div>${origin === "own" ? `
<div class="card-own">
<button class="btn btn-sm btn-ghost" data-rename-custom="${id}">${t("改名")}</button>
<button class="btn btn-sm btn-ghost" data-del-custom="${id}">${t("刪除")}</button>
</div>` : ""}
</div>
<p class="card-summary">${escapeHtml(style[origin === "submitted" ? "inspiration" : "summary"][lang])}</p>
${span === "tall" ? specimen(style, lang) : ""}
</div>
<div class="card-actions-row">
${isOwn ? `<button class="card-use" ${opens}>${t("打開這張圖")}<span aria-hidden="true"> →</span></button>` : `<button class="card-use" data-use="${id}">${t("用這套畫我的圖")}<span aria-hidden="true"> →</span></button>
<button class="card-spec" ${opens}>${t("檢視規格")}</button>`}
</div>
${paletteStrip(style, lang)}
</article>`;
}

export const inviteCard = (lang: Lang, span: Span = "std") => `<article class="card card-invite span-${span}">
${fourCorners("hole")}
<div class="invite-mark" aria-hidden="true">＋</div>
<h2 class="card-title">${say(lang, "這裡留給你的風格")}</h2>
<p>${say(lang, "改一套成你喜歡的樣子，在「更多」裡按投稿。收錄後會有自己的一頁，卡片標上你的 GitHub 帳號。")}</p>
<div class="card-actions">
<button class="btn btn-sm" data-start-composer>${say(lang, "開始做一套")}</button>
<button class="btn btn-sm" data-submit-guide>${say(lang, "怎麼投稿")}</button>
</div>
</article>`;
