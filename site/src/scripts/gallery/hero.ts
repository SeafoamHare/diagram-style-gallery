import { declaredKind } from "../../../../core/parse/source.js";
import { planOf } from "../../../../core/plan.js";
import { escapeHtml } from "../../../../core/text.js";
import type { Lang } from "../../addresses";
import { ERRORS } from "../../errors";
import { FIRST_LINE, type HeroKind, KIND_NAMES, exampleOf, fits, isAnyExample, kindWritten, nameOfWritten } from "../../kinds";
import { EXAMPLE_DIRECTION, EXAMPLE_TEXT, drawLikeExample, exampleFocus } from "../../pictures";
import { byId } from "../dom";
import { language, t } from "../language";
import { orRefuse } from "../refuse";
import { homeStyles } from "../shown-styles";
import { framed, pictureIn } from "../style-picture";
import { heroKindButtons, heroStyleButtons, heroTemplates } from "./cards";

const PAUSE_BEFORE_PROBLEM = 600;

let current = homeStyles[0];
let kind: HeroKind = "flowchart";
let isProblemShown = false;
let timer = 0;
export const heroStyle = () => current.id;

const textBox = () => byId<HTMLTextAreaElement>("heroText");
const exampleLanguage = (text: string) => (Object.keys(EXAMPLE_TEXT) as Lang[]).find((lang) => EXAMPLE_TEXT[lang] === text);

function problemOf(error: { line: number; code: string; detail?: string } | undefined) {
  const { line = 1, code = "syntax", detail = "" } = error ?? {};
  const why = t(ERRORS[code].zh, detail);
  return [code === "empty" ? why : t("第 {0} 行：{1}", line, why)];
}
function pictureOf(text: string): { markup: string } | { problem: string[] } {
  if (kind === "flowchart" && text === EXAMPLE_TEXT[language()]) return { markup: pictureIn(current, "everyday", "card", language()) };
  const planned = orRefuse(text, () => planOf(text, { prefer: EXAMPLE_DIRECTION, page: 440 }));
  if (!planned.ok || !current.recipe) return { problem: problemOf(planned.error) };
  const written = declaredKind(text);
  if (written && !fits(kind, written)) {
    const wanted = t(KIND_NAMES[kind]);
    const firstLine = FIRST_LINE[kind];
    return { problem: [t("這是{0}的寫法，不是{1}", t(nameOfWritten(written)), wanted), ...(firstLine ? [t("{0}的第一行要寫 {1}", wanted, firstLine)] : [])] };
  }
  return { markup: framed(current.recipe, drawLikeExample(current.recipe, `hero-${current.id}`, planned), true) };
}
const problemMarkup = (lines: string[]) =>
  `<span class="hero-problem"><strong>${escapeHtml(t("語法錯誤"))}</strong>${lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</span>`;

function show(drawn: ReturnType<typeof pictureOf>) {
  clearTimeout(timer);
  const pic = byId("heroPic");
  isProblemShown = "problem" in drawn;
  pic.innerHTML = "markup" in drawn ? drawn.markup : problemMarkup(drawn.problem);
  pic.setAttribute("aria-label", "markup" in drawn ? t("看這套風格") : [t("語法錯誤"), ...drawn.problem].join(" "));
}
const showPicture = () => show(pictureOf(textBox().value));
function followDeclaration(text: string) {
  const written = declaredKind(text);
  const detected = written && !fits(kind, written) ? kindWritten(written) : undefined;
  if (!detected) return;
  kind = detected;
  byId("heroKinds").innerHTML = heroKindButtons(kind, language());
}
function followText() {
  followDeclaration(textBox().value);
  const drawn = pictureOf(textBox().value);
  if ("markup" in drawn) show(drawn);
  else {
    clearTimeout(timer);
    timer = window.setTimeout(() => show(drawn), PAUSE_BEFORE_PROBLEM);
  }
}

export function renderHero() {
  const box = textBox();
  const isUntouched = isAnyExample(box.value);
  box.defaultValue = exampleOf(kind, language());
  if (isUntouched) box.value = box.defaultValue;
  showPicture();
  byId("heroKinds").innerHTML = heroKindButtons(kind, language());
  byId("heroStyles").innerHTML = heroStyleButtons(current.id, language());
  byId("heroSamples").innerHTML = heroTemplates(language());
}
export function showInHero(id: string) {
  current = homeStyles.find((style) => style.id === id) ?? current;
  renderHero();
}
export function chooseHeroKind(chosen: HeroKind) {
  kind = chosen;
  renderHero();
}
export const isHeroProblemShown = () => isProblemShown;
export function heroDrawing() {
  const source = textBox().value;
  const example = kind === "flowchart" ? exampleLanguage(source) : undefined;
  return { source, dir: EXAMPLE_DIRECTION, ...(example && { focus: exampleFocus(example) }) };
}
export const focusHeroText = () => textBox().focus();
export const startHero = () => textBox().addEventListener("input", followText);
