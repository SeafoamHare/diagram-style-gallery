import { copy, shareSheet } from "./clipboard";
import { byId } from "./dom";
import { t } from "./language";

export interface ToastAction { label: string; run: () => void }
const TIME_TO_CHOOSE = 12000;

let timer = 0;
let focusBefore: HTMLElement | undefined;
function hide() {
  clearTimeout(timer);
  byId("toast").classList.remove("show");
}
function hideAfter(ms: number) {
  clearTimeout(timer);
  timer = window.setTimeout(() => (byId("toast").matches(".has-actions:is(:hover, :focus-within)") ? hideAfter(1000) : hide()), ms);
}
function button({ label, run }: ToastAction) {
  const el = document.createElement("button");
  el.textContent = label;
  el.addEventListener("focus", ({ relatedTarget }) => {
    if (relatedTarget instanceof HTMLElement && !byId("toast").contains(relatedTarget)) focusBefore = relatedTarget;
  });
  el.onclick = () => {
    focusBefore?.focus({ preventScroll: true });
    hide();
    run();
  };
  return el;
}
export function toast(text: string, ms = 2400, actions: ToastAction[] = []) {
  const box = byId("toast");
  focusBefore = undefined;
  const words = document.createElement("span");
  words.textContent = text;
  box.replaceChildren(words, ...actions.map(button));
  box.classList.toggle("has-actions", actions.length > 0);
  box.classList.add("show");
  hideAfter(actions.length ? Math.max(ms, TIME_TO_CHOOSE) : ms);
}

export async function copyText(text: string, what: string, done = t("已複製 {0}", what)) {
  toast((await copy(text)) ? done : t("複製失敗，請手動選取"));
}
export async function shareLink(url: string, title: string, done?: string) {
  if (!(await shareSheet({ title, url }))) await copyText(url, t("連結"), done);
}
