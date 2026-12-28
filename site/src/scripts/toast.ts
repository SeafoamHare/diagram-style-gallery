import { copy, shareSheet } from "./clipboard";
import { byId } from "./dom";
import { t } from "./language";

interface Choice { label: string; run: () => void }
interface Offer { title: string; detail: string; choices: Choice[] }
const TIME_TO_CHOOSE = 12000;

let timer = 0;
let focusBefore: HTMLElement | undefined;
function hide() {
  clearTimeout(timer);
  byId("toast").classList.remove("show");
}
function hideAfter(ms: number) {
  clearTimeout(timer);
  timer = window.setTimeout(() => (byId("toast").matches(".toast-offer:is(:hover, :focus-within)") ? hideAfter(1000) : hide()), ms);
}
function textIn<K extends "p" | "button">(tag: K, className: string, text: string) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}
function button(className: string, text: string, run?: () => void) {
  const el = textIn("button", className, text);
  el.addEventListener("focus", ({ relatedTarget }) => {
    if (relatedTarget instanceof HTMLElement && !byId("toast").contains(relatedTarget)) focusBefore = relatedTarget;
  });
  el.onclick = () => {
    focusBefore?.focus({ preventScroll: true });
    hide();
    run?.();
  };
  return el;
}
function show(content: (Node | string)[], isOffer: boolean, ms: number) {
  const box = byId("toast");
  focusBefore = undefined;
  box.replaceChildren(...content);
  box.classList.toggle("toast-offer", isOffer);
  box.classList.add("show");
  hideAfter(ms);
}
export const toast = (text: string, ms = 2400) => show([text], false, ms);
export function offer({ title, detail, choices }: Offer) {
  const row = document.createElement("div");
  row.className = "toast-choices";
  row.append(...choices.map(({ label, run }, i) => button(i ? "btn" : "btn btn-accent", label, run)));
  const close = button("toast-close", "✕");
  close.ariaLabel = t("關閉");
  show([textIn("p", "toast-title", title), textIn("p", "toast-detail", detail), row, close], true, TIME_TO_CHOOSE);
}

export async function copyText(text: string, what: string, done = t("已複製 {0}", what)) {
  const isCopied = await copy(text);
  toast(isCopied ? done : t("複製失敗，請手動選取"));
  return isCopied;
}
export async function shareLink(url: string, title: string, done?: string) {
  const shared = await shareSheet({ title, url });
  return shared ? shared === true : copyText(url, t("連結"), done);
}
