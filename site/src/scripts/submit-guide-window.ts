import { byId, closest } from "./dom";
import { language, onLanguageChange } from "./language";
import { submitGuide } from "./submit-guide";

const windowOf = () => byId<HTMLDialogElement>("submitGuide");
export const openSubmitGuide = () => windowOf().showModal();

export function startSubmitGuide() {
  const dialog = windowOf();
  const render = () => { byId("submitGuideText").innerHTML = submitGuide(language()); };
  render();
  onLanguageChange(render);
  document.addEventListener("click", (e) => {
    if (closest(e, "[data-submit-guide]")) openSubmitGuide();
  });
  dialog.addEventListener("click", (e) => {
    if (closest(e, "[data-start-composer]")) dialog.close();
  });
}
