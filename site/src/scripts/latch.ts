import { escapeHtml } from "../../../core/text.js";

export function renderLatch(button: HTMLElement, label: string, isOn: boolean, isToggle = true) {
  button.classList.add("latch-btn");
  button.innerHTML = `<span class="led ${isOn ? "" : "off"}" aria-hidden="true"></span><span class="latch-label">${escapeHtml(label)}</span><span class="latch-state" aria-hidden="true">${isOn ? "ON" : "OFF"}</span>`;
  if (isToggle) button.ariaPressed = String(isOn);
  else button.dataset.lit = String(isOn);
}
