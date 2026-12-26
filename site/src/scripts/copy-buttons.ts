import { copy, shareSheet } from "./clipboard";
import { closest } from "./dom";

export function startCopyButtons() {
  const note = document.querySelector<HTMLElement>(".note");
  let timer = 0;
  const copyAndTell = async (text: string) => {
    const isCopied = await copy(text);
    if (!note) return;
    note.textContent = note.dataset[isCopied ? "copied" : "failed"] ?? "";
    note.classList.add("on");
    clearTimeout(timer);
    timer = window.setTimeout(() => note.classList.remove("on"), 2400);
  };

  document.addEventListener("click", async (e) => {
    const button = closest(e, "[data-copy], [data-share]");
    if (!button) return;
    if (button.dataset.copy !== undefined) {
      const shown = document.getElementById(button.getAttribute("aria-controls") ?? "");
      await copyAndTell(button.dataset.copy || (shown?.textContent ?? ""));
      return;
    }
    const url = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.href;
    if (!(await shareSheet({ title: document.title, url }))) await copyAndTell(url);
  });
}
