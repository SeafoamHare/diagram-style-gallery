import { SPECIMENS } from "../../styles";
import { byId, closest } from "../dom";
import { onLanguageChange } from "../language";
import { onOwnStylesChange, reloadOwnStyles, styleById } from "../own-styles";
import { type Maker, updateAddress } from "../router";
import { KEYS } from "../storage";
import { startBoxEditor } from "./box-editor";
import { startDecorationPanel } from "./decoration-panel";
import { startLineEditor } from "./line-editor";
import { drawAgain, loadDiagrams, onPhoneTurned, openTemplateId, readsAsDiagram, reloadOlder, useTemplate, useText } from "./diagram";
import { startKeeping } from "./keep-style";
import { openDrawLink, openRecipeLink } from "./links";
import { startMaterialsPanel } from "./materials-panel";
import { startMoreMenu } from "./more-menu";
import { startPreview } from "./preview";
import { type Kind, changed, onChange, pictureChanged, state } from "./state";
import { followOwnStyles, loadStartStyle, pickStyle, restoreStyle } from "./style";
import { startStylePanel } from "./style-panel";
import { startTakeAway } from "./take-away";
import { startTextPanel } from "./text-panel";

const KINDS: Kind[] = ["mine", ...SPECIMENS];
function show(kind: Kind) {
  state.kind = kind;
  changed();
}
function startExampleSwitch() {
  onChange(() => {
    byId("maker").classList.toggle("no-text", state.kind !== "mine");
    for (const button of document.querySelectorAll<HTMLElement>("#composerDiagSwitch button")) {
      const isOn = button.dataset.cdiag === state.kind;
      button.classList.toggle("active", isOn);
      button.ariaPressed = String(isOn);
    }
  });
  byId("composerDiagSwitch").onclick = (e) => {
    const kind = KINDS.find((k) => k === closest(e, "[data-cdiag]")?.dataset.cdiag);
    if (!kind) return;
    show(kind);
    updateAddress("replace");
  };
}

function followOtherTabs({ key }: StorageEvent) {
  if (key === KEYS.diagram || key === KEYS.olderDiagrams) {
    if (state.mine.isOwn || state.mine.isSample) loadDiagrams();
    else reloadOlder();
  } else if (key === KEYS.draftStyle) {
    if (state.isBorrowed || !restoreStyle()) return;
  } else if (key === KEYS.ownStyles) reloadOwnStyles();
  else return;
  changed();
}
const drawForScreen = () => { drawAgain(); pictureChanged(true); };

function address() {
  const template = openTemplateId();
  if (template) return `#template/${template}`;
  return state.kind === "mine" ? "#composer" : `#composer/${state.kind}`;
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
  startExampleSwitch();
  startTakeAway();
  startKeeping();
  startMoreMenu();
  changed();
  onLanguageChange(() => { drawAgain(); changed(); });
  onOwnStylesChange(() => { followOwnStyles(); changed(); });
  onPhoneTurned(drawForScreen);
  addEventListener("storage", followOtherTabs);
  return {
    address,
    isShowingLink: () => state.isBorrowed,
    render: changed,
    drawIn(styleId) {
      pickStyle(styleId);
      show("mine");
    },
    open(what, styleId = "") {
      if (styleById(styleId)) pickStyle(styleId);
      const kind = KINDS.find((k) => k === (what || "mine"));
      if (kind) show(kind);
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
      show("mine");
    },
    readsAsDiagram,
    useText,
  };
}
