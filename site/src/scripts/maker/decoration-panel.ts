import { decorationIcon, decorationsOn } from "../../../../core/draw/decorations.js";
import { optionsOf, shortLabel } from "../../../../core/style/labels.js";
import type { Decorations } from "../../../../core/types";
import { byId, closest, keepFocus } from "../dom";
import { language, t } from "../language";
import { changeDiagram, textNow } from "./diagram";
import { isMine, keptDecorations, onChange, onPictureChange, state } from "./state";

const CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
let held = "";
let problem = "";
let removed: { source: string; decorations?: Decorations } | null = null;

export const isDecorating = () => Boolean(held);
const nameOf = (kind: string) => shortLabel("decoration", kind, language());
const drawnWith = (decorations?: Decorations) => (state.mine.plan ? decorationsOn(state.recipe, { ...state.mine.plan, decorations }) : []);
const asChosen = (drawn: ReturnType<typeof drawnWith>): Decorations => Object.fromEntries(drawn.map(({ node, kind }) => [node.id, kind]));
const decorationsNow = (): Decorations => keptDecorations() ?? asChosen(drawnWith());

function hint() {
  if (held && !isMine()) return t("裝飾放在你自己的圖上，先把預覽換成「我的圖」。");
  if (problem) return problem;
  if (held === "none") return t("點圖上的方塊，把它的裝飾拿掉。做完再點一下這個小圖。");
  if (held) return t("點圖上的方塊放上{0}，再點一次就拿掉。放完再點一下這個小圖。", nameOf(held));
  const hidden = state.mine.plan && !state.mine.error ? Object.keys(decorationsNow()).length - drawnWith(state.mine.decorations).length : 0;
  return hidden ? t("有 {0} 個裝飾旁邊沒有空位，先不畫。", hidden) : t("選一個，再點圖上的方塊放上去。每格一個，也可以都不放。");
}
function render() {
  const { recipe, mine } = state;
  byId("decorations").innerHTML = optionsOf("decoration").map((kind) => `
    <button class="decoration ${kind === held ? "selected" : ""}" style="background:${recipe.wallColor};color:${recipe.inkColor}" data-decoration="${kind}" title="${nameOf(kind)}" aria-label="${nameOf(kind)}" aria-pressed="${kind === held}">${kind === "none" ? CROSS : decorationIcon(recipe, kind)}</button>`).join("");
  const text = hint();
  byId("decorationNote").textContent = text;
  byId("previewHint").textContent = held ? text : t("點方塊可以改字、標重點、加步驟或刪除；點線可以改線上的字。");
  byId("composerStage").classList.toggle("is-decorating", Boolean(held) && isMine());
  const hasSome = Boolean(mine.plan) && Object.keys(decorationsNow()).length > 0;
  const button = byId("btnNoDecorations");
  button.textContent = t(hasSome ? "全部拿掉" : "放回來");
  button.hidden = !isMine() || Boolean(mine.error) || !(hasSome || removed?.source === textNow() || (mine.decorations && drawnWith().length));
}

function hold(kind: string) {
  held = kind;
  problem = "";
  render();
}
export function decorateBox(id: string) {
  const before = decorationsNow();
  const wanted = held === "none" || (Object.hasOwn(before, id) && before[id] === held) ? "" : held;
  const { [id]: _old, ...others } = before;
  const decorations = wanted ? { ...others, [id]: wanted } : others;
  const drawn = asChosen(drawnWith(decorations));
  const isPushedOut = Object.keys(asChosen(drawnWith(before))).some((one) => one !== id && !Object.hasOwn(drawn, one));
  problem = wanted && (isPushedOut || !Object.hasOwn(drawn, id)) ? t("這格旁邊沒有空位，放不下。") : "";
  if (problem) render();
  else changeDiagram({ source: textNow(), decorations });
}
function takeAllOrPutBack() {
  const source = textNow();
  const hasSome = Object.keys(decorationsNow()).length > 0;
  const back = removed?.source === source ? removed.decorations : undefined;
  removed = hasSome ? { source, decorations: state.mine.decorations } : null;
  hold("");
  changeDiagram({ source, decorations: hasSome ? {} : back });
}

export function startDecorationPanel() {
  const start = () => { problem = ""; render(); };
  onChange(start);
  onPictureChange(start);
  byId("decorations").onclick = (e) => {
    const kind = closest(e, "[data-decoration]")?.dataset.decoration;
    if (kind) keepFocus(`[data-decoration="${kind}"]`, () => hold(kind === held ? "" : kind));
  };
  byId("btnNoDecorations").onclick = takeAllOrPutBack;
  byId("advanced").addEventListener("toggle", () => { if (held && !byId<HTMLDetailsElement>("advanced").open) hold(""); });
  document.addEventListener("keydown", (e) => { if (held && e.key === "Escape") hold(""); });
}
