import { edgeStyleOf } from "../../../../core/draw/colour.js";
import { BOX_FILLS, boxRecipe, zoneRecipe } from "../../../../core/draw/looks.js";
import { TINT, isGround } from "../../../../core/draw/material.js";
import { menuLabel, optionsOf } from "../../../../core/style/labels.js";
import { escapeHtml } from "../../../../core/text.js";
import type { ItemLook, Recipe } from "../../../../core/types";
import { byId } from "../dom";
import { isEnglish, language, t } from "../language";
import { NODE_FILLS, nameOf } from "./choices";
import { changeDiagram, textNow } from "./diagram";
import { boxNamed, isMine, onChange, onPictureChange, state, zoneNamed } from "./state";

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

interface Item { id: string; isZone: boolean }
let shown: Item | null = null;
const lookNow = (id: string): ItemLook => state.mine.looks?.[id] ?? {};
const keyOf = ({ id, isZone }: Item) => `${isZone ? "zone" : "box"}:${id}`;

function itemsNow() {
  if (!isMine() || state.mine.error) return [];
  const { nodes = [], clusters = [] } = state.mine.graph ?? {};
  return [
    ...nodes.filter((n: { id: string }) => !/^__/.test(n.id)).map((n: { id: string; lines: string[] }) => ({ id: n.id, isZone: false, name: n.lines[0] || n.id })),
    ...clusters.map((c: { id: string; title?: string }) => ({ id: c.id, isZone: true, name: t("分區「{0}」", c.title || c.id) })),
  ];
}

function renderParts({ id, isZone }: Item) {
  const look = lookNow(id);
  const colours = coloursOf(id, isZone, look);
  const choices = choicesFor(isZone);
  for (const part of ["fill", "edge"] as const) {
    const select = byId<HTMLSelectElement>(part === "fill" ? "lookFill" : "lookEdge");
    select.innerHTML = [["", t("跟著全圖")] as Choice, ...choices[part]].map(([value, name]) => `<option value="${value}">${name}</option>`).join("");
    select.value = (part === "edge" && !isZone && look.edge ? edgeStyleOf(look.edge) : look[part]) ?? "";
  }
  ["lookFillColour", "lookEdgeColour"].forEach((field, i) => { byId<HTMLInputElement>(field).value = colours[i]; });
}
function render() {
  const items = itemsNow();
  byId("lookSection").hidden = !items.length;
  if (shown && !items.some((item) => keyOf(item) === keyOf(shown as Item))) shown = null;
  const select = byId<HTMLSelectElement>("lookItem");
  select.innerHTML = [`<option value="">${t("選一個方塊或分區…")}</option>`, ...items.map((item) => `<option value="${escapeHtml(keyOf(item))}">${escapeHtml(item.name.slice(0, 40))}</option>`)].join("");
  select.value = shown ? keyOf(shown) : "";
  byId("lookParts").hidden = !shown;
  byId("btnLookReset").hidden = !shown || !Object.keys(lookNow(shown.id)).length;
  if (shown) renderParts(shown);
}

export function followLook(id: string, isZone: boolean) {
  shown = { id, isZone };
  render();
}
export function showLook(id: string, isZone: boolean, isTyping: boolean) {
  followLook(id, isZone);
  const advanced = byId<HTMLDetailsElement>("advanced");
  advanced.open = true;
  byId("lookSection").scrollIntoView({ block: "nearest", behavior: "smooth" });
  if (isTyping) byId("lookFill").focus({ preventScroll: true });
}

function change(part: Part, value: string) {
  if (!shown) return;
  const { id } = shown;
  const { [part]: _old, ...rest } = lookNow(id);
  const look: ItemLook = value ? { ...rest, [part]: value } : rest;
  const { [id]: _was, ...others } = state.mine.looks ?? {};
  const looks = Object.keys(look).length ? { ...others, [id]: look } : others;
  changeDiagram({ source: textNow(), looks: Object.keys(looks).length ? looks : undefined }, `look:${keyOf(shown)}:${part}`);
}
function reset() {
  if (!shown) return;
  const { [shown.id]: _was, ...others } = state.mine.looks ?? {};
  changeDiagram({ source: textNow(), looks: Object.keys(others).length ? others : undefined });
  byId("lookFill").focus({ preventScroll: true });
}
function pick(value: string) {
  shown = itemsNow().find((item) => keyOf(item) === value) ?? null;
  render();
}

export function startItemLook() {
  onChange(render);
  onPictureChange(render);
  byId<HTMLSelectElement>("lookItem").onchange = (e) => pick((e.target as HTMLSelectElement).value);
  byId<HTMLSelectElement>("lookFill").onchange = (e) => change("fill", (e.target as HTMLSelectElement).value);
  byId<HTMLSelectElement>("lookEdge").onchange = (e) => change("edge", (e.target as HTMLSelectElement).value);
  byId<HTMLInputElement>("lookFillColour").oninput = (e) => change("fillColour", (e.target as HTMLInputElement).value);
  byId<HTMLInputElement>("lookEdgeColour").oninput = (e) => change("edgeColour", (e.target as HTMLInputElement).value);
  byId("btnLookReset").onclick = reset;
}
