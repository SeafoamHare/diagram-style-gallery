import { rename } from "../../../../core/edit.js";
import { isWholeDiagram } from "../../../../core/parse/source.js";
import { FONT, escapeHtml } from "../../../../core/text.js";
import type { OwnDrawing } from "../../../../core/types";
import { ERRORS } from "../../errors";
import { type DiagramKind, exampleOf, kindButtons, kindProblem, writtenIn } from "../../kinds";
import { media, papers } from "../../papers";
import { templateGroups, templates } from "../../templates";
import { byId, closest } from "../dom";
import { language, t } from "../language";
import { updateAddress } from "../router";
import { copyText, toast } from "../toast";
import { count } from "../visits";
import { changeDiagram, draw, drawTyped, exampleText, forgetOlder, hasWords, isUntouched, olderOnes, readText, readsAsDiagram, setAside, swapWithLast, typed, useExample, useOlder, useTemplate, useText } from "./diagram";
import { linkErrorPrompt, promptNow, rewritePrompt } from "./prompts";
import { onChange, onPictureChange, pictureChanged, state } from "./state";

const FLIPPED: Record<string, string> = { LR: "TD", RL: "TD", TD: "LR", TB: "LR", BT: "LR" };
const HELPED_BY_AI = ["unsupported", "wish", "boxart", "compare"];
const MAKER_KIND = "data-maker-kind";
const field = () => byId<HTMLTextAreaElement>("mineSource");
const title = () => byId<HTMLInputElement>("mineTitle");
const isBrokenLink = () => state.isTextFromLink && state.mine.error !== undefined && state.mine.error.code !== "empty";

function nameOf({ title, source }: OwnDrawing) {
  const { ok, graph } = readText(source);
  return (title || (ok && (graph.title || graph.nodes[0].lines[0])) || source.trim().split("\n")[0]).slice(0, 40);
}
let listed = "";
function renderList() {
  const list = byId<HTMLSelectElement>("mineSample");
  const lang = language();
  const older = olderOnes();
  const key = JSON.stringify([lang, older]);
  if (key !== listed) {
    listed = key;
    const option = (value: string, name: string) => `<option value="${value}">${escapeHtml(name)}</option>`;
    const group = (name: string, options: string[]) => `<optgroup label="${name}">${options.join("")}</optgroup>`;
    list.innerHTML = [
      option("", t(older.length ? "我的舊圖與範本…" : "從範本開始…")),
      older.length ? group(t("我的舊圖"), [...older.map((one, i) => option(`kept:${i}`, nameOf(one))).reverse(), option("forget", t("（刪除全部舊圖）"))]) : "",
      ...templateGroups.map(({ id, ...name }) => group(name[lang], templates.filter((x) => x.group === id).map((x) => option(x.id, x[lang].name)))),
    ].join("");
  }
  list.value = "";
}
function choose(value: string) {
  if (value.startsWith("kept:")) useOlder(olderOnes()[Number(value.slice(5))]);
  else if (value !== "forget") useTemplate(value);
  else {
    if (window.confirm(t("刪除清單裡的舊圖嗎？畫面上這張會留著。"))) forgetOlder();
    renderText(true);
  }
}

export function selectLine(line: number) {
  const box = field();
  const lines = box.value.split("\n");
  const start = lines.slice(0, line - 1).reduce((sum, text) => sum + text.length + 1, 0);
  box.focus();
  box.setSelectionRange(start, start + (lines[line - 1] ?? "").length);
  box.scrollTop = (line - 3) * parseFloat(getComputedStyle(box).lineHeight);
}

function tooSmall() {
  const { paper = "", plan, error } = state.mine;
  const print = papers.find(({ id }) => id === paper)?.print;
  if (!print || error) return "";
  const { smallest, warning } = media[print.medium];
  const points = Math.round((FONT.title * print.width) / Math.max(plan.width, plan.height * plan.ratio, plan.page));
  if (points >= smallest) return "";
  return t(warning.zh, points);
}

function button(text: string, onclick: () => void) {
  return Object.assign(document.createElement("button"), { type: "button", className: "as-text", textContent: text, onclick });
}
function renderStatus() {
  const status = byId("mineStatus");
  const { source, graph, error, isSample } = state.mine;
  status.classList.toggle("error", Boolean(error));
  if (error) {
    const why = t(ERRORS[error.code].zh, error.detail ?? "");
    if (error.code === "empty") status.textContent = why;
    else status.replaceChildren(button(t("第 {0} 行：{1}", error.line, why), () => selectLine(error.line)));
    return;
  }
  const mismatch = kindProblem(state.kind, writtenIn(source, graph), language());
  status.classList.toggle("error", mismatch.length > 0);
  if (mismatch.length) {
    status.replaceChildren(...mismatch.map((line) => Object.assign(document.createElement("span"), { className: "line", textContent: line })));
    return;
  }
  if (isSample) {
    status.textContent = t("現在是範例，貼上或打字就會換成你的。");
    return;
  }
  const [slip] = graph.renamed ?? [];
  if (slip) {
    status.replaceChildren(t("「{0}」前面沒有線連過來，是不是「{1}」？", slip.lost, slip.like), " ", button(t("改成同一個"), () => {
      const mended = rename(source, slip.lost, slip.like);
      if (mended) changeDiagram({ source: mended.source });
      else selectLine(source.split("\n").findIndex((line) => line.includes(slip.lost)) + 1);
    }));
    return;
  }
  status.textContent = [
    tooSmall(),
    t(graph.kind === "sequence" ? "{0} 個角色 · {1} 則訊息" : "{0} 個節點 · {1} 條線", graph.nodes.length, graph.edges.length),
    graph.others ? t("文字裡還有 {0} 張圖，這裡只畫第一張", graph.others) : "",
    graph.skipped ? t("略過 {0} 行不像步驟的文字", graph.skipped) : "",
    graph.ignored ? t("略過 {0} 行樣式設定，外觀由風格決定", graph.ignored) : "",
  ].filter(Boolean).join(" · ");
}

