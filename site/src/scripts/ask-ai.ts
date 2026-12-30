import { agentShortcut } from "../../../core/style/prompt.js";
import { local, specPath } from "../addresses";
import { language, t } from "./language";
import { publicRecipe } from "./own-diagrams";

export const siteAddress = (path = "") => `${location.origin}${local(path)}`;
export const specAddress = (id: string) => siteAddress(specPath(id, language()));

export function promptForAI(prompt: string, { styleId = "", spec = "", content = "", unsupported = "" }) {
  return [
    prompt,
    publicRecipe(styleId) ? agentShortcut(styleId, language(), unsupported) : "",
    spec ? t("完整規格在 {0} ，能開網頁的話請先讀完再畫。", spec) : "",
    content ? `${t("我的圖：")}\n\n\`\`\`\n${content.trim()}\n\`\`\`` : t("我的圖：（把你的步驟、系統說明或 Mermaid 貼在這裡）"),
  ].filter(Boolean).join("\n\n");
}
