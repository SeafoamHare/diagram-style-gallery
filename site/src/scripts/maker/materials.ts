import { OWN_FACE } from "../../../../core/draw/box-look.js";
import { blendHex, edgeStyleOf, isDarkHex, isPaint } from "../../../../core/draw/colour.js";
import { TINT, edgeOf, isGlass, zoneFillOf as fillOf, zoneWith } from "../../../../core/draw/material.js";
import { autoFixContrast } from "../../../../core/style/contrast.js";
import { withMainColor } from "../../../../core/style/recipe.js";
import type { Recipe } from "../../../../core/types";
import { t } from "../language";
import { toast } from "../toast";
import { COLOURS, type ColourField, PAIRS, SHUFFLE, TONES, lookOf } from "./choices";
import { locked, state } from "./state";
import { changeRecipe } from "./style";

export type Layer = "wall" | "light" | "glass" | "nodes" | "colors";
export const isLocked = (layer: Layer) => locked.has(layer);
export function toggleLock(layer: Layer) {
  if (!locked.delete(layer)) locked.add(layer);
}

export { TINT, fillOf };
const ZONE = "zone";
const paneOf = (glassType: string) => {
  const { glassColor, glassOpacity } = lookOf(glassType);
  return glassColor && glassOpacity ? { glassColor, glassOpacity } : {};
};
const lineOf = (glassType: string) => {
  const { glassBorderColor } = lookOf(glassType);
  return glassBorderColor ? { glassBorderColor } : {};
};

export function chooseFill(fill: string) {
  const edge = edgeOf(state.recipe);
  if (isPaint(fill)) {
    changeRecipe(zoneWith(fill, edge || "none"));
  } else if (fill === TINT) {
    const glassType = edge || ZONE;
    changeRecipe({ zoneFace: undefined, glassType, glassEdge: undefined, ...(edge ? paneOf(glassType) : lookOf(glassType)) });
  } else {
    changeRecipe({ zoneFace: undefined, glassType: fill, glassEdge: edge || undefined, ...(edge ? paneOf(fill) : lookOf(fill)) });
  }
}
export const nodeFillOf = (r: Recipe) => r.nodeFill ?? (edgeStyleOf(r.nodeStyle) === r.nodeStyle ? "" : r.nodeStyle);
const NO_FACES = { heroFace: undefined, boxFace: undefined };
export const hasOwnFaces = (r: Recipe) => Boolean(r.heroFace || r.boxFace);
export function chooseNodeFill(nodeFill: string) {
  changeRecipe(nodeFill ? { nodeFill, ...NO_FACES } : { nodeFill: undefined, nodeStyle: edgeStyleOf(state.recipe.nodeStyle), ...NO_FACES });
}
export function chooseFace(kind: keyof typeof OWN_FACE, face: string) {
  if (!isGlass(face)) return changeRecipe({ [OWN_FACE[kind]]: face });
  const { glassColor, glassOpacity } = lookOf(face);
  const field = kind === "hero" ? "nodeHeroFill" : "nodeSurface";
  changeRecipe({ [OWN_FACE[kind]]: face, ...colourWith(field, glassColor as string, state.recipe), nodeGlassOpacity: glassOpacity }, kind === "hero" ? { ownHeroFill: true } : {});
}
export const chooseNodeEdge = (nodeStyle: string) => changeRecipe({ nodeStyle, nodeFill: nodeFillOf(state.recipe) || undefined });
export function chooseEdge(edge: string) {
  const fill = fillOf(state.recipe);
  if (fill === TINT || isPaint(fill)) changeRecipe({ glassType: edge, glassEdge: undefined, ...lineOf(edge) });
  else if (edge === "none") changeRecipe({ glassEdge: undefined, ...lineOf(fill) });
  else changeRecipe({ glassEdge: edge, ...lineOf(edge) });
}

const secondaryFor = (surface: string) => (isDarkHex(surface) ? blendHex(surface, "#000000", 0.16) : blendHex(surface, state.recipe.wallColor, 0.25));
const surfacesOnDark = (wall: string) => ({ nodeSurface: blendHex(wall, "#ffffff", 0.06), nodeSecondary: blendHex(wall, "#ffffff", 0.03), ...TONES.dark.nodes });

export function colourWith(field: ColourField, hex: string, before: Recipe): Partial<Recipe> {
  if (field === "wallColor") return wallWith(hex, before);
  return field === "nodeSurface" ? { nodeSurface: hex, nodeSecondary: secondaryFor(hex) } : { [field]: hex };
}
export const chooseColour = (field: ColourField, hex: string) => changeRecipe(colourWith(field, hex, state.recipe), field === "nodeHeroFill" ? { ownHeroFill: true } : {});

