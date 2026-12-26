import { SOLID_FACES, adjustForContrast, blendHex, contrastRatio, isDarkHex, onSolid, solidFace } from "../draw/colour.js";

export function evaluateRecipeContrast(r) {
  const glassBlend = r.glassType === "none" ? r.wallColor : blendHex(r.wallColor, r.glassColor, r.glassOpacity * 0.85);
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
  return { ok: worstRatio >= 4.5, minRatio: worstRatio, worst, checks };
}

export function autoFixContrast(recipe) {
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
  const glassBlend = r.glassType === "none" ? r.wallColor : blendHex(r.wallColor, r.glassColor, r.glassOpacity * 0.85);
  r.mutedColor = adjustForContrast(r.mutedColor, r.wallColor, 4.7);
  r.mutedColor = adjustForContrast(r.mutedColor, glassBlend, 4.7);
  for (const field of Object.values(SOLID_FACES[r.nodeStyle] || {})) {
    const { sub } = onSolid(r[field]);
    if (contrastRatio(sub, r[field]) < 4.5) r[field] = adjustForContrast(r[field], sub, 4.7);
  }
  if (!solidFace(r, "hero")) {
    if (contrastRatio(r.inkColor, r.nodeHeroFill) < 6.0) {
      r.nodeHeroFill = darkWall ? blendHex(r.wallColor, r.accentColor, 0.14) : blendHex(r.nodeSurface, r.accentColor, 0.08);
    }
  }
  return r;
}
