import { byId, closest } from "../dom";
import { onLanguageChange } from "../language";
import { onOwnDiagramsChange, reloadOwnDiagrams, styleById } from "../own-diagrams";
import { type Maker, updateAddress } from "../router";
import { KEYS } from "../storage";
import { startBoxEditor } from "./box-editor";
import { startDecorationPanel } from "./decoration-panel";
import { startLineEditor } from "./line-editor";
import { drawAgain, drawNothingYet, onPhoneTurned, openTemplateId, readsAsDiagram, startAnew, useTemplate, useText } from "./diagram";
import { forgetAll } from "./history";
import { openOwnDiagram, startKeeping } from "./keep-style";
import { openDrawLink, openRecipeLink } from "./links";
import { startMaterialsPanel } from "./materials-panel";
import { startMoreMenu } from "./more-menu";
import { startPreview } from "./preview";
import { changed, pictureChanged, state } from "./state";
import { followOwnDiagrams, loadStartStyle, pickStyle } from "./style";
import { startStylePanel } from "./style-panel";
import { startTakeAway } from "./take-away";
import { startTextPanel } from "./text-panel";
import { hasUnsaved, keepingClean, markKept, mayDiscard } from "./unsaved";

function followOtherTabs({ key }: StorageEvent) {
  if (key !== KEYS.ownDiagrams) return;
  reloadOwnDiagrams();
  changed();
}
function warnBeforeLeaving(e: BeforeUnloadEvent) {
  if (hasUnsaved()) e.preventDefault();
}
const drawForScreen = () => { drawAgain(); pictureChanged(true); };

function address() {
  const template = openTemplateId();
  if (template) return `#template/${template}`;
  return "#composer";
}

export function startMaker(): Maker {
  drawNothingYet();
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
  addEventListener("beforeunload", warnBeforeLeaving);
  markKept();
  return {
    address,
    isShowingLink: () => state.isBorrowed,
    render: changed,
    mayDiscard,
    openOwn: openOwnDiagram,
    open(styleId = "") {
      keepingClean(() => { if (styleById(styleId)) pickStyle(styleId); });
      changed();
    },
    openRecipeLink,
    openDrawLink,
    openTemplate(id, styleId = "") {
      if (!useTemplate(id)) return false;
      if (styleById(styleId)) pickStyle(styleId);
      markKept();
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
      markKept();
      changed();
    },
  };
}
