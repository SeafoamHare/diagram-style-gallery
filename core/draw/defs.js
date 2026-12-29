import { grainOf, grainOfOwn, paneOf, panesOf, woodsOf } from "./box-look.js";
import { clamp, hexToRgb, hexToRgbStr, isDarkHex } from "./colour.js";

export function buildDefs(r, idPrefix) {
  const darkWall = isDarkHex(r.wallColor);
  const ti = clamp(Number(r.wallIntensity) || 0.12, 0.02, 0.35);
  const lineCol = darkWall ? `rgba(255,255,255,${(ti * 0.55).toFixed(3)})` : `rgba(24,26,28,${(ti * 0.72).toFixed(3)})`;
  const holeCol = darkWall ? `rgba(0,0,0,${Math.min(0.68, ti * 3.8).toFixed(3)})` : `rgba(24,26,28,${(ti * 1.05).toFixed(3)})`;
  const rimCol = darkWall ? `rgba(255,255,255,${(ti * 0.9).toFixed(3)})` : `rgba(255,255,255,${Math.min(0.55, ti * 2.8).toFixed(3)})`;
  const lOp = clamp(Number(r.lightOpacity) || 0.25, 0.04, 0.55);
  const shOp = clamp(Number(r.shadowStrength) || 0.13, 0.04, 0.45);
  const [ar, ag, ab] = hexToRgb(r.accentColor);

  const p = idPrefix;
  const defs = [];

  defs.push(`
          <marker id="${p}-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polygon points="0 0, 8 3, 0 6" fill="${r.mutedColor}"/>
          </marker>
          <marker id="${p}-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polygon points="0 0, 8 3, 0 6" fill="${r.accentColor}"/>
          </marker>
          <marker id="${p}-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polygon points="0 0, 8 3, 0 6" fill="${r.linkColor}"/>
          </marker>
          <marker id="${p}-arrow-open" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polyline points="0 0, 8 3, 0 6" fill="none" stroke="${r.mutedColor}" stroke-width="1.2"/>
          </marker>`);

  if (r.wallTexture === "pcone") {
    const pts = [[24, 28], [96, 28], [168, 28], [24, 92], [96, 92], [168, 92]];
    const holes = pts.map(([cx, cy]) =>
      `<circle cx="${cx}" cy="${cy}" r="2.1" fill="${holeCol}"/><circle cx="${cx - 0.3}" cy="${cy - 0.3}" r="0.9" fill="${rimCol}"/>`
    ).join("");
    defs.push(`
          <pattern id="${p}-wall-tex" width="192" height="120" patternUnits="userSpaceOnUse">
            <rect width="192" height="120" fill="none" stroke="${lineCol}" stroke-width="0.8"/>
            ${holes}
          </pattern>`);
  } else if (r.wallTexture === "cedar") {
    const bandA = darkWall ? `rgba(255,255,255,${(ti * 0.28).toFixed(3)})` : `rgba(255,255,255,${(ti * 0.45).toFixed(3)})`;
    const bandB = darkWall ? `rgba(0,0,0,${(ti * 0.65).toFixed(3)})` : `rgba(29,28,26,${(ti * 0.25).toFixed(3)})`;
    const grain = darkWall ? `rgba(255,255,255,${(ti * 0.25).toFixed(3)})` : `rgba(29,28,26,${(ti * 0.38).toFixed(3)})`;
    defs.push(`
          <pattern id="${p}-wall-tex" width="240" height="144" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="240" height="36" fill="${bandA}"/>
            <rect x="0" y="36" width="240" height="36" fill="${bandB}"/>
            <rect x="0" y="72" width="240" height="36" fill="${bandA}"/>
            <rect x="0" y="108" width="240" height="36" fill="${bandB}"/>
            <line x1="0" y1="36" x2="240" y2="36" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="0" y1="72" x2="240" y2="72" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="0" y1="108" x2="240" y2="108" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="0" y1="144" x2="240" y2="144" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="120" y1="0" x2="120" y2="36" stroke="${grain}" stroke-width="0.7"/>
            <line x1="200" y1="36" x2="200" y2="72" stroke="${grain}" stroke-width="0.7"/>
            <line x1="60" y1="72" x2="60" y2="108" stroke="${grain}" stroke-width="0.7"/>
            <line x1="0" y1="12" x2="102" y2="12" stroke="${grain}" stroke-width="0.6"/>
            <line x1="22" y1="50" x2="180" y2="50" stroke="${grain}" stroke-width="0.6"/>
            <line x1="72" y1="88" x2="228" y2="88" stroke="${grain}" stroke-width="0.6"/>
            <circle cx="40" cy="18" r="1.8" fill="${holeCol}"/>
            <circle cx="160" cy="90" r="1.8" fill="${holeCol}"/>
          </pattern>`);
  } else if (r.wallTexture === "grid") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${lineCol}" stroke-width="0.65"/>
          </pattern>`);
  } else if (r.wallTexture === "dots") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1.0" fill="${holeCol}"/>
          </pattern>`);
  } else if (r.wallTexture === "washi") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="120" height="24" patternUnits="userSpaceOnUse">
            <line x1="0" y1="6" x2="48" y2="6" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="64" y1="18" x2="112" y2="18" stroke="${lineCol}" stroke-width="0.7"/>
          </pattern>`);
  } else if (r.wallTexture === "crt") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${lineCol}" stroke-width="0.6"/>
            <rect x="0" y="0" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="8" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="16" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="24" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="32" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="40" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
          </pattern>`);
  }

  if (r.lightMode !== "none") {
    defs.push(`
          <linearGradient id="${p}-beam-1" x1="0%" y1="0%" x2="82%" y2="100%">
            <stop offset="0%" stop-color="${r.lightColor}" stop-opacity="${lOp.toFixed(3)}"/>
            <stop offset="56%" stop-color="${r.lightColor}" stop-opacity="${(lOp * 0.42).toFixed(3)}"/>
            <stop offset="100%" stop-color="${r.lightColor}" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${p}-beam-2" x1="0%" y1="0%" x2="82%" y2="100%">
            <stop offset="0%" stop-color="${r.lightColor}" stop-opacity="${(lOp * 0.65).toFixed(3)}"/>
            <stop offset="65%" stop-color="${r.lightColor}" stop-opacity="${(lOp * 0.22).toFixed(3)}"/>
            <stop offset="100%" stop-color="${r.lightColor}" stop-opacity="0"/>
          </linearGradient>`);
  }

  if (r.shadowMode === "soft") {
    defs.push(`
          <filter id="${p}-node-fx" x="-8%" y="-8%" width="120%" height="130%">
            <feDropShadow dx="0" dy="3.5" stdDeviation="2.8" flood-color="#14161a" flood-opacity="${shOp.toFixed(3)}"/>
            <feDropShadow dx="0" dy="1" stdDeviation="0.5" flood-color="#14161a" flood-opacity="${(shOp * 0.6).toFixed(3)}"/>
          </filter>`);
  } else if (r.shadowMode === "hard") {
    defs.push(`
          <filter id="${p}-node-fx" x="-6%" y="-6%" width="120%" height="126%">
            <feDropShadow dx="4" dy="5" stdDeviation="0" flood-color="#14161a" flood-opacity="${Math.min(0.45, shOp * 1.15).toFixed(3)}"/>
          </filter>`);
  } else if (r.shadowMode === "riso") {
    defs.push(`
          <filter id="${p}-node-fx" x="-8%" y="-8%" width="122%" height="122%">
            <feOffset in="SourceGraphic" dx="4" dy="4" result="shifted"/>
            <feColorMatrix in="shifted" type="matrix"
              values="0 0 0 0 ${(ar / 255).toFixed(2)}  0 0 0 0 ${(ag / 255).toFixed(2)}  0 0 0 0 ${(ab / 255).toFixed(2)}  0 0 0 ${Math.min(0.42, shOp * 1.9).toFixed(2)} 0" result="plate"/>
            <feMerge><feMergeNode in="plate"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>`);
  }
  if (r.nodeStyle === "sketchy") defs.push(hatchDef(r, p));
  defs.push(glassDefs(r, p));
  for (const kind of woodsOf(r)) defs.push(woodDef(r, p, kind));
  defs.push(paneDefsOf(r, p));

  return `<defs>${defs.join("")}\n        </defs>`;
}

