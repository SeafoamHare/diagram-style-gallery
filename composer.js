/* ==========================================================================
   Diagram Style Gallery — 5-Layer Architectural Material Composer Studio
   ========================================================================== */
(function () {
  "use strict";

  const E = window.DiagramEngine;
  const Flow = window.FlowLayout;
  const Share = window.ShareKit;
  const { t, localize } = window.I18N;
  const STORAGE_CUSTOM = "dsg_custom_styles_v1";
  const STORAGE_MINE = "dsg_my_diagram_v1";
  const STORAGE_MINE_KEPT = "dsg_my_diagram_kept_v1";
  const SESSION_RECIPE = "dsg_open_recipe_v1"; // this tab's recipe, so a reload keeps it
  const byId = (id) => document.getElementById(id);
  const toast = (msg) => window.GalleryApp && window.GalleryApp.showToast(msg);

  /* ---- Base Presets Mapped Directly to 5-Layer Recipes ---- */
  const PRESET_RECIPES = {
    "concrete-fluted": {
      wallTexture: "pcone", wallColor: "#dad9d4", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.24,
      shadowMode: "soft", shadowStrength: 0.13,
      glassType: "fluted", glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail",
      nodeStyle: "gallery", nodeSurface: "#faf9f5", nodeSecondary: "#f1f0eb", nodeHeroFill: "#faf4ea", nodeRadius: 0, trimColor: "#cfc9be",
      inkColor: "#1c1d1f", mutedColor: "#404347", accentColor: "#85421a", linkColor: "#27475e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · FLUTED GLASS & GALLERY FRAMES", headerBar: "fluted",
    },
    "concrete-bronze": {
      wallTexture: "pcone", wallColor: "#dbd9d4", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.24,
      shadowMode: "soft", shadowStrength: 0.13,
      glassType: "bronze", glassColor: "#7a5b3e", glassOpacity: 0.34, glassBorderColor: "#684a2e", glassHardware: "none",
      nodeStyle: "shelf", nodeSurface: "#f9f7f2", nodeSecondary: "#f1eee7", nodeHeroFill: "#f6ecdc", nodeRadius: 0, trimColor: "#9c6d42",
      inkColor: "#1e1c1a", mutedColor: "#423e39", accentColor: "#7b3d16", linkColor: "#2c4c48",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · BRONZE GLASS & OAK FURNITURE", headerBar: "bronze",
    },
    "concrete-frosted": {
      wallTexture: "pcone", wallColor: "#d9d8d4", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.22,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "frosted", glassColor: "#f8f8f5", glassOpacity: 0.62, glassBorderColor: "#606468", glassHardware: "none",
      nodeStyle: "gallery", nodeSurface: "#ffffff", nodeSecondary: "#f3f2ee", nodeHeroFill: "#f9f5f0", nodeRadius: 0, trimColor: "#c9c8c2",
      inkColor: "#1b1c1e", mutedColor: "#424448", accentColor: "#8d3c1f", linkColor: "#24495e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · FROSTED GLASS & MATTE OBJECTS", headerBar: "rule",
    },
    "concrete-clear": {
      wallTexture: "pcone", wallColor: "#dadbd9", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#f4fbfb", lightOpacity: 0.22,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "clear", glassColor: "#d6ecec", glassOpacity: 0.50, glassBorderColor: "#185861", glassHardware: "pins",
      nodeStyle: "gallery", nodeSurface: "#f9fafa", nodeSecondary: "#eff2f1", nodeHeroFill: "#f1f7f7", nodeRadius: 0, trimColor: "#8d9698",
      inkColor: "#181b1d", mutedColor: "#3d4448", accentColor: "#185861", linkColor: "#224668",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · ULTRA-CLEAR GLASS & BLACK STEEL", headerBar: "clear",
    },
    "concrete-atelier": {
      wallTexture: "pcone", wallColor: "#dad8d2", wallIntensity: 0.13,
      lightMode: "skylight", lightColor: "#fffaf0", lightOpacity: 0.28,
      shadowMode: "soft", shadowStrength: 0.12,
      glassType: "frosted", glassColor: "#e4f2f0", glassOpacity: 0.56, glassBorderColor: "#1e545e", glassHardware: "none",
      nodeStyle: "wood-core", nodeSurface: "#f3f2ee", nodeSecondary: "#eae8e2", nodeHeroFill: "#f5ebd9", nodeRadius: 0, trimColor: "#8b4b1e",
      inkColor: "#1a1c1c", mutedColor: "#3e4143", accentColor: "#804218", linkColor: "#1e545e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE ATELIER · LIGHT · GLASS · TIMBER", headerBar: "triad",
    },
    "concrete-shadow": {
      wallTexture: "pcone", wallColor: "#1b1d1f", wallIntensity: 0.14,
      lightMode: "gallery-cone", lightColor: "#f6d5a0", lightOpacity: 0.13,
      shadowMode: "soft", shadowStrength: 0.35,
      glassType: "smoked", glassColor: "#cde6eb", glassOpacity: 0.12, glassBorderColor: "#b8d4da", glassHardware: "none",
      nodeStyle: "stripe", nodeSurface: "#24272a", nodeSecondary: "#1f2225", nodeHeroFill: "#2f271e", nodeRadius: 0, trimColor: "#636870",
      inkColor: "#eeede9", mutedColor: "#b6b9be", accentColor: "#e2a45c", linkColor: "#7ac0cc",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "NOCTURNAL CONCRETE · SKYLIGHT & SMOKED GLASS", headerBar: "light-slit",
    },
    "concrete-light": {
      wallTexture: "pcone", wallColor: "#d9d8d3", wallIntensity: 0.14,
      lightMode: "dual-beam", lightColor: "#fff9e8", lightOpacity: 0.32,
      shadowMode: "hard", shadowStrength: 0.15,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#3d4045", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#f0efeb", nodeSecondary: "#e6e5e0", nodeHeroFill: "#ebe3d9", nodeRadius: 0, trimColor: "#9c9a94",
      inkColor: "#18191b", mutedColor: "#3d4045", accentColor: "#7c3c0a", linkColor: "#24435e",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · SKYLIGHT & HARD SHADOW", headerBar: "light-slit",
    },
    "concrete-wood": {
      wallTexture: "pcone", wallColor: "#ddd9d0", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "soft", shadowStrength: 0.10,
      glassType: "none", glassColor: "#f4e8d4", glassOpacity: 0.35, glassBorderColor: "#7e4016", glassHardware: "none",
      nodeStyle: "wood-core", nodeSurface: "#f2efe8", nodeSecondary: "#e8e4db", nodeHeroFill: "#f4e8d4", nodeRadius: 0, trimColor: "#8b4b1e",
      inkColor: "#201d19", mutedColor: "#46413a", accentColor: "#7e4016", linkColor: "#2b4b41",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "CONCRETE · HINOKI TIMBER & LOUVERS", headerBar: "wood",
    },
    "concrete-cedar": {
      wallTexture: "cedar", wallColor: "#dbd8d1", wallIntensity: 0.14,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "hard", shadowStrength: 0.11,
      glassType: "none", glassColor: "#ece9e2", glassOpacity: 0.35, glassBorderColor: "#1d1c1a", glassHardware: "none",
      nodeStyle: "stripe", nodeSurface: "#f2f0ea", nodeSecondary: "#e8e5de", nodeHeroFill: "#ece3d9", nodeRadius: 0, trimColor: "#43403b",
      inkColor: "#1d1c1a", mutedColor: "#43403b", accentColor: "#6d3a1c", linkColor: "#284b63",
      strokeWeight: 1.2, titleFont: "sans", eyebrowTag: "BOARD-FORMED CEDAR CONCRETE", headerBar: "bronze",
    },
    "concrete": {
      wallTexture: "pcone", wallColor: "#dfdeda", wallIntensity: 0.13,
      lightMode: "none", lightColor: "#fff9e8", lightOpacity: 0.22,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#eae9e5", glassOpacity: 0.35, glassBorderColor: "#44464a", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#eae9e5", nodeSecondary: "#e3e2de", nodeHeroFill: "#e6dcd6", nodeRadius: 0, trimColor: "#888a8e",
      inkColor: "#1c1d1f", mutedColor: "#44464a", accentColor: "#9e3b20", linkColor: "#2a435c",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "PURE EXPOSED CONCRETE · BASELINE", headerBar: "rule",
    },
    "blueprint": {
      wallTexture: "none", wallColor: "#f4f7fb", wallIntensity: 0.10,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.2,
      shadowMode: "none", shadowStrength: 0.10,
      glassType: "none", glassColor: "#e6eef8", glassOpacity: 0.35, glassBorderColor: "#3d4f72", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#ffffff", nodeSecondary: "#eef3f9", nodeHeroFill: "#e6effa", nodeRadius: 6, trimColor: "#cbd5e1",
      inkColor: "#1a2744", mutedColor: "#3d4f72", accentColor: "#1b4f9c", linkColor: "#1b4f9c",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "ENGINEERING BLUEPRINT", headerBar: "none",
    },
    "blueprint-dark": {
      wallTexture: "grid", wallColor: "#0d1526", wallIntensity: 0.10,
      lightMode: "none", lightColor: "#6ba4ff", lightOpacity: 0.1,
      shadowMode: "none", shadowStrength: 0.25,
      glassType: "smoked", glassColor: "#7ba9eb", glassOpacity: 0.10, glassBorderColor: "#5878ad", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#132038", nodeSecondary: "#101b30", nodeHeroFill: "#182c4e", nodeRadius: 6, trimColor: "#365282",
      inkColor: "#e8eef8", mutedColor: "#94a9cc", accentColor: "#6ba4ff", linkColor: "#7ec8e3",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "ENGINEERING BLUEPRINT · DARK", headerBar: "none",
    },
    "matcha": {
      wallTexture: "washi", wallColor: "#f7f5ee", wallIntensity: 0.12,
      lightMode: "none", lightColor: "#fffdf5", lightOpacity: 0.2,
      shadowMode: "soft", shadowStrength: 0.08,
      glassType: "frosted", glassColor: "#fbfaf5", glassOpacity: 0.55, glassBorderColor: "#56705d", glassHardware: "none",
      nodeStyle: "shelf", nodeSurface: "#fdfcf8", nodeSecondary: "#f2efe4", nodeHeroFill: "#ebf2ec", nodeRadius: 4, trimColor: "#88a48e",
      inkColor: "#1f2e24", mutedColor: "#46594c", accentColor: "#2f6b47", linkColor: "#7a5230",
      strokeWeight: 1.1, titleFont: "serif", eyebrowTag: "MATCHA GREEN & CREAM PAPER", headerBar: "rule",
    },
    "indigo-amber": {
      wallTexture: "dots", wallColor: "#0f1629", wallIntensity: 0.14,
      lightMode: "gallery-cone", lightColor: "#e8a838", lightOpacity: 0.10,
      shadowMode: "soft", shadowStrength: 0.32,
      glassType: "smoked", glassColor: "#67c1d6", glassOpacity: 0.10, glassBorderColor: "#4a6596", glassHardware: "none",
      nodeStyle: "gallery", nodeSurface: "#17223d", nodeSecondary: "#131c33", nodeHeroFill: "#26221c", nodeRadius: 4, trimColor: "#3b4c73",
      inkColor: "#eef2fa", mutedColor: "#a2b0cc", accentColor: "#e8a838", linkColor: "#67c1d6",
      strokeWeight: 1.1, titleFont: "sans", eyebrowTag: "MIDNIGHT INDIGO & AMBER GOLD", headerBar: "light-slit",
    },
    "mondrian": {
      wallTexture: "none", wallColor: "#f6f4ec", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "color-block", nodeSurface: "#ffffff", nodeSecondary: "#edebe3", nodeHeroFill: "#c21e26", nodeRadius: 0, trimColor: "#f2c900",
      inkColor: "#111111", mutedColor: "#383838", accentColor: "#c21e26", linkColor: "#184799",
      strokeWeight: 1.9, titleFont: "sans", eyebrowTag: "DE STIJL · NEO-PLASTICISM", headerBar: "primaries",
    },
    "constructivism": {
      wallTexture: "none", wallColor: "#efe5cf", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.12,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#141414", glassHardware: "none",
      nodeStyle: "solid-hero", nodeSurface: "#f5eedd", nodeSecondary: "#e2d8c2", nodeHeroFill: "#b21b16", nodeRadius: 0, trimColor: "#141414",
      inkColor: "#141414", mutedColor: "#3f3a32", accentColor: "#b21b16", linkColor: "#141414",
      strokeWeight: 2, titleFont: "sans", eyebrowTag: "SOVIET CONSTRUCTIVISM · 1925", headerBar: "poster",
    },
    "risograph": {
      wallTexture: "dots", wallColor: "#f7f2e7", wallIntensity: 0.14,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "riso", shadowStrength: 0.16,
      glassType: "none", glassColor: "#fcf9f2", glassOpacity: 0.35, glassBorderColor: "#1d4499", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#fcf9f2", nodeSecondary: "#f4efe2", nodeHeroFill: "#faeae6", nodeRadius: 6, trimColor: "#c43326",
      inkColor: "#1d4499", mutedColor: "#2b4f9e", accentColor: "#c43326", linkColor: "#1d4499",
      strokeWeight: 1.1, titleFont: "serif", eyebrowTag: "RISOGRAPH · 2-INK COBALT & CORAL", headerBar: "none",
    },
    "bauhaus": {
      wallTexture: "none", wallColor: "#f4efe2", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.1,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#161616", glassHardware: "none",
      nodeStyle: "stripe", nodeSurface: "#ffffff", nodeSecondary: "#f0eadc", nodeHeroFill: "#f7eae8", nodeRadius: 0, trimColor: "#d9a404",
      inkColor: "#161616", mutedColor: "#42403b", accentColor: "#b82922", linkColor: "#1d4c8a",
      strokeWeight: 1.4, titleFont: "sans", eyebrowTag: "BAUHAUS DESSAU · 1923", headerBar: "rule",
    },
    "swiss": {
      wallTexture: "none", wallColor: "#f5f5f3", wallIntensity: 0.08,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.1,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#111111", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#ffffff", nodeSecondary: "#ecece8", nodeHeroFill: "#f7e8e8", nodeRadius: 2, trimColor: "#111111",
      inkColor: "#111111", mutedColor: "#454545", accentColor: "#c22020", linkColor: "#184f94",
      strokeWeight: 2.1, titleFont: "sans", eyebrowTag: "SWISS INTERNATIONAL TRANSIT", headerBar: "rule",
    },
    "crt": {
      wallTexture: "crt", wallColor: "#0a130e", wallIntensity: 0.16,
      lightMode: "none", lightColor: "#86f5ac", lightOpacity: 0.08,
      shadowMode: "none", shadowStrength: 0.25,
      glassType: "smoked", glassColor: "#86f5ac", glassOpacity: 0.08, glassBorderColor: "#4bb875", glassHardware: "none",
      nodeStyle: "flat", nodeSurface: "#102018", nodeSecondary: "#0d1a13", nodeHeroFill: "#1e1b10", nodeRadius: 4, trimColor: "#52cf82",
      inkColor: "#86f5ac", mutedColor: "#52cf82", accentColor: "#f2b83e", linkColor: "#5ce0cf",
      strokeWeight: 1.1, titleFont: "mono", eyebrowTag: "OSC-CH1 · P31 PHOSPHOR", headerBar: "none",
    },
    "sketchy": {
      wallTexture: "dots", wallColor: "#faf9f5", wallIntensity: 0.10,
      lightMode: "none", lightColor: "#ffffff", lightOpacity: 0.15,
      shadowMode: "none", shadowStrength: 0.1,
      glassType: "none", glassColor: "#ffffff", glassOpacity: 0.3, glassBorderColor: "#4a4a4a", glassHardware: "none",
      nodeStyle: "sketchy", nodeSurface: "#ffffff", nodeSecondary: "#f3f1ea", nodeHeroFill: "#fbece9", nodeRadius: 6, trimColor: "#4a4a4a",
      inkColor: "#232323", mutedColor: "#505050", accentColor: "#b8352a", linkColor: "#1e56a0",
      strokeWeight: 1.2, titleFont: "sans", eyebrowTag: "SKETCHY WHITEBOARD", headerBar: "none",
    },
  };

  /* ---- Curated Architectural Material Options ---- */
  const WALL_TEXTURES = [
    { id: "none", label: "素面紙", preview: "background:var(--sw-bg)" },
    { id: "pcone", label: "P-cone 清水模", preview: "background:radial-gradient(circle,rgba(25,27,30,0.34) 1.4px,transparent 1.5px) 0 0/14px 14px,linear-gradient(90deg,rgba(25,27,30,0.12) 1px,transparent 1px) 0 0/28px 28px,var(--sw-bg)" },
    { id: "cedar", label: "杉板紋板模", preview: "background:repeating-linear-gradient(180deg,rgba(255,255,255,0.22) 0 7px,rgba(25,25,24,0.12) 7px 8px,rgba(25,25,24,0.04) 8px 15px,rgba(25,25,24,0.12) 15px 16px),var(--sw-bg)" },
    { id: "grid", label: "工程格線", preview: "background:linear-gradient(rgba(25,30,36,0.12) 1px,transparent 1px) 0 0/10px 10px,linear-gradient(90deg,rgba(25,30,36,0.12) 1px,transparent 1px) 0 0/10px 10px,var(--sw-bg)" },
    { id: "dots", label: "點陣紙", preview: "background:radial-gradient(circle,rgba(25,30,36,0.28) 1px,transparent 1.1px) 0 0/8px 8px,var(--sw-bg)" },
    { id: "washi", label: "和紙纖維", preview: "background:repeating-linear-gradient(0deg,transparent 0 5px,rgba(110,82,48,0.14) 5px 6px,transparent 6px 11px),var(--sw-bg)" },
    { id: "crt", label: "CRT 掃描", preview: "background:repeating-linear-gradient(180deg,rgba(0,0,0,0.28) 0 2px,transparent 2px 4px),var(--sw-bg)" },
  ];

  const WALL_COLORS = [
    { name: "純清水模", hex: "#dad9d4" },
    { name: "暖灰泥", hex: "#ddd9d0" },
    { name: "冷銀灰", hex: "#d6dbdc" },
    { name: "象牙紙", hex: "#f7f5ee" },
    { name: "藍圖淡藍", hex: "#f4f7fb" },
    { name: "泛黃海報", hex: "#efe5cf" },
    { name: "玄武黑模", hex: "#1b1d1f" },
    { name: "深夜靛藍", hex: "#0f1629" },
  ];

  const LIGHT_MODES = [
    { id: "none", label: "無光束" },
    { id: "skylight", label: "斜射晨光" },
    { id: "dual-beam", label: "雙束天光" },
    { id: "gallery-cone", label: "藝廊頂光" },
  ];

  const LIGHT_COLORS = [
    { name: "暖晨光", hex: "#fff9e8" },
    { name: "純白光", hex: "#ffffff" },
    { name: "藝廊琥珀", hex: "#f6d5a0" },
    { name: "冷月光", hex: "#d8f0f6" },
  ];

  const SHADOW_MODES = [
    { id: "none", label: "無陰影" },
    { id: "soft", label: "離牆軟陰影" },
    { id: "hard", label: "硬邊日照影" },
    { id: "riso", label: "Riso 錯版" },
  ];

  const GLASS_TYPES = [
    { id: "none", label: "無玻璃細線", preview: "border:1px dashed rgba(30,32,36,0.35);background:transparent" },
    { id: "fluted", label: "長虹玻璃", preview: "background:repeating-linear-gradient(90deg,rgba(255,255,255,0.85) 0 2px,rgba(210,220,220,0.6) 2px 4px,rgba(35,45,50,0.22) 4px 5px);border-top:2px solid #2b2e31;border-bottom:2px solid #2b2e31" },
    { id: "bronze", label: "茶色玻璃", preview: "background:linear-gradient(135deg,rgba(139,105,72,0.52),rgba(105,77,52,0.28));border:1px solid rgba(104,74,46,0.55)" },
    { id: "frosted", label: "玉砂霧玻", preview: "background:linear-gradient(135deg,rgba(255,255,255,0.88),rgba(232,232,226,0.65));border:1px solid rgba(90,94,98,0.35)" },
    { id: "clear", label: "超白清玻", preview: "background:linear-gradient(135deg,rgba(210,238,238,0.55) 0 38%,rgba(255,255,255,0.85) 42% 50%,rgba(210,238,238,0.35) 54% 100%);border:1px solid rgba(24,88,97,0.55)" },
    { id: "smoked", label: "煙燻黑玻", preview: "background:linear-gradient(135deg,rgba(34,42,46,0.62),rgba(18,22,26,0.42));border:1px solid rgba(180,205,212,0.45)" },
  ];

  const GLASS_COLORS = [
    { name: "低鐵冰青", hex: "#dff0ef" },
    { name: "暖煙茶玻", hex: "#7a5b3e" },
    { name: "乳白玉砂", hex: "#f8f8f5" },
    { name: "冷霧灰玻", hex: "#cbd2d6" },
    { name: "琥珀暖玻", hex: "#c89962" },
    { name: "煙燻青黑", hex: "#2a3940" },
  ];

  const NODE_STYLES = [
    { id: "gallery", label: "美術館掛畫" },
    { id: "shelf", label: "實木層板底" },
    { id: "wood-core", label: "檜木紋核心" },
    { id: "stripe", label: "左側模組條" },
    { id: "flat", label: "極簡扁平框" },
    { id: "solid-hero", label: "實心焦點塊" },
    { id: "color-block", label: "角色色塊" },
    { id: "sketchy", label: "手繪白板框" },
  ];

  const NODE_SURFACES = [
    { name: "藝廊純白", hex: "#ffffff" },
    { name: "暖灰泥白", hex: "#faf9f5" },
    { name: "淺石灰", hex: "#f1efe9" },
    { name: "礦物冷白", hex: "#f4f8f8" },
    { name: "暗石面", hex: "#24272a" },
    { name: "深夜靛面", hex: "#17223d" },
  ];

  const TRIM_COLORS = [
    { name: "暖橡木", hex: "#9c6d42" },
    { name: "深胡桃", hex: "#7b3d16" },
    { name: "淺鋁灰", hex: "#cfc9be" },
    { name: "氧化青鋼", hex: "#2c6870" },
    { name: "包浩斯黃", hex: "#d9a404" },
    { name: "霧黑鐵", hex: "#26282b" },
  ];

  const ACCENT_PAIRS = [
    { name: "胡桃 × 板岩藍", accent: "#85421a", link: "#27475e", hero: "#faf4ea" },
    { name: "玻璃青 × 鋼鐵藍", accent: "#185861", link: "#224668", hero: "#f0f7f7" },
    { name: "耐候鏽 × 冷鋼藍", accent: "#9e3b20", link: "#2a435c", hero: "#f9f1ee" },
    { name: "抹茶綠 × 焙茶棕", accent: "#2f6b47", link: "#7a5230", hero: "#edf4ef" },
    { name: "琥珀金 × 月光青", accent: "#e2a45c", link: "#7ac0cc", hero: "#2f271e" },
    { name: "風格紅 × 鈷藍", accent: "#c21e26", link: "#184799", hero: "#fbefef" },
  ];

  const BASE_RECIPE = PRESET_RECIPES["concrete-fluted"];

  /* ---- Composer State ---- */
  const cState = {
    diagram: "architecture",
    recipe: { ...BASE_RECIPE },
    locks: { wall: false, light: false, glass: false, nodes: false, colors: false },
    openLayers: { wall: true, light: false, glass: true, nodes: false, colors: false },
    activeLayer: "glass",
    history: [],
    future: [],
    editingCustomId: null,
    name: "", // what this recipe is called in prompts, links and filenames
    mine: loadMine(),
    mineKept: loadKept(), // the visitor's own diagrams set aside by shared ones and examples, newest last
  };

  /* ---- "My diagram": Mermaid source kept in this browser only ---- */
  const EXAMPLE = {
    zh: {
      title: "訂單系統",
      source: `flowchart LR
  user([顧客]) -->|HTTPS| gw[API Gateway<br/>TLS :443]
  subgraph core [訂單領域]
    order[訂單服務<br/>order-svc]:::core
    pay[付款服務<br/>payment-svc]
    order ==>|扣款| pay
  end
  gw --> order
  order --> db[(PostgreSQL)]
  order -.->|事件| bus[[Kafka]]
  bus -.-> mail[通知服務<br/>Email · 簡訊]
  pay --> bank[銀行 API]:::ext`,
    },
    en: {
      title: "Order system",
      source: `flowchart LR
  user([Customer]) -->|HTTPS| gw[API Gateway<br/>TLS :443]
  subgraph core [Order domain]
    order[Order service<br/>order-svc]:::core
    pay[Payment service<br/>payment-svc]
    order ==>|charge| pay
  end
  gw --> order
  order --> db[(PostgreSQL)]
  order -.->|events| bus[[Kafka]]
  bus -.-> mail[Notifications<br/>Email · SMS]
  pay --> bank[Bank API]:::ext`,
    },
  };

  function loadMine() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_MINE));
      if (saved && typeof saved.source === "string") return { source: saved.source, title: String(saved.title || ""), own: true, plan: null, stats: null, error: null };
    } catch {}
    return null;
  }

  function loadKept() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_MINE_KEPT));
      if (Array.isArray(list)) return list.filter((m) => m && typeof m.source === "string").map((m) => ({ source: m.source, title: String(m.title || "") }));
    } catch {}
    return [];
  }

  function storeSession() {
    const { recipe, name, editingCustomId } = cState;
    try { sessionStorage.setItem(SESSION_RECIPE, JSON.stringify({ recipe, name, editingCustomId })); } catch {}
  }

  function restoreSession() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION_RECIPE));
      const { recipe, invalid } = E.sanitizeRecipe(saved.recipe, BASE_RECIPE);
      if (!invalid.length) Object.assign(cState, { recipe, name: String(saved.name || ""), editingCustomId: saved.editingCustomId || null });
    } catch {}
  }

  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  // Shared diagrams and examples never overwrite what the visitor wrote; it stays a click away.
  function showBorrowed(source, title) {
    const { mine, mineKept } = cState;
    if (mine && mine.own && mine.source.trim()) {
      cState.mineKept = [...mineKept.filter((m) => m.source !== mine.source), { source: mine.source, title: mine.title }].slice(-10);
      store(STORAGE_MINE_KEPT, cState.mineKept);
    }
    setMine(source, title, false);
  }

  // Pressing the button again walks through every diagram kept.
  function restoreKept() {
    const { mine, mineKept } = cState;
    const next = mineKept[mineKept.length - 1];
    const rest = mineKept.slice(0, -1).filter((m) => m.source !== mine.source);
    cState.mineKept = mine.own ? [{ source: mine.source, title: mine.title }, ...rest] : rest;
    store(STORAGE_MINE_KEPT, cState.mineKept);
    setMine(next.source, next.title, true);
    renderComposer();
  }

  // `own` marks text the visitor wrote. Only that is saved.
  function setMine(source, title, own) {
    const res = Flow.parse(source);
    const prev = cState.mine;
    cState.mine = {
      source,
      title,
      own,
      // While the text has an error, keep showing the last diagram that worked.
      plan: res.ok ? Flow.layout(res.graph) : (prev && prev.plan) || null,
      stats: res.ok ? res.graph : null,
      error: res.ok ? null : res.error,
    };
    if (res.ok && res.graph.title && !title) cState.mine.title = res.graph.title;
    if (own) store(STORAGE_MINE, { source, title: cState.mine.title });
  }

  function ensureMine() {
    if (!cState.mine) {
      const ex = EXAMPLE[window.I18N.lang];
      setMine(ex.source, ex.title, false);
    } else if (!cState.mine.plan && !cState.mine.error) {
      setMine(cState.mine.source, cState.mine.title, cState.mine.own);
    }
  }

  const PARSE_ERRORS = {
    empty: "還沒有內容",
    unsupported: "目前只支援 flowchart／graph，還不支援 {0}",
    header: "第一行請寫 flowchart LR 或 graph TD",
    syntax: "看不懂「{0}」",
    unclosed: "括號或引號沒有收尾：「{0}」",
    dangling: "連線後面缺少節點：「{0}」",
    end: "多了一個 end",
    noend: "subgraph「{0}」缺少 end",
    toobig: "圖太大（{0}），請拆成幾張",
  };

  function renderMinePanel(resetText) {
    const panel = byId("minePanel");
    panel.hidden = cState.diagram !== "mine";
    if (panel.hidden) return;
    byId("btnMineRestore").hidden = !cState.mineKept.length;
    const m = cState.mine;
    if (resetText) {
      byId("mineSource").value = m.source;
      byId("mineTitle").value = m.title;
    }
    const status = byId("mineStatus");
    status.classList.toggle("error", Boolean(m.error));
    if (m.error) {
      const why = t(PARSE_ERRORS[m.error.code], m.error.detail);
      status.textContent = m.error.code === "empty" ? why : t("第 {0} 行：{1}", m.error.line, why);
      return;
    }
    status.textContent = [
      t("{0} 個節點 · {1} 條連線", m.stats.nodes.length, m.stats.edges.length),
      m.stats.ignored ? t("已忽略 {0} 行 style／classDef，外觀由風格決定", m.stats.ignored) : "",
      m.stats.nested ? t("巢狀 subgraph 已併入最外層") : "",
    ].filter(Boolean).join(" · ");
  }

  function cloneRecipe(r) { return JSON.parse(JSON.stringify(r)); }

  // Undo/redo also restores which saved style is being edited, so saving never targets the wrong one.
  function snapshot() {
    return { recipe: cloneRecipe(cState.recipe), editingCustomId: cState.editingCustomId, name: cState.name };
  }

  function restoreSnapshot(snap) {
    cState.recipe = snap.recipe;
    cState.editingCustomId = snap.editingCustomId;
    cState.name = snap.name;
    renderComposer();
  }

  function pushHistory() {
    cState.history.push(snapshot());
    if (cState.history.length > 40) cState.history.shift();
    cState.future = [];
  }

  const EYEBROW_FIELDS = ["wallTexture", "glassType", "nodeStyle"];

  // Once the materials change, a caption naming the preset's materials would be wrong.
  function syncEyebrow(before) {
    if (EYEBROW_FIELDS.some((k) => before[k] !== cState.recipe[k])) cState.recipe.eyebrowTag = E.materialEyebrow(cState.recipe);
  }

  function mutateRecipe(patch) {
    pushHistory();
    const before = { ...cState.recipe };
    Object.assign(cState.recipe, patch);
    syncEyebrow(before);
    renderComposer();
  }

  function smartSetWallColor(hex) {
    pushHistory();
    const before = { ...cState.recipe };
    const wasDark = E.isDarkHex(cState.recipe.wallColor);
    const nowDark = E.isDarkHex(hex);
    cState.recipe.wallColor = hex;

    // Automatically harmonize unlocked node/text layers when crossing Light <-> Dark threshold
    if (wasDark !== nowDark) {
      if (!cState.locks.nodes) {
        if (nowDark) {
          cState.recipe.nodeSurface = E.blendHex(hex, "#ffffff", 0.06);
          cState.recipe.nodeSecondary = E.blendHex(hex, "#ffffff", 0.03);
          cState.recipe.nodeHeroFill = E.blendHex(hex, cState.recipe.accentColor, 0.16);
          cState.recipe.trimColor = "#636870";
        } else {
          cState.recipe.nodeSurface = "#faf9f5";
          cState.recipe.nodeSecondary = "#f1f0eb";
          cState.recipe.nodeHeroFill = "#faf4ea";
          cState.recipe.trimColor = "#cfc9be";
        }
      }
      if (!cState.locks.colors) {
        if (nowDark) {
          cState.recipe.inkColor = "#eeede9";
          cState.recipe.mutedColor = "#b6b9be";
          cState.recipe.accentColor = "#e2a45c";
          cState.recipe.linkColor = "#7ac0cc";
        } else {
          cState.recipe.inkColor = "#1c1d1f";
          cState.recipe.mutedColor = "#404347";
          cState.recipe.accentColor = "#85421a";
          cState.recipe.linkColor = "#27475e";
        }
      }
      if (!cState.locks.glass && cState.recipe.glassType !== "none") {
        if (nowDark) {
          cState.recipe.glassType = "smoked";
          cState.recipe.glassColor = "#cde6eb";
          cState.recipe.glassOpacity = 0.12;
          cState.recipe.glassBorderColor = "#b8d4da";
        } else if (cState.recipe.glassType === "smoked") {
          cState.recipe.glassType = "fluted";
          cState.recipe.glassColor = "#e4eceb";
          cState.recipe.glassOpacity = 0.54;
          cState.recipe.glassBorderColor = "#2d3033";
        }
      }
    }
    syncEyebrow(before);
    renderComposer();
  }

  function shuffleUnlocked() {
    pushHistory();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const r = cState.recipe;
    const before = { ...r };
    if (!cState.locks.wall) {
      r.wallTexture = pick(["pcone", "pcone", "cedar", "none", "dots", "grid", "washi"]);
      const wc = pick(WALL_COLORS);
      r.wallColor = wc.hex;
      r.wallIntensity = +(0.10 + Math.random() * 0.08).toFixed(2);
    }
    const dark = E.isDarkHex(r.wallColor);
    if (!cState.locks.light) {
      r.lightMode = pick(["none", "skylight", "dual-beam", "gallery-cone"]);
      r.lightColor = dark ? "#f6d5a0" : pick(["#fff9e8", "#ffffff"]);
      r.lightOpacity = dark ? 0.13 : 0.26;
      r.shadowMode = pick(["soft", "hard", "none", "riso"]);
      r.shadowStrength = dark ? 0.34 : 0.13;
    }
    if (!cState.locks.glass) {
      r.glassType = dark ? pick(["smoked", "none"]) : pick(["fluted", "bronze", "frosted", "clear", "none"]);
      if (r.glassType === "fluted") { r.glassColor = "#e4eceb"; r.glassOpacity = 0.54; r.glassHardware = "rail"; r.glassBorderColor = "#2d3033"; }
      else if (r.glassType === "bronze") { r.glassColor = "#7a5b3e"; r.glassOpacity = 0.34; r.glassHardware = "none"; r.glassBorderColor = "#684a2e"; }
      else if (r.glassType === "frosted") { r.glassColor = "#f8f8f5"; r.glassOpacity = 0.62; r.glassHardware = "none"; r.glassBorderColor = "#606468"; }
      else if (r.glassType === "clear") { r.glassColor = "#d6ecec"; r.glassOpacity = 0.50; r.glassHardware = "pins"; r.glassBorderColor = "#185861"; }
      else if (r.glassType === "smoked") { r.glassColor = "#cde6eb"; r.glassOpacity = 0.12; r.glassHardware = "none"; r.glassBorderColor = "#b8d4da"; }
    }
    if (!cState.locks.nodes) {
      r.nodeStyle = pick(["gallery", "shelf", "wood-core", "stripe", "flat", "solid-hero", "color-block"]);
      r.nodeRadius = pick([0, 0, 2, 6]);
      if (dark) {
        r.nodeSurface = E.blendHex(r.wallColor, "#ffffff", 0.06);
        r.nodeSecondary = E.blendHex(r.wallColor, "#ffffff", 0.03);
        r.trimColor = "#636870";
      } else {
        r.nodeSurface = pick(["#ffffff", "#faf9f5", "#f9fafa"]);
        r.nodeSecondary = pick(["#f1f0eb", "#eff2f1", "#f3f2ee"]);
        r.trimColor = pick(["#9c6d42", "#cfc9be", "#8d9698", "#7b3d16"]);
      }
    }
    if (!cState.locks.colors) {
      if (dark) {
        r.inkColor = "#eeede9"; r.mutedColor = "#b6b9be";
        r.accentColor = pick(["#e2a45c", "#e8a838", "#6ba4ff", "#86f5ac"]);
        r.linkColor = pick(["#7ac0cc", "#67c1d6", "#7ec8e3"]);
        r.nodeHeroFill = E.blendHex(r.wallColor, r.accentColor, 0.16);
      } else {
        const pair = pick(ACCENT_PAIRS.filter((p) => !E.isDarkHex(p.hero)));
        r.inkColor = "#1c1d1f"; r.mutedColor = "#404347";
        r.accentColor = pair.accent; r.linkColor = pair.link;
        if (!cState.locks.nodes) r.nodeHeroFill = pair.hero;
      }
      r.titleFont = pick(["sans", "sans", "serif", "mono"]);
      r.headerBar = { fluted: "fluted", bronze: "bronze", clear: "clear" }[r.glassType] || (r.nodeStyle === "wood-core" ? "wood" : "rule");
    }
    cState.recipe = E.autoFixContrast(cState.recipe);
    syncEyebrow(before);
    renderComposer();
    toast(t("已依未鎖定圖層混搭新組合 🎲"));
  }

  function loadPreset(slug) {
    let base = PRESET_RECIPES[slug];
    if (!base && window.DIAGRAM_GALLERY_CATALOG) {
      const meta = window.DIAGRAM_GALLERY_CATALOG.styles.find((s) => s.id === slug);
      if (meta) {
        const dark = meta.mode === "dark";
        const sw = meta.swatches;
        const wall = (meta.cssVars && meta.cssVars["--color-paper"]) || sw[0].hex;
        const ink = (meta.cssVars && meta.cssVars["--color-ink"]) || (dark ? "#eeede9" : "#1c1d1f");
        const muted = (meta.cssVars && meta.cssVars["--color-muted"]) || (dark ? "#b0b4bc" : "#45484e");
        const accent = (meta.cssVars && meta.cssVars["--color-accent"]) || sw[3]?.hex || "#1b4f9c";
        base = {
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
          eyebrowTag: `${meta.enName.toUpperCase()}`, headerBar: "rule",
        };
      }
    }
    if (!base) return false;
    const meta = window.DIAGRAM_GALLERY_CATALOG.styles.find((s) => s.id === slug);
    loadRecipe(base, meta ? window.GalleryApp ? window.GalleryApp.styleName(meta) : meta.name : "", null);
    return true;
  }

  function loadRecipe(recipe, name, editingCustomId) {
    pushHistory();
    cState.recipe = cloneRecipe(recipe);
    cState.editingCustomId = editingCustomId || null;
    cState.name = name || "";
    renderComposer();
  }

  /* ---- Custom Styles Persistence ---- */
  function buildCustomEntry(id, name, recipe, savedAt) {
    const r = cloneRecipe(recipe);
    return {
      id,
      name,
      enName: "Custom studio recipe",
      category: "custom-user",
      mode: E.isDarkHex(r.wallColor) ? "dark" : "light",
      featured: false,
      isUserCustom: true,
      tags: [
        "自訂",
        r.wallTexture === "pcone" || r.wallTexture === "cedar" ? "清水模" : "客製",
        ...(r.glassType !== "none" ? ["玻璃"] : []),
        ...(r.lightMode !== "none" ? ["光影"] : []),
        ...(r.nodeStyle === "wood-core" || r.nodeStyle === "shelf" ? ["木作"] : []),
        ...(r.nodeStyle === "gallery" ? ["家具掛飾"] : []),
      ],
      inspiration: t("使用者於材質工坊自訂組裝"),
      summary: buildBOMText(r),
      bestFor: t("自訂專案架構、流程與時序圖表"),
      swatches: [
        { name: t("底牆"), hex: r.wallColor },
        { name: t("玻璃"), hex: r.glassColor },
        { name: t("節點"), hex: r.nodeSurface },
        { name: t("焦點"), hex: r.accentColor },
        { name: t("遠端"), hex: r.linkColor },
      ],
      diagrams: ["architecture", "flowchart", "sequence"],
      recipe: r,
      prompt: E.buildPromptFromRecipe(r, name),
      savedAt,
    };
  }

  // Rebuild every entry from its name and validated recipe, so nothing stored is trusted as markup.
  function loadCustomStyles() {
    let stored;
    try { stored = JSON.parse(localStorage.getItem(STORAGE_CUSTOM)); } catch { return []; }
    if (!Array.isArray(stored)) return [];
    return stored
      .filter((x) => x && /^custom-[\w-]+$/.test(x.id) && x.recipe && typeof x.recipe === "object")
      .map((x) => buildCustomEntry(
        x.id,
        String(x.name),
        E.sanitizeRecipe(x.recipe, BASE_RECIPE).recipe,
        x.savedAt,
      ));
  }

  // Accepted submissions live in community/*.json and reach the page through catalog.js.
  function loadCommunityStyles() {
    return (window.DIAGRAM_GALLERY_CATALOG.community || []).map((x) => ({
      ...buildCustomEntry(x.id, x.name, E.sanitizeRecipe(x.recipe, BASE_RECIPE).recipe),
      enName: "",
      category: "community",
      isUserCustom: false,
      isCommunity: true,
      inspiration: x.inspiration,
      author: Share.GITHUB_HANDLE.test(x.author) ? x.author : "",
    }));
  }

  // Returns false when the browser refuses to store (quota exceeded, storage disabled).
  function saveCustomStyles(arr) {
    try {
      localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(arr));
      return true;
    } catch { return false; }
  }

  function saveCurrentAsCustom() {
    const list = loadCustomStyles();
    const editing = list.find((x) => x.id === cState.editingCustomId);
    const name = window.prompt(
      editing
        ? t("為這套自訂材質風格命名（沿用「{0}」會更新原本那套，改名則另存成新的一套）：", editing.name)
        : t("為這套自訂材質風格命名："),
      editing ? editing.name : t("我的材質組合 #{0}", list.length + 1),
    );
    if (!name || !name.trim()) return;
    const cleanName = name.trim();
    const isUpdate = Boolean(editing) && cleanName === editing.name;
    const id = isUpdate ? editing.id : `custom-${Date.now().toString(36)}`;
    const entry = buildCustomEntry(id, cleanName, cState.recipe, new Date().toISOString());
    const next = isUpdate ? list.map((x) => (x.id === id ? entry : x)) : [entry, ...list];
    if (!saveCustomStyles(next)) {
      toast(t("儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份"));
      return;
    }
    cState.editingCustomId = id;
    cState.name = cleanName;
    if (window.GalleryApp) {
      window.GalleryApp.refreshCustomStyles();
      toast(t(isUpdate ? "已更新「{0}」✓" : "已儲存「{0}」到「我的自訂」✓", cleanName));
    }
  }

  function deleteCustomStyle(id) {
    if (!saveCustomStyles(loadCustomStyles().filter((x) => x.id !== id))) {
      toast(t("刪除失敗：瀏覽器已停用儲存"));
      return;
    }
    if (cState.editingCustomId === id) cState.editingCustomId = null;
    if (window.GalleryApp) {
      window.GalleryApp.refreshCustomStyles();
      toast(t("已刪除自訂風格"));
    }
  }

  /* ---- Export ---- */
  const slugify = (name) => name.trim().toLowerCase().replace(/[\s/\\:*?"<>|]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

  function exportBasename() {
    if (cState.diagram === "mine") return slugify(cState.mine.title) || "diagram";
    return `${slugify(cState.name) || "custom"}-${cState.diagram}`;
  }

  // Links and files must hold what the visitor sees, which a source with an error cannot give.
  function blockedByError() {
    if (cState.diagram !== "mine" || !cState.mine.error) return false;
    toast(t("請先修正 Mermaid 語法，再匯出或分享"));
    return true;
  }

  /* ---- Enlarged view ---- */
  const zoom = { scale: 1, width: 0 };
  function setZoom(scale) {
    const body = byId("zoomBody");
    const next = Math.min(4, Math.max(0.25, scale));
    const midX = (body.scrollLeft + body.clientWidth / 2) / zoom.scale;
    const midY = (body.scrollTop + body.clientHeight / 2) / zoom.scale;
    zoom.scale = next;
    body.querySelector("svg").style.width = `${Math.round(zoom.width * next)}px`;
    body.scrollTo(midX * next - body.clientWidth / 2, midY * next - body.clientHeight / 2);
    byId("zoomLevel").textContent = `${Math.round(next * 100)}%`;
  }

  function openZoom() {
    const body = byId("zoomBody");
    body.style.background = cState.recipe.wallColor;
    body.innerHTML = E.renderDiagramSVG(cState.diagram, cState.recipe, "zoom", cState.mine && { ...cState.mine, heading: true });
    zoom.width = body.querySelector("svg").viewBox.baseVal.width;
    byId("zoomDialog").showModal();
    zoom.scale = 1;
    setZoom(Math.max(1, Math.min(2, body.clientWidth / zoom.width)));
    body.scrollTo(0, 0);
  }

  async function downloadCurrent(kind) {
    if (blockedByError()) return;
    const content = kind === "html"
      ? E.buildStandaloneHTML(cState.diagram, cState.recipe, "", cState.mine)
      : E.renderDiagramSVG(cState.diagram, cState.recipe, "dsg", cState.mine && { ...cState.mine, heading: true });
    try {
      toast(t("已下載 {0}", await Share.download(kind, exportBasename(), content)));
    } catch {
      toast(t("匯出失敗，請改用線上版網站再試"));
    }
  }

  function downloadAll3HTML() {
    ["architecture", "flowchart", "sequence"].forEach((d, i) => {
      setTimeout(() => Share.download("html", `${slugify(cState.name) || "custom"}-${d}`, E.buildStandaloneHTML(d, cState.recipe)), i * 240);
    });
    toast(t("正在下載全套 3 份獨立 HTML（架構 / 流程 / 時序）"));
  }

  function shareUrl() {
    return `${Share.siteBase()}#r/${Share.encodeRecipe({ name: cState.name, diagram: cState.diagram, recipe: cState.recipe, mine: cState.mine })}`;
  }

  /* ---- Submit to the gallery: a pre-filled GitHub issue ---- */
  function openSubmitDialog() {
    byId("submitName").value = cState.name;
    byId("submitError").textContent = "";
    byId("submitDialog").showModal();
  }

  function sendSubmission(e) {
    const name = byId("submitName").value.trim();
    const inspiration = byId("submitInspiration").value.trim();
    const author = byId("submitAuthor").value.trim().replace(/^@/, "");
    const problem = !name || !inspiration ? "請填寫風格名稱與靈感來源" : author && !Share.GITHUB_HANDLE.test(author) ? "GitHub 帳號格式不正確" : "";
    if (problem) {
      e.preventDefault();
      byId("submitError").textContent = t(problem);
      return;
    }
    window.open(Share.submissionUrl({ name, inspiration, author, recipe: cState.recipe }), "_blank", "noopener");
  }

  function buildBOMText(r) {
    return [
      `${t("牆：")}${E.shortLabel("wallTexture", r.wallTexture)} ${r.wallColor}`,
      `${t("玻：")}${r.glassType === "none" ? t("無") : E.shortLabel("glassType", r.glassType)}`,
      `${t("框：")}${E.shortLabel("nodeStyle", r.nodeStyle)} ${r.nodeSurface}`,
      `${t("光：")}${r.lightMode === "none" ? t("無") : E.shortLabel("lightMode", r.lightMode)} / ${E.shortLabel("shadowMode", r.shadowMode)}`,
      `${t("主色：")}${r.accentColor}`,
    ].join(" · ");
  }

  /* ---- Render Composer Stage + 5-Layer Sample Drawer ---- */
  function renderStage() {
    const r = cState.recipe;
    const isMine = cState.diagram === "mine";
    if (isMine) ensureMine();
    const meta = isMine ? { title: cState.mine.title } : E.diagramMeta(cState.diagram);
    const hbar = E.getHeaderBarMarkup(r);
    const hFont = r.titleFont === "serif" ? E.FONT_SERIF : r.titleFont === "mono" ? E.FONT_MONO : E.FONT_SANS;
    const hWeight = r.titleFont === "serif" ? 400 : 500;
    const borderCol = E.isDarkHex(r.wallColor) ? "rgba(255,255,255,0.14)" : "rgba(24,26,28,0.16)";
    const drawable = !isMine || cState.mine.plan;
    storeSession();

    const stageEl = byId("composerStage");
    stageEl.style.background = r.wallColor;
    stageEl.style.color = r.inkColor;
    stageEl.innerHTML = `
      <style>.comp-preview-frame ${hbar.css}</style>
      <div class="comp-preview-frame" data-raw>
        ${hbar.html}
        ${isMine ? "" : `<p class="comp-eyebrow" style="color:${r.mutedColor}">${meta.eyebrow} · ${E.escapeHtml((r.eyebrowTag || "CUSTOM STUDIO").toUpperCase())}</p>`}
        ${meta.title ? `<h2 class="comp-h1" style="font-family:${hFont};font-weight:${hWeight};color:${r.inkColor}">${E.escapeHtml(meta.title)}</h2>` : ""}
        <div class="comp-svg-box${isMine ? " is-mine" : ""}" style="border:1px solid ${borderCol}">
          ${drawable
            ? E.renderDiagramSVG(cState.diagram, r, "live", cState.mine)
            : `<p class="mine-empty">${t("貼上 Mermaid 後，圖會出現在這裡。")}</p>`}
        </div>
      </div>
      ${drawable ? `<button class="btn btn-sm stage-zoom" data-zoom-open>⤢ ${t("放大")}</button>` : ""}`;

    byId("composerBom").textContent = buildBOMText(r);
    const wcag = E.evaluateRecipeContrast(r);
    const badge = byId("wcagBadge");
    badge.className = `wcag-pill ${wcag.ok ? "ok" : "warn"}`;
    badge.innerHTML = wcag.ok
      ? `WCAG AA ✓ <span>${wcag.minRatio.toFixed(1)}:1</span>`
      : `⚠ ${t(wcag.worst.label)} ${wcag.minRatio.toFixed(1)}:1 · ${t("點擊自動修正")}`;
    badge.title = t(wcag.ok ? "所有文字與底色皆通過 ≥ 4.5:1 對比檢查" : "點擊一鍵微調墨色與強調色至 WCAG AA ≥ 4.5:1");
    badge.onclick = wcag.ok ? null : () => {
      pushHistory();
      cState.recipe = E.autoFixContrast(cState.recipe);
      renderComposer();
      toast(t("已自動修正對比度至 WCAG AA ✓"));
    };
  }

  function renderComposer() {
    renderStage();
    renderMinePanel(true);
    document.querySelectorAll("#composerDiagSwitch button").forEach((b) => {
      const on = b.dataset.cdiag === cState.diagram;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    byId("composerPresetSelect").options[0].textContent = cState.name ? t("基底：{0}", cState.name) : t("載入現成風格當基底…");
    byId("composerHint").hidden = cState.diagram === "mine";
    byId("btnCompUndo").disabled = cState.history.length === 0;
    byId("btnCompRedo").disabled = cState.future.length === 0;
    renderDrawer();
  }

  function renderLayerHead(key, num, title, summary) {
    const locked = cState.locks[key];
    const open = cState.openLayers[key];
    const active = cState.activeLayer === key ? "is-active" : "";
    return `
      <div class="layer-head ${active}" data-toggle-layer="${key}">
        <div class="layer-head-left">
          <span class="layer-num">${num}</span>
          <div>
            <div class="layer-name">${title}</div>
            <div class="layer-mini">${summary}</div>
          </div>
        </div>
        <div class="layer-head-right">
          <button class="lock-btn ${locked ? "locked" : ""}" data-lock="${key}" title="${locked ? "已鎖定（混搭時不變更）" : "未鎖定"}">${locked ? "🔒" : "🔓"}</button>
          <span class="chev">${open ? "▾" : "▸"}</span>
        </div>
      </div>`;
  }

  function swatchStrip(list, currentHex, attrName, customPickerId) {
    const chips = list.map((c) => {
      const sel = currentHex.toLowerCase() === c.hex.toLowerCase() ? "selected" : "";
      return `<button class="c-swatch ${sel}" style="background:${c.hex}" title="${t(c.name)} ${c.hex}" aria-label="${t(c.name)} ${c.hex}" data-swatch-field="${attrName}" data-swatch-val="${c.hex}"></button>`;
    }).join("");
    return `
      <div class="c-swatch-row">
        ${chips}
        <label class="c-picker-btn" title="自訂任意顏色">
          <input type="color" id="${customPickerId}" value="${currentHex}" data-color-field="${attrName}" />
          <span>+</span>
        </label>
        <span class="c-hex-readout">${currentHex}</span>
      </div>`;
  }

  function renderDrawer() {
    const r = cState.recipe;
    const el = byId("composerDrawer");
    const scrollTop = el.scrollTop;

    const wallDark = E.isDarkHex(r.wallColor);
    const tileInk = wallDark ? "rgba(255,255,255,0.34)" : "rgba(25,27,30,0.32)";
    const tileLine = wallDark ? "rgba(255,255,255,0.18)" : "rgba(25,27,30,0.13)";
    const wallTiles = WALL_TEXTURES.map((t) => {
      const pv = t.preview
        .replace(/rgba\(25,27,30,0\.34\)/g, tileInk)
        .replace(/rgba\(25,30,36,0\.28\)/g, tileInk)
        .replace(/rgba\(25,27,30,0\.12\)/g, tileLine)
        .replace(/rgba\(25,30,36,0\.12\)/g, tileLine)
        .replace(/rgba\(25,25,24,0\.12\)/g, tileLine)
        .replace(/rgba\(110,82,48,0\.14\)/g, tileLine);
      return `
      <button class="mat-tile ${r.wallTexture === t.id ? "active" : ""}" data-field="wallTexture" data-val="${t.id}">
        <span class="mat-preview" style="--sw-bg:${r.wallColor};${pv}"></span>
        <span class="mat-label">${t.label}</span>
      </button>`;
    }).join("");

    const lightTiles = LIGHT_MODES.map((t) =>
      `<button class="pill-choice ${r.lightMode === t.id ? "active" : ""}" data-field="lightMode" data-val="${t.id}">${t.label}</button>`
    ).join("");

    const shadowTiles = SHADOW_MODES.map((t) =>
      `<button class="pill-choice ${r.shadowMode === t.id ? "active" : ""}" data-field="shadowMode" data-val="${t.id}">${t.label}</button>`
    ).join("");

    const glassTiles = GLASS_TYPES.map((g) => `
      <button class="mat-tile ${r.glassType === g.id ? "active" : ""}" data-glass-preset="${g.id}">
        <span class="mat-preview" style="${g.preview}"></span>
        <span class="mat-label">${g.label}</span>
      </button>`).join("");

    const nodeTiles = NODE_STYLES.map((n) =>
      `<button class="pill-choice ${r.nodeStyle === n.id ? "active" : ""}" data-field="nodeStyle" data-val="${n.id}">${n.label}</button>`
    ).join("");

    const pairBtns = ACCENT_PAIRS.map((p, i) => `
      <button class="pair-btn" data-pair-idx="${i}" title="${t(p.name)}">
        <span class="pair-dots"><i style="background:${p.accent}"></i><i style="background:${p.link}"></i></span>
        <span>${p.name}</span>
      </button>`).join("");

    el.innerHTML = `
      <!-- Layer 1: Wall -->
      <section class="layer-card ${cState.activeLayer === "wall" ? "highlight" : ""}" id="layer-wall">
        ${renderLayerHead("wall", "01", "底牆材質", `${E.shortLabel("wallTexture", r.wallTexture)} · ${r.wallColor}`)}
        ${cState.openLayers.wall ? `
          <div class="layer-body">
            <div class="mat-grid">${wallTiles}</div>
            <div class="ctrl-label">底牆色彩（選深色自動切換暗室文字）</div>
            ${swatchStrip(WALL_COLORS, r.wallColor, "wallColor", "pickWallColor")}
            ${r.wallTexture !== "none" ? `
              <div class="slider-row">
                <span>紋理濃淡</span>
                <input type="range" min="0.04" max="0.28" step="0.01" value="${r.wallIntensity}" data-range="wallIntensity" />
                <span class="slider-val">${Math.round(r.wallIntensity * 100)}%</span>
              </div>` : ""}
          </div>` : ""}
      </section>

      <!-- Layer 2: Light & Shadow -->
      <section class="layer-card ${cState.activeLayer === "light" ? "highlight" : ""}" id="layer-light">
        ${renderLayerHead("light", "02", "空間光影", `${E.shortLabel("lightMode", r.lightMode)} · ${E.shortLabel("shadowMode", r.shadowMode)}`)}
        ${cState.openLayers.light ? `
          <div class="layer-body">
            <div class="ctrl-label">自然採光光束</div>
            <div class="pill-grid">${lightTiles}</div>
            ${r.lightMode !== "none" ? `
              <div class="ctrl-label">光束色溫</div>
              ${swatchStrip(LIGHT_COLORS, r.lightColor, "lightColor", "pickLightColor")}
              <div class="slider-row">
                <span>光束強度</span>
                <input type="range" min="0.06" max="0.48" step="0.02" value="${r.lightOpacity}" data-range="lightOpacity" />
                <span class="slider-val">${Math.round(r.lightOpacity * 100)}%</span>
              </div>` : ""}
            <div class="ctrl-label" style="margin-top:0.55rem">物件離牆陰影 / 錯版</div>
            <div class="pill-grid">${shadowTiles}</div>
            ${r.shadowMode !== "none" ? `
              <div class="slider-row">
                <span>陰影濃度</span>
                <input type="range" min="0.05" max="0.42" step="0.01" value="${r.shadowStrength}" data-range="shadowStrength" />
                <span class="slider-val">${Math.round(r.shadowStrength * 100)}%</span>
              </div>` : ""}
          </div>` : ""}
      </section>

      <!-- Layer 3: Glass Partitions -->
      <section class="layer-card ${cState.activeLayer === "glass" ? "highlight" : ""}" id="layer-glass">
        ${renderLayerHead("glass", "03", "玻璃隔間", r.glassType === "none" ? "極簡細線（無玻璃）" : `${E.shortLabel("glassType", r.glassType)} · ${r.glassColor}`)}
        ${cState.openLayers.glass ? `
          <div class="layer-body">
            <div class="mat-grid mat-grid-3">${glassTiles}</div>
            ${r.glassType !== "none" ? `
              <div class="ctrl-label">玻璃著色</div>
              ${swatchStrip(GLASS_COLORS, r.glassColor, "glassColor", "pickGlassColor")}
              <div class="slider-row">
                <span>玻璃霧度</span>
                <input type="range" min="0.08" max="0.86" step="0.02" value="${r.glassOpacity}" data-range="glassOpacity" />
                <span class="slider-val">${Math.round(r.glassOpacity * 100)}%</span>
              </div>
              <div class="ctrl-label">隔間五金樣式</div>
              <div class="pill-grid">
                <button class="pill-choice ${r.glassHardware === "none" ? "active" : ""}" data-field="glassHardware" data-val="none">無五金</button>
                <button class="pill-choice ${r.glassHardware === "rail" ? "active" : ""}" data-field="glassHardware" data-val="rail">上下鋁框軌</button>
                <button class="pill-choice ${r.glassHardware === "pins" ? "active" : ""}" data-field="glassHardware" data-val="pins">點支角釘</button>
              </div>
              <div class="ctrl-label">玻璃框／五金色彩</div>
              ${swatchStrip([
                { name: "霧黑鋁", hex: "#2d3033" },
                { name: "古銅棕", hex: "#684a2e" },
                { name: "低鐵青", hex: "#185861" },
                { name: "陽極銀", hex: "#606468" },
                { name: "月銀白", hex: "#b8d4da" },
              ], r.glassBorderColor, "glassBorderColor", "pickGlassBorder")}` : ""}
          </div>` : ""}
      </section>

      <!-- Layer 4: Nodes (Furniture & Wall-Art) -->
      <section class="layer-card ${cState.activeLayer === "nodes" ? "highlight" : ""}" id="layer-nodes">
        ${renderLayerHead("nodes", "04", "家具與掛飾", `${E.shortLabel("nodeStyle", r.nodeStyle)} · rx ${r.nodeRadius}`)}
        ${cState.openLayers.nodes ? `
          <div class="layer-body">
            <div class="ctrl-label">物件語彙與收邊工藝</div>
            <div class="pill-grid">${nodeTiles}</div>
            <div class="ctrl-label">主物件表面色（避免被牆吃掉）</div>
            ${swatchStrip(NODE_SURFACES, r.nodeSurface, "nodeSurface", "pickNodeSurface")}
            <div class="ctrl-label">核心主件面色</div>
            ${swatchStrip([
              { name: "棉紙白", hex: "#faf4ea" },
              { name: "淡檜木", hex: "#f5ebd9" },
              { name: "冰青白", hex: "#f1f7f7" },
              { name: "柔藍底", hex: "#e6effa" },
              { name: "暗木面", hex: "#2f271e" },
              { name: "深海面", hex: "#182c4e" },
            ], r.nodeHeroFill, "nodeHeroFill", "pickHeroFill")}
            <div class="ctrl-label">層板／模組條／收邊色</div>
            ${swatchStrip(TRIM_COLORS, r.trimColor, "trimColor", "pickTrimColor")}
            <div class="ctrl-label">導角造型</div>
            <div class="pill-grid">
              <button class="pill-choice ${r.nodeRadius === 0 ? "active" : ""}" data-num-field="nodeRadius" data-val="0">純直角 0px</button>
              <button class="pill-choice ${r.nodeRadius === 2 ? "active" : ""}" data-num-field="nodeRadius" data-val="2">微倒角 2px</button>
              <button class="pill-choice ${r.nodeRadius === 6 ? "active" : ""}" data-num-field="nodeRadius" data-val="6">柔圓角 6px</button>
            </div>
          </div>` : ""}
      </section>

      <!-- Layer 5: Colors, Routes & Typography -->
      <section class="layer-card ${cState.activeLayer === "colors" ? "highlight" : ""}" id="layer-colors">
        ${renderLayerHead("colors", "05", "色彩、動線與字體", `${r.accentColor} / ${r.linkColor} · ${r.titleFont}`)}
        ${cState.openLayers.colors ? `
          <div class="layer-body">
            <div class="ctrl-label">建築策展主題配色組合</div>
            <div class="pair-grid">${pairBtns}</div>
            <div class="ctrl-label">核心焦點主色</div>
            ${swatchStrip([
              { name: "胡桃褐", hex: "#85421a" },
              { name: "氧化青", hex: "#185861" },
              { name: "耐候鏽", hex: "#9e3b20" },
              { name: "工程藍", hex: "#1b4f9c" },
              { name: "抹茶綠", hex: "#2f6b47" },
              { name: "琥珀金", hex: "#e2a45c" },
            ], r.accentColor, "accentColor", "pickAccentColor")}
            <div class="ctrl-label">遠端 API 連線色</div>
            ${swatchStrip([
              { name: "板岩藍", hex: "#27475e" },
              { name: "鋼鐵藍", hex: "#224668" },
              { name: "氧化青", hex: "#2c4c48" },
              { name: "焙茶棕", hex: "#7a5230" },
              { name: "月光青", hex: "#7ac0cc" },
              { name: "原色藍", hex: "#184799" },
            ], r.linkColor, "linkColor", "pickLinkColor")}
            <div class="ctrl-label">主墨文字色</div>
            ${swatchStrip([
              { name: "炭墨", hex: "#1c1d1f" },
              { name: "藏青", hex: "#1a2744" },
              { name: "墨松", hex: "#1f2e24" },
              { name: "鈷藍", hex: "#1d4499" },
              { name: "石灰白", hex: "#eeede9" },
              { name: "磷光綠", hex: "#86f5ac" },
            ], r.inkColor, "inkColor", "pickInkColor")}
            <div class="ctrl-label">連線線寬</div>
            <div class="pill-grid">
              <button class="pill-choice ${r.strokeWeight === 0.9 ? "active" : ""}" data-num-field="strokeWeight" data-val="0.9">極細 0.9</button>
              <button class="pill-choice ${r.strokeWeight === 1.1 ? "active" : ""}" data-num-field="strokeWeight" data-val="1.1">標準 1.1</button>
              <button class="pill-choice ${r.strokeWeight === 1.6 ? "active" : ""}" data-num-field="strokeWeight" data-val="1.6">粗線 1.6</button>
              <button class="pill-choice ${r.strokeWeight === 2.1 ? "active" : ""}" data-num-field="strokeWeight" data-val="2.1">地鐵 2.1</button>
            </div>
            <div class="ctrl-label">標題字體與頁首飾條</div>
            <div class="pill-grid">
              <button class="pill-choice ${r.titleFont === "sans" ? "active" : ""}" data-field="titleFont" data-val="sans">現代無襯線</button>
              <button class="pill-choice ${r.titleFont === "serif" ? "active" : ""}" data-field="titleFont" data-val="serif">編輯部襯線</button>
              <button class="pill-choice ${r.titleFont === "mono" ? "active" : ""}" data-field="titleFont" data-val="mono">工程等寬</button>
            </div>
            <div class="pill-grid" style="margin-top:0.35rem">
              ${[
                ["none", "無飾條"], ["rule", "細黑線"], ["fluted", "長虹條"], ["bronze", "茶玻條"],
                ["triad", "三材條"], ["light-slit", "光縫線"], ["wood", "木格柵"], ["clear", "清玻線"], ["primaries", "原色條"], ["poster", "海報帶"],
              ].map(([id, lb]) => `<button class="pill-choice ${r.headerBar === id ? "active" : ""}" data-field="headerBar" data-val="${id}">${lb}</button>`).join("")}
            </div>
          </div>` : ""}
      </section>`;
    localize(el);
    el.scrollTop = scrollTop;
  }

  /* ---- Populate Preset Selector & Bind All Composer Events ---- */
  function fillPresetSelect() {
    byId("composerPresetSelect").innerHTML = `<option value="">${t("載入現成風格當基底…")}</option>` +
      window.DIAGRAM_GALLERY_CATALOG.styles.map((s) =>
        `<option value="${s.id}">${window.I18N.lang === "en" ? s.enName : `${s.name}（${s.enName}）`}</option>`
      ).join("");
  }

  function initComposer() {
    restoreSession();
    fillPresetSelect();
    byId("composerPresetSelect").onchange = (e) => {
      if (!e.target.value) return;
      loadPreset(e.target.value);
      toast(t("已載入「{0}」為基底", cState.name));
      e.target.value = "";
    };

    byId("composerDiagSwitch").onclick = (e) => {
      const btn = e.target.closest("[data-cdiag]");
      if (!btn) return;
      cState.diagram = btn.dataset.cdiag;
      renderComposer();
      window.GalleryApp.syncUrl("replace");
    };

    // My diagram
    let typing = null;
    const readMine = () => {
      setMine(byId("mineSource").value, byId("mineTitle").value.trim(), true);
      renderStage();
      renderMinePanel(false);
    };
    byId("mineSource").addEventListener("input", () => { clearTimeout(typing); typing = setTimeout(readMine, 160); });
    byId("mineTitle").addEventListener("input", () => { clearTimeout(typing); typing = setTimeout(readMine, 160); });
    byId("btnMineFlip").onclick = () => {
      const box = byId("mineSource");
      const flip = { LR: "TD", RL: "TD", TD: "LR", TB: "LR", BT: "LR" };
      box.value = box.value.replace(/^(\s*(?:flowchart|graph))\b(?:([ \t]+)(LR|RL|TD|TB|BT)\b)?/m, (m, head, gap, dir) => `${head} ${flip[dir] || "LR"}`);
      readMine();
    };
    byId("btnMineExample").onclick = () => {
      const ex = EXAMPLE[window.I18N.lang];
      showBorrowed(ex.source, ex.title);
      renderComposer();
    };
    byId("btnMineRestore").onclick = restoreKept;

    byId("btnCompShuffle").onclick = shuffleUnlocked;
    byId("btnCompUndo").onclick = () => {
      if (!cState.history.length) return;
      cState.future.push(snapshot());
      restoreSnapshot(cState.history.pop());
    };
    byId("btnCompRedo").onclick = () => {
      if (!cState.future.length) return;
      cState.history.push(snapshot());
      restoreSnapshot(cState.future.pop());
    };

    // Export / Save Buttons
    byId("btnCompSave").onclick = saveCurrentAsCustom;
    byId("btnCompShare").onclick = () => {
      if (!blockedByError()) window.GalleryApp.shareLink(shareUrl(), cState.name || t("自訂材質風格"));
    };
    byId("btnCompSubmit").onclick = openSubmitDialog;
    byId("submitForm").addEventListener("submit", (e) => { if (e.submitter && e.submitter.value === "send") sendSubmission(e); });
    byId("btnCompCopyPrompt").onclick = () => {
      const name = cState.name || t("自訂材質風格");
      window.GalleryApp.copyText(E.buildPromptFromRecipe(cState.recipe, name), t("「{0}」風格 Prompt", name));
    };
    for (const kind of ["svg", "png", "html"]) byId(`btnCompDl-${kind}`).onclick = () => downloadCurrent(kind);
    byId("btnCompDownloadAll").onclick = downloadAll3HTML;
    byId("btnCompCopyJson").onclick = () => window.GalleryApp.copyText(JSON.stringify(cState.recipe, null, 2), t("5 層配方 JSON"));
    byId("btnCompImportJson").onclick = () => {
      const raw = window.prompt(t("貼上先前匯出的 5 層配方 JSON："));
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed.wallColor || !parsed.inkColor) throw new Error("missing fields");
        const { recipe, invalid } = E.sanitizeRecipe(parsed, cState.recipe);
        if (invalid.length) {
          toast(t("未匯入，JSON 欄位值無效：{0}", invalid.join(", ")));
          return;
        }
        loadRecipe(recipe, "", null);
        toast(t("已成功匯入配方 JSON ✓"));
      } catch {
        toast(t("JSON 格式錯誤，請確認後再試"));
      }
    };

    // Direct Click-to-Select Layer on the Live SVG Canvas!
    byId("btnZoomIn").onclick = () => setZoom(zoom.scale * 1.25);
    byId("btnZoomOut").onclick = () => setZoom(zoom.scale / 1.25);
    byId("btnZoomClose").onclick = () => byId("zoomDialog").close();
    byId("zoomDialog").addEventListener("close", () => { byId("zoomBody").innerHTML = ""; });
    byId("composerStage").addEventListener("click", (e) => {
      if (e.target.closest("[data-zoom-open]")) { openZoom(); return; }
      const target = e.target.closest("[data-layer]");
      if (!target) return;
      const map = { wall: "wall", glass: "glass", nodes: "nodes", connectors: "colors" };
      const layer = map[target.dataset.layer];
      if (!layer) return;
      cState.activeLayer = layer;
      cState.openLayers[layer] = true;
      renderDrawer();
      const card = byId(`layer-${layer}`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Drawer Click & Input Delegation
    const drawer = byId("composerDrawer");
    drawer.addEventListener("click", (e) => {
      const lockBtn = e.target.closest("[data-lock]");
      if (lockBtn) {
        e.stopPropagation();
        const k = lockBtn.dataset.lock;
        cState.locks[k] = !cState.locks[k];
        renderDrawer();
        return;
      }

      const head = e.target.closest("[data-toggle-layer]");
      if (head) {
        const k = head.dataset.toggleLayer;
        cState.openLayers[k] = !cState.openLayers[k];
        cState.activeLayer = k;
        renderDrawer();
        return;
      }

      const glassPreset = e.target.closest("[data-glass-preset]");
      if (glassPreset) {
        const g = glassPreset.dataset.glassPreset;
        const patch = { glassType: g };
        if (g === "fluted") Object.assign(patch, { glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail" });
        else if (g === "bronze") Object.assign(patch, { glassColor: "#7a5b3e", glassOpacity: 0.34, glassBorderColor: "#684a2e", glassHardware: "none" });
        else if (g === "frosted") Object.assign(patch, { glassColor: "#f8f8f5", glassOpacity: 0.62, glassBorderColor: "#606468", glassHardware: "none" });
        else if (g === "clear") Object.assign(patch, { glassColor: "#d6ecec", glassOpacity: 0.50, glassBorderColor: "#185861", glassHardware: "pins" });
        else if (g === "smoked") Object.assign(patch, { glassColor: "#2a3940", glassOpacity: 0.28, glassBorderColor: "#b8d4da", glassHardware: "none" });
        mutateRecipe(patch);
        return;
      }

      const fieldBtn = e.target.closest("[data-field]");
      if (fieldBtn) {
        mutateRecipe({ [fieldBtn.dataset.field]: fieldBtn.dataset.val });
        return;
      }

      const numBtn = e.target.closest("[data-num-field]");
      if (numBtn) {
        mutateRecipe({ [numBtn.dataset.numField]: Number(numBtn.dataset.val) });
        return;
      }

      const pairBtn = e.target.closest("[data-pair-idx]");
      if (pairBtn) {
        const p = ACCENT_PAIRS[Number(pairBtn.dataset.pairIdx)];
        if (p) {
          const patch = { accentColor: p.accent, linkColor: p.link };
          if (!cState.locks.nodes) patch.nodeHeroFill = E.isDarkHex(cState.recipe.wallColor) ? E.blendHex(cState.recipe.wallColor, p.accent, 0.16) : p.hero;
          mutateRecipe(patch);
        }
        return;
      }

      // Curated Swatches. The field name lives in the attribute value because HTML lowercases attribute names.
      const sw = e.target.closest("[data-swatch-field]");
      if (sw) {
        const { swatchField: prop, swatchVal: v } = sw.dataset;
        if (prop === "wallColor") smartSetWallColor(v);
        else if (prop === "nodeSurface") {
          const sec = E.isDarkHex(v) ? E.blendHex(v, "#000000", 0.16) : E.blendHex(v, cState.recipe.wallColor, 0.25);
          mutateRecipe({ nodeSurface: v, nodeSecondary: sec });
        } else {
          mutateRecipe({ [prop]: v });
        }
      }
    });

    drawer.addEventListener("pointerdown", (e) => {
      if (e.target.matches("[data-range], [data-color-field]")) {
        pushHistory();
      }
    });

    drawer.addEventListener("input", (e) => {
      if (e.target.matches("[data-range]")) {
        const prop = e.target.dataset.range;
        cState.recipe[prop] = Number(e.target.value);
        // Live update without flooding undo stack; show readout live
        const valEl = e.target.parentElement.querySelector(".slider-val");
        if (valEl) valEl.textContent = `${Math.round(cState.recipe[prop] * 100)}%`;
        renderStage();
      } else if (e.target.matches("[data-color-field]")) {
        const prop = e.target.dataset.colorField;
        const val = e.target.value;
        if (prop === "wallColor") {
          cState.recipe.wallColor = val;
        } else if (prop === "nodeSurface") {
          cState.recipe.nodeSurface = val;
          cState.recipe.nodeSecondary = E.isDarkHex(val) ? E.blendHex(val, "#000000", 0.16) : E.blendHex(val, cState.recipe.wallColor, 0.25);
        } else {
          cState.recipe[prop] = val;
        }
        const hexEl = e.target.closest(".c-swatch-row")?.querySelector(".c-hex-readout");
        if (hexEl) hexEl.textContent = val;
        renderStage();
      }
    });

    drawer.addEventListener("change", (e) => {
      if (e.target.matches("[data-range]") || e.target.matches("[data-color-field]")) {
        // Re-sync full drawer readouts & swatches after drag completes
        renderComposer();
      }
    });

    // Keyboard Undo/Redo inside Composer
    document.addEventListener("keydown", (e) => {
      if (!byId("composerView").classList.contains("active")) return;
      if (e.target.matches("input[type=text], textarea")) return; // leave text undo to the field
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        byId(e.shiftKey ? "btnCompRedo" : "btnCompUndo").click();
      }
    });

    renderComposer();
  }

  // Opens a decoded share link: recipe, name, diagram and optionally the sender's own diagram.
  function openShared({ name, diagram, recipe, mine }) {
    if (mine) showBorrowed(mine.source, mine.title);
    cState.diagram = diagram;
    loadRecipe(recipe, name, null);
  }

  window.I18N.onChange(() => { fillPresetSelect(); renderComposer(); });

  window.StyleComposer = {
    BASE_RECIPE,
    init: initComposer,
    loadPreset,
    loadCustomRecipe: (custom) => loadRecipe(custom.recipe, custom.name, custom.isUserCustom ? custom.id : null),
    loadCustomStyles,
    loadCommunityStyles,
    deleteCustomStyle,
    openShared,
    render: renderComposer,
    diagram: () => cState.diagram,
    setDiagram: (d) => { cState.diagram = d; renderComposer(); },
  };
})();
