import { blendHex, hexToRgbStr, isDarkHex, legible, solidFace } from "../colour.js";
import { buildDefs } from "../defs.js";
import { FONT_MONO, FONT_SANS } from "../fonts.js";
import { getGlassMaskColor, renderGlassPane, renderLightOverlay, renderWall } from "../material.js";
import { renderNodeBox } from "../node.js";

export function renderArchitecture(r, p) {
  const sw = Number(r.strokeWeight) || 1.1;
  const swAcc = +(sw + 0.3).toFixed(2);
  const swDash = Math.max(0.95, +(sw - 0.1).toFixed(2));
  const maskWall = r.wallColor;
  const maskGlass = getGlassMaskColor(r);
  const inkRgb = hexToRgbStr(r.inkColor);
  const accRgb = hexToRgbStr(r.accentColor);
  const rxSmall = Math.min(r.nodeRadius, 2);
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

  const bgWall = `
        ${renderWall(r, p)}`;

  const zones = `
        ${renderGlassPane(r, p, 40, 92, 176, 332)}
        <rect x="80" y="96" width="96" height="12" rx="${rxSmall}" fill="${maskGlass}"/>
        <text x="128" y="105" fill="${r.mutedColor}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>

        ${renderGlassPane(r, p, 320, 92, 224, 332)}
        <rect x="384" y="96" width="96" height="12" rx="${rxSmall}" fill="${maskGlass}"/>
        <text x="432" y="105" fill="${r.mutedColor}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.14em">HARE-CORE POD</text>`;

  const connectors = `
        <g data-layer="connectors" style="cursor:pointer">
          <line x1="128" y1="204" x2="128" y2="324" stroke="${r.linkColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow-link)"/>
          <line x1="204" y1="156" x2="332" y2="156" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
          <path d="M 204,360 H 236 Q 244,360 244,352 V 188 Q 244,180 252,180 H 332" fill="none" stroke="${r.linkColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow-link)"/>
          <line x1="432" y1="204" x2="432" y2="268" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
          <path d="M 532,280 H 568 Q 576,280 576,272 V 96 Q 576,88 584,88 H 704" fill="none" stroke="${r.linkColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow-link)"/>
          <path d="M 532,300 H 592 Q 600,300 600,292 V 204 Q 600,196 608,196 H 704" fill="none" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
          <line x1="532" y1="320" x2="704" y2="320" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
          <path d="M 532,344 H 580 Q 588,344 588,352 V 436 Q 588,444 596,444 H 704" fill="none" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <line x1="812" y1="360" x2="812" y2="412" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
        </g>`;

  const lbl = (x, y, w, text, col, bg) =>
    `<rect x="${x}" y="${y}" width="${w}" height="12" rx="${rxSmall}" fill="${bg}"/><text x="${x + w / 2}" y="${y + 9}" fill="${legible(col, bg)}" font-size="8" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.06em">${text}</text>`;

  const labels = [
    lbl(136, 256, 56, "WSS :443", r.linkColor, maskGlass),
    lbl(236, 136, 64, "TCP :7437", r.mutedColor, maskWall),
    lbl(252, 260, 56, "WS :7438", r.linkColor, maskWall),
    lbl(440, 228, 60, "JSON-RPC", r.accentColor, maskGlass),
    lbl(604, 68, 76, "HTTPS / NIM", r.linkColor, maskWall),
    lbl(628, 176, 48, "STDIO", r.mutedColor, maskWall),
    lbl(616, 300, 64, "WS :7439", r.accentColor, maskWall),
    lbl(608, 424, 76, "JSONL / GIT", r.mutedColor, maskWall),
    lbl(820, 380, 76, "SUBPATH PVC", r.mutedColor, maskWall),
  ].join("\n        ");

  const nodes = [
    renderNodeBox(r, p, { x: 52, y: 132, w: 152, h: 72, kind: "input", tag: "CLI / TUI", title: "hare chat / tui", sub: "cli/ · tui/ · rpc" }),
    renderNodeBox(r, p, { x: 52, y: 324, w: 152, h: 72, kind: "ext", tag: "INGRESS", title: "Envoy Gateway", sub: "TLS :443 · IP list" }),
    renderNodeBox(r, p, { x: 332, y: 132, w: 200, h: 72, kind: "primary", tag: "GATEWAY", title: "RPC 與驗證閘道", sub: "core/ · protocol/ · WsGate" }),
    renderNodeBox(r, p, { x: 332, y: 268, w: 200, h: 96, kind: "hero", tag: "CORE", title: "Agent 與權限引擎", sub: "agent/ · policy · sandbox/mgr" }),
    renderNodeBox(r, p, { x: 704, y: 56, w: 216, h: 64, kind: "ext", tag: "EXT", title: "LLM 模型 API", sub: "NVIDIA NIM · EchoLLM" }),
    renderNodeBox(r, p, { x: 704, y: 164, w: 216, h: 64, kind: "opt", tag: "OPT", title: "MCP Server", sub: "McpHub · stdio tools" }),
    renderNodeBox(r, p, { x: 704, y: 280, w: 216, h: 80, kind: "sandbox", tag: "SANDBOX", title: "沙箱 Pod（無核心金鑰）", sub: "sandbox/runner · K8s Pod" }),
    renderNodeBox(r, p, { x: 704, y: 412, w: 216, h: 64, kind: "store", tag: "STORE", title: "Session 與工作區儲存", sub: "JSONL · tasks · git PVC" }),
  ].join("");

  const heroSwatch = solidFace(r, "hero") || r.nodeHeroFill;
  const sandSwatch = solidFace(r, "sandbox") || blendHex(r.nodeSurface, r.accentColor, isDarkHex(r.nodeSurface) ? 0.12 : 0.06);
  const storeSwatch = blendHex(r.nodeSecondary, r.wallColor, 0.28);
  const extSwatch = blendHex(r.nodeSurface, r.nodeSecondary, 0.55);

  const legend = `
        <line x1="40" y1="524" x2="920" y2="524" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="540" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND</text>
        <rect x="40" y="556" width="16" height="12" rx="${rxSmall}" fill="${heroSwatch}" stroke="${r.accentColor}" stroke-width="1"/>
        <text x="64" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">核心決策</text>
        <rect x="128" y="556" width="16" height="12" rx="${rxSmall}" fill="${sandSwatch}" stroke="rgba(${accRgb},0.6)" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="152" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">隔離沙箱</text>
        <rect x="216" y="556" width="16" height="12" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="240" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">內部服務</text>
        <rect x="304" y="556" width="16" height="12" rx="${rxSmall}" fill="${storeSwatch}" stroke="${r.mutedColor}" stroke-width="1"/>
        <text x="328" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">儲存</text>
        <rect x="368" y="556" width="16" height="12" rx="${rxSmall}" fill="${extSwatch}" stroke="rgba(${inkRgb},0.42)" stroke-width="1"/>
        <text x="392" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">外部系統</text>
        <line x1="456" y1="562" x2="484" y2="562" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
        <text x="492" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">核心路徑</text>
        <line x1="560" y1="562" x2="588" y2="562" stroke="${r.linkColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow-link)"/>
        <text x="596" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">遠端 API</text>
        <line x1="668" y1="562" x2="696" y2="562" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
        <text x="704" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">內部寫入</text>
        <line x1="772" y1="562" x2="800" y2="562" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
        <text x="808" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">本機／選用</text>`;

  return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">hare_code 系統架構：決策與執行分離</title>
        <desc id="${p}-desc">系統架構圖展示 hare chat 與 tui 透過本機 TCP 或遠端 Envoy Gateway 連入 hare-core，由核心引擎持有金鑰與權限決策，並將不可信指令隔離至沙箱 Pod 執行。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${zones}
        ${connectors}
        ${labels}
        ${nodes}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
}