export function hatchDef(r, p) {
  return `
          <pattern id="${p}-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-48)">
            <line x1="0" y1="3.5" x2="7" y2="3.5" stroke="${r.accentColor}" stroke-width="1.1" stroke-opacity="0.3"/>
          </pattern>`;
}

export function glassDefs(r, p) {
  return (r.zoneFace === "wood" ? grainDef(r, `${p}-zone-grain`, r.glassColor) : "") + paneDefs(r, p);
}
const paneDefsOf = (r, p) => panesOf(r).filter((pane, i, all) => all.findIndex((one) => one.name === pane.name) === i).map((pane) => paneDefs(pane, `${p}-${pane.name}`)).join("");
export function ownFaceDefs(boxes, r, p) {
  const done = new Set(panesOf(r).map((pane) => pane.name));
  const once = (name) => !done.has(name) && Boolean(done.add(name));
  return boxes.map(({ r: own, kind, paint }) => {
    const pane = paneOf(own, kind, paint);
    const grain = grainOfOwn(own, kind, paint);
    if (pane && once(pane.name)) return paneDefs(pane, `${p}-${pane.name}`);
    return grain && once(grain.name) ? grainDef(own, `${p}-${grain.name}`, grain.colour) : "";
  }).join("");
}
function paneDefs(r, p) {
  const gRgb = hexToRgbStr(r.glassColor);
  const gOp = clamp(Number(r.glassOpacity) || 0.5, 0.08, 0.92);
  if (r.glassType === "fluted") {
    return `
          <pattern id="${p}-glass-fill" width="7" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="7" height="40" fill="rgba(${gRgb},${gOp.toFixed(3)})"/>
            <rect x="0" y="0" width="2.2" height="40" fill="rgba(255,255,255,${Math.min(0.65, gOp * 0.85).toFixed(3)})"/>
            <line x1="6.5" y1="0" x2="6.5" y2="40" stroke="rgba(34,42,46,0.14)" stroke-width="0.7"/>
          </pattern>`;
  } else if (r.glassType === "bronze" || r.glassType === "smoked") {
    return `
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${(gOp * 0.72).toFixed(3)})"/>
            <stop offset="55%" stop-color="rgba(${gRgb},${(gOp * 0.50).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.78).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="110" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect x="0" y="0" width="20" height="110" fill="rgba(255,248,236,0.11)"/>
            <rect x="28" y="0" width="5" height="110" fill="rgba(255,248,236,0.06)"/>
          </pattern>`;
  } else if (r.glassType === "frosted") {
    return `
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${Math.min(0.88, gOp * 1.15).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.85).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="0.55" fill="rgba(255,255,255,0.52)"/>
            <circle cx="9" cy="8" r="0.5" fill="rgba(40,44,48,0.05)"/>
          </pattern>`;
  } else if (r.glassType === "clear") {
    return `
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${(gOp * 0.55).toFixed(3)})"/>
            <stop offset="50%" stop-color="rgba(${gRgb},${(gOp * 0.22).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.48).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect x="0" y="0" width="14" height="150" fill="rgba(255,255,255,0.22)"/>
            <rect x="20" y="0" width="3" height="150" fill="rgba(255,255,255,0.14)"/>
          </pattern>`;
  }
  return "";
}

export const woodDef = (r, p, kind = "hero") => grainDef(r, grainOf(p, kind).slice(5, -1), kind === "hero" ? r.nodeHeroFill : r.nodeSurface);
function grainDef(r, id, face) {
  const accRgb = hexToRgbStr(r.accentColor);
  return `
          <pattern id="${id}" width="24" height="60" patternUnits="userSpaceOnUse">
            <rect width="24" height="60" fill="${face}"/>
            <line x1="5" y1="0" x2="5" y2="60" stroke="rgba(${accRgb},0.08)" stroke-width="0.9"/>
            <line x1="14" y1="0" x2="14" y2="60" stroke="rgba(${accRgb},0.06)" stroke-width="0.7"/>
            <line x1="20" y1="0" x2="20" y2="60" stroke="rgba(${accRgb},0.09)" stroke-width="0.9"/>
          </pattern>`;
}
