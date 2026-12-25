/* ==========================================================================
   Diagram Style Gallery — from text and a style to a finished picture
   Shared by the page (composer.js) and the command line (tools/draw.mjs), so both draw
   the same thing. No DOM in here.
   ========================================================================== */
(function () {
  "use strict";

  const E = globalThis.DiagramEngine;
  const Flow = globalThis.FlowLayout;
  const DEFAULT_STYLE = "blueprint";
  // Their point is clicking and motion, which a picture cannot carry.
  const NOT_FOR_PICTURES = ["explore", "motion"];

  /* ---- Recipes of the gallery styles ---- */
  const PRESET_RECIPES = {
    "concrete-fluted": {
      wallTexture: "pcone", wallColor: "#dad9d4", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.24,
      shadowMode: "soft", shadowStrength: 0.13,
      glassType: "fluted", glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail",
      nodeStyle: "gallery", nodeSurface: "#faf9f5", nodeSecondary: "#f1f0eb", nodeHeroFill: "#faf4ea", nodeRadius: 0, trimColor: "#cfc9be",
      inkColor: "#1c1d1f", mutedColor: "#404347", accentColor: "#85421a", linkColor: "#27475e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · FLUTED GLASS & GALLERY FRAMES", headerBar: "fluted", frame: "none",
    },
    "concrete-bronze": {
      wallTexture: "pcone", wallColor: "#dbd9d4", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.24,
      shadowMode: "soft", shadowStrength: 0.13,
      glassType: "bronze", glassColor: "#7a5b3e", glassOpacity: 0.34, glassBorderColor: "#684a2e", glassHardware: "none",
      nodeStyle: "shelf", nodeSurface: "#f9f7f2", nodeSecondary: "#f1eee7", nodeHeroFill: "#f6ecdc", nodeRadius: 0, trimColor: "#9c6d42",
      inkColor: "#1e1c1a", mutedColor: "#423e39", accentColor: "#7b3d16", linkColor: "#2c4c48",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · BRONZE GLASS & OAK FURNITURE", headerBar: "bronze", frame: "none",
    },
    "concrete-frosted": {
      wallTexture: "pcone", wallColor: "#d9d8d4", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.22,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "frosted", glassColor: "#f8f8f5", glassOpacity: 0.62, glassBorderColor: "#606468", glassHardware: "none",
      nodeStyle: "gallery", nodeSurface: "#ffffff", nodeSecondary: "#f3f2ee", nodeHeroFill: "#f9f5f0", nodeRadius: 0, trimColor: "#c9c8c2",
      inkColor: "#1b1c1e", mutedColor: "#424448", accentColor: "#8d3c1f", linkColor: "#24495e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · FROSTED GLASS & MATTE OBJECTS", headerBar: "rule", frame: "none",
    },
    "concrete-clear": {
      wallTexture: "pcone", wallColor: "#dadbd9", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#f4fbfb", lightOpacity: 0.22,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "clear", glassColor: "#d6ecec", glassOpacity: 0.50, glassBorderColor: "#185861", glassHardware: "pins",
      nodeStyle: "gallery", nodeSurface: "#f9fafa", nodeSecondary: "#eff2f1", nodeHeroFill: "#f1f7f7", nodeRadius: 0, trimColor: "#8d9698",
      inkColor: "#181b1d", mutedColor: "#3d4448", accentColor: "#185861", linkColor: "#224668",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · ULTRA-CLEAR GLASS & BLACK STEEL", headerBar: "clear", frame: "none",
    },
    "concrete-atelier": {
      wallTexture: "pcone", wallColor: "#dad8d2", wallIntensity: 0.13,
      lightMode: "skylight", lightColor: "#fffaf0", lightOpacity: 0.28,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "frosted", glassColor: "#e4f2f0", glassOpacity: 0.56, glassBorderColor: "#1e545e", glassHardware: "none",
      nodeStyle: "wood-core", nodeSurface: "#f3f2ee", nodeSecondary: "#eae8e2", nodeHeroFill: "#f5ebd9", nodeRadius: 0, trimColor: "#8b4b1e",
      inkColor: "#1a1c1c", mutedColor: "#3e4143", accentColor: "#804218", linkColor: "#1e545e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE ATELIER · LIGHT · GLASS · TIMBER", headerBar: "triad", frame: "none",
    },
    "concrete-shadow": {
      wallTexture: "pcone", wallColor: "#1b1d1f", wallIntensity: 0.14,
      lightMode: "gallery-cone", lightColor: "#f6d5a0", lightOpacity: 0.13,
      shadowMode: "soft", shadowStrength: 0.35,
      glassType: "smoked", glassColor: "#cde6eb", glassOpacity: 0.12, glassBorderColor: "#b8d4da", glassHardware: "none",
      nodeStyle: "stripe", nodeSurface: "#24272a", nodeSecondary: "#1f2225", nodeHeroFill: "#2f271e", nodeRadius: 0, trimColor: "#636870",
      inkColor: "#eeede9", mutedColor: "#b6b9be", accentColor: "#e2a45c", linkColor: "#7ac0cc",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "NOCTURNAL CONCRETE · SKYLIGHT & SMOKED GLASS", headerBar: "light-slit", frame: "none",
    },
    "concrete-light": {
      wallTexture: "pcone", wallColor: "#d9d8d3", wallIntensity: 0.14,
      lightMode: "dual-beam", lightColor: "#fff9e8", lightOpacity: 0.32,
      shadowMode: "hard", shadowStrength: 0.15,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#3d4045", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#f0efeb", nodeSecondary: "#e6e5e0", nodeHeroFill: "#ebe3d9", nodeRadius: 0, trimColor: "#9c9a94",
      inkColor: "#18191b", mutedColor: "#3d4045", accentColor: "#7c3c0a", linkColor: "#24435e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · SKYLIGHT & HARD SHADOW", headerBar: "light-slit", frame: "none",
    },
    "concrete-wood": {
      wallTexture: "pcone", wallColor: "#ddd9d0", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "soft", shadowStrength: 0.10,
      glassType: "none", glassColor: "#f4e8d4", glassOpacity: 0.35, glassBorderColor: "#7e4016", glassHardware: "none",
      nodeStyle: "wood-core", nodeSurface: "#f2efe8", nodeSecondary: "#e8e4db", nodeHeroFill: "#f4e8d4", nodeRadius: 0, trimColor: "#8b4b1e",
      inkColor: "#201d19", mutedColor: "#46413a", accentColor: "#7e4016", linkColor: "#2b4b41",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · HINOKI TIMBER & LOUVERS", headerBar: "wood", frame: "none",
    },
    "concrete-cedar": {
      wallTexture: "cedar", wallColor: "#dbd8d1", wallIntensity: 0.14,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "hard", shadowStrength: 0.11,
      glassType: "none", glassColor: "#ece9e2", glassOpacity: 0.35, glassBorderColor: "#1d1c1a", glassHardware: "none",
      nodeStyle: "stripe", nodeSurface: "#f2f0ea", nodeSecondary: "#e8e5de", nodeHeroFill: "#ece3d9", nodeRadius: 0, trimColor: "#43403b",
      inkColor: "#1d1c1a", mutedColor: "#43403b", accentColor: "#6d3a1c", linkColor: "#284b63",
      strokeWeight: 1.2, titleFont: "sans", eyebrowTag: "BOARD-FORMED CEDAR CONCRETE", headerBar: "bronze", frame: "none",
    },
    "concrete": {
      wallTexture: "pcone", wallColor: "#dfdeda", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#eae9e5", glassOpacity: 0.35, glassBorderColor: "#44464a", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#eae9e5", nodeSecondary: "#e3e2de", nodeHeroFill: "#e6dcd6", nodeRadius: 0, trimColor: "#888a8e",
      inkColor: "#1c1d1f", mutedColor: "#44464a", accentColor: "#9e3b20", linkColor: "#2a435c",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "PURE EXPOSED CONCRETE · BASELINE", headerBar: "rule", frame: "none",
    },
    "blueprint": {
      wallTexture: "none", wallColor: "#f4f7fb", wallIntensity: 0.10,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.2,
      shadowMode: "none", shadowStrength: 0.10,
      glassType: "none", glassColor: "#e6eef8", glassOpacity: 0.35, glassBorderColor: "#3d4f72", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#ffffff", nodeSecondary: "#eef3f9", nodeHeroFill: "#e6effa", nodeRadius: 6, trimColor: "#cbd5e1",
      inkColor: "#1a2744", mutedColor: "#3d4f72", accentColor: "#1b4f9c", linkColor: "#1b4f9c",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "ENGINEERING BLUEPRINT", headerBar: "none", frame: "none",
    },
    "blueprint-dark": {
      wallTexture: "grid", wallColor: "#0d1526", wallIntensity: 0.10,
      lightMode: "none", lightColor: "#6ba4ff", lightOpacity: 0.1,
      shadowMode: "none", shadowStrength: 0.25,
      glassType: "smoked", glassColor: "#7ba9eb", glassOpacity: 0.10, glassBorderColor: "#5878ad", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#132038", nodeSecondary: "#101b30", nodeHeroFill: "#182c4e", nodeRadius: 6, trimColor: "#365282",
      inkColor: "#e8eef8", mutedColor: "#94a9cc", accentColor: "#6ba4ff", linkColor: "#7ec8e3",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "ENGINEERING BLUEPRINT · DARK", headerBar: "none", frame: "none",
    },
    "memphis": {
      wallTexture: "dots", wallColor: "#ffd9e8", wallIntensity: 0.3,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "hard", shadowStrength: 0.4,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "color-block", nodeSurface: "#ffffff", nodeSecondary: "#fff3b8", nodeHeroFill: "#d3203f", nodeRadius: 6, trimColor: "#ffd400",
      inkColor: "#161616", mutedColor: "#3b2a3c", accentColor: "#d3203f", linkColor: "#0b7f80",
      strokeWeight: 2.1, titleFont: "sans", eyebrowTag: "MEMPHIS · MILAN 1981", headerBar: "shapes", frame: "heavy",
    },
    "porcelain": {
      wallTexture: "none", wallColor: "#f6f9fb", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#ffffff", nodeSecondary: "#e6eef8", nodeHeroFill: "#1746a2", nodeRadius: 2, trimColor: "#1746a2",
      inkColor: "#0f2f78", mutedColor: "#2f4f8f", accentColor: "#1746a2", linkColor: "#1746a2",
      strokeWeight: 1.4, titleFont: "serif", eyebrowTag: "BLUE AND WHITE PORCELAIN", headerBar: "seal", frame: "double",
    },
    "synthwave": {
      wallTexture: "grid", wallColor: "#1a0b2e", wallIntensity: 0.3,
      lightMode: "gallery-cone", lightColor: "#ff4fa3", lightOpacity: 0.2,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#2a1450", nodeSecondary: "#22103f", nodeHeroFill: "#4a1450", nodeRadius: 10, trimColor: "#7b5cff",
      inkColor: "#f7ecff", mutedColor: "#c9b0ee", accentColor: "#ff5fae", linkColor: "#3fe0ff",
      strokeWeight: 1.6, titleFont: "mono", eyebrowTag: "SYNTHWAVE · 1985", headerBar: "none", frame: "bezel",
    },
    "riso-pink-green": {
      wallTexture: "dots", wallColor: "#f6f1e4", wallIntensity: 0.2,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "riso", shadowStrength: 0.22,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#fffbf0", nodeSecondary: "#e6efe4", nodeHeroFill: "#ff62b0", nodeRadius: 6, trimColor: "#00594c",
      inkColor: "#00594c", mutedColor: "#1c6659", accentColor: "#ff62b0", linkColor: "#00594c",
      strokeWeight: 2.1, titleFont: "sans", eyebrowTag: "RISO · FLUO PINK + FOREST GREEN", headerBar: "none", frame: "none",
    },
    "macaron": {
      wallTexture: "dots", wallColor: "#fff7ef", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "color-block", nodeSurface: "#ffffff", nodeSecondary: "#fdeaf1", nodeHeroFill: "#ffc2d4", nodeRadius: 22, trimColor: "#ffe08a",
      inkColor: "#53365c", mutedColor: "#6e4f76", accentColor: "#ffb3cb", linkColor: "#3c9c80",
      strokeWeight: 1.8, titleFont: "sans", eyebrowTag: "MACARON PLANNER", headerBar: "none", frame: "none",
    },
    "klein-blue": {
      wallTexture: "none", wallColor: "#0a2fa8", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#0a2fa8", nodeSecondary: "#0a2fa8", nodeHeroFill: "#f2c230", nodeRadius: 0, trimColor: "#ffffff",
      inkColor: "#ffffff", mutedColor: "#dfe6ff", accentColor: "#f2c230", linkColor: "#ffffff",
      strokeWeight: 1.6, titleFont: "serif", eyebrowTag: "INTERNATIONAL BLUE", headerBar: "none", frame: "none",
    },
    "seventies": {
      wallTexture: "none", wallColor: "#f6e2bd", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "color-block", nodeSurface: "#fff3d9", nodeSecondary: "#edd2a0", nodeHeroFill: "#b8431a", nodeRadius: 14, trimColor: "#f0a51f",
      inkColor: "#3b1d0e", mutedColor: "#5e3a22", accentColor: "#b8431a", linkColor: "#6b7a1e",
      strokeWeight: 2.1, titleFont: "sans", eyebrowTag: "LIVING ROOM · 1974", headerBar: "primaries", frame: "none",
    },
    "homework-grid": {
      wallTexture: "grid", wallColor: "#eef6e6", wallIntensity: 0.22,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "sketchy", nodeSurface: "#fbfef7", nodeSecondary: "#e2f0d6", nodeHeroFill: "#fde9e6", nodeRadius: 4, trimColor: "#2c7a4b",
      inkColor: "#1d4a30", mutedColor: "#2c6242", accentColor: "#d02a1e", linkColor: "#2c7a4b",
      strokeWeight: 1.6, titleFont: "sans", eyebrowTag: "HOMEWORK NOTEBOOK", headerBar: "none", frame: "line",
    },
    "swiss-red-poster": {
      wallTexture: "none", wallColor: "#c8102e", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#b00d27", nodeSecondary: "#b00d27", nodeHeroFill: "#ffffff", nodeRadius: 0, trimColor: "#ffffff",
      inkColor: "#ffffff", mutedColor: "#ffe9ec", accentColor: "#ffffff", linkColor: "#ffffff",
      strokeWeight: 2.1, titleFont: "sans", eyebrowTag: "SWISS POSTER · ZÜRICH", headerBar: "rule", frame: "none",
    },
    "deco-gold": {
      wallTexture: "none", wallColor: "#12110f", wallIntensity: 0.12,
      lightMode: "gallery-cone", lightColor: "#f0cf7a", lightOpacity: 0.1,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#1d1b17", nodeSecondary: "#191713", nodeHeroFill: "#d8b24a", nodeRadius: 0, trimColor: "#d8b24a",
      inkColor: "#f0dca6", mutedColor: "#c9b37c", accentColor: "#d8b24a", linkColor: "#d8b24a",
      strokeWeight: 1.2, titleFont: "serif", eyebrowTag: "ART DECO · 1925", headerBar: "light-slit", frame: "double",
    },
    "matcha": {
      wallTexture: "washi", wallColor: "#f7f5ee", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#fffdf5", lightOpacity: 0.2,
      shadowMode: "soft", shadowStrength: 0.08,
      glassType: "frosted", glassColor: "#fbfaf5", glassOpacity: 0.55, glassBorderColor: "#56705d", glassHardware: "none",
      nodeStyle: "shelf", nodeSurface: "#fdfcf8", nodeSecondary: "#f2efe4", nodeHeroFill: "#ebf2ec", nodeRadius: 4, trimColor: "#88a48e",
      inkColor: "#1f2e24", mutedColor: "#46594c", accentColor: "#2f6b47", linkColor: "#7a5230",
      strokeWeight: 1.1, titleFont: "serif", eyebrowTag: "MATCHA GREEN & CREAM PAPER", headerBar: "rule", frame: "none",
    },
    "indigo-amber": {
      wallTexture: "dots", wallColor: "#0f1629", wallIntensity: 0.14,
      lightMode: "gallery-cone", lightColor: "#e8a838", lightOpacity: 0.10,
      shadowMode: "soft", shadowStrength: 0.32,
      glassType: "smoked", glassColor: "#67c1d6", glassOpacity: 0.10, glassBorderColor: "#4a6596", glassHardware: "none",
      nodeStyle: "gallery", nodeSurface: "#17223d", nodeSecondary: "#131c33", nodeHeroFill: "#26221c", nodeRadius: 4, trimColor: "#3b4c73",
      inkColor: "#eef2fa", mutedColor: "#a2b0cc", accentColor: "#e8a838", linkColor: "#67c1d6",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "MIDNIGHT INDIGO & AMBER GOLD", headerBar: "light-slit", frame: "none",
    },
    "mondrian": {
      wallTexture: "none", wallColor: "#f6f4ec", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "color-block", nodeSurface: "#ffffff", nodeSecondary: "#edebe3", nodeHeroFill: "#c21e26", nodeRadius: 0, trimColor: "#f2c900",
      inkColor: "#111111", mutedColor: "#383838", accentColor: "#c21e26", linkColor: "#184799",
      strokeWeight: 1.9, titleFont: "sans", eyebrowTag: "DE STIJL · NEO-PLASTICISM", headerBar: "primaries", frame: "heavy",
    },
    "constructivism": {
      wallTexture: "none", wallColor: "#efe5cf", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#141414", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#f5eedd", nodeSecondary: "#e2d8c2", nodeHeroFill: "#b21b16", nodeRadius: 0, trimColor: "#141414",
      inkColor: "#141414", mutedColor: "#3f3a32", accentColor: "#b21b16", linkColor: "#141414",
      strokeWeight: 2, titleFont: "sans", eyebrowTag: "SOVIET CONSTRUCTIVISM · 1925", headerBar: "poster", frame: "corners",
    },
    "risograph": {
      wallTexture: "dots", wallColor: "#f7f2e7", wallIntensity: 0.14,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "riso", shadowStrength: 0.16,
      glassType: "none", glassColor: "#fcf9f2", glassOpacity: 0.35, glassBorderColor: "#1d4499", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#fcf9f2", nodeSecondary: "#f4efe2", nodeHeroFill: "#faeae6", nodeRadius: 6, trimColor: "#c43326",
      inkColor: "#1d4499", mutedColor: "#2b4f9e", accentColor: "#c43326", linkColor: "#1d4499",
      strokeWeight: 1.1, titleFont: "serif", eyebrowTag: "RISOGRAPH · 2-INK COBALT & CORAL", headerBar: "none", frame: "none",
    },
    "bauhaus": {
      wallTexture: "none", wallColor: "#f4efe2", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.1,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#161616", glassHardware: "none",
      nodeStyle: "stripe", nodeSurface: "#ffffff", nodeSecondary: "#f0eadc", nodeHeroFill: "#f7eae8", nodeRadius: 0, trimColor: "#d9a404",
      inkColor: "#161616", mutedColor: "#42403b", accentColor: "#b82922", linkColor: "#1d4c8a",
      strokeWeight: 1.4, titleFont: "sans", eyebrowTag: "BAUHAUS DESSAU · 1923", headerBar: "shapes", frame: "none",
    },
    "swiss": {
      wallTexture: "none", wallColor: "#f5f5f3", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.1,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#ffffff", nodeSecondary: "#ecece8", nodeHeroFill: "#f7e8e8", nodeRadius: 2, trimColor: "#184f94",
      inkColor: "#111111", mutedColor: "#454545", accentColor: "#c22020", linkColor: "#c22020",
      strokeWeight: 2.1, titleFont: "sans", eyebrowTag: "SWISS INTERNATIONAL TRANSIT", headerBar: "tags", frame: "none",
    },
    "crt": {
      wallTexture: "crt", wallColor: "#0a130e", wallIntensity: 0.16,
      lightMode: "none", lightColor: "#86f5ac", lightOpacity: 0.08,
      shadowMode: "none", shadowStrength: 0.25,
      glassType: "smoked", glassColor: "#86f5ac", glassOpacity: 0.08, glassBorderColor: "#4bb875", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#102018", nodeSecondary: "#0d1a13", nodeHeroFill: "#1e1b10", nodeRadius: 4, trimColor: "#52cf82",
      inkColor: "#86f5ac", mutedColor: "#52cf82", accentColor: "#f2b83e", linkColor: "#5ce0cf",
      strokeWeight: 1.1, titleFont: "mono", eyebrowTag: "OSC-CH1 · P31 PHOSPHOR", headerBar: "none", frame: "bezel",
    },
    "sketchy": {
      wallTexture: "dots", wallColor: "#faf9f5", wallIntensity: 0.10,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.1,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#4a4a4a", glassHardware: "none",
      nodeStyle: "sketchy", nodeSurface: "#ffffff", nodeSecondary: "#f3f1ea", nodeHeroFill: "#fbece9", nodeRadius: 6, trimColor: "#4a4a4a",
      inkColor: "#232323", mutedColor: "#505050", accentColor: "#b8352a", linkColor: "#1e56a0",
      strokeWeight: 1.3, titleFont: "serif", eyebrowTag: "SKETCHY WHITEBOARD", headerBar: "none", frame: "none",
    },
  };

  /* ---- Style to recipe ----
     Most gallery styles have a recipe of their own. The others are derived from their colours,
     plus what their colours cannot tell. */
  const SIGNATURES = {
    ukiyoe: { wallTexture: "washi", wallIntensity: 0.16, headerBar: "seal", frame: "double", nodeSurface: "#fbf5e8", nodeSecondary: "#efe4cd", nodeHeroFill: "#f7e2d6", nodeRadius: 0, trimColor: "#ae3120" },
    terminal: { headerBar: "window", frame: "window", nodeSurface: "#1b1b1b", nodeSecondary: "#141414", nodeHeroFill: "#2d1a15", linkColor: "#c8c8c8", trimColor: "#ff5a36" },
    apollo: { wallTexture: "grid", wallIntensity: 0.08, headerBar: "none", frame: "coordinates", nodeSurface: "#faf8f1", nodeSecondary: "#ebe7d9", nodeRadius: 0, linkColor: "#1b4d78" },
    braun: { headerBar: "dots", nodeSurface: "#f6f6f3", nodeSecondary: "#dddcd6", nodeRadius: 8, linkColor: "#205c40" },
    "concrete-glass": { glassType: "clear", glassColor: "#dff0ef", glassOpacity: 0.5, glassBorderColor: "#175961", glassHardware: "pins", nodeStyle: "gallery", nodeRadius: 0, shadowMode: "soft", trimColor: "#8d9698", headerBar: "clear" },
    default: { headerBar: "none", nodeRadius: 6 },
    "default-dark": { headerBar: "none", nodeRadius: 6 },
    graphite: { nodeStyle: "shelf", trimColor: "#a2572c", nodeRadius: 2 },
    "graphite-dark": { nodeStyle: "shelf", trimColor: "#e89a5c", nodeRadius: 2 },
    "mono-print": { frame: "line", nodeStyle: "solid-hero", nodeRadius: 0, strokeWeight: 1.4 },
    "mono-print-dark": { frame: "line", nodeStyle: "solid-hero", nodeRadius: 0, strokeWeight: 1.4 },
    "full-dotted": { headerBar: "none", wallTexture: "dots", wallIntensity: 0.2, nodeRadius: 6 },
  };

  function recipeOf(id, meta) {
    if (Object.hasOwn(PRESET_RECIPES, id)) return PRESET_RECIPES[id];
    if (!meta) return null;
    if (meta.recipe) return meta.recipe;
    const dark = meta.mode === "dark";
    const sw = meta.swatches;
    const css = meta.cssVars || {};
    const wall = css["--color-paper"] || sw[0].hex;
    const ink = css["--color-ink"] || (dark ? "#eeede9" : "#1c1d1f");
    const muted = css["--color-muted"] || (dark ? "#b0b4bc" : "#45484e");
    const accent = css["--color-accent"] || sw[3]?.hex || "#1b4f9c";
    return {
      wallTexture: meta.tags.includes("清水模") ? "pcone" : meta.tags.includes("紋理") ? "dots" : "none",
      wallColor: wall, wallIntensity: 0.12,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#e4eceb", glassOpacity: 0.45, glassBorderColor: muted, glassHardware: "none",
      nodeStyle: "flat",
      nodeSurface: dark ? E.blendHex(wall, "#ffffff", 0.06) : "#ffffff",
      nodeSecondary: dark ? E.blendHex(wall, "#ffffff", 0.03) : E.blendHex(wall, "#ffffff", 0.5),
      nodeHeroFill: E.blendHex(wall, accent, dark ? 0.15 : 0.09),
      nodeRadius: 4, trimColor: muted,
      inkColor: ink, mutedColor: muted, accentColor: accent, linkColor: sw[4]?.hex || accent,
      strokeWeight: 1.1, titleFont: meta.tags.includes("襯線") ? "serif" : meta.tags.includes("終端") ? "mono" : "sans",
      eyebrowTag: `${meta.enName.toUpperCase()}`, headerBar: "rule", frame: "none",
      ...SIGNATURES[id],
    };
  }

  /* One colour for everything that carries emphasis. It is used exactly as given unless it would
     vanish against the background. Colour-block styles keep their other blocks. */
  function withMainColor(recipe, hex) {
    const seen = E.adjustForContrast(hex, recipe.wallColor, E.isDarkHex(recipe.wallColor) ? 3.5 : 2.4);
    return {
      ...recipe,
      accentColor: seen,
      linkColor: recipe.nodeStyle === "color-block" ? recipe.linkColor : seen,
      nodeHeroFill: E.blendHex(recipe.nodeSurface, seen, E.isDarkHex(recipe.nodeSurface) ? 0.2 : 0.11),
    };
  }

  /* ---- Text to layout ---- */
  const PARSE_ERRORS = {
    empty: "還沒有內容",
    unsupported: "這裡還不會畫 {0}，可以請 AI 照這個風格畫",
    syntax: "看不懂「{0}」",
    unclosed: "括號或引號沒有收尾：「{0}」",
    dangling: "連線後面缺少節點：「{0}」",
    end: "多了一個 end",
    noend: "subgraph「{0}」缺少 end",
    noblockend: "「{0}」沒有收尾",
    inside: "不能連到包住自己的 subgraph「{0}」",
    toobig: "圖太大（{0}），請拆成幾張",
    wish: "這裡不會自己想內容，請選一個範本來改，或請 AI 列出步驟再貼上",
    compare: "這看起來是比較表，不是有先後的流程，畫成流程圖會讓人誤會",
    boxart: "這是用符號拼出來的圖，方塊並排時讀不出誰連到誰，可以請 AI 改寫成步驟",
    picture: "這是 SVG 圖檔的內容，請貼上原本的步驟或 Mermaid",
  };

  function applyFocus(graph, focus) {
    if (focus === undefined || (focus && !graph.nodes.some((n) => n.id === focus))) return;
    for (const n of graph.nodes) {
      if (n.id === focus) n.role = "core";
      else if (n.role === "core") n.role = "service";
    }
  }

  /* focus: id of the highlighted box, "" for none, undefined to let the parser decide.
     dir: "LR" or "TD" for text that names no direction. prefer: the same, as a mere suggestion.
     paper: one of PAPERS, to fill a page of that shape. */
  const PAPERS = {
    "16:9": { ratio: 16 / 9, least: 880 }, "a4": { ratio: 210 / 297, least: 600 }, "a4-wide": { ratio: 297 / 210, least: 840 },
    "1:1": { ratio: 1, least: 600 }, "9:16": { ratio: 9 / 16, least: 420 },
  };
  function planOf(source, { focus, dir, prefer, page = 640, paper } = {}) {
    const res = Flow.parse(source);
    if (!res.ok) return res;
    const { graph } = res;
    applyFocus(graph, focus);
    if (paper && Object.hasOwn(PAPERS, paper)) {
      const { ratio, least } = PAPERS[paper];
      if (graph.auto && dir) graph.direction = dir;
      const plan = Flow.fit(graph, { ratio, least, top: 56, directions: graph.auto && !dir ? ["LR", "TD"] : [graph.direction] });
      graph.direction = plan.direction || graph.direction;
      return { ok: true, graph, plan: { ...plan, page: least, ratio, alt: graph.alt } };
    }
    if (graph.auto) graph.direction = dir || prefer || graph.direction;
    let plan = Flow.layout(graph);
    if (graph.auto && !dir && graph.direction === "LR" && plan.width > 1500) { // a strip too long to read
      graph.direction = "TD";
      plan = Flow.layout(graph);
    }
    return { ok: true, graph, plan: { ...plan, page, alt: graph.alt } };
  }

  /* ---- Layout to file ---- */
  // Several pictures can end up in one web page, so the ids inside each start with a mark of its own.
  function idPrefix(name, recipe) {
    let h = 0;
    for (const ch of name + JSON.stringify(recipe)) h = (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0;
    return `dsg-${h.toString(36)}`;
  }

  /* The colours of a style as a Mermaid theme, for places that only show Mermaid's own drawing (GitHub, Notion,
     Obsidian). Frames, materials and layout cannot come along. */
  function mermaidTheme(recipe) {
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

  // An SVG that stands on its own: a real size, and none of the marks the page uses for clicking.
  // A comment, which no viewer shows, tells whoever opens the file later where it was made.
  function standaloneSVG(markup) {
    const svg = markup.trim();
    const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
    const text = svg
      .replace(/^<svg\b[^>]*>/, (tag) => tag.replace(/ (?:width|height)="[^"]*"/g, "").replace(/^<svg/, `<svg width="${w}" height="${h}"`) + `\n        <!-- Made with ${SITE} -->`)
      .replace(/<[a-z]+\b[^>]*\sdata-layer="[^>]*>/gi, (tag) => tag.replace(/ (?:data-layer|data-node|style)="[^"]*"/g, ""));
    return { text: `${text}\n`, w, h };
  }

  // Any style by its id, built-in or accepted from a visitor. null when it cannot be drawn in.
  function styleById(id, lang) {
    const { styles, community = [] } = window.DIAGRAM_GALLERY_CATALOG;
    const meta = styles.find((s) => s.id === id);
    if (meta) return NOT_FOR_PICTURES.includes(id) ? null : { baseId: id, name: lang === "en" ? meta.enName : meta.name, recipe: recipeOf(id, meta) };
    const shared = community.find((s) => s.id === id);
    return shared ? { baseId: id, name: shared.name, recipe: shared.recipe } : null;
  }

  /* ---- What an AI assistant needs to know to get a picture without placing boxes by hand ----
     Used by the prompts the site copies, by every style spec, llms.txt and the skill. */
  const SITE = "https://seafoamhare.github.io/diagram-style-gallery/";
  const REPO = "https://github.com/SeafoamHare/diagram-style-gallery";
  const COMMAND = "npx --yes github:SeafoamHare/diagram-style-gallery";
  // "kind" is a sort of Mermaid diagram the gallery cannot lay out: drawing that again would only bring the user back.
  function agentShortcut(styleId, lang, kind = "") {
    if (kind) return lang === "en"
      ? `The gallery cannot draw ${kind}. Rewrite it as a Mermaid flowchart first (an ER or class diagram becomes one box per table or class, such as [(ORDER<br/>id, status)], with "1 to many" on the lines), then give your user the link ${SITE}#draw/${styleId}/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does. If a flowchart cannot show it, draw the SVG yourself from the description above.`
      : `圖鑑畫不了 ${kind}。請先改寫成 Mermaid flowchart（ER 圖或類別圖就一張表或一個類別一格，像 [(ORDER<br/>id, status)]，線上寫「1 對多」），再把這個連結給使用者 ${SITE}#draw/${styleId}/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid。流程圖表達不了的話，就照上面的說明自己畫 SVG。`;
    return lang === "en" ? [
      `Fastest way: write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.`,
      `- If you can run commands (Node 20 or later): save it as diagram.mmd and run \`${COMMAND} diagram.mmd --style ${styleId}\`. It writes diagram.svg.`,
      `- If you cannot: give your user the link ${SITE}#draw/${styleId}/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.`,
      `- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.`,
    ].join("\n") : [
      `最快的做法：把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。`,
      `- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 \`${COMMAND} diagram.mmd --style ${styleId}\`，會產生 diagram.svg。`,
      `- 不能執行指令：把這個連結給使用者 ${SITE}#draw/${styleId}/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。`,
      `- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。`,
    ].join("\n");
  }

  globalThis.DrawKit = {
    DEFAULT_STYLE, NOT_FOR_PICTURES, PAPERS, PRESET_RECIPES, PARSE_ERRORS,
    recipeOf, styleById, withMainColor, planOf, idPrefix, standaloneSVG, mermaidTheme, agentShortcut, SITE, REPO, COMMAND,
  };
})();
