import type { DiagramKind } from "../kinds";
import { IS_SHARED } from "../../../core/link.js";
import type { OwnDrawing } from "../../../core/types";
import { DIAGRAMS, type Diagram } from "../styles";
import { byId, isNarrow, opensNewTab } from "./dom";
import { addEntry, canGoBack, here, replaceEntry } from "./history";
import { t } from "./language";
import { openSubmitGuide } from "./submit-guide-window";
import { toast } from "./toast";
import { closeZoomNow } from "./zoom";

export interface Gallery {
  address(): string;
  isWindowOpen(): boolean;
  openStyle(id: string, diagram?: Diagram): boolean;
  openComparison(ids: string[], diagram?: Diagram): boolean;
  closeWindows(): void;
  showDock(): void;
}
export interface Maker {
  address(): string;
  isShowingLink(): boolean;
  render(): void;
  mayDiscard(): boolean;
  openOwn(id: string): boolean;
  open(styleId?: string): void;
  openRecipeLink(code: string): boolean;
  openDrawLink(hash: string): boolean;
  openTemplate(id: string, styleId?: string): boolean;
  putPictureFirst(isFirst: boolean): void;
  startOwn(): void;
  readsAsDiagram(text: string): boolean;
  useText(text: string, chosen?: Partial<OwnDrawing>, kind?: DiagramKind): void;
  startAnew(drawing: Partial<OwnDrawing> & { source: string }, kind: DiagramKind | undefined, styleId: string): void;
}
type View = "gallery" | "composer";

let gallery: Gallery;
let maker: Maker;
let view: View = "gallery";
export const isInMaker = () => view === "composer";

export function address() {
  const open = gallery.address();
  if (open || !isInMaker()) return open;
  return maker.isShowingLink() && IS_SHARED.test(location.hash) ? location.hash : maker.address();
}
export function updateAddress(how: "add" | "replace") {
  const hash = address();
  if (hash === location.hash) return;
  (how === "add" ? addEntry : replaceEntry)(hash || here());
}
export function leaveWindow(close: () => void) {
  if (canGoBack()) history.back();
  else {
    close();
    updateAddress("replace");
  }
}

function show(next: View) {
  const isNew = view !== next;
  view = next;
  document.body.dataset.view = next;
  const skip = document.querySelector<HTMLAnchorElement>(".skip-link");
  if (skip) {
    skip.textContent = t(isInMaker() ? "跳到文字框" : "跳到圖鑑");
    skip.onclick = isInMaker() ? (e) => { e.preventDefault(); byId("mineSource").focus(); } : null;
  }
  byId("galleryView").classList.toggle("active", !isInMaker());
  byId("composerView").classList.toggle("active", isInMaker());
  if (isInMaker()) maker.render();
  if (isNew && !document.activeElement?.getClientRects().length) byId(isInMaker() ? "btnModeGallery" : "btnModeComposer").focus({ preventScroll: true });
  gallery.showDock();
  if (isNew) scrollTo({ top: 0 });
}
export function goTo(next: View) {
  if (view === next) return;
  show(next);
  updateAddress("add");
}

export function openOwnDiagram(id: string) {
  if (!maker.mayDiscard()) return;
  gallery.closeWindows();
  if (!maker.openOwn(id)) return;
  maker.putPictureFirst(true);
  show("composer");
  updateAddress("add");
}
function startOwnDiagram() {
  maker.startOwn();
  goTo("composer");
  if (!isNarrow()) byId("mineSource").focus({ preventScroll: true });
}
export function drawNewDiagram({ kind, ...drawing }: Partial<OwnDrawing> & { source: string; kind?: DiagramKind }, styleId: string) {
  if (!maker.mayDiscard()) return;
  gallery.closeWindows();
  maker.startAnew(drawing, kind, styleId);
  startOwnDiagram();
}
export function startFromTemplate(id: string) {
  if (!maker.mayDiscard() || !maker.openTemplate(id)) return;
  maker.putPictureFirst(true);
  if (isInMaker()) updateAddress("replace");
  else goTo("composer");
}

const asDiagram = (name?: string) => DIAGRAMS.find((d) => d === name);

function openAddress() {
  const [kind, ...rest] = location.hash.slice(1).split("/");
  if (kind === "style" && gallery.openStyle(rest[0], asDiagram(rest[1]))) return;
  if (kind === "compare" && gallery.openComparison((rest[0] ?? "").split(","), asDiagram(rest[1]))) return;
  gallery.closeWindows();
  const stayPut = () => {
    show("composer");
    replaceEntry(maker.address());
  };
  if (kind === "template" && !maker.mayDiscard()) return stayPut();
  if (["r", "draw", "template"].includes(kind)) maker.putPictureFirst(true);
  if (kind === "r") {
    show("composer");
    if (!maker.openRecipeLink(rest[0] ?? "")) stayPut();
    return;
  }
  if (kind === "draw") {
    show("composer");
    if (!maker.openDrawLink(location.hash)) stayPut();
    return;
  }
  if (kind === "composer") {
    maker.open(rest[1]);
    show("composer");
    updateAddress("replace");
    return;
  }
  if (kind === "template" && maker.openTemplate(rest[0], rest[1])) {
    show("composer");
    updateAddress("replace");
    return;
  }
  if (kind === "style" || kind === "compare") {
    toast(t("找不到連結中的風格"));
    updateAddress("replace");
  }
  if (kind !== "galleryGrid") show("gallery");
  if (kind === "submit") {
    updateAddress("replace");
    openSubmitGuide();
  }
}

function pasteAnywhere(e: ClipboardEvent) {
  const isTyping = e.target instanceof Element && e.target.closest("input, textarea");
  if (isTyping || gallery.isWindowOpen() || document.querySelector("dialog[open]")) return;
  const text = e.clipboardData?.getData("text/plain") ?? "";
  if (!maker.readsAsDiagram(text)) return;
  e.preventDefault();
  if (!isInMaker() && !maker.mayDiscard()) return;
  maker.useText(text);
  if (isInMaker()) updateAddress("replace");
  else goTo("composer");
}

export function start(views: { gallery: Gallery; maker: Maker }) {
  ({ gallery, maker } = views);
  byId("btnModeGallery").onclick = () => goTo("gallery");
  byId("brandHome").onclick = (e) => {
    if (opensNewTab(e)) return;
    e.preventDefault();
    goTo("gallery");
    scrollTo({ top: 0 });
  };
  document.addEventListener("paste", pasteAnywhere);
  addEventListener("popstate", () => { if (!closeZoomNow()) openAddress(); });
  addEventListener("hashchange", () => { if (location.hash !== address()) openAddress(); });
  openAddress();
  document.documentElement.classList.remove("to-maker");
}
