import { drawUrl } from "../../../../core/link.js";
import { SITE } from "../../../../core/project.js";
import { shortLabel } from "../../../../core/style/labels.js";
import { buildPromptFromRecipe } from "../../../../core/style/prompt.js";
import { ERRORS } from "../../errors";
import { defaultStyle } from "../../styles";
import { promptForAI, specAddress } from "../ask-ai";
import { isEnglish, language, t } from "../language";
import { styleById } from "../own-styles";
import { describeLooks } from "./item-look";
import { boxNamed, isMine, keptLooks, state } from "./state";
import { isPublicAsIs } from "./style";

const REWRITE = {
  zh: "請把下面的內容整理成流程步驟，只回覆步驟，不要說明。\n格式：\n- 第一行寫標題，用冒號結尾。\n- 之後一行一條連線：「步驟A -> 步驟B」。\n- 判斷用「？」結尾，每個答案各寫一行：「有庫存？ -> 出貨：有」「有庫存？ -> 通知客戶：沒有」。\n- 每個步驟 12 字以內；同一個步驟每次都用一樣的名字。\n- 不要加原文沒有的步驟。",
  en: "Turn the text below into the steps of a flow. Reply with the steps only, no explanation.\nFormat:\n- First line: a title ending with a colon.\n- Then one link per line: \"Step A -> Step B\".\n- Decisions end with \"?\" and get one line per answer: \"In stock? -> Ship it: yes\" and \"In stock? -> Tell the customer: no\".\n- Keep each step under six words, and always write the same step the same way.\n- Do not add steps that are not in the text.",
};
export const rewritePrompt = () => `${REWRITE[language()]}\n\n${state.mine.isSample ? t("（把你的內容貼在這裡）") : state.mine.source.trim()}`;

export function linkErrorPrompt() {
  const { source, error } = state.mine;
  if (!error) return "";
  const why = t(ERRORS[error.code].zh, error.detail ?? "");
  const link = drawUrl(SITE, state.baseId || defaultStyle.id, "");
  return isEnglish()
    ? `The diagram link you gave me cannot be drawn. Line ${error.line}: ${why}\n\nThe text in it was:\n\n${source.trim()}\n\nPlease correct it and give me a new link: ${link}<text>, with the text encoded as encodeURIComponent does.`
    : `你給我的流程圖連結畫不出來。第 ${error.line} 行：${why}\n\n連結裡的文字是：\n\n${source.trim()}\n\n請修正後給我新的連結：${link}<文字>，文字要用 encodeURIComponent 編碼。`;
}

function recipePrompt() {
  const { recipe, name, mine } = state;
  const { focusMark: _key, endMarks: _ends, ...plain } = recipe;
  const chosen = isMine() && !mine.error ? mine.decorations : undefined;
  const text = buildPromptFromRecipe(chosen ? plain : recipe, name || t("自訂風格"), language());
  const boxes = Object.entries(chosen ?? {}).flatMap(([id, kind]) => {
    const words = boxNamed(id)?.lines[0];
    return words ? [t("「{0}」放{1}", words, shortLabel("decoration", kind, language()))] : [];
  });
  const looked = isMine() && !mine.error ? describeLooks(keptLooks() ?? {}) : [];
  const withBoxes = boxes.length ? `${text}\n${t("小裝飾只放在這些節點的角上，不蓋到連線與文字：")}${boxes.join(isEnglish() ? ", " : "、")}` : text;
  return looked.length ? `${withBoxes}\n${t("這些節點和分區用自己的樣子，其他照上面的設定：")}${looked.join(isEnglish() ? "; " : "；")}` : withBoxes;
}
export function promptNow() {
  const { baseId, mine } = state;
  const styleId = isPublicAsIs() ? baseId : "";
  return promptForAI(recipePrompt(), {
    styleId,
    spec: styleById(styleId)?.builtIn && specAddress(styleId),
    content: !mine.isSample && isMine() ? mine.source : "",
    unsupported: mine.error?.code === "unsupported" ? mine.error.detail : "",
  });
}
