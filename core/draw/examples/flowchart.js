import { blendHex, hexToRgbStr, legible, solidFace } from "../colour.js";
import { renderExampleLink, renderStops } from "../connector.js";
import { buildDefs } from "../defs.js";
import { FONT_MONO, FONT_SANS } from "../fonts.js";
import { isGround, renderGlassPane, renderLightOverlay, renderWall } from "../material.js";
import { renderDiamond, renderNodeBox } from "../node.js";

export function renderFlowchart(r, p) {
  const sw = Number(r.strokeWeight) || 1.1;
  const swAcc = +(sw + 0.3).toFixed(2);
  const swDash = Math.max(0.95, +(sw - 0.1).toFixed(2));
  const inkRgb = hexToRgbStr(r.inkColor);
  const rxSmall = Math.min(r.nodeRadius, 2);
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

  const bgWall = `
        ${renderWall(r, p)}
        ${r.glassType !== "none" && !isGround(r) ? renderGlassPane(r, p, 40, 10, 880, 14) : ""}`;

  const links = [
    { points: [[480, 84], [480, 116]], color: r.mutedColor, width: sw },
    { points: [[480, 168], [480, 204]], color: r.mutedColor, width: sw },
    { points: [[384, 240], [288, 240]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[480, 276], [480, 316]], color: r.mutedColor, width: sw },
    { points: [[384, 352], [288, 352]], color: r.mutedColor, width: sw },
    { points: [[480, 388], [480, 432]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[576, 352], [672, 352]], color: r.mutedColor, width: sw },
    { points: [[764, 388], [764, 460], [580, 460]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[764, 316], [764, 264]], color: r.mutedColor, width: sw },
    { points: [[764, 216], [764, 140], [580, 140]], color: r.mutedColor, width: swDash, dash: "4,3" },
    { points: [[104, 352], [68, 352], [68, 152], [380, 152]], color: r.mutedColor, width: swDash, dash: "4,3" },
    { points: [[380, 460], [44, 460], [44, 132], [380, 132]], color: r.mutedColor, width: swDash, dash: "4,3" },
  ];
  const connectors = `
        <g data-layer="connectors" style="cursor:pointer">
          ${links.map((link) => renderExampleLink(r, p, link)).join("\n          ")}
        </g>`;

  const flbl = (x, y, w, text, col) =>
    `<rect x="${x}" y="${y}" width="${w}" height="16" rx="${rxSmall}" fill="${r.wallColor}"/><text x="${x + w / 2}" y="${y + 12}" fill="${legible(col, r.wallColor)}" font-size="12" font-weight="500" font-family="${bodyFont}" text-anchor="middle">${text}</text>`;

  const labels = [
    flbl(324, 216, 28, "否", r.accentColor),
    flbl(488, 288, 28, "是", r.mutedColor),
    flbl(316, 328, 40, "拒絕", r.mutedColor),
    flbl(488, 400, 40, "放行", r.accentColor),
    flbl(604, 328, 40, "詢問", r.mutedColor),
    flbl(772, 412, 40, "核准", r.accentColor),
    flbl(772, 280, 76, "拒絕／逾時", r.mutedColor),
    flbl(640, 116, 64, "寫回錯誤", r.mutedColor),
    flbl(164, 436, 64, "寫回結果", r.mutedColor),
  ].join("\n        ");

  const nodes = [
    renderNodeBox(r, p, { x: 388, y: 40, w: 184, h: 44, kind: "ext", rxOverride: 20, title: "收到使用者訊息" }),
    renderNodeBox(r, p, { x: 380, y: 116, w: 200, h: 52, kind: "primary", title: "壓縮檢查並呼叫 LLM", sub: "compact · llm.complete" }),
    renderDiamond(r, p, 480, 240, 96, 36, "需要呼叫工具？", false),
    renderNodeBox(r, p, { x: 104, y: 216, w: 184, h: 48, kind: "hero", rxOverride: 20, title: "輸出最終回覆", sub: "turn.finished" }),
    renderDiamond(r, p, 480, 352, 96, 36, "Policy 權限判定", true),
    renderNodeBox(r, p, { x: 104, y: 328, w: 184, h: 48, kind: "primary", title: "回傳規則拒絕錯誤", sub: "is_error · deny rule" }),
    renderDiamond(r, p, 764, 352, 92, 36, "使用者核准？", false),
    renderNodeBox(r, p, { x: 672, y: 216, w: 184, h: 48, kind: "primary", title: "回傳拒絕／逾時錯誤", sub: "is_error · deny / timeout" }),
    renderNodeBox(r, p, { x: 380, y: 432, w: 200, h: 56, kind: "primary", title: "執行工具並寫回結果", sub: "Local / Sandbox Pod" }),
  ].join("");

  const heroSwatch = solidFace(r, "hero") || r.nodeHeroFill;
  const decisionSwatch = (r.nodeStyle === "station-sign" && solidFace(r, "sandbox")) || r.nodeSurface;
  const extSwatch = blendHex(r.nodeSurface, r.nodeSecondary, 0.55);

  const legend = `
        <line x1="40" y1="524" x2="920" y2="524" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="540" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND · SHAPE CARRIES TYPE</text>
        <rect x="40" y="556" width="24" height="12" rx="6" fill="${extSwatch}" stroke="rgba(${inkRgb},0.42)" stroke-width="1"/>
        <text x="72" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">起點／終點</text>
        <rect x="160" y="556" width="24" height="12" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="192" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">執行步驟</text>
        <polygon points="272,562 284,556 296,562 284,568" fill="${decisionSwatch}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="304" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">條件判斷</text>
        <rect x="384" y="556" width="16" height="12" rx="${rxSmall}" fill="${heroSwatch}" stroke="${r.accentColor}" stroke-width="1"/>
        <text x="408" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">焦點節點</text>
        ${renderExampleLink(r, p, { points: [[488, 562], [516, 562]], color: r.accentColor, width: swAcc, marker: "arrow-accent" })}
        <text x="524" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">放行／完成路徑</text>
        ${renderExampleLink(r, p, { points: [[636, 562], [664, 562]], color: r.mutedColor, width: sw })}
        <text x="672" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">一般分支</text>
        ${renderExampleLink(r, p, { points: [[748, 562], [776, 562]], color: r.mutedColor, width: swDash, dash: "4,3" })}
        <text x="784" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">回到下一輪 LLM</text>`;

  return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">Agent Turn 執行與工具權限判定流程</title>
        <desc id="${p}-desc">流程圖展示單一 Agent Turn 如何壓縮、呼叫 LLM、依 Policy 規則放行或詢問使用者核准，並循環回寫直到輸出最終回覆。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${connectors}
        ${labels}
        ${nodes}${renderStops(r, links, 0.8)}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
}
