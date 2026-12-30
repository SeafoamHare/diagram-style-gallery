import { byId, closest } from "../dom";
import { onLanguageChange } from "../language";
import { onOwnDiagramsChange, reloadOwnDiagrams, styleById } from "../own-diagrams";
import { type Maker, updateAddress } from "../router";
import { KEYS } from "../storage";
import { startBoxEditor } from "./box-editor";
import { startDecorationPanel } from "./decoration-panel";
import { startLineEditor } from "./line-editor";
import { drawAgain, loadDiagrams, onPhoneTurned, openTemplateId, readsAsDiagram, reloadOlder, startAnew, useTemplate, useText } from "./diagram";
import { forgetAll } from "./history";
import { openOwnDiagram, startKeeping } from "./keep-style";
import { openDrawLink, openRecipeLink } from "./links";
import { startMaterialsPanel } from "./materials-panel";
import { startMoreMenu } from "./more-menu";
import { startPreview } from "./preview";
import { changed, pictureChanged, state } from "./state";
import { followOwnDiagrams, loadStartStyle, pickStyle, restoreStyle } from "./style";
import { startStylePanel } from "./style-panel";
import { startTakeAway } from "./take-away";
import { startTextPanel } from "./text-panel";

function followOtherTabs({ key }: StorageEvent) {
  if (key === KEYS.diagram || key === KEYS.olderDiagrams) {
    if (state.mine.isOwn || state.mine.isSample) loadDiagrams();
    else reloadOlder();
  } else if (key === KEYS.draftStyle) {
    if (state.isBorrowed || !restoreStyle()) return;
  } else if (key === KEYS.ownDiagrams) reloadOwnDiagrams();
  else return;
  changed();
}
const drawForScreen = () => { drawAgain(); pictureChanged(true); };

function address() {
  const template = openTemplateId();
  if (template) return `#template/${template}`;
  return "#composer";
}

export function startMaker(): Maker {
  loadDiagrams();
  loadStartStyle();
  startPreview();
  startBoxEditor();
  startLineEditor();
  startTextPanel();
  startStylePanel();
  startDecorationPanel();
  startMaterialsPanel();
  startTakeAway();
  startKeeping();
  startMoreMenu();
  changed();
  onLanguageChange(() => { drawAgain(); changed(); });
  onOwnDiagramsChange(() => { followOwnDiagrams(); changed(); });
  onPhoneTurned(drawForScreen);
  addEventListener("storage", followOtherTabs);
  return {
    address,
    isShowingLink: () => state.isBorrowed,
    render: changed,
    drawIn(styleId) {
      pickStyle(styleId);
      changed();
    },
    openOwn: openOwnDiagram,
    open(styleId = "") {
      if (styleById(styleId)) pickStyle(styleId);
      changed();
    },
    openRecipeLink,
    openDrawLink,
    openTemplate(id, styleId = "") {
      if (!useTemplate(id)) return false;
      if (styleById(styleId)) pickStyle(styleId);
      return true;
    },
    putPictureFirst: (isFirst) => byId("maker").classList.toggle("picture-first", isFirst),
    startOwn() {
      byId("maker").classList.remove("picture-first");
      changed();
    },
    readsAsDiagram,
    useText,
    startAnew({ source, ...chosen }, kind, styleId) {
      startAnew(source, chosen, kind);
      pickStyle(styleId, true);
      forgetAll();
      changed();
    },
  };
}
