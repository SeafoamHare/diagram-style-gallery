import { declaredKind } from "../../core/parse/source.js";
import { escapeHtml } from "../../core/text.js";
import type { Lang } from "./addresses";
import { config } from "./config";
import { say } from "./interface";
import { EXAMPLE_TEXT } from "./pictures";
import { templates, textOf } from "./templates";

export type DiagramKind = "flowchart" | "architecture" | "sequence" | "state";
const READS: Record<DiagramKind, string> = { flowchart: "flow", architecture: "flow", sequence: "sequence", state: "state" };
const KIND_NAMES: Record<DiagramKind, string> = { flowchart: "流程圖", architecture: "架構圖", sequence: "時序圖", state: "狀態圖" };
const FIRST_LINE: Partial<Record<DiagramKind, string>> = { sequence: "sequenceDiagram", state: "stateDiagram-v2" };

const templateOf = (kind: DiagramKind) => templates.find(({ id }) => id === config.home?.kinds?.[kind]);
export const DIAGRAM_KINDS = (Object.keys(READS) as DiagramKind[]).filter((kind) => kind === "flowchart" || templateOf(kind));
export const exampleOf = (kind: DiagramKind, lang: Lang) => {
  const template = templateOf(kind);
  return template ? textOf(template[lang].text) : EXAMPLE_TEXT[lang];
};
export const exampleKind = (text: string) => DIAGRAM_KINDS.find((kind) => (Object.keys(EXAMPLE_TEXT) as Lang[]).some((lang) => exampleOf(kind, lang) === text));
export const isAnyExample = (text: string) => Boolean(exampleKind(text));

export const fits = (kind: DiagramKind, written: string) => READS[kind] === written;
export const writtenIn = (source: string, graph?: { kind?: string }) => (graph ? graph.kind ?? "flow" : declaredKind(source));
export const followed = (kind: DiagramKind, written?: string) =>
  (written && !fits(kind, written) ? DIAGRAM_KINDS.find((one) => fits(one, written)) ?? kind : kind);

export function kindProblem(kind: DiagramKind, written: string | undefined, lang: Lang) {
  if (!written || fits(kind, written)) return [];
  const name = (one: DiagramKind) => say(lang, KIND_NAMES[one]);
  const writtenAs = (Object.keys(READS) as DiagramKind[]).find((one) => fits(one, written)) ?? "flowchart";
  const firstLine = FIRST_LINE[kind];
  return [say(lang, "這是{0}的寫法，不是{1}", name(writtenAs), name(kind)), ...(firstLine ? [say(lang, "{0}的第一行要寫 {1}", name(kind), firstLine)] : [])];
}

export const kindButtons = (current: DiagramKind, lang: Lang, attribute: string) => DIAGRAM_KINDS
  .map((kind) => `<button ${attribute}="${kind}" aria-pressed="${kind === current}" class="${kind === current ? "active" : ""}">${escapeHtml(say(lang, KIND_NAMES[kind]))}</button>`).join("");