function wallWith(wallColor: string, before: Recipe): Partial<Recipe> {
  const isDark = isDarkHex(wallColor);
  const tone = isDark ? TONES.dark : TONES.light;
  const patch: Partial<Recipe> = { wallColor };
  if (isDark !== isDarkHex(before.wallColor)) {
    if (!isLocked("nodes")) {
      const { nodeHeroFill, ...nodes } = isDark ? { ...surfacesOnDark(wallColor), nodeHeroFill: blendHex(wallColor, before.accentColor, 0.16) } : TONES.light.nodes;
      Object.assign(patch, nodes, nodeHeroFill && !state.ownHeroFill && { nodeHeroFill });
    }
    if (!isLocked("colors")) Object.assign(patch, tone.colors);
    if (!isLocked("glass") && (isDark ? before.glassType !== "none" : before.glassType === TONES.dark.glass.glassType)) {
      const { glassHardware: _, ...look } = lookOf(tone.glass.glassType);
      Object.assign(patch, look, tone.glass);
    }
  }
  if (!state.mainColor || isLocked("colors")) return patch;
  const coloured = withMainColor({ ...before, ...patch }, state.mainColor);
  return state.ownHeroFill || isLocked("nodes") ? { ...coloured, nodeHeroFill: patch.nodeHeroFill ?? before.nodeHeroFill } : coloured;
}

export function choosePair({ accentColor, linkColor, nodeHeroFill }: (typeof PAIRS)[number]) {
  const { wallColor } = state.recipe;
  const hero = isDarkHex(wallColor) ? blendHex(wallColor, accentColor, 0.16) : nodeHeroFill;
  changeRecipe({ accentColor, linkColor, ...(!isLocked("nodes") && !state.ownHeroFill && { nodeHeroFill: hero }) });
}

const oneOf = <T>(all: T[]) => all[Math.floor(Math.random() * all.length)];
const between = ({ minimum, maximum }: { minimum: number; maximum: number }) => Number((minimum + Math.random() * (maximum - minimum)).toFixed(2));
function headerBarFor({ glassType, nodeStyle }: Recipe) {
  const { headerBarWith, any } = SHUFFLE;
  const withGlass: Record<string, string> = headerBarWith.glassType;
  const withNodes: Record<string, string> = headerBarWith.nodeStyle;
  return withGlass[glassType] ?? withNodes[nodeStyle] ?? oneOf(any.headerBar);
}
export function shuffle() {
  const { any, light, dark } = SHUFFLE;
  const r = { ...state.recipe };
  if (!isLocked("wall")) {
    Object.assign(r, {
      wallTexture: oneOf(any.wallTexture),
      wallColor: oneOf(COLOURS.wallColor).hex,
      wallIntensity: between(any.wallIntensity),
    });
  }
  const isDark = isDarkHex(r.wallColor);
  const tone = isDark ? dark : light;
  if (!isLocked("light")) {
    Object.assign(r, {
      lightMode: oneOf(any.lightMode),
      lightColor: oneOf(tone.lightColor),
      lightOpacity: oneOf(tone.lightOpacity),
      shadowMode: oneOf(any.shadowMode),
      shadowStrength: oneOf(tone.shadowStrength),
    });
  }
  if (!isLocked("glass")) {
    const glassType = oneOf(tone.glassType);
    Object.assign(r, { glassType, glassEdge: undefined, zoneFace: undefined }, lookOf(glassType), isDark && glassType === TONES.dark.glass.glassType && TONES.dark.glass);
  }
  if (!isLocked("nodes")) {
    Object.assign(r, {
      nodeStyle: oneOf(any.nodeStyle),
      nodeFill: undefined,
      ...NO_FACES,
      nodeRadius: oneOf(any.nodeRadius),
    }, isDark ? surfacesOnDark(r.wallColor) : {
      nodeSurface: oneOf(light.nodeSurface),
      nodeSecondary: oneOf(light.nodeSecondary),
      trimColor: oneOf(light.trimColor),
    });
  }
  if (!isLocked("colors")) {
    if (isDark) {
      Object.assign(r, TONES.dark.colors, { accentColor: oneOf(dark.accentColor), linkColor: oneOf(dark.linkColor) });
      if (!isLocked("nodes")) r.nodeHeroFill = blendHex(r.wallColor, r.accentColor, 0.16);
    } else {
      const { accentColor, linkColor, nodeHeroFill } = oneOf(PAIRS.filter((pair) => !isDarkHex(pair.nodeHeroFill)));
      Object.assign(r, TONES.light.colors, { accentColor, linkColor }, !isLocked("nodes") && { nodeHeroFill });
    }
    r.titleFont = oneOf(any.titleFont);
    r.headerBar = headerBarFor(r);
  }
  changeRecipe(autoFixContrast(r), isLocked("nodes") ? {} : { ownHeroFill: false });
  toast(t("已依未鎖定圖層混搭新組合 🎲"));
}
