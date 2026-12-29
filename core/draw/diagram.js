import { escapeHtml } from "../text.js";
import { flowBody, sequenceBody } from "./body.js";
import { KIND_OF_ROLE, WOODEN, woodsOf } from "./box-look.js";
import { isFineLine, renderConnector, renderStops, routeColours } from "./connector.js";
import { decorationsOn } from "./decorations.js";
import { buildDefs, glassDefs, hatchDef, ownFaceDefs, woodDef } from "./defs.js";
import { FRAME_PAD, renderFrame } from "./frame.js";
import { renderHeader } from "./header.js";
import { handPath, roundedPath } from "./line.js";
import { boxRecipe, zoneRecipe } from "./looks.js";
import { renderLightOverlay, renderWall } from "./material.js";
import { renderDiamond, renderNodeBox } from "./node.js";
import { renderSkyline, roomIn, skylineHeight } from "./skyline.js";

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} p
 * @param {import("../types.d.ts").Picture} picture
 * @returns {string}
 */
export function renderUserDiagram(r, p, { plan, title, ratio = plan.ratio, marksItems = false }) {
  const alt = plan.alt || {};
  const sw = Number(r.strokeWeight) || 1.1;
  const rxSmall = Math.min(r.nodeRadius, 2);
  const pad = FRAME_PAD[r.frame] || 0;
  const titleBlock = r.frame === "coordinates" && title ? 26 : 0;
  const { side, below } = roomIn(r.frame);
  const footWith = (width) => titleBlock + skylineHeight(r, width - side * 2);
  const heightWith = (heading) => Math.ceil(heading.height + pad * 2 + footWith(W) + Math.max(plan.height, 240 - pad * 2));
  let W = Math.max(plan.width + pad * 2, plan.page || 640);
  let head = renderHeader(r, W, title || "");
  if (ratio && W < heightWith(head) * ratio) {
    do {
      W = Math.round(heightWith(head) * ratio);
      head = renderHeader(r, W, title || "");
    } while (W < Math.floor(heightWith(head) * ratio));
  }
  const top = head.height;
  const H = Math.max(heightWith(head), ratio ? Math.round(W / ratio) : 0);
  const foot = footWith(W);
  const dx = (W - plan.width) / 2;
  const dy = top + (H - foot - top - plan.height) / 2;
  const tone = { thick: ["accent", r.accentColor, sw + 0.3], dashed: ["", r.mutedColor, Math.max(0.95, sw - 0.1)], solid: ["link", r.linkColor, sw] };
  const endMarks = new Map();
  const markOf = (kind, end) => {
    const [name, color] = tone[kind];
    const id = `${p}-${end === "arrow" ? "arrow" : `end-${end}`}${name ? `-${name}` : ""}`;
    if (end !== "arrow") {
      const draw = {
        x: [6, `<path d="M2 2 8 8M8 2 2 8" fill="none" stroke="${color}" stroke-width="1.4"/>`],
        o: [8, `<circle cx="5" cy="5" r="3" fill="${r.wallColor}" stroke="${color}" stroke-width="1.2"/>`],
        open: [8.4, `<path d="M2 1.5 8.5 5 2 8.5" fill="none" stroke="${color}" stroke-width="1.3"/>`],
      }[end];
      endMarks.set(id, `<marker id="${id}" markerWidth="10" markerHeight="10" refX="${draw[0]}" refY="5" orient="auto-start-reverse">${draw[1]}</marker>`);
    }
    return `url(#${id})`;
  };
  const routes = routeColours(r, plan.edges || []);
  const colourOf = (e) => routes.get(e) || tone[e.kind][1];
  const scale = plan.kind === "sequence" ? 0.65 : 1;
  const drawLink = (e) => {
    if (!isFineLine(r)) return renderConnector(r, { ...e, color: colourOf(e), scale });
    const [, color, width] = tone[e.kind];
    return `<path d="${r.nodeStyle === "sketchy" ? handPath(e.points) : roundedPath(e.points, 8)}" fill="none" stroke="${color}" stroke-width="${+width.toFixed(2)}"` +
      `${e.kind === "dashed" ? ' stroke-dasharray="4,3"' : ""}${e.head ? ` marker-end="${markOf(e.kind, e.head)}"` : ""}${e.tail ? ` marker-start="${markOf(e.kind, e.tail)}"` : ""}/>`;
  };
  const looks = plan.looks || {};
  const lookOf = (id) => (id !== undefined && Object.hasOwn(looks, id) ? looks[id] : undefined);
  const kindOf = (n) => (n.shape === "diamond" ? (n.role === "core" ? "hero" : "primary") : KIND_OF_ROLE[n.role]);
  const drawNode = (n) => {
    const look = lookOf(n.id);
    const { recipe: rn, paint } = look ? boxRecipe(r, look) : { recipe: r, paint: undefined };
    if (n.shape === "diamond") return renderDiamond(rn, p, n.x + n.w / 2, n.y + n.h / 2, n.w / 2, n.h / 2, "", n.role === "core", { ...n, paint });
    if (n.shape === "bar") return `<rect data-layer="nodes" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rxSmall}" fill="${r.inkColor}"/>`;
    const rxOverride = n.shape === "pill" ? n.h / 2 : n.shape === "round" ? Math.max(r.nodeRadius, 8) : undefined;
    return renderNodeBox(rn, p, { ...n, kind: KIND_OF_ROLE[n.role], rxOverride, paint });
  };
  const zones = (plan.kind === "sequence" ? [] : plan.clusters).map((c, i) => (lookOf(c.id) ? { r: zoneRecipe(r, lookOf(c.id)), p: `${p}-z${i}` } : { r, p }));
  const boxes = (plan.nodes || []).map((n) => lookOf(n.id)).filter(Boolean).map((look) => boxRecipe(r, look).recipe);
  const ownDefs = [
    ...zones.filter((zone) => zone.p !== p).map((zone) => glassDefs(zone.r, zone.p)),
    r.nodeStyle !== "sketchy" && boxes.some((one) => one.nodeStyle === "sketchy") ? hatchDef(r, p) : "",
    ...WOODEN.filter((kind) => !woodsOf(r).includes(kind) && boxes.some((one) => woodsOf(one).includes(kind))).map((kind) => woodDef(r, p, kind)),
    ownFaceDefs((plan.nodes || []).filter((n) => lookOf(n.id)).map((n) => ({ ...boxRecipe(r, lookOf(n.id)), kind: kindOf(n) })).map(({ recipe, paint, kind }) => ({ r: recipe, kind, paint })), r, p),
  ].join("");
  const stops = (links) => renderStops(r, links, scale);
  const decorations = decorationsOn(r, plan);
  const [behind, inFront] = [true, false].map((side) => decorations.filter((one) => Boolean(one.isBehind) === side).map((one) => one.svg).join(""));
  const body = plan.kind === "sequence" ? sequenceBody(r, p, plan, { tone, drawLink, drawNode, stops, behind }) : flowBody(r, p, plan, { colourOf, drawLink, drawNode, stops, behind, zones, marksItems });

  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title"${alt.desc ? ` aria-describedby="${p}-desc"` : ""}>
        <title id="${p}-title">${escapeHtml(title || alt.title || "Diagram")}</title>${alt.desc ? `
        <desc id="${p}-desc">${escapeHtml(alt.desc)}</desc>` : ""}
        ${buildDefs(r, p)}${endMarks.size ? `<defs>${[...endMarks.values()].join("")}</defs>` : ""}${ownDefs ? `<defs>${ownDefs}</defs>` : ""}
        ${renderWall(r, p)}${renderSkyline(r, p, { x: side, bottom: H - below - titleBlock, width: W - side * 2 })}
        ${renderFrame(r, W, H, top, title)}
        ${head.svg ? `<g data-layer="heading">${head.svg}</g>` : ""}
        <g transform="translate(${dx} ${dy})">
        ${body}${inFront}
        </g>
        ${r.lightMode !== "none" ? `<g transform="scale(${+(W / 960).toFixed(4)} ${+(H / 600).toFixed(4)})">${renderLightOverlay(r, p)}</g>` : ""}
      </svg>`;
}

