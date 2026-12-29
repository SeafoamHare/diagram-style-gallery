import { boxLook, faceOf } from "../draw/box-look.js";
import { fillStyleOf, isPaint } from "../draw/colour.js";
import { isFineLine, lineWidth } from "../draw/connector.js";
import { FACES } from "../draw/faces.js";
import { edgeOf, getGlassMaskColor, isGround } from "../draw/material.js";
import { COMMAND, SITE } from "../project.js";
import { label } from "./labels.js";

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} name
 * @param {import("../types.d.ts").Lang} lang
 */
export function buildPromptFromRecipe(r, name, lang) {
  const en = lang === "en";
  const L = (group, id) => label(group, id, lang);
  const pct = (v) => `${Math.round(v * 100)}%`;
  const line = boxLook(r, "primary").strokeWidth;
  const sh = r.shadowStrength;
  const shadow = {
    none: "",
    soft: `drop-shadow(0 3.5px 2.8px rgba(20,22,26,${sh.toFixed(2)})) drop-shadow(0 1px 0.5px rgba(20,22,26,${(sh * 0.6).toFixed(2)}))`,
    hard: `drop-shadow(4px 5px 0 rgba(20,22,26,${Math.min(0.45, sh * 1.15).toFixed(2)}))`,
    riso: en ? `offset copy 4px right and 4px down, filled ${r.accentColor} at ${pct(Math.min(0.42, sh * 1.9))}, behind each node` : `節點後方疊一份向右下各偏移 4px 的色版，填色 ${r.accentColor}、不透明度 ${pct(Math.min(0.42, sh * 1.9))}`,
  }[r.shadowMode];
  const heroFill = faceOf(r, "hero").colour;
  const edge = FACES[r.nodeStyle]?.edge?.(r, false);
  const heroLine = boxLook(r, "hero").stroke;
  const serviceFill = faceOf(r, "primary").colour;
  const faces = [["boxFace", en ? "Service nodes" : "一般節點"], ["heroFace", en ? "Focal nodes" : "主焦點"]].filter(([field]) => r[field])
    .map(([field, who]) => (en ? ` ${who}: ${L("heroFace", r[field])}.` : `${who}：${L("heroFace", r[field])}。`)).join("");
  const isHazy = [r.boxFace, r.heroFace].some((id) => id && !isPaint(id) && id !== "none");
  const haze = !isHazy ? "" : en ? ` Glass haze ${pct(r.nodeGlassOpacity ?? 0.5)}.` : `玻璃霧度 ${pct(r.nodeGlassOpacity ?? 0.5)}。`;
  const heroWidth = boxLook(r, "hero").strokeWidth;
  const blocks = fillStyleOf(r) === "solid-hero" ? (en ? ` Start boxes are solid ${r.inkColor}, decisions solid ${r.accentColor}, both with reversed text.` : `起點為 ${r.inkColor} 實心、判斷菱形為 ${r.accentColor} 實心，都用反白字。`)
    : r.nodeStyle === "station-sign" ? (en ? ` Bands are ${r.accentColor} with an ${r.inkColor} marker. Input nodes are solid ${r.inkColor}; decisions and sandboxed nodes are solid ${r.trimColor}.` : `色帶為 ${r.accentColor}、中央標記為 ${r.inkColor}。輸入端節點為 ${r.inkColor} 實心，判斷菱形與沙箱節點為 ${r.trimColor} 實心。`)
    : r.nodeStyle === "balcony" ? (en ? ` Railings are ${r.inkColor} and cornices ${r.nodeSecondary}.` : `欄杆為 ${r.inkColor}、石簷為 ${r.nodeSecondary}。`)
    : fillStyleOf(r) !== "color-block" ? ""
    : en ? ` Input nodes are solid ${r.linkColor}, sandboxed nodes solid ${r.trimColor}; every outline is ${r.inkColor}.`
    : `輸入端節點為 ${r.linkColor} 實心、沙箱節點為 ${r.trimColor} 實心，所有外框都用 ${r.inkColor}。`;

  const colours = r.lineStyle === "metro"
    ? (en ? `Trunk ${r.inkColor}; branches take ${r.linkColor}, ${r.accentColor} and ${r.trimColor} in turn and keep that colour until they meet again.` : `主幹為 ${r.inkColor}，分支依序用 ${r.linkColor}、${r.accentColor}、${r.trimColor}，顏色一路跟到會合處。`)
    : (en ? `Main colour ${r.linkColor}, core path ${r.accentColor}.` : `主要顏色 ${r.linkColor}，核心路徑 ${r.accentColor}。`);
  const connectors = isFineLine(r) ? ""
    : en ? `${L("lineStyle", r.lineStyle)}. ${colours} About ${lineWidth(r).toFixed(1)}px wide; optional links are thinner and dashed. Labels sit on a small rectangle in the wall colour.`
    : `${L("lineStyle", r.lineStyle)}。${colours}線寬約 ${lineWidth(r).toFixed(1)}px，選用連線改細虛線。線上標籤墊一塊與底牆同色的小底。`;
  const mark = (r.focusMark || "none") === "none" ? "" : en ? ` On the key node: ${L("focusMark", r.focusMark)}.` : `重點節點的標記：${L("focusMark", r.focusMark)}。`;
  const ends = (r.endMarks || "none") === "none" ? "" : en ? ` At the start and the end: ${L("endMarks", r.endMarks)}.` : `起點與終點的標記：${L("endMarks", r.endMarks)}。`;
  const tint = isGround(r) ? (en ? ` (tint ${r.glassColor}, ${pct(r.glassOpacity)}; lines ${r.glassBorderColor})` : `（底色 ${r.glassColor}、濃度 ${pct(r.glassOpacity)}、線色 ${r.glassBorderColor}）`) : "";
  const zoneEdge = isGround(r) ? "" : edgeOf(r);
  const glass = r.glassType === "none" || isGround(r) ? tint
    : zoneEdge ? (en ? ` (tint ${r.glassColor}, ${pct(r.glassOpacity)})` : `（著色 ${r.glassColor}、霧度 ${pct(r.glassOpacity)}）`)
    : en ? ` (tint ${r.glassColor}, ${pct(r.glassOpacity)}; hardware: ${L("glassHardware", r.glassHardware)}; frame ${r.glassBorderColor}, 1px)`
    : `（著色 ${r.glassColor}、霧度 ${pct(r.glassOpacity)}、五金：${L("glassHardware", r.glassHardware)}、框色 ${r.glassBorderColor} 1px）`;
  const edging = !zoneEdge ? "" : en ? `; edge: ${L("glassType", zoneEdge)}, lines ${r.glassBorderColor}` : `；邊框造型：${L("glassType", zoneEdge)}，線色 ${r.glassBorderColor}`;
  const ownEdge = edgeOf(r);
  const zoneFill = !isPaint(r.zoneFace) ? `${L("glassType", r.glassType)}${glass}${edging}`
    : `${L("zoneFace", r.zoneFace)} ${getGlassMaskColor(r)}${!ownEdge ? "" : en ? `; edge: ${L("glassType", ownEdge)}, lines ${r.glassBorderColor}` : `；邊框造型：${L("glassType", ownEdge)}，線色 ${r.glassBorderColor}`}`;
  const zoneRound = r.zoneRadius === undefined || ownEdge ? "" : en ? `; corner radius ${r.zoneRadius}px` : `；圓角 ${r.zoneRadius}px`;

  if (en) {
    return [
      `Draw this diagram in the “${name || "Custom material"}” style. Output one self-contained SVG (or HTML with inline SVG).`,
      `1. Wall: ${L("wallTexture", r.wallTexture)}, base colour ${r.wallColor}${r.wallTexture === "none" ? "" : `, texture strength ${pct(r.wallIntensity)}`}.`,
      `2. Light: ${L("lightMode", r.lightMode)}${r.lightMode === "none" ? "" : ` (${r.lightColor} at ${pct(r.lightOpacity)}, fading out, drawn last)`}. Shadow: ${L("shadowMode", r.shadowMode)}${shadow ? ` (${shadow})` : ""}.`,
      `3. Zones: ${zoneFill}${zoneRound}.`,
      `4. Nodes: ${L("nodeStyle", r.nodeStyle)}. Corner radius ${r.nodeRadius}px, outline ${line}px. Service fill ${serviceFill} with outline ${edge ?? r.inkColor}; secondary fill ${r.nodeSecondary}; trim ${r.trimColor}. Focal nodes (there may be more than one): fill ${heroFill}, outline ${heroLine} ${heroWidth.toFixed(2)}px.${blocks}${faces}${haze}${mark}${ends} Optional or sandboxed nodes use a 4,4 dash.`,
      connectors ? `5. Connectors: ${connectors}` : `5. Connectors: orthogonal with 8px rounded corners. Core path ${r.accentColor} at ${(r.strokeWeight + 0.3).toFixed(1)}px, remote ${r.linkColor} at ${r.strokeWeight}px, internal ${r.mutedColor}; optional links dashed 4,3. Arrowheads are 8×6px solid triangles. Labels sit on a small rectangle in the wall colour.`,
      `6. Around the drawing: ${L("headerBar", r.headerBar || "rule")}; ${L("frame", r.frame || "none")}.`,
      `7. Type: title in ${L("titleFont", r.titleFont)}, 24–32px, ${r.inkColor}. Node title 12–13px, weight 600. Subtitles and labels in Geist Mono 9–11px, ${r.mutedColor}.`,
      `8. Layout: canvas about 960×600, nodes 150–216px wide and 64–96px tall, 4px grid, 40px outer margin, a one-line legend at the bottom.`,
      `9. Rules: no gradients or effects beyond the above; all text at WCAG contrast ≥ 4.5:1.`,
    ].join("\n");
  }
  return [
    `請使用「${name || "自訂材質風格"}」風格繪製這張圖表，輸出一份獨立的 SVG（或內嵌 SVG 的 HTML）。`,
    `1. 底牆材質：${L("wallTexture", r.wallTexture)}，底色 ${r.wallColor}${r.wallTexture === "none" ? "" : `，紋理強度 ${pct(r.wallIntensity)}`}。`,
    `2. 空間光影：${L("lightMode", r.lightMode)}${r.lightMode === "none" ? "" : `（光色 ${r.lightColor}、不透明度 ${pct(r.lightOpacity)}，漸淡，畫在最上層）`}；陰影：${L("shadowMode", r.shadowMode)}${shadow ? `（${shadow}）` : ""}。`,
    `3. 分區隔間：${zoneFill}${zoneRound}。`,
    `4. 節點：${L("nodeStyle", r.nodeStyle)}，圓角 ${r.nodeRadius}px、外框 ${line}px。一般節點填色 ${serviceFill}、外框 ${edge ?? r.inkColor}；次要節點填色 ${r.nodeSecondary}；收邊色 ${r.trimColor}。主焦點（可以不只一個）：填色 ${heroFill}、外框 ${heroLine} ${heroWidth.toFixed(2)}px。${blocks}${faces}${haze}${mark}${ends}選用或沙箱節點用 4,4 虛線框。`,
    connectors ? `5. 連線：${connectors}` : `5. 連線：正交折線、轉角圓弧 8px。核心路徑 ${r.accentColor} ${(r.strokeWeight + 0.3).toFixed(1)}px，遠端連線 ${r.linkColor} ${r.strokeWeight}px，內部連線 ${r.mutedColor}；選用連線用 4,3 虛線。箭頭為 8×6px 實心三角。線上標籤墊一塊與底牆同色的小底。`,
    `6. 頁首與外框：${L("headerBar", r.headerBar || "rule")}；${L("frame", r.frame || "none")}。`,
    `7. 字體：標題 ${L("titleFont", r.titleFont)} 24–32px、${r.inkColor}；節點主字 12–13px 字重 600；副標與標籤用 Geist Mono 9–11px、${r.mutedColor}；繁體中文最低 12px。`,
    `8. 版面：畫布約 960×600，節點寬 150–216px、高 64–96px，4px 網格對齊，外圍留白 40px，底部一行圖例。`,
    `9. 規範：不加上述以外的漸層或特效；全文字通過 WCAG ≥ 4.5:1 對比。`,
  ].join("\n");
}

