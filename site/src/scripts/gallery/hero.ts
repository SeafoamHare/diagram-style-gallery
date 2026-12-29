import { planOf } from "../../../../core/plan.js";
import type { Lang } from "../../addresses";
import { EXAMPLE_DIRECTION, EXAMPLE_TEXT, drawLikeExample, exampleFocus } from "../../pictures";
import { byId } from "../dom";
import { language } from "../language";
import { orRefuse } from "../refuse";
import { homeStyles } from "../shown-styles";
import { framed, pictureIn } from "../style-picture";
import { heroStyleButtons, heroTemplates } from "./cards";

let current = homeStyles[0];
let drawnText = EXAMPLE_TEXT.zh;
export const heroStyle = () => current.id;

const textBox = () => byId<HTMLTextAreaElement>("heroText");
const isExample = (text: string) => Object.values(EXAMPLE_TEXT).includes(text);

function pictureOf(text: string) {
  if (isExample(text)) return pictureIn(current, "everyday", "card", language());
  const planned = orRefuse(text, () => planOf(text, { prefer: EXAMPLE_DIRECTION, page: 440 }));
  if (planned.ok && current.recipe) return framed(current.recipe, drawLikeExample(current.recipe, `hero-${current.id}`, planned), true);
  return undefined;
}
function showPicture() {
  byId("heroPic").innerHTML = pictureOf(drawnText) ?? pictureIn(current, "everyday", "card", language());
}
function followText() {
  const text = textBox().value;
  const markup = pictureOf(text);
  if (markup === undefined) return;
  drawnText = text;
  byId("heroPic").innerHTML = markup;
}

export function renderHero() {
  const box = textBox();
  const isUntouched = isExample(box.value);
  box.defaultValue = EXAMPLE_TEXT[language()];
  if (isUntouched) box.value = box.defaultValue;
  showPicture();
  byId("heroStyles").innerHTML = heroStyleButtons(current.id, language());
  byId("heroSamples").innerHTML = heroTemplates(language());
}
export function showInHero(id: string) {
  current = homeStyles.find((style) => style.id === id) ?? current;
  renderHero();
}
export function heroDrawing() {
  const source = textBox().value;
  const example = (Object.keys(EXAMPLE_TEXT) as Lang[]).find((lang) => EXAMPLE_TEXT[lang] === source);
  return { source, dir: EXAMPLE_DIRECTION, ...(example && { focus: exampleFocus(example) }) };
}
export const startHero = () => textBox().addEventListener("input", followText);
