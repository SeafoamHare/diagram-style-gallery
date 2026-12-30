import colour from "../../../../content/maker/colour.json";
import glass from "../../../../content/maker/glass.json";
import light from "../../../../content/maker/light.json";
import line from "../../../../content/maker/line.json";
import node from "../../../../content/maker/node.json";
import wall from "../../../../content/maker/wall.json";
import { MATERIALS, RECIPE } from "../../../../core/style/generated.js";
import type { Recipe } from "../../../../core/types";
import { language } from "../language";

export { default as SHUFFLE } from "../../../../content/maker/shuffle.json";
export { default as TONES } from "../../../../content/maker/tone.json";

const { mainColor, pairs, ...inks } = colour;
const { nodeRadius, nodeFill, menuGroups, ...surfaces } = node;
const { strokeWeight, ...links } = line;
export const COLOURS = { ...wall, ...light, ...glass, ...surfaces, ...links, ...inks };
export type ColourField = keyof typeof COLOURS;
export const MAIN_COLOURS = mainColor;
export const PAIRS = pairs;
export const SIZES = { nodeRadius, strokeWeight };
export const NODE_FILLS = nodeFill;
export const NODE_GROUPS = menuGroups;
export const nameOf = (choice: { zh: string; en: string }) => choice[language()];

const GLASSES: Record<string, { zh: string; look?: Partial<Recipe> }> = MATERIALS.glassType;
export const lookOf = (glassType: string) => GLASSES[glassType].look ?? {};
export const limitsOf = (field: "wallIntensity" | "lightOpacity" | "shadowStrength" | "glassOpacity" | "nodeGlassOpacity") => RECIPE.properties[field];
