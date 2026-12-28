import { blendHex, isDarkHex } from "../../../../core/draw/colour.js";
import { autoFixContrast } from "../../../../core/style/contrast.js";
import { withMainColor } from "../../../../core/style/recipe.js";
import type { Recipe } from "../../../../core/types";
import { t } from "../language";
import { toast } from "../toast";
import { state } from "./state";
import { changeRecipe } from "./style";

export type Layer = "wall" | "light" | "glass" | "nodes" | "colors";
const locked = new Set<Layer>();
export const isLocked = (layer: Layer) => locked.has(layer);
export function toggleLock(layer: Layer) {
  if (!locked.delete(layer)) locked.add(layer);
}

const colours = (list: string) => list.split("，").map((entry) => {
  const [name, hex] = entry.split(" #");
  return { name, hex: `#${hex}` };
});
export const COLOURS = {
  wallColor: colours("純清水模 #dad9d4，暖灰泥 #ddd9d0，冷銀灰 #d6dbdc，象牙紙 #f7f5ee，藍圖淡藍 #f4f7fb，泛黃海報 #efe5cf，玄武黑模 #1b1d1f，深夜靛藍 #0f1629，櫻花粉 #ffd9e8，檸檬奶 #fdf0b5，薄荷 #d5f0e2，晴空藍 #cfe4fb，群青藍 #0a2fa8，夜紫 #1a0b2e"),
  lightColor: colours("暖晨光 #fff9e8，純白光 #ffffff，藝廊琥珀 #f6d5a0，冷月光 #d8f0f6"),
  glassColor: colours("低鐵冰青 #dff0ef，暖煙茶玻 #7a5b3e，乳白玉砂 #f8f8f5，冷霧灰玻 #cbd2d6，琥珀暖玻 #c89962，煙燻青黑 #2a3940"),
  glassBorderColor: colours("霧黑鋁 #2d3033，古銅棕 #684a2e，低鐵青 #185861，陽極銀 #606468，月銀白 #b8d4da"),
  nodeSurface: colours("藝廊純白 #ffffff，暖灰泥白 #faf9f5，淺石灰 #f1efe9，礦物冷白 #f4f8f8，暗石面 #24272a，深夜靛面 #17223d"),
  nodeHeroFill: colours("棉紙白 #faf4ea，淡檜木 #f5ebd9，冰青白 #f1f7f7，柔藍底 #e6effa，暗木面 #2f271e，深海面 #182c4e"),
  trimColor: colours("暖橡木 #9c6d42，深胡桃 #7b3d16，淺鋁灰 #cfc9be，氧化青鋼 #2c6870，包浩斯黃 #d9a404，霧黑鐵 #26282b"),
  accentColor: colours("胡桃褐 #85421a，氧化青 #185861，耐候鏽 #9e3b20，工程藍 #1b4f9c，抹茶綠 #2f6b47，琥珀金 #e2a45c"),
  linkColor: colours("板岩藍 #27475e，鋼鐵藍 #224668，氧化青 #2c4c48，焙茶棕 #7a5230，月光青 #7ac0cc，原色藍 #184799"),
  inkColor: colours("炭墨 #1c1d1f，藏青 #1a2744，墨松 #1f2e24，鈷藍 #1d4499，石灰白 #eeede9，磷光綠 #86f5ac"),
};
export type ColourField = keyof typeof COLOURS;

export const PAIRS = [
  { name: "胡桃 × 板岩藍", accent: "#85421a", link: "#27475e", hero: "#faf4ea" },
  { name: "玻璃青 × 鋼鐵藍", accent: "#185861", link: "#224668", hero: "#f0f7f7" },
  { name: "耐候鏽 × 冷鋼藍", accent: "#9e3b20", link: "#2a435c", hero: "#f9f1ee" },
  { name: "抹茶綠 × 焙茶棕", accent: "#2f6b47", link: "#7a5230", hero: "#edf4ef" },
  { name: "琥珀金 × 月光青", accent: "#e2a45c", link: "#7ac0cc", hero: "#2f271e" },
  { name: "風格紅 × 鈷藍", accent: "#c21e26", link: "#184799", hero: "#fbefef" },
];

