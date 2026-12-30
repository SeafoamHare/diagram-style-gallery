import { decodeDraw, decodeRecipe } from "../../../../core/link.js";
import { findStyleId } from "../../../../core/style/find.js";
import type { Shared } from "../../../../core/types";
import { defaultStyle, moodStyles } from "../../styles";
import { t } from "../language";
import { BASE_RECIPE } from "../own-diagrams";
import { updateAddress } from "../router";
import { publicStyles } from "../shown-styles";
import { toast } from "../toast";
import { showBorrowed } from "./diagram";
import { changed, state } from "./state";
import { loadStyle, pickStyle, styleToDraw } from "./style";
import { keepingClean, markKept, mayDiscard } from "./unsaved";

function openShared({ name, recipe, mine }: Shared, baseId = "") {
  if (mine) {
    showBorrowed(mine);
    state.isTextFromLink = true;
  }
  loadStyle({ recipe, name, baseId, isBorrowed: true });
}

export function openRecipeLink(code: string) {
  const shared = decodeRecipe(code, BASE_RECIPE);
  if (shared?.mine && !mayDiscard()) return false;
  if (!shared) updateAddress("replace");
  else if (shared.mine) {
    openShared(shared);
    markKept();
  } else keepingClean(() => openShared(shared));
  toast(t(!shared ? "連結中的配方無法讀取" : shared.mine ? "已開啟連結裡的圖，你改的是自己的一份" : "已套用連結裡的風格"));
  return true;
}

const drawable = publicStyles.filter((s) => s.recipe).map(({ id, words, name }) => ({ id, words: words || name.zh }));
export function openDrawLink(hash: string) {
  const { styleId: asked, source, paper } = decodeDraw(hash);
  const styleId = findStyleId(asked, drawable, moodStyles);
  if (source.trim()) {
    if (!mayDiscard()) return false;
    const { recipe, name, baseId } = styleToDraw(styleId || defaultStyle.id);
    openShared({ name, recipe, diagram: "mine", mine: { source, title: "", paper } }, baseId);
    markKept();
    if (asked && !styleId) toast(t("找不到連結中的風格"));
    return true;
  }
  keepingClean(() => { if (styleId) pickStyle(styleId); });
  changed();
  updateAddress("replace");
  toast(t("連結裡沒有圖的文字，請對方重新傳一次完整的連結"), 6000);
  return true;
}