function renderKinds() {
  const focused = document.activeElement?.getAttribute(MAKER_KIND);
  const row = byId("makerKinds");
  row.innerHTML = kindButtons(state.kind, language(), MAKER_KIND);
  if (focused) row.querySelector<HTMLElement>(`[${MAKER_KIND}="${focused}"]`)?.focus({ preventScroll: true });
}
function renderText(isTyping = false) {
  const { source, graph, error, paper, isSample } = state.mine;
  byId("btnMineFlip").hidden = isSample || graph?.kind === "sequence";
  byId<HTMLSelectElement>("minePaper").value = paper ?? "";
  byId("btnMineClear").hidden = !hasWords();
  byId("btnMineRestore").hidden = !olderOnes().length;
  const ask = byId("btnMineAsk");
  ask.hidden = !error || !(isBrokenLink() || HELPED_BY_AI.includes(error.code));
  ask.textContent = ask.hidden ? "" : t(isBrokenLink() ? "把錯誤複製給 AI" : error?.code === "unsupported" ? "複製給 AI 畫" : "請 AI 整理成步驟");
  renderList();
  renderKinds();
  field().placeholder = `${t("貼上 Mermaid，或直接打步驟：")}\n\n${exampleText()}`;
  if (!isTyping) {
    field().value = source;
    title().value = state.mine.title;
  }
  renderStatus();
}

function flip() {
  const { graph, source } = state.mine;
  if (!graph) return;
  if (graph.auto) changeDiagram({ dir: FLIPPED[graph.direction] });
  else changeDiagram({ source: source.replace(/^(\s*(?:flowchart(?:-elk)?|graph))\b(?:[ \t]+(LR|RL|TD|TB|BT)\b)?/m, (_, head: string, dir?: string) => `${head} ${dir ? FLIPPED[dir] : "LR"}`) });
}

function startTyping() {
  let timer = 0;
  let isTypedHere = false;
  const onType = () => {
    const [old, now] = [state.mine.source.trim(), field().value.trim()];
    isTypedHere = true;
    if (old && now.length * 4 < old.length && now.length < 12) {
      if (readsAsDiagram(old)) setAside();
      state.mine.focus = state.mine.dir = undefined;
      title().value = "";
    }
    typed(field().value, title().value.trim());
    clearTimeout(timer);
    timer = window.setTimeout(drawTyped, 160);
  };
  field().addEventListener("input", onType);
  title().addEventListener("input", onType);
  field().addEventListener("paste", (e) => {
    const box = field();
    const text = e.clipboardData?.getData("text/plain") ?? "";
    const replacesAll = box.selectionEnd - box.selectionStart >= box.value.trim().length;
    const isNewDiagram = isWholeDiagram(text) || ((!isTypedHere || replacesAll) && readsAsDiagram(text));
    if (!box.value.trim() || !isNewDiagram) return;
    e.preventDefault();
    useText(text);
    toast(t("已換成新貼的圖，舊的可以按「換回」"));
  });
}

export function startTextPanel() {
  onChange(renderText);
  onPictureChange(renderText);
  startTyping();
  const copyForAI = (text: string) => copyText(text, t("給 AI 的說明"));
  byId("btnMineAsk").onclick = () => {
    if (isBrokenLink()) return copyForAI(linkErrorPrompt());
    return copyForAI(state.mine.error?.code === "unsupported" ? promptNow() : rewritePrompt());
  };
  byId("btnMineRewrite").onclick = () => copyForAI(rewritePrompt());
  byId("btnMineFlip").onclick = flip;
  byId("minePaper").onchange = () => {
    const paper = byId<HTMLSelectElement>("minePaper").value || undefined;
    count(`paper-${paper ?? "auto"}`);
    if (!state.mine.isSample) {
      changeDiagram({ paper });
      return;
    }
    draw({ ...state.mine, paper });
    pictureChanged();
  };
  byId("mineSample").onchange = () => {
    choose(byId<HTMLSelectElement>("mineSample").value);
    updateAddress("replace");
  };
  byId("btnMineRestore").onclick = swapWithLast;
  byId("makerKinds").onclick = (e) => {
    const chosen = closest(e, `[${MAKER_KIND}]`)?.getAttribute(MAKER_KIND) as DiagramKind | undefined;
    if (!chosen || chosen === state.kind) return;
    if (isUntouched()) {
      state.kind = chosen;
      useExample(exampleOf(chosen, language()));
      updateAddress("replace");
      return;
    }
    state.kind = chosen;
    renderText();
  };
  byId("btnMineClear").onclick = () => {
    useText("");
    field().focus();
  };
}