export function mermaidTheme(recipe) {
  const r = recipe;
  const themeVariables = {
    background: r.wallColor, primaryColor: r.nodeSurface, primaryTextColor: r.inkColor, primaryBorderColor: r.inkColor,
    secondaryColor: r.nodeHeroFill, tertiaryColor: r.nodeSecondary, lineColor: r.linkColor, textColor: r.inkColor,
    edgeLabelBackground: r.wallColor, clusterBkg: r.nodeSecondary, clusterBorder: r.trimColor, titleColor: r.inkColor,
    actorBkg: r.nodeSurface, actorBorder: r.inkColor, actorTextColor: r.inkColor, signalColor: r.linkColor, signalTextColor: r.inkColor,
    noteBkgColor: r.nodeHeroFill, noteTextColor: r.inkColor, noteBorderColor: r.accentColor, activationBkgColor: r.nodeSecondary, activationBorderColor: r.accentColor,
  };
  return `%%{init: ${JSON.stringify({ theme: "base", themeVariables })}}%%`;
}

export function agentShortcut(styleId, lang, kind = "") {
  if (kind) return lang === "en"
    ? `The gallery cannot draw ${kind}. Rewrite it as a Mermaid flowchart first (an ER or class diagram becomes one box per table or class, such as [(ORDER<br/>id, status)], with "1 to many" on the lines), then give your user the link ${SITE}#draw/${styleId}/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does. If a flowchart cannot show it, draw the SVG yourself from the description above.`
    : `圖鑑畫不了 ${kind}。請先改寫成 Mermaid flowchart（ER 圖或類別圖就一張表或一個類別一格，像 [(ORDER<br/>id, status)]，線上寫「1 對多」），再把這個連結給使用者 ${SITE}#draw/${styleId}/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid。流程圖表達不了的話，就照上面的說明自己畫 SVG。`;
  return lang === "en" ? [
    `Fastest way: write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.`,
    `- If you can run commands (Node 20 or later): save it as diagram.mmd and run \`${COMMAND} diagram.mmd --style ${styleId}\`. It writes diagram.svg.`,
    `- If you cannot: give your user the link ${SITE}#draw/${styleId}/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.`,
    `- Put a title in front matter (---, title: …, ---). Mark the one node that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.`,
  ].join("\n") : [
    `最快的做法：把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。`,
    `- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 \`${COMMAND} diagram.mmd --style ${styleId}\`，會產生 diagram.svg。`,
    `- 不能執行指令：把這個連結給使用者 ${SITE}#draw/${styleId}/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。`,
    `- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個節點加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。`,
  ].join("\n");
}
