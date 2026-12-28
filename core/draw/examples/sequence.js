import { blendHex, hexToRgbStr, isDarkHex, legible, solidFace } from "../colour.js";
import { renderExampleLink, renderStops } from "../connector.js";
import { buildDefs } from "../defs.js";
import { FONT_MONO, FONT_SANS } from "../fonts.js";
import { getGlassMaskColor, renderGlassPane, renderLightOverlay, renderWall } from "../material.js";
import { renderNodeBox } from "../node.js";

export function renderSequence(r, p, title) {
  const sw = Number(r.strokeWeight) || 1.1;
  const swAcc = +(sw + 0.3).toFixed(2);
  const inkRgb = hexToRgbStr(r.inkColor);
  const accRgb = hexToRgbStr(r.accentColor);
  const rxSmall = Math.min(r.nodeRadius, 2);
  const maskWall = r.wallColor;
  const maskGlass = getGlassMaskColor(r);
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
  const actFill = blendHex(r.nodeSecondary, r.wallColor, 0.28);

  const bgWall = `
        ${renderWall(r, p)}`;

  const altTabBorder = r.glassType === "none" ? `rgba(${inkRgb},0.22)` : `rgba(${hexToRgbStr(r.glassBorderColor)},0.42)`;
  const altFrame = `
        ${renderGlassPane(r, p, 72, 232, 560, 204)}
        <rect x="72" y="232" width="40" height="16" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${altTabBorder}" stroke-width="1"/>
        <text x="92" y="243" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.12em">ALT</text>
        <line x1="80" y1="372" x2="624" y2="372" stroke="rgba(${inkRgb},0.22)" stroke-width="1" stroke-dasharray="4,3"/>`;

  const lifelines = [128, 368, 608, 840]
    .map((x) => `<line x1="${x}" y1="92" x2="${x}" y2="528" stroke="rgba(${inkRgb},0.22)" stroke-width="1" stroke-dasharray="3,3"/>`)
    .join("\n        ");

  const activations = [
    [364, 120, 8, 396],
    [836, 152, 8, 32],
    [124, 216, 8, 208],
    [604, 324, 8, 32],
    [836, 464, 8, 28],
  ].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${actFill}" stroke="${r.mutedColor}" stroke-width="0.8"/>`).join("\n        ");

  const guards = `
        <text x="148" y="256" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">[使用者核准]</text>
        <text x="148" y="392" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">[拒絕／逾時]</text>`;

  const msg = (x1, x2, y, col, marker, dash, lx, lw, text, maskBg) => {
    const wLine = marker.includes("accent") ? swAcc : sw;
    const link = { points: [[x1, y], [x2, y]], color: col, width: wLine, dash: dash ? "5,4" : "", marker };
    return (
      renderExampleLink(r, p, link, 0.65) + renderStops(r, [link], 0.65) +
      `<rect x="${lx}" y="${y - 20}" width="${lw}" height="12" rx="${rxSmall}" fill="${maskBg}"/>` +
      `<text x="${lx + lw / 2}" y="${y - 11}" fill="${legible(col, maskBg)}" font-size="8" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.06em">${text}</text>`
    );
  };

  const messages = `<g data-layer="connectors" style="cursor:pointer">
          ${msg(128, 364, 120, r.linkColor, "arrow-link", false, 212, 68, "TURN.START", maskWall)}
          ${msg(372, 836, 152, r.linkColor, "arrow-link", false, 684, 80, "LLM.COMPLETE", maskWall)}
          ${msg(836, 372, 184, r.mutedColor, "arrow", true, 680, 88, "TOOL_USE: BASH", maskWall)}
          ${msg(364, 132, 216, r.mutedColor, "arrow-open", true, 208, 80, "APPROVAL.REQ", maskWall)}
          ${msg(132, 364, 292, r.linkColor, "arrow-link", false, 208, 80, "TOOL.APPROVE", maskGlass)}
          ${msg(372, 604, 324, r.accentColor, "arrow-accent", false, 444, 88, "WS :7439 · RUN", maskGlass)}
          ${msg(604, 372, 356, r.mutedColor, "arrow", true, 448, 80, "STDOUT / EXIT", maskGlass)}
          ${msg(132, 364, 424, r.mutedColor, "arrow", false, 204, 88, "DENY / TIMEOUT", maskGlass)}
          ${msg(372, 836, 464, r.linkColor, "arrow-link", false, 688, 72, "TOOL_RESULT", maskWall)}
          ${msg(836, 372, 492, r.mutedColor, "arrow", true, 684, 80, "FINAL ANSWER", maskWall)}
          ${msg(364, 128, 516, r.mutedColor, "arrow-open", true, 204, 84, "TURN.FINISHED", maskWall)}
        </g>`;

  const actors = [
    renderNodeBox(r, p, { x: 52, y: 40, w: 152, h: 52, kind: "input", tag: "CLIENT", title: "hare CLI / TUI", sub: "cli/ · tui/ · rpc" }),
    renderNodeBox(r, p, { x: 292, y: 40, w: 152, h: 52, kind: "hero", tag: "CORE", title: "hare-core", sub: "agent · policy" }),
    renderNodeBox(r, p, { x: 532, y: 40, w: 152, h: 52, kind: "sandbox", tag: "POD", title: "沙箱 Pod", sub: "ws :7439 · no keys" }),
    renderNodeBox(r, p, { x: 764, y: 40, w: 152, h: 52, kind: "ext", tag: "LLM", title: "LLM 模型 API", sub: "NVIDIA NIM" }),
  ].join("");

  const sandSwatch = solidFace(r, "sandbox") || blendHex(r.nodeSurface, r.accentColor, isDarkHex(r.nodeSurface) ? 0.12 : 0.06);
  const legend = `
        <line x1="40" y1="540" x2="920" y2="540" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="556" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND</text>
        <rect x="40" y="568" width="28" height="16" rx="${rxSmall}" fill="${maskGlass}" stroke="${altTabBorder}" stroke-width="1"/>
        <text x="54" y="579" fill="${r.mutedColor}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle">ALT</text>
        <text x="76" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">條件分支</text>
        ${renderExampleLink(r, p, { points: [[156, 576], [184, 576]], color: r.linkColor, width: sw, marker: "arrow-link" }, 0.65)}
        <text x="192" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">同步呼叫</text>
        ${renderExampleLink(r, p, { points: [[272, 576], [300, 576]], color: r.accentColor, width: swAcc, marker: "arrow-accent" }, 0.65)}
        <text x="308" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">沙箱隔離執行</text>
        ${renderExampleLink(r, p, { points: [[412, 576], [440, 576]], color: r.mutedColor, width: sw, dash: "5,4" }, 0.65)}
        <text x="448" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">同步回傳</text>
        ${renderExampleLink(r, p, { points: [[528, 576], [556, 576]], color: r.mutedColor, width: sw, dash: "5,4", marker: "arrow-open" }, 0.65)}
        <text x="564" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">非同步推送</text>
        <rect x="656" y="570" width="8" height="12" fill="${actFill}" stroke="${r.mutedColor}" stroke-width="0.8"/>
        <text x="672" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">控制區間</text>
        <rect x="752" y="570" width="16" height="12" rx="${rxSmall}" fill="${sandSwatch}" stroke="rgba(${accRgb},0.6)" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="776" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">隔離沙箱</text>`;

  return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">${title}</title>
        <desc id="${p}-desc">時序圖展示 hare CLI/TUI 發起對話後，hare-core 呼叫 LLM、請求使用者核准，於 ALT 區分核准後沙箱執行或拒絕回報，最終結束回合。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${altFrame}
        ${lifelines}
        ${activations}
        ${guards}
        ${messages}
        ${actors}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
}
