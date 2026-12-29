import { planOf } from "../../../../core/plan.js";
import type { Planned } from "../../../../core/types";
import { ERRORS } from "../../errors";
import { EXAMPLE_TEXT, drawLikeExample } from "../../pictures";
import { byId } from "../dom";
import { language, t } from "../language";
import { orRefuse } from "../refuse";
import { homeStyles } from "../shown-styles";
import { framed, pictureIn } from "../style-picture";
import { toast } from "../toast";
import { heroStyleButtons, heroTemplates } from "./cards";

let current = homeStyles[0];
let drawnText = "";
export const heroStyle = () => current.id;

const textBox = () => byId<HTMLTextAreaElement>("heroText");
const isExample = (text: string) => Object.values(EXAMPLE_TEXT).includes(text);

function pictureOf(text: string): { markup?: string; error?: Planned["error"] } {
  const planned = orRefuse(text, () => planOf(text, { prefer: "TD", page: 440 }));
  if (!planned.ok || !current.recipe) return { error: planned.error };
  return { markup: framed(current.recipe, drawLikeExample(current.recipe, `hero-${current.id}`, planned), true) };
}
function showPicture() {
  const { markup } = drawnText ? pictureOf(drawnText) : {};
  byId("heroPic").innerHTML = markup ?? pictureIn(current, "everyday", "card", language());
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
export function drawInHero() {
  const text = textBox().value;
  const drawn = isExample(text) ? undefined : pictureOf(text);
  if (drawn?.error) {
    const { line, code, detail = "" } = drawn.error;
    const why = t(ERRORS[code].zh, detail);
    toast(code === "empty" ? why : t("第 {0} 行：{1}", line, why));
    textBox().focus();
    return;
  }
  drawnText = drawn ? text : "";
  showPicture();
  byId("heroPic").scrollIntoView({ block: "nearest", behavior: "smooth" });
}
