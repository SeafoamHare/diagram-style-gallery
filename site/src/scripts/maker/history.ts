import type { OwnDrawing } from "../../../../core/types";
import { toKeep } from "../own-diagrams";
import { type Look, state } from "./state";

const MOST_STEPS = 40;

export interface Drawing extends OwnDrawing { isOwn: boolean }
export interface Step { look?: Look; drawing?: Drawing }
interface Kept extends Step { serial: number }

const past: Kept[] = [];
let future: Kept[] = [];
let lastKey = "";
let serial = 0;

const lookNow = (): Look => structuredClone({
  recipe: state.recipe, original: state.original, name: state.name, baseId: state.baseId, mainColor: state.mainColor, editingId: state.editingId, ownHeroFill: state.ownHeroFill,
});
const drawingNow = (): Drawing => structuredClone({ ...toKeep(state.mine), isOwn: state.mine.isOwn });
const now = (part: keyof Step): Step => (part === "look" ? { look: lookNow() } : { drawing: drawingNow() });

export const canUndo = () => past.length > 0;
export const canRedo = () => future.length > 0;
export const nextStep = () => serial;

export function remember(part: keyof Step, key = "") {
  if (key && key === lastKey) return;
  lastKey = key;
  past.push({ ...now(part), serial: serial++ });
  if (past.length > MOST_STEPS) past.shift();
  future = [];
}

export function forgetSince(mark: number) {
  while (past.length && past[past.length - 1].serial >= mark) past.pop();
  lastKey = "";
}

export function forgetAll() {
  past.length = 0;
  future = [];
  lastKey = "";
}

export function takeStep(isBack: boolean): Step | undefined {
  const [from, to] = isBack ? [past, future] : [future, past];
  const step = from.pop();
  if (!step) return undefined;
  to.push({ ...(step.look && now("look")), ...(step.drawing && now("drawing")), serial: step.serial });
  lastKey = "";
  return step;
}
