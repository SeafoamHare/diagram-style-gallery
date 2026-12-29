import { escapeHtml } from "../../../../core/text.js";
import { type Lang, localIn, templatePath } from "../../addresses";
import { say } from "../../interface";
import { HERO_KINDS, type HeroKind, KIND_NAMES } from "../../kinds";
import { DIAGRAMS, type Diagram, categories, diagramName, uses } from "../../styles";
import { homeTemplates } from "../../templates";
import { type ShownStyle, homeStyles } from "../shown-styles";
import { pictureIn } from "../style-picture";


export const heroStyleButtons = (current: string, lang: Lang) => homeStyles.map(({ id, name, swatches, builtIn, recipe }) => {
  const accent = builtIn?.colours["--color-accent"] ?? recipe?.accentColor;
  return `<button data-hero="${id}" aria-pressed="${id === current}" class="${id === current ? "active" : ""}"><i style="background:linear-gradient(135deg, ${swatches[0].hex} 50%, ${accent} 50%)"></i>${escapeHtml(name[lang].split(/ · |（| × | \/ /)[0])}</button>`;
}).join("");

export const heroKindButtons = (current: HeroKind, lang: Lang) => HERO_KINDS
  .map((kind) => `<button data-hero-kind="${kind}" aria-pressed="${kind === current}" class="${kind === current ? "active" : ""}">${escapeHtml(say(lang, KIND_NAMES[kind]))}</button>`).join("");

export const heroTemplates = (lang: Lang) => homeTemplates
  .map((x) => `<a class="chip" href="${localIn(lang, templatePath(x.id))}" data-sample="${x.id}">${escapeHtml(x[lang].name)}</a>`).join("")
  + `<a class="chip" href="${localIn(lang, "templates.html")}">${say(lang, "全部範本")} →</a>`;

export function categoriesOf(all: ShownStyle[]) {
  const [everything, ...others] = categories;
  const has = (category: string) => all.some((s) => s.category === category);
  return [
    everything,
    ...(has("custom-user") ? [{ id: "custom-user", label: "✦ 我的自訂" }] : []),
    ...others,
    ...(has("community") ? [{ id: "community", label: "社群投稿" }] : []),
  ];
}

export const categoryTabs = (all: ShownStyle[], current: string, lang: Lang) => categoriesOf(all).map(({ id, label }) => {
  const drawable = all.filter((s) => s.recipe);
  const count = id === "all" ? drawable.length : drawable.filter((s) => s.category === id).length;
  const isOn = current === id;
  return `<button class="cat-tab ${isOn ? "active" : ""}" aria-pressed="${isOn}" data-cat="${id}">${say(lang, label)}<span class="n">${count}</span></button>`;
}).join("");
export const useOptions = (lang: Lang) => [{ id: "all", label: "用途不限" }, ...uses].map((use) => `<option value="${use.id}">${say(lang, use.label)}</option>`).join("");
export const diagramOptions = (lang: Lang) => DIAGRAMS.map((d) => `<option value="${d}">${say(lang, "看{0}", diagramName(d, lang))}</option>`).join("");

const byline = (author: string, lang: Lang) => `<a class="card-author" href="https://github.com/${author}" target="_blank" rel="noopener">${say(lang, "由 {0} 投稿", `@${author}`)}</a>`;
export const makerOf = ({ author }: ShownStyle, lang: Lang) => (author ? byline(author, lang) : "");

export interface CardState { index?: number; diagram?: Diagram; isFavourite?: boolean; isCompared?: boolean }

export function card(style: ShownStyle, lang: Lang, { index = 0, diagram = "everyday", isFavourite = false, isCompared = false }: CardState = {}) {
  const t = (zh: string, ...values: (string | number)[]) => say(lang, zh, ...values);
  const { id, origin, diagrams, recipe } = style;
  const shown = diagrams.includes(diagram) ? diagram : diagrams[0];
  const badge = origin === "built-in" ? "" : `<span class="pill pill-custom">${t(origin === "own" ? "自訂" : "社群")}</span>`;
  const only = shown === diagram ? "" : `<span class="pill pill-note">${t("僅 {0}", diagrams.map((d) => diagramName(d, lang)).join("/"))}</span>`;
  const demo = recipe ? "" : `<span class="pill pill-note">${t("示範頁")}</span>`;
  const favourite = t(isFavourite ? "取消收藏" : "加入收藏");
  return `<article class="card ${isCompared ? "in-compare" : ""}">
<div class="card-stage">
<a class="stage-link" href="#style/${id}/${shown}" data-open-id="${id}" data-open-diag="${shown}">${pictureIn(style, shown, "card", lang, index < 3)}</a>
<div class="stage-badges">${badge}${demo}${only}</div>
<div class="stage-quick">
<button class="icon-btn ${isFavourite ? "fav-on" : ""}" data-fav="${id}" aria-pressed="${isFavourite}" title="${favourite}" aria-label="${favourite}">${isFavourite ? "★" : "☆"}</button>
<button class="icon-btn ${isCompared ? "cmp-on" : ""}" data-cmp="${id}" aria-pressed="${isCompared}" title="${t("加入並排對比（最多 4 套）")}">${t(isCompared ? "✓ 對比中" : "＋ 對比")}</button>
</div>
</div>
<div class="card-body">
<div class="card-title-row">
<div>
<h2 class="card-title" data-open-id="${id}" data-open-diag="${shown}"${style.builtIn?.added ? ` data-added="${style.builtIn.added}"` : ""}>${escapeHtml(style.name[lang])}</h2>
${makerOf(style, lang) || (origin === "own" ? `<div class="card-kept">${t("只在這台裝置，隨時可能會消失")}</div>` : `<div class="card-en">${escapeHtml(style.inspiration[lang])}</div>`)}
</div>${origin === "own" ? `
<div class="card-own">
<button class="btn btn-sm btn-ghost" data-rename-custom="${id}">${t("改名")}</button>
<button class="btn btn-sm btn-ghost" data-del-custom="${id}">${t("刪除")}</button>
</div>` : ""}
</div>
<p class="card-summary">${escapeHtml(style[origin === "submitted" ? "inspiration" : "summary"][lang])}</p>
<button class="btn card-use" data-use="${id}">${t("用這套畫我的圖")}</button>
</div>
</article>`;
}

export const inviteCard = (lang: Lang) => `<article class="card card-invite">
<div class="invite-mark" aria-hidden="true">＋</div>
<h2 class="card-title">${say(lang, "這裡留給你的風格")}</h2>
<p>${say(lang, "改一套成你喜歡的樣子，在「更多」裡按投稿。收錄後會有自己的一頁，卡片標上你的 GitHub 帳號。")}</p>
<div class="card-actions">
<button class="btn btn-sm" data-start-composer>${say(lang, "開始做一套")}</button>
<button class="btn btn-sm" data-submit-guide>${say(lang, "怎麼投稿")}</button>
</div>
</article>`;
