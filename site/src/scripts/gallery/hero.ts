import { EXAMPLE_TEXT } from "../../pictures";
import { byId } from "../dom";
import { language } from "../language";
import { homeStyles } from "../shown-styles";
import { pictureIn } from "../style-picture";
import { heroStyleButtons, heroTemplates } from "./cards";

let current = homeStyles[0];
export const heroStyle = () => current.id;

export function renderHero() {
  byId("heroPic").innerHTML = pictureIn(current, "everyday", "card", language());
  byId("heroText").textContent = EXAMPLE_TEXT[language()];
  byId("heroStyles").innerHTML = heroStyleButtons(current.id, language());
  byId("heroSamples").innerHTML = heroTemplates(language());
}
export function showInHero(id: string) {
  current = homeStyles.find((style) => style.id === id) ?? current;
  renderHero();
}
