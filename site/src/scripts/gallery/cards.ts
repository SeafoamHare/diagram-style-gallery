import { escapeHtml } from "../../../../core/text.js";
import { type Lang, localIn, templatePath } from "../../addresses";
import { say } from "../../interface";
import { type Diagram, categories, uses } from "../../styles";
import { templates } from "../../templates";
import { submitGuide } from "../project-links";
import type { ShownStyle } from "../shown-styles";
import { pictureIn } from "../style-picture";

export const HERO_STYLES = ["porcelain", "blueprint", "memphis", "sketchy", "synthwave"];
const HERO_TEMPLATES = ["leave-request", "returns", "onboarding", "research", "experiment", "order-system"];
const SHORT_NAME: Record<Diagram, string> = { everyday: "日常", architecture: "架構", flowchart: "流程", sequence: "時序" };

export const heroStyleButtons = (all: ShownStyle[], current: string, lang: Lang) => HERO_STYLES.flatMap((id) => {
  const style = all.find((s) => s.id === id);
  if (!style?.recipe) return [];
  const accent = style.builtIn?.colours["--color-accent"] ?? style.recipe.accentColor;
  return `<button data-hero="${id}" aria-pressed="${id === current}" class="${id === current ? "active" : ""}"><i style="background:linear-gradient(135deg, ${style.swatches[0].hex} 50%, ${accent} 50%)"></i>${escapeHtml(style.name[lang].split(/ · |（| × | \/ /)[0])}</button>`;
}).join("");

export const heroTemplates = (lang: Lang) => HERO_TEMPLATES.flatMap((id) => templates.filter((x) => x.id === id))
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
  const count = id === "all" ? all.length : all.filter((s) => s.category === id).length;
  const isOn = current === id;
  return `<button class="cat-tab ${isOn ? "active" : ""}" aria-pressed="${isOn}" data-cat="${id}">${say(lang, label)}<span class="n">${count}</span></button>`;
}).join("");
export const useOptions = (lang: Lang) => [{ id: "all", label: "用途不限" }, ...uses].map((use) => `<option value="${use.id}">${say(lang, use.label)}</option>`).join("");

const byline = (author: string, lang: Lang) => `<a class="card-author" href="https://github.com/${author}" target="_blank" rel="noopener">${say(lang, "由 {0} 投稿", `@${author}`)}</a>`;
export const makerOf = ({ author }: ShownStyle, lang: Lang) => (author ? byline(author, lang) : "");

export interface CardState { index?: number; diagram?: Diagram; isFavourite?: boolean; isCompared?: boolean }

export function card(style: ShownStyle, lang: Lang, { index = 0, diagram = "everyday", isFavourite = false, isCompared = false }: CardState = {}) {
  const t = (zh: string, ...values: (string | number)[]) => say(lang, zh, ...values);
  const { id, origin, diagrams } = style;
  const shown = diagrams.includes(diagram) ? diagram : diagrams[0];
  const badge = origin === "built-in" ? "" : `<span class="pill pill-custom">${t(origin === "own" ? "自訂" : "社群")}</span>`;
  const only = shown === diagram ? "" : `<span class="pill pill-note">${t("僅 {0}", diagrams.map((d) => t(SHORT_NAME[d])).join("/"))}</span>`;
  const favourite = t(isFavourite ? "取消收藏" : "加入收藏");
  return `<article class="card ${isCompared ? "in-compare" : ""}">
<div class="card-stage">
<a class="stage-link" href="#style/${id}/${shown}" data-open-id="${id}" data-open-diag="${shown}">${pictureIn(style, shown, "card", lang, index < 3)}</a>
<div class="stage-badges">${badge}${only}</div>
<div class="stage-quick">
<button class="icon-btn ${isFavourite ? "fav-on" : ""}" data-fav="${id}" aria-pressed="${isFavourite}" title="${favourite}" aria-label="${favourite}">${isFavourite ? "★" : "☆"}</button>
<button class="icon-btn ${isCompared ? "cmp-on" : ""}" data-cmp="${id}" aria-pressed="${isCompared}" title="${t("加入並排對比（最多 4 套）")}">${t(isCompared ? "✓ 對比中" : "＋ 對比")}</button>
</div>
</div>
<div class="card-body">
<div class="card-title-row">
<div>
<h2 class="card-title" data-open-id="${id}" data-open-diag="${shown}"${style.builtIn?.added ? ` data-added="${style.builtIn.added}"` : ""}>${escapeHtml(style.name[lang])}</h2>
${makerOf(style, lang) || `<div class="card-en">${escapeHtml(style.inspiration[lang])}</div>`}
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
<a class="btn btn-sm" href="${submitGuide(lang)}" target="_blank" rel="noopener">${say(lang, "怎麼投稿")}</a>
</div>
</article>`;
