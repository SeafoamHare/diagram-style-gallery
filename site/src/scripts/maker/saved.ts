import type { OwnDrawing } from "../../../../core/types";
import { isDrawing, readLook, toKeep } from "../own-diagrams";
import { KEYS, readJson, write } from "../storage";
import type { Look } from "./state";

export { toKeep };
const MOST_OLDER = 10;
type Raw = Record<string, unknown>;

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
  const look = readLook(saved);
  if (!look) return null;
  const draft: Look = { ...look, editingId: typeof saved?.editingCustomId === "string" ? saved.editingCustomId || null : null };
  savedDraft = draftText(draft);
  return draft;
}
export function saveDraft(look: Look) {
  const text = draftText(look);
  if (text === savedDraft) return;
  savedDraft = text;
  write(KEYS.draftStyle, text);
}
