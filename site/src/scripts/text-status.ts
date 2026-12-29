import { ERRORS } from "../errors";
import { t } from "./language";

interface Problem { line: number; code: string; detail?: string }

export function selectLine(box: HTMLTextAreaElement, line: number) {
  const lines = box.value.split("\n");
  const start = lines.slice(0, line - 1).reduce((sum, text) => sum + text.length + 1, 0);
  box.focus();
  box.setSelectionRange(start, start + (lines[line - 1] ?? "").length);
  box.scrollTop = (line - 3) * parseFloat(getComputedStyle(box).lineHeight);
}
export function textButton(text: string, onclick: () => void) {
  return Object.assign(document.createElement("button"), { type: "button", className: "as-text", textContent: text, onclick });
}
export function showProblem(status: HTMLElement, box: HTMLTextAreaElement, { line, code, detail = "" }: Problem) {
  const why = t(ERRORS[code].zh, detail);
  status.classList.add("error");
  if (code === "empty") status.textContent = why;
  else status.replaceChildren(textButton(t("第 {0} 行：{1}", line, why), () => selectLine(box, line)));
}
export function showLines(status: HTMLElement, lines: string[]) {
  status.classList.toggle("error", lines.length > 0);
  status.replaceChildren(...lines.map((line) => Object.assign(document.createElement("span"), { className: "line", textContent: line })));
}
