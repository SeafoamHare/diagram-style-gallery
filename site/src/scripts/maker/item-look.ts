import { edgeStyleOf } from "../../../../core/draw/colour.js";
import { FILLS, boxRecipe, fillIn, zoneRecipe } from "../../../../core/draw/looks.js";
import { getGlassMaskColor, isGround } from "../../../../core/draw/material.js";
import { menuLabel, optionsOf } from "../../../../core/style/labels.js";
import type { ItemLook, Recipe } from "../../../../core/types";
import { isEnglish, language, t } from "../language";
import { changeDiagram, textNow } from "./diagram";
import { boxNamed, isMine, state, zoneNamed } from "./state";

export type Scope = "glass" | "nodes";
export type Part = keyof ItemLook;
export type Choice = [value: string, label: string];
export interface Item { id: string; isZone: boolean; name: string }

const label = (field: keyof Recipe, id: string) => menuLabel(field, id, language());
const glasses = (isEdge: boolean): Choice[] => optionsOf("glassType").filter((id) => isGround({ glassType: id }) === isEdge).map((id) => [id, label("glassType", id)]);

export function choicesFor(isZone: boolean): Record<"fill" | "edge", Choice[]> {
  const fill = FILLS.map((id: string): Choice => [id, label("heroFace", id)]);
  if (isZone) return { fill, edge: [["none", t("不加造型")], ...glasses(true)] };
  return { fill, edge: optionsOf("nodeStyle").filter((id) => edgeStyleOf(id) === id).map((id) => [id, label("nodeStyle", id)]) };
}

export function describeLooks(looks: Record<string, ItemLook>) {
  return Object.entries(looks).flatMap(([id, look]) => {
    const zone = zoneNamed(id);
    const name = zone ? zone.title || id : boxNamed(id)?.lines[0];
    if (!name) return [];
    const choices = choicesFor(Boolean(zone));
    const named = (part: "fill" | "edge") => choices[part].find(([value]) => value === (part === "fill" ? fillIn(look) : look[part]))?.[1];
    const parts = ([["fill", "fillColour", "底色"], ["edge", "edgeColour", "邊框"]] as const).flatMap(([style, colour, heading]) => {
      const said = [named(style), look[colour]].filter(Boolean).join(" ");
      return said ? [`${t(heading)} ${said}`] : [];
    });
    return [t(zone ? "分區「{0}」：{1}" : "「{0}」：{1}", name, parts.join(isEnglish() ? ", " : "、"))];
  });
}

export const lookOf = (id: string): ItemLook => state.mine.looks?.[id] ?? {};
export const scopeOf = (isZone: boolean): Scope => (isZone ? "glass" : "nodes");

export function coloursOf({ id, isZone }: Item) {
  const r = state.recipe;
  const look = lookOf(id);
  if (isZone) {
    const zone = zoneRecipe(r, look);
    return { fillColour: zone.zoneFace ? getGlassMaskColor(zone) : zone.glassColor, edgeColour: zone.glassBorderColor };
  }
  const { paint } = boxRecipe(r, look);
  const isCore = boxNamed(id)?.role === "core";
  return { fillColour: paint.face ?? paint.colour ?? (isCore ? r.nodeHeroFill : r.nodeSurface), edgeColour: paint.line ?? r.inkColor };
}
export function chosenOf({ id, isZone }: Item, part: "fill" | "edge") {
  const look = lookOf(id);
  if (part === "fill") return fillIn(look) ?? "";
  return (!isZone && look.edge ? edgeStyleOf(look.edge) : look.edge) ?? "";
}

export function itemsIn(scope: Scope): Item[] {
  if (!isMine() || state.mine.error) return [];
  const { nodes = [], clusters = [] } = state.mine.graph ?? {};
  if (scope === "glass") return clusters.map((c: { id: string; title?: string }) => ({ id: c.id, isZone: true, name: c.title || c.id }));
  return nodes.filter((n: { id: string }) => !/^__/.test(n.id)).map((n: { id: string; lines: string[] }) => ({ id: n.id, isZone: false, name: n.lines[0] || n.id }));
}

const chosen: Record<Scope, string> = { glass: "", nodes: "" };
export const itemIn = (scope: Scope) => (chosen[scope] ? itemsIn(scope).find(({ id }) => id === chosen[scope]) ?? null : null);
export function choose(scope: Scope, id: string) {
  const isNew = chosen[scope] !== id;
  chosen[scope] = id;
  return isNew;
}

function putLook(id: string, look: ItemLook, key = "") {
  const { [id]: _was, ...others } = state.mine.looks ?? {};
  const looks = Object.keys(look).length ? { ...others, [id]: look } : others;
  changeDiagram({ source: textNow(), looks: Object.keys(looks).length ? looks : undefined }, key);
}
export function changeItem({ id, isZone }: Item, part: Part, value: string) {
  const { [part]: _old, ...rest } = lookOf(id);
  putLook(id, value ? { ...rest, [part]: value } : rest, `look:${isZone ? "zone" : "box"}:${id}:${part}`);
}
export const resetItem = ({ id }: Item) => putLook(id, {});
