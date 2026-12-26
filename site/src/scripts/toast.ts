import { copy, shareSheet } from "./clipboard";
import { byId } from "./dom";
import { t } from "./language";

let timer = 0;
export function toast(text: string, ms = 2400) {
  const box = byId("toast");
  box.textContent = text;
  box.classList.add("show");
  clearTimeout(timer);
  timer = window.setTimeout(() => box.classList.remove("show"), ms);
}

export async function copyText(text: string, what: string) {
  toast((await copy(text)) ? t("已複製 {0}", what) : t("複製失敗，請手動選取"));
}
export async function shareLink(url: string, title: string) {
  if (!(await shareSheet({ title, url }))) await copyText(url, t("連結"));
}
