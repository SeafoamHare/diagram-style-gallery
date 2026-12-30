import type { OwnDrawing, Planned, Recipe } from "../../../../core/types";
import type { DiagramKind } from "../../kinds";
import { BASE_RECIPE } from "../own-styles";

export interface MyDiagram extends OwnDrawing {
  isOwn: boolean;
  isSample: boolean;
  graph?: Planned["graph"];
  plan?: Planned["plan"];
  error?: Planned["error"];
}
export interface Look {
  recipe: Recipe;
  original: Recipe;
  name: string;
  baseId: string;
  mainColor: string;
  editingId: string | null;
  ownHeroFill?: boolean;
}
interface State extends Look {
  kind: DiagramKind;
  mine: MyDiagram;
  older: OwnDrawing[];
  isBorrowed: boolean;
  isTextFromLink: boolean;
}

export const locked = new Set<string>();
export const state: State = {
  recipe: { ...BASE_RECIPE }, original: { ...BASE_RECIPE }, name: "", baseId: "", mainColor: "", editingId: null,
  kind: "flowchart",
  mine: { source: "", title: "", isOwn: false, isSample: true },
  older: [],
  isBorrowed: false,
  isTextFromLink: false,
};
export const boxNamed = (id: string) => state.mine.graph?.nodes.find((n: { id: string }) => n.id === id);
export const zoneNamed = (id: string) => state.mine.graph?.clusters?.find((c: { id: string }) => c.id === id);
export function keptLooks() {
  const { looks, graph } = state.mine;
  const kept = looks && graph ? Object.fromEntries(Object.entries(looks).filter(([id]) => boxNamed(id) || zoneNamed(id))) : looks;
  return kept && Object.keys(kept).length ? kept : undefined;
}
export function keptLayout() {
  const { layout, graph } = state.mine;
  if (!layout || !graph) return layout;
  const nodes = Object.fromEntries(Object.entries(layout.nodes).filter(([id]) => boxNamed(id)));
  return Object.keys(nodes).length ? { ...layout, nodes } : undefined;
}
export function keptDecorations() {
  const { decorations, graph } = state.mine;
  return decorations && graph ? Object.fromEntries(Object.entries(decorations).filter(([id]) => boxNamed(id))) : decorations;
}
export const firstWords = (): string => state.mine.graph?.nodes[0].lines[0] ?? "";

const onAll: (() => void)[] = [];
const onPicture: ((isTyping: boolean) => void)[] = [];
export const onChange = (run: () => void) => onAll.push(run);
export const onPictureChange = (run: (isTyping: boolean) => void) => onPicture.push(run);
export const changed = () => { for (const run of onAll) run(); };
export const pictureChanged = (isTyping = false) => { for (const run of onPicture) run(isTyping); };
