let returnTo = "";

function whereFocusIs() {
  const el = document.activeElement;
  if (!(el instanceof HTMLElement) || el === document.body) return "";
  return el.dataset.openId ? `[data-open-id="${el.dataset.openId}"]` : el.id && `#${el.id}`;
}
function setBehind(isBehind: boolean) {
  document.body.style.overflow = isBehind ? "hidden" : "";
  for (const el of document.querySelectorAll<HTMLElement>("[data-bg]")) el.inert = isBehind;
}

export function openWindow(modal: HTMLElement) {
  if (!modal.classList.contains("open")) returnTo = whereFocusIs();
  modal.classList.add("open");
  setBehind(true);
  modal.querySelector<HTMLElement>(".modal-panel")?.focus({ preventScroll: true });
}
export function closeWindow(modal: HTMLElement) {
  modal.classList.remove("open");
  setBehind(false);
  if (returnTo) document.querySelector<HTMLElement>(returnTo)?.focus({ preventScroll: true });
  returnTo = "";
}
