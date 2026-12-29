import { edgeStyleOf } from "../../../../core/draw/colour.js";
import { BOX_FILLS, boxRecipe, zoneRecipe } from "../../../../core/draw/looks.js";
import { TINT, isGround } from "../../../../core/draw/material.js";
import { menuLabel, optionsOf } from "../../../../core/style/labels.js";
import type { ItemLook, Recipe } from "../../../../core/types";
import { byId } from "../dom";
import { isEnglish, language, t } from "../language";
import { NODE_FILLS, nameOf } from "./choices";
import { changeDiagram, textNow } from "./diagram";
import { boxNamed, state, zoneNamed } from "./state";

type Part = keyof ItemLook;
type Choice = [value: string, label: string];
const label = (field: keyof Recipe, id: string) => menuLabel(field, id, language());
const glasses = (isEdge: boolean): Choice[] => optionsOf("glassType").filter((id) => isGround({ glassType: id }) === isEdge).map((id) => [id, label("glassType", id)]);

function choicesFor(isZone: boolean): Record<"fill" | "edge", Choice[]> {
  if (isZone) return { fill: [[TINT, t("淡色塊")], ...glasses(false)], edge: [["none", t("不加造型")], ...glasses(true)] };
  const fillName = (id: string) => (id === "solid" ? t("實心") : nameOf(NODE_FILLS.find((one) => one.value === id) ?? { zh: id, en: id }));
  return { fill: BOX_FILLS.map((id) => [id, fillName(id)]), edge: optionsOf("nodeStyle").filter((id) => edgeStyleOf(id) === id).map((id) => [id, label("nodeStyle", id)]) };
}

export function describeLooks(looks: Record<string, ItemLook>) {
  return Object.entries(looks).flatMap(([id, look]) => {
    const zone = zoneNamed(id);
    const name = zone ? zone.title || id : boxNamed(id)?.lines[0];
    if (!name) return [];
    const choices = choicesFor(Boolean(zone));
    const named = (part: "fill" | "edge") => choices[part].find(([value]) => value === look[part])?.[1];
    const parts = ([["fill", "fillColour", "底色"], ["edge", "edgeColour", "邊框"]] as const).flatMap(([style, colour, heading]) => {
      const said = [named(style), look[colour]].filter(Boolean).join(" ");
      return said ? [`${t(heading)} ${said}`] : [];
    });
    return [t(zone ? "分區「{0}」：{1}" : "「{0}」：{1}", name, parts.join(isEnglish() ? ", " : "、"))];
  });
}

function coloursOf(id: string, isZone: boolean, look: ItemLook) {
  const r = state.recipe;
  if (isZone) {
    const zone = zoneRecipe(r, look);
    return [zone.glassColor, zone.glassBorderColor];
  }
  const { paint } = boxRecipe(r, look);
  const isCore = boxNamed(id)?.role === "core";
  return [paint.face ?? (isCore ? r.nodeHeroFill : r.nodeSurface), paint.line ?? r.inkColor];
}

let shown: { id: string; isZone: boolean } | null = null;
let keyNow = () => "";
export const lookKey = (run: () => string) => { keyNow = run; };
const lookNow = (id: string): ItemLook => state.mine.looks?.[id] ?? {};

export function renderLook(id: string, isZone: boolean) {
  shown = { id, isZone };
  const look = lookNow(id);
  const colours = coloursOf(id, isZone, look);
  const choices = choicesFor(isZone);
  for (const part of ["fill", "edge"] as const) {
    const select = byId<HTMLSelectElement>(part === "fill" ? "lookFill" : "lookEdge");
    select.innerHTML = [["", t("跟著全圖")] as Choice, ...choices[part]].map(([value, name]) => `<option value="${value}">${name}</option>`).join("");
    select.value = (part === "edge" && !isZone && look.edge ? edgeStyleOf(look.edge) : look[part]) ?? "";
  }
  ["lookFillColour", "lookEdgeColour"].forEach((field, i) => { byId<HTMLInputElement>(field).value = colours[i]; });
  byId("btnLookReset").hidden = !Object.keys(look).length;
}

function change(part: Part, value: string) {
  if (!shown) return;
  const { id } = shown;
  const { [part]: _old, ...rest } = lookNow(id);
  const look: ItemLook = value ? { ...rest, [part]: value } : rest;
  const { [id]: _was, ...others } = state.mine.looks ?? {};
  const looks = Object.keys(look).length ? { ...others, [id]: look } : others;
  changeDiagram({ source: textNow(), looks: Object.keys(looks).length ? looks : undefined }, keyNow());
}
function reset() {
  if (!shown) return;
  const { [shown.id]: _was, ...others } = state.mine.looks ?? {};
  changeDiagram({ source: textNow(), looks: Object.keys(others).length ? others : undefined }, keyNow());
  byId("lookFill").focus({ preventScroll: true });
}

export function startItemLook() {
  byId<HTMLSelectElement>("lookFill").onchange = (e) => change("fill", (e.target as HTMLSelectElement).value);
  byId<HTMLSelectElement>("lookEdge").onchange = (e) => change("edge", (e.target as HTMLSelectElement).value);
  byId<HTMLInputElement>("lookFillColour").oninput = (e) => change("fillColour", (e.target as HTMLInputElement).value);
  byId<HTMLInputElement>("lookEdgeColour").oninput = (e) => change("edgeColour", (e.target as HTMLInputElement).value);
  byId("btnLookReset").onclick = reset;
}
