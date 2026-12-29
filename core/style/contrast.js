import { SOLID_FACES, solidFace } from "../draw/box-look.js";
import { adjustForContrast, blendHex, contrastRatio, fillStyleOf, isDarkHex, onSolid } from "../draw/colour.js";

const ENOUGH = 4.5;
const glassOver = (r) => (r.glassType === "none" ? r.wallColor : blendHex(r.wallColor, r.glassColor, r.glassOpacity * 0.85));

export function evaluateRecipeContrast(r) {
  const glassBlend = glassOver(r);
  const heroSolid = solidFace(r, "hero");

  const checks = [
    { label: "節點主字", fg: r.inkColor, bg: r.nodeSurface },
    { label: "副標文字", fg: r.mutedColor, bg: r.nodeSurface },
    { label: "焦點節點", fg: heroSolid ? onSolid(heroSolid).sub : r.inkColor, bg: heroSolid || r.nodeHeroFill },
    ...["input", "sandbox"].map((kind) => solidFace(r, kind)).filter(Boolean).map((bg) => ({ label: "色塊節點", fg: onSolid(bg).sub, bg })),
    { label: "牆面標籤", fg: r.mutedColor, bg: r.wallColor },
    { label: "玻璃內標籤", fg: r.mutedColor, bg: glassBlend },
  ];
  let worst = checks[0];
  let worstRatio = contrastRatio(worst.fg, worst.bg);
  for (const c of checks) {
    const cr = contrastRatio(c.fg, c.bg);
    c.ratio = cr;
    if (cr < worstRatio) {
      worstRatio = cr;
      worst = c;
    }
  }
  return { ok: worstRatio >= ENOUGH, minRatio: worstRatio, worst, checks };
}

function readableOnAll(color, grounds) {
  const isRead = (made, ratio) => grounds.every((ground) => contrastRatio(made, ground) >= ratio);
  for (let step = 0; step <= 20; step++) {
    const made = ["#141517", "#f4f3ef"].map((end) => blendHex(color, end, step / 20)).find((c) => isRead(c, 4.7));
    if (made) return made;
  }
  return ["#141517", "#f4f3ef", "#000000", "#ffffff"].find((c) => isRead(c, ENOUGH));
}

function matchBoxesToWall(r) {
  const isLight = contrastRatio("#ffffff", r.wallColor) < contrastRatio("#000000", r.wallColor);
  const ink = isLight ? "#141517" : "#f4f3ef";
  const surfaces = isLight ? ["#faf9f5"] : [blendHex(r.wallColor, "#ffffff", 0.06), blendHex(r.wallColor, "#000000", 0.16), blendHex(r.wallColor, "#000000", 0.4)];
  r.nodeSurface = surfaces.find((surface) => contrastRatio(ink, surface) >= 6);
  r.nodeSecondary = blendHex(r.nodeSurface, "#000000", isLight ? 0.04 : 0.16);
}

function settle(r, wanted) {
  if (!readableOnAll(wanted, [r.nodeSurface, r.wallColor])) matchBoxesToWall(r);
  const muted = () => readableOnAll(wanted, [r.nodeSurface, r.wallColor, glassOver(r)]);
  while (!muted() && r.glassOpacity > 0.08) r.glassOpacity = Math.max(0.08, Number((r.glassOpacity - 0.04).toFixed(2)));
  if (!muted()) r.glassColor = r.wallColor;
  r.mutedColor = muted();
  r.inkColor = adjustForContrast(r.inkColor, r.nodeSurface, 9.0);
  if (contrastRatio(r.inkColor, r.nodeSurface) < ENOUGH) r.inkColor = readableOnAll(r.inkColor, [r.nodeSurface]);
  for (const field of Object.values(SOLID_FACES[fillStyleOf(r)] || {})) {
    const isRead = (fill) => contrastRatio(onSolid(fill).sub, fill) >= ENOUGH;
    for (let step = 1; !isRead(r[field]); step++) r[field] = blendHex(r[field], "#141517", step / 20);
  }
  if (!solidFace(r, "hero") && contrastRatio(r.inkColor, r.nodeHeroFill) < ENOUGH) {
    r.nodeHeroFill = [0.08, 0].map((share) => blendHex(r.nodeSurface, r.accentColor, share)).find((fill) => contrastRatio(r.inkColor, fill) >= ENOUGH);
  }
  return r;
}

function adjustEach(recipe) {
  const r = { ...recipe };
  const darkWall = isDarkHex(r.wallColor);
  const darkNode = isDarkHex(r.nodeSurface);

  if (darkNode) {
    r.inkColor = adjustForContrast(r.inkColor, r.nodeSurface, 9.0);
    r.mutedColor = adjustForContrast(r.mutedColor, r.nodeSurface, 5.2);
  } else {
    r.inkColor = adjustForContrast(r.inkColor, r.nodeSurface, 9.0);
    r.mutedColor = adjustForContrast(r.mutedColor, r.nodeSurface, 5.2);
  }
  r.mutedColor = adjustForContrast(r.mutedColor, r.wallColor, 4.7);
  r.mutedColor = adjustForContrast(r.mutedColor, glassOver(r), 4.7);
  for (const field of Object.values(SOLID_FACES[fillStyleOf(r)] || {})) {
    const { sub } = onSolid(r[field]);
    if (contrastRatio(sub, r[field]) < ENOUGH) r[field] = adjustForContrast(r[field], sub, 4.7);
  }
  if (!solidFace(r, "hero")) {
    if (contrastRatio(r.inkColor, r.nodeHeroFill) < 6.0) {
      r.nodeHeroFill = darkWall ? blendHex(r.wallColor, r.accentColor, 0.14) : blendHex(r.nodeSurface, r.accentColor, 0.08);
    }
  }
  return r;
}

export function autoFixContrast(recipe) {
  const r = adjustEach(recipe);
  return evaluateRecipeContrast(r).ok ? r : settle(r, recipe.mutedColor);
}
