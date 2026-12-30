import { readFocus } from "../../../../core/plan.js";
import { readDecorations } from "../../../../core/draw/decorations.js";
import { readLooks } from "../../../../core/draw/looks.js";
import { readLayout } from "../../../../core/layout/adjust.js";
import { PAPERS } from "../../../../core/paper.js";
import { sanitizeRecipe, withoutOptional } from "../../../../core/style/recipe.js";
import type { OwnDrawing } from "../../../../core/types";
import { BASE_RECIPE } from "../own-styles";
import { KEYS, readJson, write } from "../storage";
import type { Look } from "./state";

const MOST_OLDER = 10;
type Raw = Record<string, unknown>;
const isDrawing = (value: unknown): value is Raw & { source: string } => typeof (value as Raw | null)?.source === "string";

export const toKeep = ({ source, title, focus, dir, paper, decorations, looks, layout }: Raw & { source: string } | OwnDrawing): OwnDrawing => ({
  source,
  title: String(title || ""),
  focus: readFocus(focus),
  dir: typeof dir === "string" && /^(?:LR|TD)$/.test(dir) ? dir : undefined,
  paper: typeof paper === "string" && Object.hasOwn(PAPERS, paper) ? paper : undefined,
  decorations: readDecorations(decorations),
  looks: readLooks(looks),
  layout: readLayout(layout),
});

let savedDiagram = "";
export function readDiagram() {
  const saved = readJson(KEYS.diagram);
  if (!isDrawing(saved)) return null;
  const drawing = toKeep(saved);
  savedDiagram = JSON.stringify(drawing);
  return drawing;
}
export function saveDiagram(drawing: OwnDrawing) {
  const text = JSON.stringify(toKeep(drawing));
  if (text === savedDiagram) return;
  savedDiagram = text;
  write(KEYS.diagram, text);
}

export function readOlder() {
  const saved = readJson(KEYS.olderDiagrams);
  return Array.isArray(saved) ? saved.filter(isDrawing).map(toKeep) : [];
}
export function saveOlder(all: OwnDrawing[]) {
  const kept = all.slice(-MOST_OLDER);
  write(KEYS.olderDiagrams, JSON.stringify(kept));
  return kept;
}

let savedDraft = "";
const draftText = ({ recipe, name, editingId, baseId, original, mainColor, ownHeroFill }: Look) =>
  JSON.stringify({ recipe, name, editingCustomId: editingId, baseId, original, mainColor, ...(ownHeroFill && { ownHeroFill }) });
export function readDraft(): Look | null {
  const saved = readJson(KEYS.draftStyle) as Raw | null;
  if (!saved?.recipe || typeof saved.recipe !== "object") return null;
  const { recipe, invalid } = sanitizeRecipe({ ...saved.recipe }, BASE_RECIPE);
  if (invalid.length) return null;
  const look: Look = {
    recipe,
    original: saved.original ? sanitizeRecipe({ ...(saved.original as Raw) }, withoutOptional(recipe)).recipe : recipe,
    name: String(saved.name || ""),
    baseId: String(saved.baseId || ""),
    mainColor: /^#[\da-f]{6}$/i.test(String(saved.mainColor)) ? String(saved.mainColor) : "",
    editingId: typeof saved.editingCustomId === "string" ? saved.editingCustomId || null : null,
    ownHeroFill: saved.ownHeroFill === true,
  };
  savedDraft = draftText(look);
  return look;
}
export function saveDraft(look: Look) {
  const text = draftText(look);
  if (text === savedDraft) return;
  savedDraft = text;
  write(KEYS.draftStyle, text);
}
