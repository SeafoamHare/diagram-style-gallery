import { EXAMPLE_TEXT } from "../../pictures";
import { byId } from "../dom";
import { language } from "../language";
import { allStyles, styleById } from "../own-styles";
import { pictureIn } from "../style-picture";
import { HERO_STYLES, heroStyleButtons, heroTemplates } from "./cards";

let current = HERO_STYLES[0];
export const heroStyle = () => current;

export function renderHero() {
  const style = styleById(current);
  if (style) byId("heroPic").innerHTML = pictureIn(style, "everyday", "card", language());
  byId("heroText").textContent = EXAMPLE_TEXT[language()];
  byId("heroStyles").innerHTML = heroStyleButtons(allStyles(), current, language());
  byId("heroSamples").innerHTML = heroTemplates(language());
}
export function showInHero(id: string) {
  current = id;
  renderHero();
}
