import { escapeHtml } from "../../../../core/text.js";
import { byId, closest } from "../dom";
import { language, t } from "../language";
import { smallPicture } from "../style-picture";
import { changed, onChange, onPictureChange, pictureChanged, state } from "./state";
import { canRedo, canUndo, pickAnyStyle, pickStyle, pickerStyles, redo, remember, setMainColour, undo } from "./style";

const COLOURS = [
  { name: "藍", hex: "#1b4f9c" }, { name: "綠", hex: "#2f6b47" },
  { name: "橘", hex: "#b4530a" }, { name: "紅", hex: "#b3261e" }, { name: "紫", hex: "#5b3fa8" },
];

let listed = "";
let revealed = "";
function reveal(box: HTMLElement) {
  const chosen = box.querySelector(".active");
  if (!chosen) return;
  const [frame, pick] = [box.getBoundingClientRect(), chosen.getBoundingClientRect()];
  if (pick.top < frame.top || pick.bottom > frame.bottom) box.scrollTop += pick.top - frame.top - 4;
  if (pick.left < frame.left || pick.right > frame.right) box.scrollLeft += pick.left - frame.left - 4;
}
function renderPicker() {
  const box = byId("stylePicker");
  const all = pickerStyles();
  const key = JSON.stringify([language(), all.map((s) => [s.id, s.savedAt, s.name])]);
  if (key !== listed) {
    listed = key;
    box.innerHTML = all.map((style) => `
      <button class="pick" data-pick="${style.id}">
        <span class="pick-pic">${smallPicture(style, language())}</span>
        <span class="pick-name">${escapeHtml(style.name[language()])}</span>
      </button>`).join("");
  }
  for (const button of box.querySelectorAll<HTMLElement>(".pick")) {
    const isOn = button.dataset.pick === state.baseId;
    button.classList.toggle("active", isOn);
    button.ariaPressed = String(isOn);
  }
  if (revealed !== state.baseId && box.offsetParent) {
    revealed = state.baseId;
    reveal(box);
  }
}

function renderColours() {
  const on = state.mainColor.toLowerCase();
  const isOwnColour = Boolean(on) && !COLOURS.some(({ hex }) => hex === on);
  const swatches = COLOURS.map(({ name, hex }) =>
    `<button class="c-swatch ${hex === on ? "selected" : ""}" style="background:${hex}" data-main="${hex}" aria-pressed="${hex === on}" title="${t(name)}" aria-label="${t(name)}"></button>`);
  byId("mainColor").innerHTML = `
    <button class="btn btn-sm ${on ? "" : "active"}" data-main="" aria-pressed="${!on}">${t("原色")}</button>
    ${swatches.join("")}
    <label class="c-picker-btn ${isOwnColour ? "selected" : ""}" ${isOwnColour ? `style="background:${on}"` : ""} title="${t("自己選顏色")}">
      <input type="color" id="mainColorInput" value="${on || state.recipe.accentColor}" aria-label="${t("自己選顏色")}" />
      <span>${isOwnColour ? "" : "+"}</span>
    </label>
    <input type="text" class="hex-input" id="mainHex" value="${on}" maxlength="7" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="#1b4f9c" aria-label="${t("主色色碼")}" aria-describedby="colorNote" />`;
}
function renderNote() {
  const wanted = state.mainColor.toLowerCase();
  const used = state.recipe.accentColor.toLowerCase();
  byId("colorNote").textContent = wanted && used !== wanted ? t("{0} 在這個底色上看不清楚，圖裡改用 {1}", wanted, used) : "";
}

function readHex(text: string) {
  const [, hex] = text.match(/^#?([\da-f]{6}|[\da-f]{3})$/i) ?? [];
  return hex && `#${(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex).toLowerCase()}`;
}
function startColours() {
  const box = byId("mainColor");
  box.onclick = (e) => {
    const main = closest(e, "[data-main]")?.dataset.main;
    if (main === undefined) return;
    remember();
    setMainColour(main);
    changed();
    box.querySelector<HTMLElement>(`[data-main="${main}"]`)?.focus();
  };
  let isChoosing = false;
  box.addEventListener("input", (e) => {
    const input = e.target as HTMLInputElement;
    if (input.id === "mainHex") return;
    if (!isChoosing) remember();
    isChoosing = true;
    setMainColour(input.value);
    pictureChanged();
  });
  box.addEventListener("change", (e) => {
    const input = e.target as HTMLInputElement;
    isChoosing = false;
    if (input.id === "mainHex") {
      const typed = input.value.trim();
      const hex = readHex(typed);
      if (typed && !hex) {
        byId("colorNote").textContent = t("色碼要像 #1b4f9c 這樣");
        return;
      }
      remember();
      setMainColour(hex ?? "");
    }
    changed();
  });
}

function startUndo() {
  const [undoButton, redoButton] = [byId("btnCompUndo"), byId("btnCompRedo")];
  onChange(() => {
    undoButton.hidden = !canUndo();
    redoButton.hidden = !canRedo();
  });
  undoButton.onclick = () => {
    undo();
    if (undoButton.hidden) redoButton.focus();
  };
  redoButton.onclick = () => {
    redo();
    if (redoButton.hidden) undoButton.focus();
  };
  document.addEventListener("keydown", (e) => {
    if (!byId("composerView").classList.contains("active") || closest(e, "input[type=text], textarea")) return;
    if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "z") return;
    e.preventDefault();
    (e.shiftKey ? redoButton : undoButton).click();
  });
}

export function startStylePanel() {
  onChange(() => { renderPicker(); renderColours(); renderNote(); });
  onPictureChange(renderNote);
  byId("stylePicker").onclick = (e) => {
    const id = closest(e, "[data-pick]")?.dataset.pick;
    if (id) pickStyle(id);
  };
  byId("btnLucky").onclick = pickAnyStyle;
  startColours();
  startUndo();
}
