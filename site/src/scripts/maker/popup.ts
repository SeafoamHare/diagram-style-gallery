import { byId } from "../dom";
import { t } from "../language";
import { selectLine } from "./text-panel";

function floorOf() {
  const bar = document.querySelector<HTMLElement>(".preview-actions");
  return bar && getComputedStyle(bar).position === "sticky" ? innerHeight - bar.offsetHeight : innerHeight;
}

export function placeNear(el: HTMLElement, at: DOMRect) {
  const [stage, frame] = [byId("composerStage"), el.offsetParent ?? document.body].map((x) => x.getBoundingClientRect());
  const isBelow = at.bottom + 10 + el.offsetHeight < floorOf() || at.top < el.offsetHeight + 20;
  const left = Math.min(Math.max(at.left + at.width / 2 - el.offsetWidth / 2, stage.left + 6), stage.right - el.offsetWidth - 6);
  el.style.left = `${left - frame.left}px`;
  el.style.top = `${(isBelow ? at.bottom + 10 : at.top - 10 - el.offsetHeight) - frame.top}px`;
}

export function keepInView(el: HTMLElement) {
  const at = el.getBoundingClientRect();
  const over = at.bottom + 6 - floorOf();
  if (over > 0) scrollBy({ top: Math.min(over, at.top - 6), behavior: "instant" });
}

const hints = new Map<string, string>();
let resting = "";
export function hintSays(who: string, said = "") {
  const hint = byId("previewHint");
  resting ||= hint.textContent ?? "";
  if (said) hints.set(who, said);
  else hints.delete(who);
  hint.textContent = [...hints.values()].at(-1) ?? t(resting);
}

export function sayInText(note: HTMLElement, said: string, line: number, before: () => void) {
  const goThere = Object.assign(document.createElement("button"), {
    type: "button", className: "as-text", textContent: t("帶我去"),
    onclick: () => { before(); selectLine(Math.max(1, line)); },
  });
  note.replaceChildren(said, " ", goThere);
}
