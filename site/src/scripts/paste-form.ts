import { drawUrl } from "../../../core/link.js";

export function startPasteForms() {
  for (const form of document.querySelectorAll<HTMLFormElement>("form.paste")) {
    const area = form.querySelector("textarea");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (area?.value.trim()) location.href = drawUrl(form.getAttribute("action") ?? "", form.dataset.style ?? "", area.value);
      else area?.focus();
    });
  }
}
