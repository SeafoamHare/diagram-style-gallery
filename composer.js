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
  const STORAGE_DRAFT = "dsg_draft_style_v1"; // the style being worked on, so closing the page loses nothing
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

  const DEFAULT_STYLE = "blueprint";

  /* ---- Composer State ---- */
  const cState = {
    diagram: "mine",
    recipe: { ...BASE_RECIPE },
    baseId: "", // the gallery style this started from
    original: { ...BASE_RECIPE }, // that style untouched, to reset the main colour and to spot unchanged submissions
    mainColor: "", // the visitor's own colour, kept while they try other styles
    borrowed: false, // true while showing a shared link, which must not replace the visitor's draft
    locks: { wall: false, light: false, glass: false, nodes: false, colors: false },
    openLayers: { wall: false, light: false, glass: false, nodes: false, colors: false },
    activeLayer: "",
    history: [],
    future: [],
    editingCustomId: null,
    name: "", // what this recipe is called in prompts, links and filenames
    mine: loadMine(),
    mineKept: loadKept(), // the visitor's own diagrams set aside by shared ones and examples, newest last
  };

  /* ---- "My diagram": Mermaid source kept in this browser only ---- */
  const PLACEHOLDER = {
    zh: "客戶下單 -> 有庫存？\n有庫存？ -> 出貨：有\n有庫存？ -> 通知客戶：沒有",
    en: "Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no",
  };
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

  // focus: the id of the box picked as the focal point, "" for none, undefined to let the parser decide.
  // dir: "LR" or "TD" once the visitor turned a diagram whose text names no direction.
  function readKept(m) {
    return {
      source: m.source,
      title: String(m.title || ""),
      focus: typeof m.focus === "string" ? m.focus : undefined,
      dir: /^(?:LR|TD)$/.test(m.dir) ? m.dir : undefined,
    };
  }

  function loadMine() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_MINE));
      if (saved && typeof saved.source === "string") return { ...readKept(saved), own: true, plan: null, stats: null, error: null };
    } catch {}
    return null;
  }

  function loadKept() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_MINE_KEPT));
      if (Array.isArray(list)) return list.filter((m) => m && typeof m.source === "string").map(readKept);
    } catch {}
    return [];
  }

  let savedDraft = "";
  const draftText = () => {
    const { recipe, name, editingCustomId, baseId, original, mainColor } = cState;
    return JSON.stringify({ recipe, name, editingCustomId, baseId, original, mainColor });
  };
  // Written only when it changed here, so a second tab never puts an older style back.
  function storeDraft() {
    const text = draftText();
    if (cState.borrowed || text === savedDraft) return;
    savedDraft = text;
    try { localStorage.setItem(STORAGE_DRAFT, text); } catch {}
  }

  // The visitor changed something: from here on it is their own work and no longer the shared link.
  function claim() {
    if (!cState.borrowed) return;
    cState.borrowed = false;
    if (location.hash.startsWith("#r/")) window.GalleryApp.syncUrl("replace");
  }

  function restoreDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_DRAFT));
      const { recipe, invalid } = E.sanitizeRecipe(saved.recipe, BASE_RECIPE);
      if (invalid.length) return false;
      Object.assign(cState, {
        recipe,
        original: E.sanitizeRecipe(saved.original || {}, recipe).recipe,
        name: String(saved.name || ""),
        baseId: String(saved.baseId || ""),
        mainColor: /^#[\da-f]{6}$/i.test(saved.mainColor) ? saved.mainColor : "",
        editingCustomId: saved.editingCustomId || null,
      });
      savedDraft = draftText();
      return true;
    } catch { return false; }
  }

  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  // Shared diagrams, examples and pasted ones never overwrite what the visitor wrote; it stays a click away.
  function setAside() {
    const { mine, mineKept } = cState;
    if (!mine || !mine.own || !mine.source.trim()) return;
    cState.mineKept = [...mineKept.filter((m) => m.source !== mine.source), readKept(mine)].slice(-10);
    store(STORAGE_MINE_KEPT, cState.mineKept);
  }

  function showBorrowed(input) {
    setAside();
    setMine({ ...input, own: false });
  }

  // Pressing the button again walks through every diagram kept.
  const otherKept = () => cState.mineKept.filter((m) => m.source !== cState.mine.source);
  function restoreKept() {
    const { mine } = cState;
    const rest = otherKept();
    const next = rest.pop();
    cState.mineKept = mine.own && mine.source.trim() ? [readKept(mine), ...rest] : rest;
    store(STORAGE_MINE_KEPT, cState.mineKept);
    setMine({ ...next, own: true });
    renderComposer();
  }

  function applyFocus(graph, focus) {
    if (focus === undefined || (focus && !graph.nodes.some((n) => n.id === focus))) return;
    for (const n of graph.nodes) {
      if (n.id === focus) n.role = "core";
      else if (n.role === "core") n.role = "service";
    }
  }

  // Upright phones get diagrams that run downwards on a narrow page, so the words stay readable.
  const uprightPhone = window.matchMedia("(max-width: 640px) and (orientation: portrait)");

  // `own` marks text the visitor wrote. Without any text, a sample shows what will happen.
  function drawMine({ source, title = "", focus, dir, own = false }) {
    const sample = !source.trim();
    const res = Flow.parse(sample ? PLACEHOLDER[window.I18N.lang] : source);
    const prev = cState.mine;
    cState.mine = { source, title, focus, dir, own, sample, plan: (prev && !prev.sample && prev.plan) || null, stats: null, error: null };
    if (!res.ok) { cState.mine.error = res.error; return; } // the last diagram that worked stays on screen
    const { graph } = res;
    applyFocus(graph, focus);
    if (graph.auto) graph.direction = dir || (uprightPhone.matches ? "TD" : graph.direction);
    let plan = Flow.layout(graph);
    if (graph.auto && !dir && graph.direction === "LR" && plan.width > 1500) { // a strip too long to read
      graph.direction = "TD";
      plan = Flow.layout(graph);
    }
    cState.mine.stats = graph;
    cState.mine.plan = { ...plan, page: uprightPhone.matches ? 380 : 640, alt: graph.alt };
  }

  // The visitor's own text is kept; shared diagrams and examples are not.
  function setMine(input) {
    drawMine(input);
    if (cState.mine.own) store(STORAGE_MINE, readKept(cState.mine));
  }

  // The title field wins over a title written in the Mermaid text.
  const mineTitle = () => cState.mine.title || (cState.mine.stats && cState.mine.stats.title) || "";

  function ensureMine() {
    const m = cState.mine;
    if (!m) drawMine({ source: "" });
    else if (!m.plan && !m.error) drawMine(m);
  }

  // Used by the gallery page too: pasting anywhere starts a diagram.
  function useText(text) {
    setAside();
    // An edited copy of the same diagram keeps its title and highlight, a new diagram starts without them.
    const lines = (s) => new Set(s.split("\n").map((l) => l.trim()).filter(Boolean));
    const [old, now] = [lines(cState.mine.source), lines(text)];
    const kept = [...now].filter((l) => old.has(l)).length * 2 > Math.max(old.size, now.size) ? cState.mine : {};
    setMine({ title: kept.title, focus: kept.focus, dir: kept.dir, source: text, own: true });
    cState.diagram = "mine";
    claim();
    renderComposer();
  }

  function readsAsDiagram(text) {
    if (!/\n|->|→|=>|```/.test(text.trim()) || text.length > 20000) return false;
    const res = Flow.parse(text);
    return res.ok ? res.graph.nodes.length > 1 : Flow.isWholeDiagram(text);
  }

  const PARSE_ERRORS = {
    empty: "還沒有內容",
    unsupported: "這裡只能畫流程圖，畫不了 {0}",
    syntax: "看不懂「{0}」",
    unclosed: "括號或引號沒有收尾：「{0}」",
    dangling: "連線後面缺少節點：「{0}」",
    end: "多了一個 end",
    noend: "subgraph「{0}」缺少 end",
    inside: "不能連到包住自己的 subgraph「{0}」",
    toobig: "圖太大（{0}），請拆成幾張",
  };

  function renderMinePanel(resetText) {
    const panel = byId("minePanel");
    panel.hidden = cState.diagram !== "mine";
    byId("btnMineFlip").hidden = panel.hidden || cState.mine.sample;
    if (panel.hidden) return;
    const m = cState.mine;
    byId("btnMineClear").hidden = !m.source.trim();
    byId("btnMineRestore").hidden = !otherKept().length;
    byId("btnMineAsk").hidden = !m.error || m.error.code !== "unsupported";
    byId("mineSource").placeholder = `${t("貼上 Mermaid，或直接打步驟：")}\n\n${PLACEHOLDER[window.I18N.lang]}`;
    if (resetText) {
      byId("mineSource").value = m.source;
      byId("mineTitle").value = m.title;
    }
    const status = byId("mineStatus");
    status.classList.toggle("error", Boolean(m.error));
    if (m.error) {
      const why = t(PARSE_ERRORS[m.error.code], m.error.detail);
      if (m.error.code === "empty") { status.textContent = why; return; }
      status.innerHTML = '<button type="button" class="as-text"></button>';
      status.firstChild.textContent = t("第 {0} 行：{1}", m.error.line, why);
      status.firstChild.onclick = () => {
        const box = byId("mineSource");
        const before = box.value.split("\n").slice(0, m.error.line - 1).join("\n").length;
        const start = before + (m.error.line > 1 ? 1 : 0);
        box.focus();
        box.setSelectionRange(start, start + box.value.slice(start).split("\n")[0].length);
        box.scrollTop = (m.error.line - 3) * parseFloat(getComputedStyle(box).lineHeight);
      };
      return;
    }
    status.textContent = m.sample ? t("現在是範例，貼上或打字就會換成你的。") : [
      t("{0} 個方塊 · {1} 條線", m.stats.nodes.length, m.stats.edges.length),
      m.stats.skipped ? t("略過 {0} 行不像步驟的文字", m.stats.skipped) : "",
      m.stats.ignored ? t("略過 {0} 行樣式設定，外觀由風格決定", m.stats.ignored) : "",
    ].filter(Boolean).join(" · ");
  }

  function cloneRecipe(r) { return JSON.parse(JSON.stringify(r)); }

  // Undo/redo also restores which saved style is being edited, so saving never targets the wrong one.
  const SNAPSHOT = ["recipe", "original", "editingCustomId", "name", "baseId", "mainColor"];
  function snapshot() {
    return JSON.parse(JSON.stringify(Object.fromEntries(SNAPSHOT.map((k) => [k, cState[k]]))));
  }

  function restoreSnapshot(snap) {
    Object.assign(cState, snap);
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
    claim();
    const before = { ...cState.recipe };
    Object.assign(cState.recipe, patch);
    syncEyebrow(before);
    renderComposer();
  }

  function smartSetWallColor(hex) {
    pushHistory();
    claim();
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
    // The visitor's own colour stays theirs on any wall.
    if (cState.mainColor && !cState.locks.colors) cState.recipe = withMainColor(cState.recipe, cState.mainColor);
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
    loadRecipe(base, { name: meta ? (window.I18N.lang === "en" ? meta.enName : meta.name) : "", baseId: slug });
    return true;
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

  function changeMainColor(hex) {
    claim();
    setMainColor(hex);
  }

  function setMainColor(hex) {
    cState.mainColor = hex;
    const { accentColor, linkColor, nodeHeroFill } = cState.original;
    cState.recipe = hex ? withMainColor(cState.recipe, hex) : { ...cState.recipe, accentColor, linkColor, nodeHeroFill };
  }

  // `keepColor`: a gallery style takes on the visitor's main colour, a shared or saved one stays as it is.
  function loadRecipe(recipe, { name = "", editingCustomId = null, baseId = "", keepColor = true, borrowed = false } = {}) {
    pushHistory();
    if (borrowed) cState.borrowed = true;
    else claim();
    Object.assign(cState, { recipe: cloneRecipe(recipe), original: cloneRecipe(recipe), editingCustomId, name, baseId });
    setMainColor(keepColor ? cState.mainColor : "");
    renderComposer();
  }

  function pickStyle(id) {
    const own = window.GalleryApp.getStyle(id);
    if (own && own.recipe) loadRecipe(own.recipe, { name: own.name, editingCustomId: own.isUserCustom ? id : null, baseId: id, keepColor: false });
    else loadPreset(id);
  }

  function pickAnyStyle() {
    const others = window.GalleryApp.pickerStyles().filter((s) => s.id !== cState.baseId);
    pickStyle(others[Math.floor(Math.random() * others.length)].id);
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

  // Saves straight away under a sensible name; the card in the gallery offers a rename.
  function saveCurrentAsCustom(asNew) {
    const list = loadCustomStyles();
    const editing = asNew ? null : list.find((x) => x.id === cState.editingCustomId);
    const stem = cState.name && !cState.editingCustomId ? t("我的 {0}", cState.name) : cState.name || t("我的風格");
    let name = editing ? editing.name : stem;
    for (let n = 2; !editing && list.some((x) => x.name === name); n++) name = `${stem} ${n}`;
    const id = editing ? editing.id : `custom-${Date.now().toString(36)}`;
    const entry = buildCustomEntry(id, name, cState.recipe, new Date().toISOString());
    if (!saveCustomStyles(editing ? list.map((x) => (x.id === id ? entry : x)) : [entry, ...list])) {
      toast(t("儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份"));
      return;
    }
    Object.assign(cState, { editingCustomId: id, name, baseId: id, original: cloneRecipe(cState.recipe), mainColor: "", borrowed: false });
    window.GalleryApp.refreshCustomStyles();
    renderComposer();
    toast(t(editing ? "已更新「{0}」✓" : "已存成「{0}」，在所有風格的最前面", name));
  }

  function renameCustomStyle(id, name) {
    const list = loadCustomStyles().map((x) => (x.id === id ? buildCustomEntry(id, name, x.recipe, x.savedAt) : x));
    if (!saveCustomStyles(list)) return;
    if (cState.editingCustomId === id) { cState.name = name; storeDraft(); }
    window.GalleryApp.refreshCustomStyles();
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
    const { stats } = cState.mine || {};
    if (cState.diagram === "mine") return slugify(mineTitle() || (stats ? stats.nodes[0].lines[0] : "")) || "diagram";
    return `${slugify(cState.name) || "custom"}-${cState.diagram}`;
  }

  // Links and files must hold what the visitor sees, which a source with an error cannot give.
  function blockedByError() {
    if (cState.diagram !== "mine" || !cState.mine.error) return false;
    toast(t("請先修正 Mermaid 語法，再匯出或分享"));
    return true;
  }

  // Several pictures can end up in one web page, so the ids inside each start with a mark of its own.
  function exportPrefix() {
    let h = 0;
    for (const ch of exportBasename() + JSON.stringify(cState.recipe)) h = (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0;
    return `dsg-${h.toString(36)}`;
  }

  // What leaves the page: the visitor's title is drawn into the picture.
  const pictureOf = (prefix) => E.renderDiagramSVG(cState.diagram, cState.recipe, prefix, cState.mine && { ...cState.mine, title: mineTitle(), heading: true });

  // Phones hand the picture to the share sheet, where "save image" puts it in the photo album.
  const canSendPicture = () => window.GalleryApp && window.GalleryApp.isNarrow() && Boolean(navigator.canShare)
    && navigator.canShare({ files: [new File([""], "a.png", { type: "image/png" })] });
  async function savePng() {
    if (blockedByError()) return;
    toast(t("正在產生圖片…"));
    try {
      const blob = await Share.pngBlob(pictureOf(exportPrefix()));
      const filename = `${exportBasename()}.png`;
      const files = [new File([blob], filename, { type: "image/png" })];
      if (canSendPicture()) {
        try { await navigator.share({ files }); return; } catch (err) { if (err.name === "AbortError") return; }
      }
      Share.saveBlob(filename, blob);
      toast(t("已下載 {0}", filename));
    } catch { toast(t("匯出失敗，請改用線上版網站再試")); }
  }

  async function copyImage() {
    if (blockedByError()) return;
    toast(t("正在產生圖片…"));
    try {
      // The promise goes in directly: Safari only allows the copy while the click is being handled.
      await navigator.clipboard.write([new ClipboardItem({ "image/png": Share.pngBlob(pictureOf(exportPrefix())) })]);
      toast(t("已複製圖片，可以直接貼到簡報"));
    } catch { toast(t("這個瀏覽器不能複製圖片，請改用下載 PNG")); }
  }

  async function downloadCurrent(kind) {
    if (blockedByError()) return;
    const content = kind === "html"
      ? E.buildStandaloneHTML(cState.diagram, cState.recipe, "", cState.mine)
      : pictureOf(exportPrefix());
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
    return `${Share.siteBase()}#r/${Share.encodeRecipe({ name: cState.name, diagram: cState.diagram, recipe: cState.recipe, mine: { ...cState.mine, dir: cState.mine.stats && cState.mine.stats.auto ? cState.mine.stats.direction : "" } })}`;
  }

  /* ---- Submit to the gallery: a pre-filled GitHub issue ---- */
  function openSubmitDialog() {
    // A gallery style as it was is not a submission.
    if (cState.baseId && !cState.editingCustomId && JSON.stringify(cState.recipe) === JSON.stringify(cState.original)) {
      toast(t("這套和圖鑑裡的一樣，先換個顏色或材質再投稿"));
      byId("advanced").open = true;
      return;
    }
    if (!byId("submitName").value && cState.editingCustomId) byId("submitName").value = cState.name;
    byId("submitError").textContent = "";
    byId("submitDialog").showModal();
  }

  function sendSubmission(e) {
    const name = byId("submitName").value.trim();
    if (!name) {
      e.preventDefault();
      byId("submitError").textContent = t("請先取個名字");
      byId("submitName").focus();
      return;
    }
    const base = window.GalleryApp.getStyle(cState.baseId);
    const inspiration = byId("submitInspiration").value.trim() || (base && !base.isUserCustom ? t("改自 {0}", window.GalleryApp.styleName(base)) : name);
    window.open(Share.submissionUrl({ name, inspiration, recipe: cState.recipe }), "_blank", "noopener");
  }

  const promptText = () => window.GalleryApp.promptForAI(E.buildPromptFromRecipe(cState.recipe, cState.name || t("自訂風格")), "", cState.mine && !cState.mine.sample && cState.diagram === "mine" ? cState.mine.source : "");

  function buildBOMText(r) {
    return [
      `${t("牆：")}${E.shortLabel("wallTexture", r.wallTexture)}`,
      `${t("玻：")}${r.glassType === "none" ? t("無") : E.shortLabel("glassType", r.glassType)}`,
      `${t("框：")}${E.shortLabel("nodeStyle", r.nodeStyle)}`,
    ].join(" · ");
  }

  /* ---- Render Composer Stage + 5-Layer Sample Drawer ---- */
  function renderStage() {
    const r = cState.recipe;
    const isMine = cState.diagram === "mine";
    if (isMine) ensureMine();
    const meta = isMine ? { title: mineTitle() } : E.diagramMeta(cState.diagram);
    const hbar = E.getHeaderBarMarkup(r);
    const hFont = r.titleFont === "serif" ? E.FONT_SERIF : r.titleFont === "mono" ? E.FONT_MONO : E.FONT_SANS;
    const hWeight = r.titleFont === "serif" ? 400 : 500;
    const borderCol = E.isDarkHex(r.wallColor) ? "rgba(255,255,255,0.14)" : "rgba(24,26,28,0.16)";
    const drawable = !isMine || cState.mine.plan;
    storeDraft();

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
            : `<p class="mine-empty">${t("文字修好後，圖會出現在這裡。")}</p>`}
        </div>
      </div>`;

    const stale = isMine && Boolean(cState.mine.error);
    stageEl.classList.toggle("is-stale", stale);
    stageEl.classList.toggle("is-mine", isMine);
    stageEl.dataset.note = stale && drawable ? t("上一版的圖，文字有誤") : isMine && cState.mine.sample ? t("範例") : "";
    byId("previewHint").hidden = !isMine || stale;

    // One tab stop for the whole picture; the arrow keys walk from box to box.
    const boxes = [...stageEl.querySelectorAll("[data-node]")];
    if (isMine && !stale) {
      const start = boxes.find((b) => b.dataset.node === cState.mine.focus) || boxes[0];
      for (const b of boxes) {
        b.setAttribute("tabindex", b === start ? 0 : -1);
        b.setAttribute("role", "button");
        b.setAttribute("aria-label", b.dataset.node.length > 40 || !cState.mine.stats.steps ? b.textContent.trim().replace(/\s+/g, " ") : b.dataset.node);
      }
    }

    const wcag = E.evaluateRecipeContrast(r);
    byId("wcagBadge").hidden = wcag.ok;
    byId("wcagBadge").textContent = t("有些字看不清楚，幫我修正");
  }

  /* ---- Style picker & main colour ---- */
  const MAIN_COLORS = [
    { name: "藍", hex: "#1b4f9c" }, { name: "綠", hex: "#2f6b47" },
    { name: "橘", hex: "#b4530a" }, { name: "紅", hex: "#b3261e" }, { name: "紫", hex: "#5b3fa8" },
  ];

  let pickerKey = "";
  let revealedId = "";
  // Scrolls the list alone. scrollIntoView would move the page as well.
  function revealChosen() {
    const box = byId("stylePicker");
    const chosen = box.querySelector(".active");
    if (!chosen) return;
    const a = box.getBoundingClientRect();
    const b = chosen.getBoundingClientRect();
    if (b.top < a.top || b.bottom > a.bottom) box.scrollTop += b.top - a.top - 4;
    if (b.left < a.left || b.right > a.right) box.scrollLeft += b.left - a.left - 4;
  }

  function renderPicker() {
    const app = window.GalleryApp;
    if (!app) return;
    const styles = app.pickerStyles();
    const key = `${window.I18N.lang}|${styles.map((s) => `${s.id}${s.savedAt || ""}${s.recipe ? s.name : ""}`).join()}`;
    const box = byId("stylePicker");
    if (key !== pickerKey) {
      pickerKey = key;
      box.innerHTML = styles.map((s) => `
        <button class="pick" data-pick="${s.id}">
          <span class="pick-pic">${app.thumbnail(s)}</span>
          <span class="pick-name">${E.escapeHtml(app.styleName(s))}</span>
        </button>`).join("");
    }
    for (const b of box.children) {
      b.classList.toggle("active", b.dataset.pick === cState.baseId);
      b.setAttribute("aria-pressed", b.dataset.pick === cState.baseId);
    }
    if (revealedId !== cState.baseId && box.offsetParent) {
      revealedId = cState.baseId;
      revealChosen();
    }
  }

  function renderMainColor() {
    const on = cState.mainColor.toLowerCase();
    const known = MAIN_COLORS.some((c) => c.hex === on);
    byId("mainColor").innerHTML = `
      <button class="btn btn-sm ${on ? "" : "active"}" data-main="" aria-pressed="${!on}">${t("原色")}</button>
      ${MAIN_COLORS.map((c) => `<button class="c-swatch ${c.hex === on ? "selected" : ""}" style="background:${c.hex}" data-main="${c.hex}" aria-pressed="${c.hex === on}" title="${t(c.name)}" aria-label="${t(c.name)}"></button>`).join("")}
      <label class="c-picker-btn ${on && !known ? "selected" : ""}" ${on && !known ? `style="background:${on}"` : ""} title="${t("自己選顏色")}">
        <input type="color" id="mainColorInput" value="${on || cState.recipe.accentColor}" aria-label="${t("自己選顏色")}" />
        <span>${on && !known ? "" : "+"}</span>
      </label>`;
  }

  function renderComposer() {
    renderStage();
    renderMinePanel(true);
    renderPicker();
    renderMainColor();
    document.querySelectorAll("#composerDiagSwitch button").forEach((b) => {
      const on = b.dataset.cdiag === cState.diagram;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    byId("maker").classList.toggle("no-text", cState.diagram !== "mine");
    byId("btnCompPng").textContent = t(canSendPicture() ? "傳送或儲存圖片" : "下載 PNG");
    byId("btnCompUndo").hidden = cState.history.length === 0;
    byId("btnCompRedo").hidden = cState.future.length === 0;
    byId("btnCompSave").textContent = t(cState.editingCustomId ? "更新這套風格" : "存成我的風格");
    byId("btnCompSaveNew").hidden = !cState.editingCustomId;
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

  /* ---- Bind All Composer Events ---- */
  function initComposer() {
    if (!restoreDraft()) {
      loadPreset(DEFAULT_STYLE);
      cState.history = [];
    }

    byId("stylePicker").onclick = (e) => {
      const btn = e.target.closest("[data-pick]");
      if (btn) pickStyle(btn.dataset.pick);
    };
    byId("btnLucky").onclick = pickAnyStyle;

    byId("mainColor").onclick = (e) => {
      const btn = e.target.closest("[data-main]");
      if (!btn) return;
      const { main } = btn.dataset;
      pushHistory();
      changeMainColor(main);
      renderComposer();
      byId("mainColor").querySelector(`[data-main="${main}"]`).focus();
    };
    let choosing = false;
    byId("mainColor").addEventListener("input", (e) => {
      if (!choosing) { pushHistory(); choosing = true; } // one undo step for the whole drag
      changeMainColor(e.target.value);
      renderStage();
    });
    byId("mainColor").addEventListener("change", () => { choosing = false; renderComposer(); });
    byId("wcagBadge").onclick = () => { pushHistory(); cState.recipe = E.autoFixContrast(cState.recipe); renderComposer(); };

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
      clearTimeout(typing);
      setMine(cState.mine);
      renderStage();
      renderMinePanel(false);
    };
    const onType = () => {
      const source = byId("mineSource").value;
      typedHere = true;
      if (!source.trim() && cState.mine.source.trim()) { // an emptied box starts afresh
        if (readsAsDiagram(cState.mine.source)) setAside();
        cState.mine.focus = cState.mine.dir = undefined;
        byId("mineTitle").value = "";
      }
      Object.assign(cState.mine, { source, title: byId("mineTitle").value.trim(), own: true });
      store(STORAGE_MINE, readKept(cState.mine)); // kept even if the page closes right now
      claim();
      clearTimeout(typing);
      typing = setTimeout(readMine, 160);
    };
    byId("mineSource").addEventListener("input", onType);
    byId("mineTitle").addEventListener("input", onType);
    // Pasting replaces what is left from the last visit, and a complete diagram replaces any older one.
    // Neither should land in the middle of the old text.
    let typedHere = false;
    byId("mineSource").addEventListener("paste", (e) => {
      const box = e.target;
      const text = e.clipboardData ? e.clipboardData.getData("text/plain") : "";
      const replacesAll = box.selectionEnd - box.selectionStart >= box.value.trim().length;
      if (!box.value.trim() || !(Flow.isWholeDiagram(text) || ((!typedHere || replacesAll) && readsAsDiagram(text)))) return;
      e.preventDefault();
      useText(text);
      toast(t("已換成新貼的圖，舊的可以按「換回」"));
    });
    byId("btnMineAsk").onclick = () => window.GalleryApp.copyText(promptText(), t("給 AI 的說明"));
    byId("btnMineFlip").onclick = () => {
      const { mine } = cState;
      const flip = { LR: "TD", RL: "TD", TD: "LR", TB: "LR", BT: "LR" };
      if (!mine.stats) return;
      if (mine.stats.auto) mine.dir = flip[mine.stats.direction];
      else mine.source = mine.source.replace(/^(\s*(?:flowchart|graph))\b(?:([ \t]+)(LR|RL|TD|TB|BT)\b)?/m, (m, head, gap, dir) => `${head} ${flip[dir] || "LR"}`);
      claim();
      setMine(mine);
      renderStage();
      renderMinePanel(true);
    };
    byId("btnMineExample").onclick = () => {
      const ex = EXAMPLE[window.I18N.lang];
      showBorrowed(ex);
      renderComposer();
    };
    byId("btnMineRestore").onclick = restoreKept;
    byId("btnMineClear").onclick = () => {
      useText("");
      byId("mineSource").focus();
    };

    byId("btnCompShuffle").onclick = shuffleUnlocked;
    byId("btnCompUndo").onclick = () => {
      if (!cState.history.length) return;
      cState.future.push(snapshot());
      claim();
      restoreSnapshot(cState.history.pop());
      if (byId("btnCompUndo").hidden) byId("btnCompRedo").focus();
    };
    byId("btnCompRedo").onclick = () => {
      if (!cState.future.length) return;
      cState.history.push(snapshot());
      claim();
      restoreSnapshot(cState.future.pop());
      if (byId("btnCompRedo").hidden) byId("btnCompUndo").focus();
    };

    // Export / Save Buttons
    byId("btnCompSave").onclick = () => saveCurrentAsCustom(false);
    byId("btnCompSaveNew").onclick = () => saveCurrentAsCustom(true);
    byId("btnCompShare").onclick = () => {
      if (blockedByError()) return;
      if (cState.diagram === "mine" && cState.mine.source.length > Share.MAX_SOURCE) toast(t("圖太大，連結放不下，請改傳圖片"));
      else window.GalleryApp.shareLink(shareUrl(), cState.name || t("自訂風格"));
    };
    byId("btnCompSubmit").onclick = openSubmitDialog;
    byId("btnSubmitCancel").onclick = () => byId("submitDialog").close();
    byId("submitDialog").addEventListener("close", () => document.querySelector("#moreMenu > summary").focus({ preventScroll: true }));
    byId("submitForm").addEventListener("submit", (e) => { if (e.submitter && e.submitter.value === "send") sendSubmission(e); });
    byId("btnCompCopyPrompt").onclick = () => window.GalleryApp.copyText(promptText(), t("給 AI 的說明"));
    byId("btnCompPng").onclick = savePng;
    byId("btnCompCopyImage").onclick = copyImage;
    byId("btnCompCopyImage").hidden = !(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write);
    byId("btnCompSvg").onclick = () => downloadCurrent("svg");
    byId("btnCompHtml").onclick = () => downloadCurrent("html");
    byId("btnZoom").onclick = () => {
      if (cState.diagram !== "mine" || cState.mine.plan) window.GalleryApp.openZoom(pictureOf("zoom"), cState.recipe.wallColor);
    };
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
        loadRecipe(recipe, { keepColor: false });
        toast(t("已成功匯入配方 JSON ✓"));
      } catch {
        toast(t("JSON 格式錯誤，請確認後再試"));
      }
    };

    const focusBox = (id) => {
      for (const b of byId("composerStage").querySelectorAll("[data-node]")) {
        b.setAttribute("tabindex", b.dataset.node === id ? 0 : -1);
        if (b.dataset.node === id) b.focus({ preventScroll: true });
      }
    };
    byId("composerStage").addEventListener("keydown", (e) => {
      const box = e.target.closest("[data-node]");
      if (!box) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const all = [...byId("composerStage").querySelectorAll("[data-node]")];
      if (step) focusBox(all[(all.indexOf(box) + step + all.length) % all.length].dataset.node);
      else if (e.key === "Enter" || e.key === " ") box.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
      else return;
      e.preventDefault();
    });

    // Click a box of your own diagram to make it the focal point, or the current one to clear it.
    // With the advanced settings open, a click elsewhere jumps to that material.
    byId("composerStage").addEventListener("click", (e) => {
      const box = e.target.closest("[data-node]");
      if (box && cState.diagram === "mine" && !cState.mine.error) {
        const id = box.dataset.node;
        const isFocus = cState.mine.stats.nodes.some((n) => n.id === id && n.role === "core");
        claim();
        setMine({ ...cState.mine, focus: isFocus ? "" : id });
        renderStage();
        if (e.detail === 0) focusBox(id); // came from the keyboard
        return;
      }
      if (!byId("advanced").open) return;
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
    if (mine) showBorrowed(mine);
    cState.diagram = diagram;
    loadRecipe(recipe, { name, keepColor: false, borrowed: true });
  }

  window.I18N.onChange(() => {
    if (cState.mine) drawMine(cState.mine); // the sample speaks the page's language
    renderComposer();
  });

  uprightPhone.addEventListener("change", () => {
    if (cState.mine) drawMine(cState.mine);
    renderStage();
  });

  // Another tab saved something: take it over, so this one never writes an older version back.
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_MINE || e.key === STORAGE_MINE_KEPT) {
      cState.mineKept = loadKept();
      if (cState.mine && (cState.mine.own || cState.mine.sample)) drawMine(loadMine() || { source: "" });
    } else if (e.key === STORAGE_DRAFT) {
      if (cState.borrowed || !restoreDraft()) return;
    } else if (e.key === STORAGE_CUSTOM) window.GalleryApp.refreshCustomStyles();
    else return;
    renderComposer();
  });

  window.StyleComposer = {
    BASE_RECIPE,
    init: initComposer,
    loadPreset,
    pickStyle,
    useText,
    readsAsDiagram,
    renameCustomStyle,
    loadCustomStyles,
    loadCommunityStyles,
    deleteCustomStyle,
    openShared,
    render: renderComposer,
    diagram: () => cState.diagram,
    isBorrowed: () => cState.borrowed,
    setDiagram: (d) => { cState.diagram = d; renderComposer(); },
  };
})();
