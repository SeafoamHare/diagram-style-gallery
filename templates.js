/* ==========================================================================
   Diagram Style Gallery — from a recipe to SVG, HTML and prompts
   Draws the three sample diagrams and the visitor's own from the five layers of a
   recipe (wall, light, glass, nodes, colours). No DOM in here.
   ========================================================================== */
(function () {
  "use strict";

  const lang = () => (window.I18N ? window.I18N.lang : "zh");
  const FONT_SANS = "'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif";
  const FONT_SERIF = "'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif";
  const FONT_MONO = "'Geist Mono', ui-monospace, monospace";
  const GOOGLE_FONTS_LINK =
    "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700" +
    "&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700" +
    "&family=Noto+Serif+TC:wght@400;600&display=swap";

  /* ---- HTML Escaping (text nodes and quoted attributes) ---- */
  function escapeHtml(value) {
    return String(value)
      .replace(/[\0-\x08\x0b\x0c\x0e-\x1f]/g, "") // not allowed in SVG files
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---- Color & WCAG Math ---- */
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function hexToRgb(hex) {
    let h = String(hex || "#000000").trim().replace(/^#/, "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    if (h.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(h)) return [28, 29, 31];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function rgbToHex(r, g, b) {
    const f = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
    return `#${f(r)}${f(g)}${f(b)}`;
  }

  function hexToRgbStr(hex) {
    const [r, g, b] = hexToRgb(hex);
    return `${r},${g},${b}`;
  }

  function blendHex(bgHex, fgHex, alpha) {
    const [br, bg, bb] = hexToRgb(bgHex);
    const [fr, fg, fb] = hexToRgb(fgHex);
    const a = clamp(Number(alpha) || 0, 0, 1);
    return rgbToHex(br * (1 - a) + fr * a, bg * (1 - a) + fg * a, bb * (1 - a) + fb * a);
  }

  function relLum(hex) {
    const [r, g, b] = hexToRgb(hex).map((c) => {
      const s = c / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(c1, c2) {
    const l1 = relLum(c1);
    const l2 = relLum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function isDarkHex(hex) {
    return relLum(hex) < 0.22;
  }

  function adjustForContrast(fgHex, bgHex, targetRatio) {
    if (contrastRatio(fgHex, bgHex) >= targetRatio) return fgHex;
    const bgDark = isDarkHex(bgHex);
    const target = bgDark ? "#f4f3ef" : "#141517";
    for (let step = 1; step <= 20; step++) {
      const cand = blendHex(fgHex, target, step / 20);
      if (contrastRatio(cand, bgHex) >= targetRatio) return cand;
    }
    return target;
  }

  // Text drawn in a line colour. Lines and boxes keep the exact colour; only the letters darken when needed.
  // The margin above 4.5 covers light beams and wood grain, which the flat `bg` does not show.
  const legible = (color, bg) => adjustForContrast(color, bg, 5.6);

  // Fully saturated faces: the role's own colour with reversed text. Null means a normal material face.
  const SOLID_FACES = {
    "solid-hero": { hero: "accentColor", input: "inkColor" },
    "color-block": { hero: "accentColor", input: "linkColor", sandbox: "trimColor" },
  };
  function solidFace(r, kind) {
    const field = (SOLID_FACES[r.nodeStyle] || {})[kind];
    return field ? r[field] : null;
  }
  function onSolid(fill) {
    return contrastRatio("#f9f8f4", fill) >= contrastRatio("#141517", fill)
      ? { title: "#f9f8f4", sub: contrastRatio("#f1eee6", fill) >= 4.5 ? "#f1eee6" : "#ffffff", tag: "#ffffff", line: "rgba(255,255,255,0.75)" }
      : { title: "#141517", sub: "#1f2124", tag: "#141517", line: "rgba(20,21,23,0.6)" };
  }

  function evaluateRecipeContrast(r) {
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

  function autoFixContrast(recipe) {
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
    // Also ensure muted/accent/link pass against wallColor & blended glass
    const glassBlend = r.glassType === "none" ? r.wallColor : blendHex(r.wallColor, r.glassColor, r.glassOpacity * 0.85);
    r.mutedColor = adjustForContrast(r.mutedColor, r.wallColor, 4.7);
    r.mutedColor = adjustForContrast(r.mutedColor, glassBlend, 4.7);
    // A bright face that suits neither white nor black letters gives way a little, keeping its hue.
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

  /* ---- Helper: Build SVG <defs> from 5-layer recipe ---- */
  function buildDefs(r, idPrefix) {
    const darkWall = isDarkHex(r.wallColor);
    const ti = clamp(Number(r.wallIntensity) || 0.12, 0.02, 0.35);
    const lineCol = darkWall ? `rgba(255,255,255,${(ti * 0.55).toFixed(3)})` : `rgba(24,26,28,${(ti * 0.72).toFixed(3)})`;
    const holeCol = darkWall ? `rgba(0,0,0,${Math.min(0.68, ti * 3.8).toFixed(3)})` : `rgba(24,26,28,${(ti * 1.05).toFixed(3)})`;
    const rimCol = darkWall ? `rgba(255,255,255,${(ti * 0.9).toFixed(3)})` : `rgba(255,255,255,${Math.min(0.55, ti * 2.8).toFixed(3)})`;
    const gRgb = hexToRgbStr(r.glassColor);
    const gOp = clamp(Number(r.glassOpacity) || 0.5, 0.08, 0.92);
    const lOp = clamp(Number(r.lightOpacity) || 0.25, 0.04, 0.55);
    const shOp = clamp(Number(r.shadowStrength) || 0.13, 0.04, 0.45);
    const accRgb = hexToRgbStr(r.accentColor);
    const [ar, ag, ab] = hexToRgb(r.accentColor);

    const p = idPrefix;
    const defs = [];

    // Arrow markers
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

    // 1) Wall Textures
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

    // 2) Light Gradients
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

    // 3) Shadow / Sketchy / Riso Filters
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
    if (r.nodeStyle === "sketchy") {
      defs.push(`
          <pattern id="${p}-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-48)">
            <line x1="0" y1="3.5" x2="7" y2="3.5" stroke="${r.accentColor}" stroke-width="1.1" stroke-opacity="0.3"/>
          </pattern>`);
    }

    // 4) Glass Patterns & Gradients
    if (r.glassType === "fluted") {
      defs.push(`
          <pattern id="${p}-glass-fill" width="7" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="7" height="40" fill="rgba(${gRgb},${gOp.toFixed(3)})"/>
            <rect x="0" y="0" width="2.2" height="40" fill="rgba(255,255,255,${Math.min(0.65, gOp * 0.85).toFixed(3)})"/>
            <line x1="6.5" y1="0" x2="6.5" y2="40" stroke="rgba(34,42,46,0.14)" stroke-width="0.7"/>
          </pattern>`);
    } else if (r.glassType === "bronze" || r.glassType === "smoked") {
      defs.push(`
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${(gOp * 0.72).toFixed(3)})"/>
            <stop offset="55%" stop-color="rgba(${gRgb},${(gOp * 0.50).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.78).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="110" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect x="0" y="0" width="20" height="110" fill="rgba(255,248,236,0.11)"/>
            <rect x="28" y="0" width="5" height="110" fill="rgba(255,248,236,0.06)"/>
          </pattern>`);
    } else if (r.glassType === "frosted") {
      defs.push(`
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${Math.min(0.88, gOp * 1.15).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.85).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="0.55" fill="rgba(255,255,255,0.52)"/>
            <circle cx="9" cy="8" r="0.5" fill="rgba(40,44,48,0.05)"/>
          </pattern>`);
    } else if (r.glassType === "clear") {
      defs.push(`
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${(gOp * 0.55).toFixed(3)})"/>
            <stop offset="50%" stop-color="rgba(${gRgb},${(gOp * 0.22).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.48).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect x="0" y="0" width="14" height="150" fill="rgba(255,255,255,0.22)"/>
            <rect x="20" y="0" width="3" height="150" fill="rgba(255,255,255,0.14)"/>
          </pattern>`);
    }

    // 5) Woodgrain pattern for Hinoki wood-core mode
    if (r.nodeStyle === "wood-core") {
      defs.push(`
          <pattern id="${p}-wood-grain" width="24" height="60" patternUnits="userSpaceOnUse">
            <rect width="24" height="60" fill="${r.nodeHeroFill}"/>
            <line x1="5" y1="0" x2="5" y2="60" stroke="rgba(${accRgb},0.08)" stroke-width="0.9"/>
            <line x1="14" y1="0" x2="14" y2="60" stroke="rgba(${accRgb},0.06)" stroke-width="0.7"/>
            <line x1="20" y1="0" x2="20" y2="60" stroke="rgba(${accRgb},0.09)" stroke-width="0.9"/>
          </pattern>`);
    }

    return `<defs>${defs.join("")}\n        </defs>`;
  }

  function renderWall(r, p) {
    return `<rect width="100%" height="100%" fill="${r.wallColor}" data-layer="wall" style="cursor:pointer"/>
        ${r.wallTexture !== "none" ? `<rect width="100%" height="100%" fill="url(#${p}-wall-tex)" data-layer="wall" style="cursor:pointer"/>` : ""}`;
  }

  /* ---- Helper: Render Glass Partition Pane ---- */
  function renderGlassPane(r, p, x, y, w, h) {
    const rx = r.nodeRadius > 0 ? Math.min(r.nodeRadius, 4) : 0;
    const darkWall = isDarkHex(r.wallColor);
    const hit = `data-layer="glass" style="cursor:pointer"`;
    if (r.glassType === "none") {
      const fill = darkWall ? "rgba(255,255,255,0.03)" : "rgba(26,28,32,0.025)";
      const heavy = r.nodeStyle === "color-block";
      const stroke = heavy ? r.inkColor : darkWall ? "rgba(255,255,255,0.14)" : "rgba(26,28,32,0.14)";
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${heavy ? r.strokeWeight : 0.9}" ${hit}/>`;
    }
    const borderRgb = hexToRgbStr(r.glassBorderColor);
    const stroke = `rgba(${borderRgb},0.42)`;
    const topHi = darkWall ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.85)";
    const hasSheen = r.glassType !== "fluted";
    const parts = [];
    if (hasSheen) {
      parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-fill)" ${hit}/>`);
      parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-sheen)" stroke="${stroke}" stroke-width="1" ${hit}/>`);
    } else {
      parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-fill)" stroke="${stroke}" stroke-width="1" ${hit}/>`);
    }
    parts.push(`<line x1="${x + 1}" y1="${y + 1}" x2="${x + w - 1}" y2="${y + 1}" stroke="${topHi}" stroke-width="1.1"/>`);
    parts.push(`<line x1="${x + 1}" y1="${y + 1}" x2="${x + 1}" y2="${y + h - 1}" stroke="${topHi}" stroke-width="0.7"/>`);

    if (r.glassHardware === "rail") {
      parts.push(`<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${r.glassBorderColor}" stroke-width="2"/>`);
      parts.push(`<line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="${r.glassBorderColor}" stroke-width="2"/>`);
    } else if (r.glassHardware === "pins") {
      const pyTop = h <= 20 ? y + h / 2 : y + 7;
      const pyBot = h <= 20 ? null : y + h - 7;
      const pts = pyBot ? [[x + 7, pyTop], [x + w - 7, pyTop], [x + 7, pyBot], [x + w - 7, pyBot]] : [[x + 7, pyTop], [x + w - 7, pyTop]];
      for (const [cx, cy] of pts) {
        parts.push(`<circle cx="${cx}" cy="${cy}" r="2.2" fill="#edf4f4" stroke="${r.glassBorderColor}" stroke-width="0.9"/>`);
      }
    }
    return parts.join("\n        ");
  }

  /* ---- Helper: Centered multi-line title + subtitle (user text, so always escaped) ---- */
  function renderTextBlock({ x, y, w, h, titleLines, subLines }, titleFill, subFill, bodyFont) {
    const { FONT, LINE } = window.FlowLayout;
    const cx = x + w / 2;
    let top = y + (h - titleLines.length * LINE.title - subLines.length * LINE.sub) / 2;
    const out = [];
    for (const line of titleLines) {
      out.push(`<text x="${cx}" y="${+(top + LINE.title * 0.72).toFixed(1)}" fill="${titleFill}" font-size="${FONT.title}" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${escapeHtml(line)}</text>`);
      top += LINE.title;
    }
    for (const line of subLines) {
      out.push(`<text x="${cx}" y="${+(top + LINE.sub * 0.76).toFixed(1)}" fill="${subFill}" font-size="${FONT.sub}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(line)}</text>`);
      top += LINE.sub;
    }
    return out.join("");
  }

  /* ---- Helper: lines drawn by hand ----
     Every stroke is drawn twice, slightly bent and slightly off, always the same way for the same place. */
  function handLine(points, closed, seed) {
    let n = Math.abs(Math.round(seed)) % 2147483646 + 1;
    const off = (size) => { n = (n * 48271) % 2147483647; return +(((n / 2147483647) * 2 - 1) * size).toFixed(2); };
    const pts = closed ? [...points, points[0]] : points;
    const f = (v) => +v.toFixed(1);
    const strokes = [];
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 1; i < pts.length; i++) {
        const [[x1, y1], [x2, y2]] = [pts[i - 1], pts[i]];
        const len = Math.hypot(x2 - x1, y2 - y1);
        if (len < 1) continue;
        const bend = Math.min(3.2, len / 26);
        const slip = Math.min(1.6, len / 30);
        const at = (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
        const [[ax, ay], [bx, by]] = [at(0.33), at(0.68)];
        strokes.push(`M${f(x1 + off(slip))} ${f(y1 + off(slip))}C${f(ax + off(bend))} ${f(ay + off(bend))} ${f(bx + off(bend))} ${f(by + off(bend))} ${f(x2 + off(slip))} ${f(y2 + off(slip))}`);
      }
    }
    return strokes.join("");
  }

  // The outline of a box by hand: straight strokes for corners, one loop around twice for round shapes.
  function handOutline({ x, y, w, h, shape }, rx, ry, hx) {
    const seed = x * 7 + y * 13;
    if (shape === "hex") return handLine([[x + hx, y], [x + w - hx, y], [x + w, y + h / 2], [x + w - hx, y + h], [x + hx, y + h], [x, y + h / 2]], true, seed);
    const cy = shape === "store" ? ry : Math.min(rx, h / 2);
    if (cy < 6) return handLine([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, seed);
    const cx = shape === "store" ? w / 2 : cy;
    const f = (v) => +v.toFixed(1);
    const loop = (k) => {
      const [l, t, rr, b] = [x - 1.2 * k, y + 0.9 * k, x + w + 1.4 * k, y + h - 1.1 * k];
      const bend = 1.6 * k;
      return `M${f(l + cx)} ${f(t)}Q${f((l + rr) / 2)} ${f(t - bend)} ${f(rr - cx)} ${f(t + bend / 2)}`
        + `A${f(cx + k)} ${f(cy)} 0 0 1 ${f(rr)} ${f(t + cy)}L${f(rr - bend / 2)} ${f(b - cy)}A${f(cx)} ${f(cy + k)} 0 0 1 ${f(rr - cx)} ${f(b)}`
        + `Q${f((l + rr) / 2)} ${f(b + bend)} ${f(l + cx)} ${f(b - bend / 2)}A${f(cx - k)} ${f(cy)} 0 0 1 ${f(l)} ${f(b - cy)}L${f(l + bend / 2)} ${f(t + cy)}`
        + `A${f(cx)} ${f(cy - k)} 0 0 1 ${f(l + cx + 7 * k)} ${f(t - 0.8 * k)}`;
    };
    return loop(0.5) + loop(-0.9);
  }

  // Lets the page tell which of the visitor's own boxes was clicked. Exports drop it.
  const nodeRef = (n) => (n && n.id !== undefined ? ` data-node="${escapeHtml(n.id)}"` : "");

  /* ---- Helper: Render Furniture / Gallery Node Box ---- */
  function renderNodeBox(r, p, opts) {
    // opts: { x, y, w, h, kind: 'primary'|'hero'|'input'|'ext'|'opt'|'sandbox'|'store', shape?, rxOverride?, tag?, title, sub? }
    const { x, y, w, h, kind, tag, title, sub } = opts;
    const rx = opts.rxOverride !== undefined ? opts.rxOverride : r.nodeRadius;
    const inkRgb = hexToRgbStr(r.inkColor);
    const accRgb = hexToRgbStr(r.accentColor);
    const fxAttr = r.shadowMode !== "none" ? ` filter="url(#${p}-node-fx)"` : "";
    const byHand = r.nodeStyle === "sketchy";
    const sw = r.strokeWeight >= 1.6 ? 1.5 : 1.05;
    const heroSw = Math.max(1.2, sw + 0.25);

    const isHero = kind === "hero";
    const solid = solidFace(r, kind);
    const isDashed = kind === "opt" || kind === "sandbox";

    // Compute material face fill
    let fill = r.nodeSurface;
    let stroke = r.inkColor;
    let dash = "";
    let strokeW = sw;

    if (kind === "hero") {
      fill = r.nodeStyle === "wood-core" ? `url(#${p}-wood-grain)` : r.nodeHeroFill;
      stroke = r.accentColor;
      strokeW = heroSw;
    } else if (kind === "sandbox") {
      fill = blendHex(r.nodeSurface, r.accentColor, isDarkHex(r.nodeSurface) ? 0.12 : 0.06);
      stroke = `rgba(${accRgb},0.62)`;
      dash = ' stroke-dasharray="4,4"';
      strokeW = Math.max(1.1, sw);
    } else if (kind === "input") {
      fill = r.nodeSecondary;
      stroke = r.mutedColor;
    } else if (kind === "ext") {
      fill = blendHex(r.nodeSurface, r.nodeSecondary, 0.55);
      stroke = `rgba(${inkRgb},0.42)`;
    } else if (kind === "opt") {
      fill = r.nodeSecondary;
      stroke = `rgba(${inkRgb},0.36)`;
      dash = ' stroke-dasharray="4,3"';
    } else if (kind === "store") {
      fill = blendHex(r.nodeSecondary, r.wallColor, 0.28);
      stroke = r.mutedColor;
    }
    if (solid) fill = solid;
    if (solid || r.nodeStyle === "color-block") stroke = r.inkColor;
    if (r.nodeStyle === "color-block") strokeW = Math.max(sw, r.strokeWeight);

    // Text colors
    const rev = solid && onSolid(solid);
    const accented = kind === "hero" || kind === "sandbox";
    const titleFill = rev ? rev.title : r.inkColor;
    const subFill = rev ? rev.sub : r.mutedColor;
    const tagFill = rev ? rev.tag : accented ? legible(r.accentColor, /^#/.test(fill) ? fill : r.nodeHeroFill) : r.mutedColor;
    const tagStroke = rev ? rev.line : accented ? `rgba(${accRgb},0.50)` : `rgba(${inkRgb},0.28)`;

    // Decorative trim depending on nodeStyle
    let trim = "";
    const isPill = rx >= 16;
    const { CYL_RY: ry, HEX_INSET: hx } = window.FlowLayout || {};
    let outline = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"`;
    let lid = "";
    if (opts.shape === "store") {
      outline = `<path d="M${x} ${y + ry}A${w / 2} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${w / 2} ${ry} 0 0 1 ${x} ${y + h - ry}Z"`;
      lid = `<path d="M${x} ${y + ry}A${w / 2} ${ry} 0 0 0 ${x + w} ${y + ry}" fill="none" stroke="${stroke}" stroke-width="${strokeW}"${dash}/>`;
    } else if (opts.shape === "hex") {
      outline = `<polygon points="${x + hx},${y} ${x + w - hx},${y} ${x + w},${y + h / 2} ${x + w - hx},${y + h} ${x + hx},${y + h} ${x},${y + h / 2}"`;
    } else if (!isPill && !isDashed) {
      if (r.nodeStyle === "gallery") {
        if (isHero) {
          const matCol = `rgba(${accRgb},0.28)`;
          trim =
            `<line x1="${x + 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + 4}" stroke="${matCol}" stroke-width="0.7"/>` +
            `<line x1="${x + 4}" y1="${y + h - 4}" x2="${x + w - 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
            `<line x1="${x + 4}" y1="${y + 4}" x2="${x + 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
            `<line x1="${x + w - 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
            `<line x1="${x + 1}" y1="${y + h - 1.2}" x2="${x + w - 1}" y2="${y + h - 1.2}" stroke="${r.accentColor}" stroke-width="2"/>`;
        } else {
          trim =
            `<line x1="${x + 1}" y1="${y + 1}" x2="${x + w - 1}" y2="${y + 1}" stroke="rgba(255,255,255,${isDarkHex(r.nodeSurface) ? "0.14" : "0.82"})" stroke-width="0.8"/>` +
            `<line x1="${x + 1}" y1="${y + h - 1.2}" x2="${x + w - 1}" y2="${y + h - 1.2}" stroke="${r.trimColor}" stroke-width="1.8"/>`;
        }
      } else if (r.nodeStyle === "shelf") {
        const shelfCol = isHero ? r.accentColor : r.trimColor;
        trim = `<line x1="${x + 1}" y1="${y + h - 1.4}" x2="${x + w - 1}" y2="${y + h - 1.4}" stroke="${shelfCol}" stroke-width="2.4"/>`;
      } else if (r.nodeStyle === "stripe" || r.nodeStyle === "wood-core") {
        if (isHero || kind === "primary" || kind === "input") {
          const barCol = isHero ? r.accentColor : (kind === "input" ? r.linkColor : r.trimColor);
          trim = `<line x1="${x + 2.5}" y1="${y + 1}" x2="${x + 2.5}" y2="${y + h - 1}" stroke="${barCol}" stroke-width="4.5"/>`;
        }
      }
    }

    const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
    const cx = x + w / 2;
    let textMarkup = "";
    if (opts.titleLines) {
      textMarkup = renderTextBlock(lid ? { ...opts, y: y + ry } : opts, titleFill, subFill, bodyFont);
    } else if (tag) {
      const tagW = Math.max(28, tag.length * 5.6 + 10);
      const tagY = h <= 56 ? y + 4 : y + 8;
      textMarkup += `<rect x="${x + 8}" y="${tagY}" width="${tagW}" height="12" rx="${Math.min(rx, 2)}" fill="transparent" stroke="${tagStroke}" stroke-width="0.8"/>`;
      textMarkup += `<text x="${x + 8 + tagW / 2}" y="${tagY + 9}" fill="${tagFill}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.08em">${tag}</text>`;
    }

    if (opts.titleLines) {
      // Already drawn above.
    } else if (sub) {
      const titleY = tag ? (h >= 90 ? y + 48 : h <= 56 ? y + 32 : y + 40) : (y + h / 2 - 2);
      const subY = titleY + (h >= 90 ? 20 : h <= 56 ? 14 : 16);
      textMarkup += `<text x="${cx}" y="${titleY}" fill="${titleFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${title}</text>`;
      textMarkup += `<text x="${cx}" y="${subY}" fill="${subFill}" font-size="9" font-family="${FONT_MONO}" text-anchor="middle">${sub}</text>`;
    } else {
      textMarkup += `<text x="${cx}" y="${y + h / 2 + 4}" fill="${titleFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${title}</text>`;
    }

    return `
        <g data-layer="nodes"${nodeRef(opts)} style="cursor:pointer">
          ${outline} fill="${r.wallColor}"${fxAttr}/>
          ${byHand
            ? `${outline} fill="${fill}"/>${isHero ? `${outline} fill="url(#${p}-hatch)"/>` : ""}<path d="${handOutline(opts, rx, ry, hx)}" fill="none" stroke="${stroke}" stroke-width="${strokeW}" stroke-linecap="round"${dash}/>`
            : `${outline} fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"${dash}/>`}
          ${lid}${trim}
          ${textMarkup}
        </g>`;
  }

  /* ---- Helper: Render Diamond Decision Node ---- */
  function renderDiamond(r, p, cx, cy, rxHalf, ryHalf, label, isHero, block) {
    const pts = `${cx},${cy - ryHalf} ${cx + rxHalf},${cy} ${cx},${cy + ryHalf} ${cx - rxHalf},${cy}`;
    const fxAttr = r.shadowMode !== "none" ? ` filter="url(#${p}-node-fx)"` : "";
    const solid = solidFace(r, isHero || r.nodeStyle === "solid-hero" ? "hero" : "sandbox"); // decisions take the third block colour
    const fill = solid || isHero
      ? solid || (r.nodeStyle === "wood-core" ? `url(#${p}-wood-grain)` : r.nodeHeroFill)
      : r.nodeSurface;
    const stroke = isHero && !solid ? r.accentColor : r.inkColor;
    const txtFill = solid ? onSolid(solid).title : r.inkColor;
    const sw = isHero ? Math.max(1.2, r.strokeWeight + 0.15) : Math.max(1, r.strokeWeight);
    const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

    return `
        <g data-layer="nodes"${nodeRef(block)} style="cursor:pointer">
          <polygon points="${pts}" fill="${r.wallColor}"${fxAttr}/>
          ${r.nodeStyle === "sketchy"
            ? `<polygon points="${pts}" fill="${fill}"/>${isHero ? `<polygon points="${pts}" fill="url(#${p}-hatch)"/>` : ""}<path d="${handLine([[cx, cy - ryHalf], [cx + rxHalf, cy], [cx, cy + ryHalf], [cx - rxHalf, cy]], true, cx * 7 + cy * 13)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`
            : `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`}
          ${block
            ? renderTextBlock(block, txtFill, solid ? txtFill : r.mutedColor, bodyFont)
            : `<text x="${cx}" y="${cy + 4}" fill="${txtFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${label}</text>`}
        </g>`;
  }

  /* ---- Helper: Light Beam Final Overlay ---- */
  function renderLightOverlay(r, p) {
    if (r.lightMode === "none") return "";
    if (r.lightMode === "skylight") {
      return `<polygon points="0,0 440,0 160,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>`;
    }
    if (r.lightMode === "dual-beam") {
      return (
        `<polygon points="0,0 380,0 120,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>\n` +
        `        <polygon points="440,0 600,0 340,600 180,600" fill="url(#${p}-beam-2)" style="pointer-events:none"/>`
      );
    }
    if (r.lightMode === "gallery-cone") {
      return `<polygon points="100,0 540,0 300,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>`;
    }
    return "";
  }

  /* ---- Helper: Mask color inside glass vs raw wall ---- */
  function getGlassMaskColor(r) {
    if (r.glassType === "none") return r.wallColor;
    const factor = r.glassType === "clear" ? 0.38 : r.glassType === "bronze" || r.glassType === "smoked" ? 0.62 : 0.80;
    return blendHex(r.wallColor, r.glassColor, clamp(r.glassOpacity * factor, 0.1, 0.9));
  }

  /* ========================================================================
     1) ARCHITECTURE DIAGRAM
     ======================================================================== */
  function renderArchitecture(r, p) {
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

  /* ========================================================================
     2) FLOWCHART DIAGRAM
     ======================================================================== */
  function renderFlowchart(r, p) {
    const sw = Number(r.strokeWeight) || 1.1;
    const swAcc = +(sw + 0.3).toFixed(2);
    const swDash = Math.max(0.95, +(sw - 0.1).toFixed(2));
    const inkRgb = hexToRgbStr(r.inkColor);
    const rxSmall = Math.min(r.nodeRadius, 2);
    const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

    const bgWall = `
        ${renderWall(r, p)}
        ${r.glassType !== "none" ? renderGlassPane(r, p, 40, 10, 880, 14) : ""}`;

    const connectors = `
        <g data-layer="connectors" style="cursor:pointer">
          <line x1="480" y1="84" x2="480" y2="116" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <line x1="480" y1="168" x2="480" y2="204" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <line x1="384" y1="240" x2="288" y2="240" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
          <line x1="480" y1="276" x2="480" y2="316" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <line x1="384" y1="352" x2="288" y2="352" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <line x1="480" y1="388" x2="480" y2="432" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
          <line x1="576" y1="352" x2="672" y2="352" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <path d="M 764,388 V 452 Q 764,460 756,460 H 580" fill="none" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
          <line x1="764" y1="316" x2="764" y2="264" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
          <path d="M 764,216 V 148 Q 764,140 756,140 H 580" fill="none" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
          <path d="M 104,352 H 76 Q 68,352 68,344 V 160 Q 68,152 76,152 H 380" fill="none" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
          <path d="M 380,460 H 52 Q 44,460 44,452 V 140 Q 44,132 52,132 H 380" fill="none" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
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
    const extSwatch = blendHex(r.nodeSurface, r.nodeSecondary, 0.55);

    const legend = `
        <line x1="40" y1="524" x2="920" y2="524" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="540" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND · SHAPE CARRIES TYPE</text>
        <rect x="40" y="556" width="24" height="12" rx="6" fill="${extSwatch}" stroke="rgba(${inkRgb},0.42)" stroke-width="1"/>
        <text x="72" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">起點／終點</text>
        <rect x="160" y="556" width="24" height="12" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="192" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">執行步驟</text>
        <polygon points="272,562 284,556 296,562 284,568" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="304" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">條件判斷</text>
        <rect x="384" y="556" width="16" height="12" rx="${rxSmall}" fill="${heroSwatch}" stroke="${r.accentColor}" stroke-width="1"/>
        <text x="408" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">焦點節點</text>
        <line x1="488" y1="562" x2="516" y2="562" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
        <text x="524" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">放行／完成路徑</text>
        <line x1="636" y1="562" x2="664" y2="562" stroke="${r.mutedColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow)"/>
        <text x="672" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">一般分支</text>
        <line x1="748" y1="562" x2="776" y2="562" stroke="${r.mutedColor}" stroke-width="${swDash}" stroke-dasharray="4,3" marker-end="url(#${p}-arrow)"/>
        <text x="784" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">回到下一輪 LLM</text>`;

    return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">Agent Turn 執行與工具權限判定流程</title>
        <desc id="${p}-desc">流程圖展示單一 Agent Turn 如何壓縮、呼叫 LLM、依 Policy 規則放行或詢問使用者核准，並循環回寫直到輸出最終回覆。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${connectors}
        ${labels}
        ${nodes}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
  }

  /* ========================================================================
     3) SEQUENCE DIAGRAM
     ======================================================================== */
  function renderSequence(r, p) {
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
      const dAttr = dash ? ' stroke-dasharray="5,4"' : "";
      return (
        `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${col}" stroke-width="${wLine}"${dAttr} marker-end="url(#${p}-${marker})"/>` +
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
        <line x1="156" y1="576" x2="184" y2="576" stroke="${r.linkColor}" stroke-width="${sw}" marker-end="url(#${p}-arrow-link)"/>
        <text x="192" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">同步呼叫</text>
        <line x1="272" y1="576" x2="300" y2="576" stroke="${r.accentColor}" stroke-width="${swAcc}" marker-end="url(#${p}-arrow-accent)"/>
        <text x="308" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">沙箱隔離執行</text>
        <line x1="412" y1="576" x2="440" y2="576" stroke="${r.mutedColor}" stroke-width="${sw}" stroke-dasharray="5,4" marker-end="url(#${p}-arrow)"/>
        <text x="448" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">同步回傳</text>
        <line x1="528" y1="576" x2="556" y2="576" stroke="${r.mutedColor}" stroke-width="${sw}" stroke-dasharray="5,4" marker-end="url(#${p}-arrow-open)"/>
        <text x="564" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">非同步推送</text>
        <rect x="656" y="570" width="8" height="12" fill="${actFill}" stroke="${r.mutedColor}" stroke-width="0.8"/>
        <text x="672" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">控制區間</text>
        <rect x="752" y="570" width="16" height="12" rx="${rxSmall}" fill="${sandSwatch}" stroke="rgba(${accRgb},0.6)" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="776" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">隔離沙箱</text>`;

    return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">工具核准與沙箱執行時序</title>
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

  /* ========================================================================
     4) USER DIAGRAM (laid out by flow-layout.js)
     ======================================================================== */
  function roundedPath(points, radius) {
    const pts = points.filter((q, i) => i === 0 || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.5);
    const f = (n) => +n.toFixed(1);
    let d = `M ${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i];
      if (i === pts.length - 1) { d += ` L ${f(x)},${f(y)}`; break; }
      const [px, py] = pts[i - 1];
      const [nx, ny] = pts[i + 1];
      const a = Math.hypot(x - px, y - py);
      const b = Math.hypot(nx - x, ny - y);
      const k = Math.min(radius, a / 2, b / 2);
      d += ` L ${f(x - ((x - px) / a) * k)},${f(y - ((y - py) / a) * k)} Q ${f(x)},${f(y)} ${f(x + ((nx - x) / b) * k)},${f(y + ((ny - y) / b) * k)}`;
    }
    return d;
  }

  // A connector in one go with bent runs. Both ends stay exact, so arrowheads touch their boxes.
  function handPath(points) {
    const pts = points.filter((q, i) => i === 0 || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.5);
    const f = (n) => +n.toFixed(1);
    let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
    let from = pts[0];
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i];
      const last = i === pts.length - 1;
      const [px, py] = from;
      const len = Math.hypot(x - px, y - py);
      const cut = last ? 0 : Math.min(12, len / 2, Math.hypot(pts[i + 1][0] - x, pts[i + 1][1] - y) / 2);
      const [ex, ey] = [x - ((x - px) / len) * cut, y - ((y - py) / len) * cut];
      const bend = Math.min(3, len / 28) * (Math.round(px + py * 3 + i) % 2 ? 1 : -1);
      const [nx, ny] = [-(y - py) / len, (x - px) / len];
      d += `C${f(px + (ex - px) * 0.35 + nx * bend)} ${f(py + (ey - py) * 0.35 + ny * bend)} ${f(px + (ex - px) * 0.7 - nx * bend * 0.8)} ${f(py + (ey - py) * 0.7 - ny * bend * 0.8)} ${f(ex)} ${f(ey)}`;
      if (last) break;
      const [qx, qy] = pts[i + 1];
      const next = Math.hypot(qx - x, qy - y);
      from = [x + ((qx - x) / next) * cut, y + ((qy - y) / next) * cut];
      d += `Q${f(x)} ${f(y)} ${f(from[0])} ${f(from[1])}`;
    }
    return d;
  }

  /* What makes a style recognisable at first glance sits around the drawing: a bar, a band, a seal, a frame.
     It is part of the picture, so a downloaded file looks exactly like the preview. */
  const FRAME_PAD = { none: 0, line: 14, heavy: 14, double: 18, corners: 16, coordinates: 26, bezel: 22, window: 14 };

  function renderHeader(r, W, title, x = { none: 36, bezel: 38 }[r.frame || "none"] || 20) {
    const { wrapText } = window.FlowLayout;
    const kind = r.headerBar || "rule";
    const w = W - x * 2;
    const font = r.titleFont === "serif" ? FONT_SERIF : r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
    const bold = ["poster", "shapes", "primaries", "tags", "window"].includes(kind);
    const weight = r.titleFont === "serif" ? 400 : bold ? 700 : 500;
    const em = r.titleFont === "mono" ? 0.62 : bold ? 0.6 : 0.58;
    const rect = (rx, ry, rw, rh, fill, more = "") => `<rect x="${+rx.toFixed(1)}" y="${ry}" width="${+rw.toFixed(1)}" height="${rh}" fill="${fill}"${more}/>`;
    const write = (lines, tx, first, fill) => lines.map((line, i) =>
      `<text x="${tx}" y="${first + i * 30}" fill="${fill}" font-size="24" font-weight="${weight}" font-family="${font}">${escapeHtml(line)}</text>`).join("");
    const wrap = (room) => (title ? wrapText(title, 24, em, w - room) : []);

    if (kind === "poster") {
      const lines = wrap(76);
      const h = lines.length ? lines.length * 30 + 30 : 28;
      const mark = lines.length ? 22 : 10;
      return {
        height: 20 + h + 5,
        svg: rect(x, 20, w, h, r.inkColor) + rect(x, 20 + h, w, 5, r.accentColor) + rect(x + 18, 20 + (h - mark) / 2, mark, mark, r.accentColor) + write(lines, x + 56, 59, r.wallColor),
      };
    }
    if (kind === "window") {
      const bar = blendHex(r.wallColor, r.inkColor, 0.07);
      const line = blendHex(r.wallColor, r.inkColor, 0.16);
      const lines = wrap(34);
      const dots = [r.accentColor, blendHex(r.wallColor, r.inkColor, 0.3), blendHex(r.wallColor, r.inkColor, 0.3)]
        .map((c, i) => `<circle cx="${20 + i * 17}" cy="17" r="5" fill="${c}"/>`).join("");
      return {
        height: 34 + (lines.length ? lines.length * 30 + 22 : 0),
        svg: rect(0, 0, W, 34, bar) + rect(0, 33, W, 1, line) + dots
          + (lines.length ? `<text x="${x}" y="78" fill="${r.accentColor}" font-size="24" font-weight="700" font-family="${FONT_MONO}">$</text>${write(lines, x + 26, 78, r.inkColor)}` : ""),
      };
    }

    // Marks at the right end of the title line.
    const right = x + w;
    const mark = {
      seal: () => {
        const sign = [...(title || "圖")].find((ch) => /[\p{L}\p{N}]/u.test(ch)) || "圖";
        return [46, `<rect x="${right - 35}" y="25" width="34" height="34" rx="2" fill="none" stroke="${r.accentColor}" stroke-width="2"/>`
          + `<text x="${right - 18}" y="48" fill="${legible(r.accentColor, r.wallColor)}" font-size="17" font-weight="600" font-family="'Noto Serif TC', 'Noto Serif', serif" text-anchor="middle">${escapeHtml(sign.toUpperCase())}</text>`];
      },
      shapes: () => [86, `<circle cx="${right - 65}" cy="43" r="9" fill="${r.accentColor}" stroke="${r.inkColor}" stroke-width="1.5"/>`
        + rect(right - 48, 34, 18, 18, r.linkColor, ` stroke="${r.inkColor}" stroke-width="1.5"`)
        + `<polygon points="${right - 11},33 ${right},53 ${right - 22},53" fill="${r.trimColor}"/>`],
      dots: () => [60, [r.accentColor, r.linkColor, r.inkColor].map((c, i) => `<circle cx="${right - 37 + i * 16}" cy="43" r="4.6" fill="${c}"/>`).join("")],
      tags: () => [92, [r.accentColor, r.trimColor, r.inkColor].map((c, i) => rect(right - 82 + i * 28, 37, 26, 12, c, ' rx="2"')).join("")],
    }[kind];
    if (mark) {
      const [room, svg] = mark();
      const lines = wrap(room);
      const bottom = 52 + Math.max(0, lines.length - 1) * 30 + 16;
      const under = kind === "shapes" ? rect(x, bottom, w, 2, r.inkColor) : kind === "dots" ? rect(x, bottom, w, 1, r.inkColor, ' fill-opacity="0.2"') : "";
      const over = kind === "tags" ? rect(x, 16, w, 5, r.inkColor) : "";
      return { height: bottom + (under ? 2 : 0), svg: over + svg + under + write(lines, x, 52, r.inkColor) };
    }

    const lines = wrap(0);
    const bars = {
      none: [0, () => ""],
      rule: [2, () => rect(x, 24, w, 2, r.inkColor)],
      fluted: [8, () => {
        const ribs = [];
        for (let i = 5; i < w; i += 6) ribs.push(`M${+(x + i).toFixed(1)} 24v8`);
        return rect(x, 24, w, 8, blendHex(r.wallColor, "#ffffff", 0.6)) + `<path d="${ribs.join("")}" stroke="${r.inkColor}" stroke-opacity="0.28" stroke-width="1"/>` + rect(x, 23, w, 2, r.inkColor) + rect(x, 32, w, 1, r.inkColor);
      }],
      bronze: [7, () => rect(x, 24, w * 0.3 - 1.5, 7, r.accentColor) + rect(x + w * 0.3 + 1.5, 24, w * 0.7 - 1.5, 7, r.glassColor, ` fill-opacity="0.55" stroke="${r.glassBorderColor}" stroke-opacity="0.45"`)],
      triad: [7, () => rect(x, 24, w * 0.22 - 2, 7, r.accentColor) + rect(x + w * 0.22 + 1, 24, w * 0.22 - 2, 7, r.glassColor, ` fill-opacity="0.8" stroke="${r.glassBorderColor}" stroke-opacity="0.4"`) + rect(x + w * 0.44 + 2, 24, w * 0.56 - 2, 7, r.mutedColor, ' fill-opacity="0.55"')],
      primaries: [12, () => {
        const parts = [[0, 3, r.accentColor], [3, 1.6, r.trimColor], [4.6, 2.2, r.linkColor], [6.8, 5, r.nodeSurface]];
        return parts.map(([at, size, fill]) => rect(x + (w * at) / 11.8, 22, (w * size) / 11.8, 12, fill, ` stroke="${r.inkColor}" stroke-width="2"`)).join("");
      }],
      "light-slit": [3, () => rect(x, 24, w * 0.6, 3, r.inkColor) + rect(x + w * 0.6, 24, 44, 3, r.lightColor) + rect(x + w * 0.6 + 44, 24, w * 0.4 - 44, 3, r.inkColor)],
      wood: [9, () => {
        const slats = [];
        for (let i = 0; i < w - 4; i += 11) slats.push(`M${+(x + i + 2.5).toFixed(1)} 24v8`);
        return rect(x, 24, w, 8, r.accentColor, ' fill-opacity="0.16"') + `<path d="${slats.join("")}" stroke="${r.accentColor}" stroke-width="5"/>` + rect(x, 32, w, 1.5, r.accentColor);
      }],
      clear: [6, () => rect(x, 24, w, 5, r.accentColor, ' fill-opacity="0.2"') + rect(x + w * 0.3, 24, w * 0.25, 5, "#ffffff", ' fill-opacity="0.75"') + rect(x, 29, w, 1.5, r.accentColor)],
    };
    const [thick, draw] = bars[kind] || bars.rule;
    if (!lines.length) return { height: thick ? 24 + thick : 0, svg: draw() };
    const first = thick ? 24 + thick + 32 : 52;
    return { height: first + (lines.length - 1) * 30 + 16, svg: draw() + write(lines, x, first, r.inkColor) };
  }

  // Drawn around the diagram, below the title. `y` is where the title ends.
  function renderFrame(r, W, H, y, title) {
    const kind = r.frame || "none";
    const top = y + (y ? 10 : 20);
    const box = (inset, width, more = "") => `<rect x="${inset}" y="${top + inset - 20}" width="${W - inset * 2}" height="${H - top - inset * 2 + 20}" fill="none" stroke="${r.inkColor}" stroke-width="${width}"${more}/>`;
    if (kind === "line") return box(20, 1, ' stroke-opacity="0.25"');
    if (kind === "heavy") return box(20, 2);
    if (kind === "double") return box(20, 2) + box(25, 0.8);
    if (kind === "corners") {
      const [x2, y2] = [W - 20, H - 20];
      return box(20, 2) + `<polygon points="${x2 - 38},${top} ${x2},${top} ${x2},${top + 38}" fill="${r.accentColor}"/><polygon points="20,${y2 - 32} 20,${y2} 52,${y2}" fill="${r.inkColor}"/>`;
    }
    if (kind === "bezel") {
      return `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="${blendHex(r.wallColor, "#000000", 0.6)}" stroke-width="16"/>`
        + `<rect x="13" y="13" width="${W - 26}" height="${H - 26}" rx="12" fill="none" stroke="${r.trimColor}" stroke-width="1.2" stroke-opacity="0.8"/>`;
    }
    if (kind === "window") return `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="none" stroke="${blendHex(r.wallColor, r.inkColor, 0.22)}"/>`;
    if (kind === "coordinates") {
      const foot = title ? 26 : 0;
      const [x2, y2] = [W - 20, H - 20 - foot];
      const cols = Math.max(4, Math.round((W - 40) / 240));
      const rows = Math.max(2, Math.round((y2 - top) / 160));
      const marks = [];
      const note = (tx, ty, text) => `<text x="${+tx.toFixed(1)}" y="${+ty.toFixed(1)}" fill="${r.mutedColor}" font-size="9" font-family="${FONT_MONO}" text-anchor="middle">${text}</text>`;
      for (let i = 0; i < cols; i++) {
        const at = 20 + ((x2 - 20) * (i + 0.5)) / cols;
        const edge = 20 + ((x2 - 20) * i) / cols;
        for (const ty of [top, y2 - 14]) marks.push(note(at, ty + 10.5, String.fromCharCode(65 + (i % 26))), i ? `<path d="M${+edge.toFixed(1)} ${ty}v14" stroke="${r.inkColor}" stroke-width="0.8"/>` : "");
      }
      for (let i = 0; i < rows; i++) {
        const at = top + ((y2 - top) * (i + 0.5)) / rows;
        const edge = top + ((y2 - top) * i) / rows;
        for (const tx of [20, x2 - 14]) marks.push(note(tx + 7, at + 3, i + 1), i ? `<path d="M${tx} ${+edge.toFixed(1)}h14" stroke="${r.inkColor}" stroke-width="0.8"/>` : "");
      }
      const block = foot ? `<rect x="20" y="${y2}" width="${W - 40}" height="${foot}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1.2"/>`
        + `<path d="M${W - 210} ${y2}v${foot}M${W - 120} ${y2}v${foot}" stroke="${r.inkColor}" stroke-width="0.8"/>`
        + [[30, "TITLE", window.FlowLayout.wrapText(title, 10, 0.62, W - 320)[0]], [W - 202, "SHEET", "1/1"], [W - 112, "SCALE", "NONE"]].map(([tx, k, v]) =>
          `<text x="${tx}" y="${y2 + 17}" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.08em">${k}<tspan dx="8" fill="${r.inkColor}" font-size="10" letter-spacing="0">${escapeHtml(v)}</tspan></text>`).join("") : "";
      return `<rect x="20" y="${top}" width="${W - 40}" height="${y2 - top}" fill="none" stroke="${r.inkColor}" stroke-width="1.4"/><rect x="34" y="${top + 14}" width="${W - 68}" height="${y2 - top - 28}" fill="none" stroke="${r.inkColor}" stroke-width="0.7"/>${marks.join("")}${block}`;
    }
    return "";
  }

  // `ratio` (width ÷ height) adds wall around the drawing until the picture has that shape.
  function renderUserDiagram(r, p, { plan, title, ratio = plan.ratio }) {
    const alt = plan.alt || {};
    const sw = Number(r.strokeWeight) || 1.1;
    const rxSmall = Math.min(r.nodeRadius, 2);
    const pad = FRAME_PAD[r.frame] || 0;
    // Small graphs keep a sensible page around them instead of being blown up.
    const foot = r.frame === "coordinates" && title ? 26 : 0;
    const heightWith = (heading) => Math.ceil(heading.height + pad * 2 + foot + Math.max(plan.height, 240 - pad * 2));
    let W = Math.max(plan.width + pad * 2, plan.page || 640);
    let head = renderHeader(r, W, title || "");
    if (ratio && W < heightWith(head) * ratio) {
      W = Math.round(heightWith(head) * ratio);
      head = renderHeader(r, W, title || "");
    }
    const top = head.height;
    const H = Math.max(heightWith(head), ratio ? Math.round(W / ratio) : 0);
    const dx = (W - plan.width) / 2;
    const dy = top + (H - foot - top - plan.height) / 2;
    const tone = { thick: ["accent", r.accentColor, sw + 0.3], dashed: ["", r.mutedColor, Math.max(0.95, sw - 0.1)], solid: ["link", r.linkColor, sw] };
    const endMarks = new Map(); // cross, circle and open ends, defined only when used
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
    const drawLink = (e) => {
      const [, color, width] = tone[e.kind];
      return `<path d="${r.nodeStyle === "sketchy" ? handPath(e.points) : roundedPath(e.points, 8)}" fill="none" stroke="${color}" stroke-width="${+width.toFixed(2)}"` +
        `${e.kind === "dashed" ? ' stroke-dasharray="4,3"' : ""}${e.head ? ` marker-end="${markOf(e.kind, e.head)}"` : ""}${e.tail ? ` marker-start="${markOf(e.kind, e.tail)}"` : ""}/>`;
    };
    const drawNode = (n) => {
      if (n.shape === "diamond") return renderDiamond(r, p, n.x + n.w / 2, n.y + n.h / 2, n.w / 2, n.h / 2, "", n.role === "core", n);
      if (n.shape === "bar") return `<rect data-layer="nodes" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rxSmall}" fill="${r.inkColor}"/>`;
      const rxOverride = n.shape === "pill" ? n.h / 2 : n.shape === "round" ? Math.max(r.nodeRadius, 8) : undefined;
      return renderNodeBox(r, p, { ...n, kind: NODE_KINDS[n.role], rxOverride });
    };
    const body = plan.kind === "sequence" ? sequenceBody(r, p, plan, { tone, drawLink, drawNode }) : flowBody(r, p, plan, { tone, drawLink, drawNode });

    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title"${alt.desc ? ` aria-describedby="${p}-desc"` : ""}>
        <title id="${p}-title">${escapeHtml(title || alt.title || "Diagram")}</title>${alt.desc ? `
        <desc id="${p}-desc">${escapeHtml(alt.desc)}</desc>` : ""}
        ${buildDefs(r, p)}${endMarks.size ? `<defs>${[...endMarks.values()].join("")}</defs>` : ""}
        ${renderWall(r, p)}
        ${renderFrame(r, W, H, top, title)}
        ${head.svg ? `<g data-layer="heading">${head.svg}</g>` : ""}
        <g transform="translate(${dx} ${dy})">
        ${body}
        </g>
        ${r.lightMode !== "none" ? `<g transform="scale(${+(W / 960).toFixed(4)} ${+(H / 600).toFixed(4)})">${renderLightOverlay(r, p)}</g>` : ""}
      </svg>`;
  }

  const NODE_KINDS = { core: "hero", service: "primary", input: "input", ext: "ext", opt: "opt", sandbox: "sandbox", store: "store" };

  // The name of a zone on a small plate in its corner.
  function zoneName(r, x, y, w, name) {
    const tw = Math.min(w - 16, [...name].reduce((a, ch) => a + (ch.charCodeAt(0) > 0x2e7f ? 11.6 : 7.4), 0) + 14);
    return `<rect x="${x + 8}" y="${y + 8}" width="${tw}" height="18" rx="${Math.min(r.nodeRadius, 2)}" fill="${getGlassMaskColor(r)}"/>
        <text x="${x + 15}" y="${y + 21}" fill="${r.mutedColor}" font-size="${window.FlowLayout.FONT.label}" font-weight="600" font-family="${FONT_MONO}" letter-spacing="0.06em">${escapeHtml(name)}</text>`;
  }

  function sequenceBody(r, p, plan, { tone, drawLink, drawNode }) {
    const { FONT } = window.FlowLayout;
    const glass = getGlassMaskColor(r);
    const ink = hexToRgbStr(r.inkColor);
    const rx = Math.min(r.nodeRadius, 2);
    const byHand = r.nodeStyle === "sketchy";
    const inside = (x, y) => plan.blocks.some((b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) || plan.groups.some((g) => x > g.x && x < g.x + g.w);
    const words = (lines, x, y, fill, anchor, more = "") => lines.map((line, i) =>
      `<text x="${x}" y="${+(y + i * 15).toFixed(1)}" fill="${fill}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="${anchor}"${more}>${escapeHtml(line)}</text>`).join("");

    const groups = plan.groups.map((g) => `${renderGlassPane(r, p, g.x, g.y, g.w, g.h)}${g.title ? zoneName(r, g.x, g.y, g.w, g.title) : ""}`).join("");
    const lifelines = plan.lifelines.map((l) => `<path d="M${l.x} ${l.y1}V${l.y2}" stroke="rgba(${ink},0.34)" stroke-width="1" stroke-dasharray="3,3"/>`
      + (l.cut ? `<path d="M${l.x - 6} ${l.y2 - 6}l12 12m0-12l-12 12" stroke="${r.inkColor}" stroke-width="1.4"/>` : "")).join("");
    const blocks = plan.blocks.map((b) => renderGlassPane(r, p, b.x, b.y, b.w, b.h)).join("");
    // The names go on top of the activation bars, which would hide letters otherwise.
    const names = plan.blocks.filter((b) => b.kind !== "rect").map((b) => {
      const plate = (x, y, text) => (text ? `<rect x="${x - 4}" y="${y - 12}" width="${+(window.FlowLayout.kit.textWidth(text, FONT.label, 0.6) + 8).toFixed(1)}" height="16" fill="${glass}"/>${words([text], x, y, r.inkColor, "start", ' font-weight="500"')}` : "");
      return `<rect x="${b.x}" y="${b.y}" width="${+b.tab.toFixed(1)}" height="18" rx="${rx}" fill="${r.nodeSurface}" stroke="rgba(${ink},0.45)" stroke-width="1"/>
        <text x="${+(b.x + b.tab / 2).toFixed(1)}" y="${b.y + 12.5}" fill="${r.mutedColor}" font-size="9" font-weight="600" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.1em">${b.kind.toUpperCase()}</text>
        ${plate(+(b.x + b.tab + 10).toFixed(1), b.y + 13, b.label)}
        ${b.parts.map((q) => `<path d="M${b.x + 6} ${q.y}H${+(b.x + b.w - 6).toFixed(1)}" stroke="rgba(${ink},0.34)" stroke-width="1" stroke-dasharray="5,4"/>${plate(b.x + 14, q.y + 16, q.label)}`).join("")}`;
    }).join("\n        ");
    const barFill = blendHex(r.nodeSecondary, r.wallColor, 0.28);
    const bars = plan.bars.map((b) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${rx}" fill="${barFill}" stroke="${r.mutedColor}" stroke-width="0.9"/>`).join("");
    const labels = plan.messages.filter((m) => m.label).map(({ kind, lines, label: l }) => {
      const under = inside(l.x + l.w / 2, l.y + l.h / 2) ? glass : r.wallColor;
      return `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${rx}" fill="${under}"/>${words(lines, +(l.start ? l.x + 4 : l.x + l.w / 2).toFixed(1), l.y + 11.5, legible(tone[kind][1], under), l.start ? "start" : "middle")}`;
    }).join("\n        ");
    const paper = isDarkHex(r.wallColor) ? blendHex(r.nodeSurface, r.accentColor, 0.18) : blendHex(r.nodeSurface, r.accentColor, 0.1);
    const notes = plan.notes.map((n) => {
      const face = `<path d="M${n.x} ${n.y}h${+(n.w - 10).toFixed(1)}l10 10v${n.h - 10}h${-n.w}z" fill="${paper}"`;
      const edge = byHand
        ? `${face}/><path d="${handLine([[n.x, n.y], [n.x + n.w - 10, n.y], [n.x + n.w, n.y + 10], [n.x + n.w, n.y + n.h], [n.x, n.y + n.h]], true, n.x + n.y)}" fill="none" stroke="${r.mutedColor}" stroke-width="1"/>`
        : `${face} stroke="${r.mutedColor}" stroke-width="0.9"/>`;
      return `${edge}<path d="M${+(n.x + n.w - 10).toFixed(1)} ${n.y}v10h10" fill="none" stroke="${r.mutedColor}" stroke-width="0.9"/>${words(n.lines, +(n.x + n.w / 2).toFixed(1), n.y + 18, legible(r.inkColor, paper), "middle")}`;
    }).join("");
    return `${groups}
        ${blocks}
        ${lifelines}
        ${bars}
        ${names}
        ${labels}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.messages.map(drawLink).join("\n          ")}
        </g>
        ${notes}
        ${plan.nodes.map(drawNode).join("")}
        ${plan.foot.map(({ id, ...n }) => drawNode(n)).join("")}`;
  }

  function flowBody(r, p, plan, { tone, drawLink, drawNode }) {
    const { FONT } = window.FlowLayout;
    const maskGlass = getGlassMaskColor(r);
    const inGlass = (l) => plan.clusters.some((c) => l.x + l.w / 2 > c.x && l.x + l.w / 2 < c.x + c.w && l.y + l.h / 2 > c.y && l.y + l.h / 2 < c.y + c.h);

    const zones = plan.clusters.map((c) => `${renderGlassPane(r, p, c.x, c.y, c.w, c.h)}${c.title ? zoneName(r, c.x, c.y, c.w, c.title) : ""}`).join("");
    const labels = plan.edges.filter((e) => e.label).map(({ kind, label: l }) =>
      `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${inGlass(l) ? maskGlass : r.wallColor}"/>` +
      `<text x="${l.x + l.w / 2}" y="${l.y + 13}" fill="${legible(tone[kind][1], inGlass(l) ? maskGlass : r.wallColor)}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(l.text)}</text>`
    ).join("\n        ");
    return `${zones}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.edges.map(drawLink).join("\n          ")}
        </g>
        ${labels}
        ${plan.nodes.map(drawNode).join("")}`;
  }

  /* ---- Sample diagrams are authored in Chinese; swap whole text nodes for English ---- */
  function translateDiagram(markup) {
    const map = window.DIAGRAM_TEXT_EN;
    if (lang() !== "en" || !map) return markup;
    const swap = (text) => {
      const key = text.trim();
      return Object.hasOwn(map, key) ? text.replace(key, () => escapeHtml(map[key])) : text;
    };
    return markup
      .replace(/>([^<>]*[\u4e00-\u9fff][^<>]*)</g, (m, text) => `>${swap(text)}<`)
      .replace(/(\s[\w-]+=")([^"]*[\u4e00-\u9fff][^"]*)"/g, (m, head, text) => `${head}${swap(text)}"`);
  }

  // The everyday sample is laid out like any visitor's text; only its shape is fixed, to fill the cards.
  const everyday = {};
  function everydayDiagram() {
    if (!everyday[lang()]) {
      const Flow = window.FlowLayout;
      const { graph } = Flow.parse(window.FLOW_EVERYDAY[lang()]);
      graph.direction = "TD";
      graph.nodes[graph.nodes.length - 1].role = "core"; // shows how the style marks what matters
      everyday[lang()] = { plan: { ...Flow.layout(graph), page: 440, alt: graph.alt }, title: graph.title, ratio: 1120 / 860 };
    }
    return everyday[lang()];
  }

  // `mine` is { plan, title } and is only needed for the "mine" diagram type.
  function renderDiagramSVG(diagramType, recipe, idPrefix, mine) {
    const p = idPrefix || `cmp-${diagramType}`;
    if (diagramType === "mine") return renderUserDiagram(recipe, p, mine);
    if (diagramType === "everyday") return renderUserDiagram(recipe, p, everydayDiagram());
    if (diagramType === "flowchart") return translateDiagram(renderFlowchart(recipe, p));
    if (diagramType === "sequence") return translateDiagram(renderSequence(recipe, p));
    return translateDiagram(renderArchitecture(recipe, p));
  }

  function diagramMeta(diagramType) {
    const meta = DIAGRAM_META[diagramType] || DIAGRAM_META.architecture;
    const map = window.DIAGRAM_TEXT_EN;
    return lang() === "en" && map ? { ...meta, title: map[meta.title] || meta.title } : meta;
  }

  // The sample diagrams keep title and bar outside the picture; pages put this strip above them.
  function renderTitleStrip(r, title) {
    const { height, svg } = renderHeader(r, 960, title, 0);
    return `<svg viewBox="0 0 960 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">${svg}</svg>`;
  }

  /* ---- Build Full Standalone HTML5 Deliverable ---- */
  const DIAGRAM_META = {
    architecture: { eyebrow: "ARCHITECTURE", title: "hare_code 系統架構：決策與執行分離" },
    flowchart: { eyebrow: "FLOWCHART", title: "Agent Turn 執行與工具權限判定流程" },
    sequence: { eyebrow: "SEQUENCE", title: "工具核准與沙箱執行時序" },
  };

  function buildStandaloneHTML(diagramType, recipe, customTitle, mine) {
    const isMine = diagramType === "mine";
    const meta = isMine ? { eyebrow: "", title: mine.title } : diagramMeta(diagramType);
    const svg = renderDiagramSVG(diagramType, recipe, `custom-${diagramType}`, mine)
      .replace(/ data-(?:node|layer)="[^"]*"| style="cursor:pointer"/g, "");
    const tag = (recipe.eyebrowTag || "CUSTOM STUDIO RECIPE").toUpperCase();
    const borderCol = isDarkHex(recipe.wallColor) ? "rgba(255,255,255,0.12)" : "rgba(24,26,28,0.16)";

    return `<!DOCTYPE html>
<html lang="${lang() === "en" ? "en" : "zh-Hant"}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(customTitle || meta.title || "Diagram")}</title>
  <link href="${GOOGLE_FONTS_LINK}" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --color-paper: ${recipe.wallColor};
      --color-ink: ${recipe.inkColor};
      --color-muted: ${recipe.mutedColor};
      --color-accent: ${recipe.accentColor};
      --font-sans: ${FONT_SANS};
      --font-mono: ${FONT_MONO};
    }
    body {
      font-family: var(--font-sans);
      background: var(--color-paper);
      color: var(--color-ink);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 3rem 2rem;
    }
    .frame { max-width: 1200px; width: 100%; min-width: 0; }
    .diagram-container { width: 100%; overflow-x: auto; }
    .eyebrow {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-bottom: 0.45rem;
    }
    svg { width: 100%; min-width: ${isMine ? Math.min(960, mine.plan.width) : 960}px; display: block; }${isMine ? "" : `
    h1 + svg { border: 1px solid ${borderCol}; }`}
    @media print {
      .diagram-container { overflow-x: visible; }
      svg { min-width: 0; }
    }
  </style>
</head>
<body>
  <div class="frame">
    ${isMine ? "" : `<p class="eyebrow">${meta.eyebrow} · ${escapeHtml(tag)}</p>`}
    <div class="diagram-container">
      ${isMine ? "" : `<h1>${renderTitleStrip(recipe, meta.title)}</h1>`}
      ${svg}
    </div>
  </div>
</body>
</html>
`;
  }

  /* ---- Recipe Fields: Labels & Validation ---- */
  const LABELS = {
    wallTexture: { none: "素面純紙", pcone: "P-cone 模板清水模（192×120 分割縫＋六孔拉桿孔）", cedar: "水平杉板紋板模清水模", grid: "40px 工程製圖格線", dots: "20px 點陣工作紙", washi: "纖維紋理和紙", crt: "CRT 示波器刻度格線與掃描線" },
    lightMode: { none: "無額外光束", skylight: "單道斜射晨光柱（光之教堂風）", "dual-beam": "雙束 35° 斜射天光", "gallery-cone": "藝廊斜射頂光" },
    shadowMode: { none: "扁平無陰影", soft: "柔和離牆微浮雕陰影（如掛畫懸浮）", hard: "4×5px 硬邊日照建築陰影", riso: "4px Risograph 錯版色塊位移" },
    glassType: { none: "極簡細線隔間（無玻璃）", fluted: "垂直條紋長虹壓花玻璃", bronze: "暖煙燻茶色玻璃", frosted: "柔霧噴砂玉砂玻璃", clear: "高透低鐵超白清玻璃", smoked: "暗色煙燻玻璃" },
    glassHardware: { none: "無五金", rail: "上下細鋁框軌道", pins: "四角點支式不鏽鋼五金角釘" },
    nodeStyle: { flat: "簡約扁平細框", gallery: "美術館掛畫（主焦點附 4px 雙線畫框內襯與微浮雕）", shelf: "極簡家具（底部 2.4px 實木／石材層板收邊）", stripe: "包浩斯左側 4.5px 原色模組條", "wood-core": "淡檜木直紋核心塊＋左側實木條", "solid-hero": "實心飽和色塊主焦點反白字", "color-block": "依角色上色的實心色塊與粗外框", sketchy: "手繪白板位移抖動筆觸" },
    titleFont: { sans: "現代無襯線（Geist / Noto Sans TC）", serif: "編輯部襯線（Instrument Serif / Noto Serif TC）", mono: "工程等寬（Geist Mono）" },
    headerBar: {
      none: "無飾條", rule: "細墨線（標題上方 2px）", fluted: "長虹玻璃條", bronze: "木色與茶玻璃雙段條", triad: "木、玻璃、灰泥三段條", "light-slit": "細墨線中間一道光縫", wood: "木格柵條", clear: "清玻璃線",
      primaries: "紅黃藍白四段條（2px 墨框）", poster: "海報帶（標題反白在墨色帶上，左側紅方塊、底部 5px 紅線）", seal: "落款印（標題右側方框朱印，刻標題第一個字）", shapes: "圓方三角（標題右側三原形，下方 2px 線）",
      dots: "三顆按鈕點（標題右側，下方細線）", tags: "路線標（標題上方粗線，右側三個小色標）", window: "視窗列（頂端 34px 標題列與三顆圓點）",
    },
    frame: {
      none: "無外框", line: "細框", heavy: "粗墨框（2px）", double: "雙線框（2px 加內側 0.8px）", corners: "切角框（2px 墨框，右上紅色三角、左下墨色三角）",
      coordinates: "工程圖框（A–D、1–3 座標與底部標題欄）", bezel: "螢幕框（深色邊與圓角亮線）", window: "視窗邊",
    },
  };

  const LABELS_EN = {
    wallTexture: { none: "Plain paper", pcone: "Tie-hole concrete (192×120 formwork joints, six tie holes per panel)", cedar: "Horizontal board-formed concrete", grid: "40px engineering grid", dots: "20px dot grid", washi: "Washi paper with fibre texture", crt: "CRT graticule with scan lines" },
    lightMode: { none: "No light beam", skylight: "One slanted shaft of morning light", "dual-beam": "Two 35° beams of daylight", "gallery-cone": "Slanted gallery top light" },
    shadowMode: { none: "Flat, no shadow", soft: "Soft wall-lift shadow, like a hung picture", hard: "Hard 4×5px sunlight shadow", riso: "4px risograph misregistration" },
    glassType: { none: "Hairline zones, no glass", fluted: "Vertically fluted glass", bronze: "Warm smoked tea glass", frosted: "Soft acid-etched glass", clear: "Low-iron clear glass", smoked: "Dark smoked glass" },
    glassHardware: { none: "none", rail: "thin aluminium rails top and bottom", pins: "round stainless fixings at the four corners" },
    nodeStyle: { flat: "Flat with a thin outline", gallery: "Gallery frame (4px inset double-line mat on the focal node, soft relief shadow)", shelf: "Minimal furniture (2.4px solid wood or stone bottom edge)", stripe: "Bauhaus module bar, 4.5px on the left edge", "wood-core": "Straight-grain hinoki core with a solid-wood left bar", "solid-hero": "Solid saturated focal block with reversed text", "color-block": "Solid colour blocks by role with heavy outlines", sketchy: "Hand-drawn whiteboard wobble" },
    titleFont: { sans: "Modern sans (Geist / Noto Sans TC)", serif: "Editorial serif (Instrument Serif / Noto Serif TC)", mono: "Engineering mono (Geist Mono)" },
    headerBar: {
      none: "No bar", rule: "Thin rule (2px above the title)", fluted: "Fluted glass bar", bronze: "Wood and tea glass bar", triad: "Wood, glass and plaster bar", "light-slit": "Rule with a slit of light", wood: "Wood louvre bar", clear: "Clear glass line",
      primaries: "Red, yellow, blue and white blocks (2px ink outline)", poster: "Poster band (title reversed on an ink band, red square at the left, 5px red line below)", seal: "Seal (red outlined stamp right of the title, holding its first letter)", shapes: "Circle, square, triangle (right of the title, 2px line below)",
      dots: "Three button dots (right of the title, hairline below)", tags: "Route tags (thick rule above the title, three small colour tags at the right)", window: "Window bar (34px title bar with three dots)",
    },
    frame: {
      none: "No frame", line: "Thin frame", heavy: "Heavy frame (2px ink)", double: "Double frame (2px plus 0.8px inside)", corners: "Cut corners (2px ink frame, red triangle top right, ink triangle bottom left)",
      coordinates: "Drawing sheet (A–D and 1–3 marks, title block at the bottom)", bezel: "Screen bezel (dark edge, rounded glowing line)", window: "Window edge",
    },
  };

  function label(group, id, inLang) {
    return ((inLang || lang()) === "en" ? LABELS_EN : LABELS)[group][id];
  }
  // The part before the parenthesis, for tight UI spots.
  function shortLabel(group, id) {
    return label(group, id).split(/（| \(/)[0];
  }

  /* ---- The small caption above a title always names the materials actually in use ---- */
  const EYEBROW = {
    wallTexture: { none: "PLAIN PAPER", pcone: "CONCRETE", cedar: "CEDAR CONCRETE", grid: "ENGINEERING GRID", dots: "DOT GRID", washi: "WASHI", crt: "CRT" },
    glassType: { none: "", fluted: "FLUTED GLASS", bronze: "TEA GLASS", frosted: "FROSTED GLASS", clear: "CLEAR GLASS", smoked: "SMOKED GLASS" },
    nodeStyle: { flat: "HAIRLINE FRAME", gallery: "GALLERY FRAME", shelf: "WOOD SHELF", stripe: "MODULE BAR", "wood-core": "HINOKI CORE", "solid-hero": "SOLID FOCUS", "color-block": "COLOUR BLOCKS", sketchy: "SKETCH" },
  };
  function materialEyebrow(r) {
    return ["wallTexture", "glassType", "nodeStyle"].map((k) => EYEBROW[k][r[k]]).filter(Boolean).join(" · ");
  }

  const oneOf = (options) => (v) => (typeof v === "string" && options.includes(v) ? v : undefined);
  const inRange = (lo, hi) => (v) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : undefined);
  const hexColor = (v) => {
    if (typeof v !== "string" || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return undefined;
    return rgbToHex(...hexToRgb(v));
  };

  // Each parser returns a normalized value, or undefined when the input is invalid.
  const RECIPE_FIELDS = {
    wallTexture: oneOf(Object.keys(LABELS.wallTexture)),
    lightMode: oneOf(Object.keys(LABELS.lightMode)),
    shadowMode: oneOf(Object.keys(LABELS.shadowMode)),
    glassType: oneOf(Object.keys(LABELS.glassType)),
    glassHardware: oneOf(Object.keys(LABELS.glassHardware)),
    nodeStyle: oneOf(Object.keys(LABELS.nodeStyle)),
    titleFont: oneOf(Object.keys(LABELS.titleFont)),
    headerBar: oneOf(Object.keys(LABELS.headerBar)),
    frame: oneOf(Object.keys(LABELS.frame)),
    wallIntensity: inRange(0.02, 0.35),
    lightOpacity: inRange(0.04, 0.55),
    shadowStrength: inRange(0.04, 0.45),
    glassOpacity: inRange(0.08, 0.92),
    nodeRadius: inRange(0, 24),
    strokeWeight: inRange(0.5, 4),
    eyebrowTag: (v) => (typeof v === "string" ? v.slice(0, 80) : undefined),
  };
  for (const key of [
    "wallColor", "lightColor", "glassColor", "glassBorderColor", "nodeSurface", "nodeSecondary",
    "nodeHeroFill", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor",
  ]) RECIPE_FIELDS[key] = hexColor;

  // Recipes from JSON import or localStorage end up in innerHTML and exported files, so only known,
  // validated fields are copied over `base`. Unknown keys are dropped; bad values are listed in `invalid`.
  function sanitizeRecipe(raw, base) {
    const recipe = { ...base };
    const invalid = [];
    for (const [key, parse] of Object.entries(RECIPE_FIELDS)) {
      if (!Object.hasOwn(raw, key)) continue;
      const value = parse(raw[key]);
      if (value === undefined) invalid.push(key);
      else recipe[key] = value;
    }
    return { recipe, invalid };
  }

  /* ---- Build a Prompt from the 5-layer Recipe ----
     Numbers mirror what renderNodeBox / buildDefs draw, so another tool can reproduce the look. */
  function buildPromptFromRecipe(r, name, inLang) {
    const en = (inLang || lang()) === "en";
    const L = (group, id) => label(group, id, en ? "en" : "zh");
    const pct = (v) => `${Math.round(v * 100)}%`;
    const line = r.strokeWeight >= 1.6 ? 1.5 : 1.05;
    const sh = r.shadowStrength;
    const shadow = {
      none: "",
      soft: `drop-shadow(0 3.5px 2.8px rgba(20,22,26,${sh.toFixed(2)})) drop-shadow(0 1px 0.5px rgba(20,22,26,${(sh * 0.6).toFixed(2)}))`,
      hard: `drop-shadow(4px 5px 0 rgba(20,22,26,${Math.min(0.45, sh * 1.15).toFixed(2)}))`,
      riso: en ? `offset copy 4px right and 4px down, filled ${r.accentColor} at ${pct(Math.min(0.42, sh * 1.9))}, behind each node` : `節點後方疊一份向右下各偏移 4px 的色版，填色 ${r.accentColor}、不透明度 ${pct(Math.min(0.42, sh * 1.9))}`,
    }[r.shadowMode];
    const heroFill = solidFace(r, "hero") || r.nodeHeroFill;
    const heroLine = solidFace(r, "hero") ? r.inkColor : r.accentColor;
    const blocks = r.nodeStyle === "solid-hero" ? (en ? ` Start boxes are solid ${r.inkColor}, decisions solid ${r.accentColor}, both with reversed text.` : `起點為 ${r.inkColor} 實心、判斷菱形為 ${r.accentColor} 實心，都用反白字。`)
      : r.nodeStyle !== "color-block" ? ""
      : en ? ` Input nodes are solid ${r.linkColor}, sandboxed nodes solid ${r.trimColor}; every outline is ${r.inkColor}.`
      : `輸入端節點為 ${r.linkColor} 實心、沙箱節點為 ${r.trimColor} 實心，所有外框都用 ${r.inkColor}。`;

    if (en) {
      return [
        `Draw this diagram in the “${name || "Custom material"}” style. Output one self-contained SVG (or HTML with inline SVG).`,
        `1. Wall: ${L("wallTexture", r.wallTexture)}, base colour ${r.wallColor}${r.wallTexture === "none" ? "" : `, texture strength ${pct(r.wallIntensity)}`}.`,
        `2. Light: ${L("lightMode", r.lightMode)}${r.lightMode === "none" ? "" : ` (${r.lightColor} at ${pct(r.lightOpacity)}, fading out, drawn last)`}. Shadow: ${L("shadowMode", r.shadowMode)}${shadow ? ` (${shadow})` : ""}.`,
        `3. Zones: ${L("glassType", r.glassType)}${r.glassType === "none" ? "" : ` (tint ${r.glassColor}, ${pct(r.glassOpacity)}; hardware: ${L("glassHardware", r.glassHardware)}; frame ${r.glassBorderColor}, 1px)`}.`,
        `4. Nodes: ${L("nodeStyle", r.nodeStyle)}. Corner radius ${r.nodeRadius}px, outline ${line}px. Service fill ${r.nodeSurface} with outline ${r.inkColor}; secondary fill ${r.nodeSecondary}; trim ${r.trimColor}. Exactly one focal node: fill ${heroFill}, outline ${heroLine} ${(line + 0.25).toFixed(2)}px.${blocks} Optional or sandboxed nodes use a 4,4 dash.`,
        `5. Connectors: orthogonal with 8px rounded corners. Core path ${r.accentColor} at ${(r.strokeWeight + 0.3).toFixed(1)}px, remote ${r.linkColor} at ${r.strokeWeight}px, internal ${r.mutedColor}; optional links dashed 4,3. Arrowheads are 8×6px solid triangles. Labels sit on a small rectangle in the wall colour.`,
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
      `3. 分區隔間：${L("glassType", r.glassType)}${r.glassType === "none" ? "" : `（著色 ${r.glassColor}、霧度 ${pct(r.glassOpacity)}、五金：${L("glassHardware", r.glassHardware)}、框色 ${r.glassBorderColor} 1px）`}。`,
      `4. 節點：${L("nodeStyle", r.nodeStyle)}，圓角 ${r.nodeRadius}px、外框 ${line}px。一般節點填色 ${r.nodeSurface}、外框 ${r.inkColor}；次要節點填色 ${r.nodeSecondary}；收邊色 ${r.trimColor}。全圖只有一個主焦點：填色 ${heroFill}、外框 ${heroLine} ${(line + 0.25).toFixed(2)}px。${blocks}選用或沙箱節點用 4,4 虛線框。`,
      `5. 連線：正交折線、轉角圓弧 8px。核心路徑 ${r.accentColor} ${(r.strokeWeight + 0.3).toFixed(1)}px，遠端連線 ${r.linkColor} ${r.strokeWeight}px，內部連線 ${r.mutedColor}；選用連線用 4,3 虛線。箭頭為 8×6px 實心三角。線上標籤墊一塊與底牆同色的小底。`,
      `6. 頁首與外框：${L("headerBar", r.headerBar || "rule")}；${L("frame", r.frame || "none")}。`,
      `7. 字體：標題 ${L("titleFont", r.titleFont)} 24–32px、${r.inkColor}；節點主字 12–13px 字重 600；副標與標籤用 Geist Mono 9–11px、${r.mutedColor}；繁體中文最低 12px。`,
      `8. 版面：畫布約 960×600，節點寬 150–216px、高 64–96px，4px 網格對齊，外圍留白 40px，底部一行圖例。`,
      `9. 規範：不加上述以外的漸層或特效；全文字通過 WCAG ≥ 4.5:1 對比。`,
    ].join("\n");
  }

  window.DiagramEngine = {
    adjustForContrast,
    label,
    shortLabel,
    optionsOf: (group) => Object.keys(LABELS[group]),
    materialEyebrow,
    translateDiagram,
    diagramMeta,
    RECIPE_KEYS: Object.keys(RECIPE_FIELDS),
    FONT_SANS,
    FONT_SERIF,
    FONT_MONO,
    escapeHtml,
    sanitizeRecipe,
    hexToRgb,
    blendHex,
    contrastRatio,
    isDarkHex,
    evaluateRecipeContrast,
    autoFixContrast,
    renderDiagramSVG,
    renderTitleStrip,
    buildStandaloneHTML,
    buildPromptFromRecipe,
  };
})();
