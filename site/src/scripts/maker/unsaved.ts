import { t } from "../language";
import { toKeep } from "../own-diagrams";
import { keptDecorations, keptLooks, state } from "./state";

const now = () => JSON.stringify([
  state.recipe, state.mainColor, state.ownHeroFill === true,
  toKeep({ ...state.mine, decorations: keptDecorations(), looks: keptLooks() }),
]);
let kept = "";
export const markKept = () => { kept = now(); };
export const hasUnsaved = () => now() !== kept;
export const mayDiscard = () => !hasUnsaved() || window.confirm(t("這張圖還沒存，確定要放棄修改嗎？"));
export function keepingClean(run: () => void) {
  const isClean = !hasUnsaved();
  run();
  if (isClean) markKept();
}
