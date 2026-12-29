import { translatePage } from "../../../core/draw/examples/index.js";
import diagramsInEnglish from "../../../content/i18n/diagrams.en.json";
import type { Lang } from "../addresses";
import type { Style } from "../styles";
import { type Specimen, type SpecimenNode, readSpecimen } from "./specimen";

export const specimenIn = (html: string, lang: Lang, { recipe }: Pick<Style, "recipe">) => (lang === "en" ? translatePage(html, diagramsInEnglish, recipe) : html);

function firstFont(stack: string) {
  if (stack.startsWith("var(--font-mono")) return "Geist Mono";
  return stack.startsWith("var(") || !stack ? "Geist" : stack.split(",")[0].replace(/['"]/g, "");
}

function details(specimen: Specimen, lang: Lang) {
  const focal = specimen.nodes.find((n) => n.role === "focal");
  const service = specimen.nodes.find((n) => n.role === "service");
  if (!focal || !service) return [];
  const en = lang === "en";
  const lines = specimen.connectors.slice(0, 4).map((c) => `${c.stroke} ${c.width}px${c.dash ? ` ${en ? "dashed" : "虛線"} ${c.dash}` : ""}`).join(en ? ", " : "、");
  const nodeTitle = specimen.type.find((t) => t.weight === "600") ?? specimen.type[0];
  const face = (n: SpecimenNode) => `${n.fill.startsWith("url(") ? (en ? "patterned fill" : "紋理填色") : n.fill}, ${n.stroke} ${n.width}px`;
  const canvas = specimen.viewBox.split(" ").slice(2).join("×");
  const heading = `${firstFont(specimen.title.font)} ${specimen.title.weight}`;
  return en ? [
    `- Nodes: ${service.w}×${service.h}px, corner radius ${service.rx}px (service: ${face(service)}). Focal nodes (there may be more than one), ${focal.w}×${focal.h}px: ${face(focal)}.`,
    `- Connectors: ${lines}; 8px rounded corners, 8×6px solid arrowheads.`,
    `- Type: page title in ${heading}; node titles ${nodeTitle.size}px/${nodeTitle.weight}; subtitles, tags and link labels in Geist Mono 7–9px on a ${canvas} canvas. Scale all type up together if the drawing will be shown small.`,
    `- Structure: small uppercase caption and title above the drawing, a tag in each node's top-left corner, a one-line legend at the bottom.`,
  ] : [
    `- 節點：${service.w}×${service.h}px、圓角 ${service.rx}px（一般服務：${face(service)}）。主焦點（可以不只一個）${focal.w}×${focal.h}px：${face(focal)}。`,
    `- 連線：${lines}；轉角圓弧 8px，箭頭為 8×6px 實心三角。`,
    `- 字體：頁面標題 ${heading}；節點主字 ${nodeTitle.size}px／${nodeTitle.weight}；副標、角標與線上標籤用 Geist Mono 7–9px（英數），以 ${canvas} 畫布為準。圖會縮小顯示時，全部字級等比放大。`,
    `- 結構：圖上方有大寫小標與標題，每個節點左上角有角標，底部一行圖例。`,
  ];
}

export function shortPrompt(style: Style, lang: Lang, more: string[] = []) {
  const palette = style.swatches.map((s) => `${s[lang]} ${s.hex}`).join(" / ");
  return (lang === "en" ? [
    `Draw this diagram in the “${style.name.en}” style. Output one self-contained SVG (or HTML with inline SVG).`,
    `- Character: ${style.inspiration.en}`,
    `- Palette: ${palette}`,
    `- Craft: ${style.spec.en}`,
    ...more,
    `- Rules: orthogonal connectors, 4px grid, all text at WCAG contrast ≥ 4.5:1.`,
  ] : [
    `請使用「${style.name.zh}（${style.name.en}）」風格繪製這張圖表：`,
    `- 靈感與氣質：${style.inspiration.zh}`,
    `- 色票：${palette}`,
    `- 視覺工藝：${style.spec.zh}`,
    ...more,
    "- 規範：正交折線、4px 網格對齊、繁體中文最低 12px、全文字通過 WCAG ≥ 4.5:1 對比。",
  ]).join("\n");
}

export const stylePrompt = (style: Style, lang: Lang, html: string) => shortPrompt(style, lang, details(readSpecimen(specimenIn(html, lang, style)), lang));