const GLASS_LOOKS: Record<string, Partial<Recipe>> = {
  fluted: { glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail" },
  bronze: { glassColor: "#7a5b3e", glassOpacity: 0.34, glassBorderColor: "#684a2e", glassHardware: "none" },
  frosted: { glassColor: "#f8f8f5", glassOpacity: 0.62, glassBorderColor: "#606468", glassHardware: "none" },
  clear: { glassColor: "#d6ecec", glassOpacity: 0.5, glassBorderColor: "#185861", glassHardware: "pins" },
  smoked: { glassColor: "#2a3940", glassOpacity: 0.28, glassBorderColor: "#b8d4da", glassHardware: "none" },
  zone: { glassColor: "#d9dfe7", glassOpacity: 0.8, glassBorderColor: "#2d3033", glassHardware: "none" },
  market: { glassColor: "#d9dfe7", glassOpacity: 0.8, glassBorderColor: "#2d3033", glassHardware: "none" },
  platform: { glassColor: "#ffffff", glassOpacity: 0.55, glassBorderColor: "#606468", glassHardware: "none" },
  fence: { glassColor: "#f6eedd", glassOpacity: 0.6, glassBorderColor: "#2d3033", glassHardware: "none" },
  mosaic: { glassColor: "#d9dfe7", glassOpacity: 0.6, glassBorderColor: "#606468", glassHardware: "none" },
  garden: { glassColor: "#cfe8d3", glassOpacity: 0.6, glassBorderColor: "#2f7d55", glassHardware: "none" },
  "stone-gate": { glassColor: "#ead9c8", glassOpacity: 0.62, glassBorderColor: "#6b4f45", glassHardware: "none" },
  scaffold: { glassColor: "#ece3cf", glassOpacity: 0.6, glassBorderColor: "#b99a5b", glassHardware: "none" },
  "palace-wall": { glassColor: "#e4ddcd", glassOpacity: 0.6, glassBorderColor: "#a8322a", glassHardware: "none" },
  rug: { glassColor: "#ecd3b0", glassOpacity: 0.62, glassBorderColor: "#9a3f2b", glassHardware: "none" },
  bridge: { glassColor: "#c6e2ef", glassOpacity: 0.62, glassBorderColor: "#4a6273", glassHardware: "none" },
  arcade: { glassColor: "#ead2c4", glassOpacity: 0.5, glassBorderColor: "#b65c40", glassHardware: "none" },
};
const NIGHT_GLASS = { glassColor: "#cde6eb", glassOpacity: 0.12 };
export const chooseGlass = (glassType: string) => changeRecipe({ glassType, ...GLASS_LOOKS[glassType] });

const secondaryFor = (surface: string) => (isDarkHex(surface) ? blendHex(surface, "#000000", 0.16) : blendHex(surface, state.recipe.wallColor, 0.25));
const surfacesOnDark = (wall: string) => ({ nodeSurface: blendHex(wall, "#ffffff", 0.06), nodeSecondary: blendHex(wall, "#ffffff", 0.03), trimColor: "#636870" });
const DARK_INK = { inkColor: "#eeede9", mutedColor: "#b6b9be" };
const LIGHT_INK = { inkColor: "#1c1d1f", mutedColor: "#404347" };

export function colourWith(field: ColourField, hex: string, before: Recipe): Partial<Recipe> {
  if (field === "wallColor") return wallWith(hex, before);
  return field === "nodeSurface" ? { nodeSurface: hex, nodeSecondary: secondaryFor(hex) } : { [field]: hex };
}
export const chooseColour = (field: ColourField, hex: string) => changeRecipe(colourWith(field, hex, state.recipe));

function wallWith(wallColor: string, before: Recipe): Partial<Recipe> {
  const isDark = isDarkHex(wallColor);
  const patch: Partial<Recipe> = { wallColor };
  if (isDark !== isDarkHex(before.wallColor)) {
    if (!isLocked("nodes")) {
      Object.assign(patch, isDark
        ? { ...surfacesOnDark(wallColor), nodeHeroFill: blendHex(wallColor, before.accentColor, 0.16) }
        : { nodeSurface: "#faf9f5", nodeSecondary: "#f1f0eb", nodeHeroFill: "#faf4ea", trimColor: "#cfc9be" });
    }
    if (!isLocked("colors")) {
      Object.assign(patch, isDark ? { ...DARK_INK, accentColor: "#e2a45c", linkColor: "#7ac0cc" } : { ...LIGHT_INK, accentColor: "#85421a", linkColor: "#27475e" });
    }
    if (!isLocked("glass") && before.glassType !== "none") {
      if (isDark) Object.assign(patch, { glassType: "smoked", ...NIGHT_GLASS, glassBorderColor: "#b8d4da" });
      else if (before.glassType === "smoked") {
        const { glassHardware: _, ...fluted } = GLASS_LOOKS.fluted;
        Object.assign(patch, { glassType: "fluted", ...fluted });
      }
    }
  }
  return state.mainColor && !isLocked("colors") ? withMainColor({ ...before, ...patch }, state.mainColor) : patch;
}

export function choosePair({ accent, link, hero }: (typeof PAIRS)[number]) {
  const { wallColor } = state.recipe;
  const nodeHeroFill = isDarkHex(wallColor) ? blendHex(wallColor, accent, 0.16) : hero;
  changeRecipe({ accentColor: accent, linkColor: link, ...(!isLocked("nodes") && { nodeHeroFill }) });
}

const oneOf = <T>(all: T[]) => all[Math.floor(Math.random() * all.length)];
export function shuffle() {
  const r = { ...state.recipe };
  if (!isLocked("wall")) {
    Object.assign(r, {
      wallTexture: oneOf(["pcone", "pcone", "cedar", "none", "dots", "grid", "washi"]),
      wallColor: oneOf(COLOURS.wallColor).hex,
      wallIntensity: Number((0.1 + Math.random() * 0.08).toFixed(2)),
    });
  }
  const isDark = isDarkHex(r.wallColor);
  if (!isLocked("light")) {
    Object.assign(r, {
      lightMode: oneOf(["none", "skylight", "dual-beam", "gallery-cone"]),
      lightColor: isDark ? "#f6d5a0" : oneOf(["#fff9e8", "#ffffff"]),
      lightOpacity: isDark ? 0.13 : 0.26,
      shadowMode: oneOf(["soft", "hard", "none", "riso"]),
      shadowStrength: isDark ? 0.34 : 0.13,
    });
  }
  if (!isLocked("glass")) {
    const glassType = oneOf(isDark ? ["smoked", "none"] : ["fluted", "bronze", "frosted", "clear", "none"]);
    Object.assign(r, { glassType }, GLASS_LOOKS[glassType], isDark && glassType === "smoked" && NIGHT_GLASS);
  }
  if (!isLocked("nodes")) {
    Object.assign(r, {
      nodeStyle: oneOf(["gallery", "shelf", "wood-core", "stripe", "flat", "solid-hero", "color-block"]),
      nodeRadius: oneOf([0, 0, 2, 6]),
    }, isDark ? surfacesOnDark(r.wallColor) : {
      nodeSurface: oneOf(["#ffffff", "#faf9f5", "#f9fafa"]),
      nodeSecondary: oneOf(["#f1f0eb", "#eff2f1", "#f3f2ee"]),
      trimColor: oneOf(["#9c6d42", "#cfc9be", "#8d9698", "#7b3d16"]),
    });
  }
  if (!isLocked("colors")) {
    if (isDark) {
      Object.assign(r, DARK_INK, { accentColor: oneOf(["#e2a45c", "#e8a838", "#6ba4ff", "#86f5ac"]), linkColor: oneOf(["#7ac0cc", "#67c1d6", "#7ec8e3"]) });
      r.nodeHeroFill = blendHex(r.wallColor, r.accentColor, 0.16);
    } else {
      const { accent, link, hero } = oneOf(PAIRS.filter((pair) => !isDarkHex(pair.hero)));
      Object.assign(r, LIGHT_INK, { accentColor: accent, linkColor: link }, !isLocked("nodes") && { nodeHeroFill: hero });
    }
    const barOfGlass: Record<string, string> = { fluted: "fluted", bronze: "bronze", clear: "clear" };
    r.titleFont = oneOf(["sans", "sans", "serif", "mono"]);
    r.headerBar = barOfGlass[r.glassType] ?? (r.nodeStyle === "wood-core" ? "wood" : oneOf(["rule", "rule", "none", "shapes", "primaries", "seal"]));
  }
  changeRecipe(autoFixContrast(r));
  toast(t("已依未鎖定圖層混搭新組合 🎲"));
}
