import { planOf } from "../../../../core/plan.js";
import type { Lang } from "../../addresses";
import { type DiagramKind, exampleOf, followed, isAnyExample, kindButtons, kindProblem, writtenIn } from "../../kinds";
import { EXAMPLE_DIRECTION, EXAMPLE_TEXT, drawLikeExample, exampleFocus } from "../../pictures";
import { setGlobalAccent } from "../accent";
import { byId } from "../dom";
import { language, t } from "../language";
import { orRefuse } from "../refuse";
import { accentOf, homeStyles } from "../shown-styles";
import { framed, pictureIn } from "../style-picture";
import { showLines, showProblem } from "../text-status";
import { heroStyleButtons, heroTemplates } from "./cards";

const PAUSE_BEFORE_PROBLEM = 600;
const HERO_KIND = "data-hero-kind";

let current = homeStyles[0];
let kind: DiagramKind = "flowchart";
let timer = 0;
let isWipeDue = false;
const calm = matchMedia("(prefers-reduced-motion: reduce)");
export const heroStyle = () => current.id;

const textBox = () => byId<HTMLTextAreaElement>("heroText");
const exampleLanguage = (text: string) => (Object.keys(EXAMPLE_TEXT) as Lang[]).find((lang) => EXAMPLE_TEXT[lang] === text);

type Planned = ReturnType<typeof planNow>;
const planNow = (text: string) => orRefuse(text, () => planOf(text, { prefer: EXAMPLE_DIRECTION, page: 440 }));
let lastGood: { text: string; planned: Planned } | undefined;

function drawn(text: string, planned: Planned) {
  if (kind === "flowchart" && text === EXAMPLE_TEXT[language()]) return pictureIn(current, "everyday", "card", language());
  return current.recipe ? framed(current.recipe, drawLikeExample(current.recipe, `hero-${current.id}`, planned), true) : "";
}
function shownFor(text: string) {
  const planned = planNow(text);
  const written = writtenIn(text, planned.ok ? planned.graph : undefined);
  if (planned.ok) lastGood = { text, planned };
  const markup = lastGood ? drawn(lastGood.text, lastGood.planned) : "";
  return { markup, error: planned.ok ? undefined : planned.error, written };
}
type Shown = ReturnType<typeof shownFor>;

function apart(markup: string) {
  const ids = new Set([...markup.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id));
  return markup.replace(/(id="|#)([^"'()\s]+)(?=["')])/g, (whole, lead, id) => (ids.has(id) ? `${lead}${id}-before` : whole));
}
function wipeFrom(before: string) {
  if (calm.matches || !before) return;
  const stage = byId("heroStage");
  byId("hero-stage-base").innerHTML = apart(before);
  stage.classList.remove("is-wiping");
  void stage.offsetWidth;
  stage.classList.add("is-wiping");
}
function endWipe(e: AnimationEvent) {
  if (e.animationName !== "clipWipe") return;
  byId("heroStage").classList.remove("is-wiping");
  byId("hero-stage-base").innerHTML = "";
}

function show({ markup, error, written }: Shown) {
  clearTimeout(timer);
  const pic = byId("heroPic");
  if (markup && isWipeDue) wipeFrom(pic.innerHTML);
  isWipeDue = false;
  if (markup) pic.innerHTML = markup;
  pic.classList.toggle("is-stale", Boolean(error));
  pic.dataset.note = error ? t("這是上一版的圖") : "";
  const status = byId("heroStatus");
  if (error) showProblem(status, textBox(), error);
  else showLines(status, kindProblem(kind, written, language()));
  status.hidden = !status.textContent;
}
const showPicture = () => show(shownFor(textBox().value));
function followText() {
  const text = textBox().value;
  let shown = shownFor(text);
  const detected = followed(kind, shown.written);
  if (detected !== kind) {
    kind = detected;
    byId("heroKinds").innerHTML = kindButtons(kind, language(), HERO_KIND);
    shown = shownFor(text);
  }
  clearTimeout(timer);
  if (shown.error) timer = window.setTimeout(() => show(shown), PAUSE_BEFORE_PROBLEM);
  else show(shown);
}

export function renderHero() {
  const box = textBox();
  const isUntouched = isAnyExample(box.value);
  box.defaultValue = exampleOf(kind, language());
  if (isUntouched) box.value = box.defaultValue;
  showPicture();
  byId("heroKinds").innerHTML = kindButtons(kind, language(), HERO_KIND);
  byId("heroStyles").innerHTML = heroStyleButtons(current.id, language());
  byId("heroSamples").innerHTML = heroTemplates(language());
}
export function showInHero(id: string) {
  const before = current;
  current = homeStyles.find((style) => style.id === id) ?? current;
  isWipeDue = current !== before;
  setGlobalAccent(accentOf(current), current.id);
  renderHero();
}
export function chooseHeroKind(chosen: DiagramKind) {
  isWipeDue = chosen !== kind;
  kind = chosen;
  renderHero();
}
export function heroDrawing() {
  const source = textBox().value;
  const example = kind === "flowchart" ? exampleLanguage(source) : undefined;
  return { source, kind, dir: EXAMPLE_DIRECTION, ...(example && { focus: exampleFocus(example) }) };
}
export function startHero() {
  const text = textBox().value;
  const planned = planNow(text);
  if (planned.ok) lastGood = { text, planned };
  textBox().addEventListener("input", followText);
  byId("hero-stage-top").addEventListener("animationend", endWipe);
}
