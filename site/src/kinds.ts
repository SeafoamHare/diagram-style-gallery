import type { Lang } from "./addresses";
import { config } from "./config";
import { EXAMPLE_TEXT } from "./pictures";
import { templates, textOf } from "./templates";

export type HeroKind = "flowchart" | "architecture" | "sequence" | "state";
const READS: Record<HeroKind, string> = { flowchart: "flow", architecture: "flow", sequence: "sequence", state: "state" };
export const KIND_NAMES: Record<HeroKind, string> = { flowchart: "流程圖", architecture: "架構圖", sequence: "時序圖", state: "狀態圖" };
export const FIRST_LINE: Partial<Record<HeroKind, string>> = { sequence: "sequenceDiagram", state: "stateDiagram-v2" };

const templateOf = (kind: HeroKind) => templates.find(({ id }) => id === config.home?.kinds?.[kind]);
export const HERO_KINDS = (Object.keys(READS) as HeroKind[]).filter((kind) => kind === "flowchart" || templateOf(kind));
export const exampleOf = (kind: HeroKind, lang: Lang) => {
  const template = templateOf(kind);
  return template ? textOf(template[lang].text) : EXAMPLE_TEXT[lang];
};
export const isAnyExample = (text: string) => HERO_KINDS.some((kind) => (Object.keys(EXAMPLE_TEXT) as Lang[]).some((lang) => exampleOf(kind, lang) === text));

export const kindRead = (graph: { kind?: string }) => graph.kind ?? "flow";
export const fits = (kind: HeroKind, graph: { kind?: string }) => READS[kind] === kindRead(graph);
export const kindNamed = (graph: { kind?: string }) => (Object.keys(READS) as HeroKind[]).find((kind) => READS[kind] === kindRead(graph)) ?? "flowchart";
