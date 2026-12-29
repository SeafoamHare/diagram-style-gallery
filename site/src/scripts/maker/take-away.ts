import { buildStandaloneHTML, idPrefix } from "../../../../core/draw/file.js";
import { MAX_SOURCE, encodeRecipe } from "../../../../core/link.js";
import { REPO } from "../../../../core/project.js";
import { mermaidTheme } from "../../../../core/style/prompt.js";
import { diagramWords } from "../../pictures";
import { SPECIMENS } from "../../styles";
import { siteAddress } from "../ask-ai";
import { byId, isNarrow } from "../dom";
import { asDataUrl, pngOf, saveFile, saveHTML, saveSVG } from "../export";
import { language, t } from "../language";
import { KEYS, read, write } from "../storage";
import { copyText, isOffering, offer, shareLink, toast } from "../toast";
import { count } from "../visits";
import { titleOf } from "./diagram";
import { openSubmission } from "./keep-style";
import { myPicture, pictureNow } from "./preview";
import { promptNow } from "./prompts";
import { type Kind, firstWords, isMine, keptDecorations, keptLooks, onChange, state } from "./state";
import { isChanged } from "./style";

const PNG = "image/png";
const MOST_STAR_ASKS = 3;
const STAR_ANSWERED = "answered";
const FAILED = "匯出失敗，請改用線上版網站再試";
const isInsideAnApp = /FBAN|FBAV|Instagram|Barcelona|Threads|\bLine\/|MicroMessenger/.test(navigator.userAgent);

const asFileName = (name: string) => name.trim().toLowerCase().replace(/[\s/\\:*?"<>|]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
const styleFileName = (kind: Kind) => `${asFileName(state.name) || "custom"}-${kind}`;
const fileName = () => (isMine() ? asFileName(titleOf() || firstWords()) || "diagram" : styleFileName(state.kind));
const pictureToSave = () => pictureNow(idPrefix(fileName(), state.recipe));
const pageOf = (kind: Kind) => buildStandaloneHTML(kind, state.recipe, {
  lang: language(), english: diagramWords(language()), ...(kind === "mine" && { mine: myPicture() }),
});

function isBlocked() {
  if (!isMine() || !state.mine.error) return false;
  toast(t("文字還有地方看不懂，修好後就能下載或分享"));
  return true;
}

function askForStar(title: string) {
  const asked = read(KEYS.starAsked);
  const times = Number(asked) || 0;
  if (asked === STAR_ANSWERED || times >= MOST_STAR_ASKS || isOffering() || !write(KEYS.starAsked, String(times + 1))) return false;
  const answered = () => write(KEYS.starAsked, STAR_ANSWERED);
  const isOwn = isChanged();
  offer({
    title,
    detail: t(isOwn ? "這套風格是你調出來的，要不要放進圖鑑？也歡迎在 GitHub 給顆星。" : "喜歡的話，在 GitHub 給顆星，或傳給也要畫流程圖的人。"),
    choices: [
      { label: t("★ 在 GitHub 給星"), href: REPO, visit: "github-after-download", run: answered },
      isOwn
        ? { label: t("投稿到圖鑑"), run: () => { answered(); openSubmission(); } }
        : { label: t("分享這個網站"), run: () => { answered(); void shareLink(siteAddress(), document.title); } },
    ],
  });
  return true;
}
function making() {
  if (!isOffering()) toast(t("正在產生圖片…"));
}
function taken(event: string, message: string) {
  count(event);
  if (!askForStar(message)) toast(message);
}

const pngFile = (name: string, data: BlobPart) => new File([data], name, { type: PNG });
const canSendPicture = () => isNarrow() && "canShare" in navigator && navigator.canShare({ files: [pngFile("a.png", "")] });
async function sendPicture(file: File) {
  try {
    await navigator.share({ files: [file] });
    taken("share-image", t("已傳送圖片"));
    return true;
  } catch (error) { return error instanceof Error && error.name === "AbortError"; }
}
async function showToHold(blob: Blob, name: string) {
  const picture = byId<HTMLImageElement>("heldPicture");
  picture.src = await asDataUrl(blob);
  picture.alt = name;
  const dialog = byId<HTMLDialogElement>("pictureDialog");
  dialog.addEventListener("close", () => askForStar(t("覺得好用嗎？")), { once: true });
  dialog.showModal();
  count("hold-image");
}
async function takePNG() {
  if (isBlocked()) return;
  making();
  try {
    const name = `${fileName()}.png`;
    const blob = await pngOf(pictureToSave());
    if (canSendPicture() && (await sendPicture(pngFile(name, blob)))) return;
    if (isInsideAnApp) {
      await showToHold(blob, name);
      return;
    }
    taken("download-png", t("已下載 {0}", saveFile(name, blob)));
  } catch { toast(t(FAILED)); }
}
async function copyPicture() {
  if (isBlocked()) return;
  making();
  try {
    await navigator.clipboard.write([new ClipboardItem({ [PNG]: pngOf(pictureToSave()) })]);
    taken("copy-image", t("已複製圖片，可以直接貼到簡報"));
  } catch { toast(t("這個瀏覽器不能複製圖片，請改用下載 PNG")); }
}
function takeFile(event: string, save: () => string) {
  if (isBlocked()) return;
  try {
    taken(event, t("已下載 {0}", save()));
  } catch { toast(t(FAILED)); }
}
function takeAllExamples() {
  SPECIMENS.forEach((kind, i) => setTimeout(() => saveHTML(styleFileName(kind), pageOf(kind)), i * 240));
  toast(t("正在下載全套 3 份獨立 HTML（架構 / 流程 / 時序）"));
}

function shareNow() {
  if (isBlocked()) return;
  const { name, kind, recipe, mine } = state;
  if (isMine() && mine.source.length > MAX_SOURCE) {
    toast(t("圖太大，連結放不下，請改傳圖片"));
    return;
  }
  const code = encodeRecipe({ name, diagram: kind, recipe, mine: { ...mine, decorations: keptDecorations(), looks: keptLooks(), dir: mine.graph?.auto ? mine.graph.direction : "" } });
  void shareLink(`${siteAddress()}#r/${code}`, (isMine() && (titleOf() || firstWords())) || name || t("自訂風格")).then((how) => how && askForStar(how === "shared" ? t("已分享連結") : t("已複製 {0}", t("連結"))));
  count("share-link");
}
function copyTheme() {
  const theme = mermaidTheme(state.recipe);
  const own = isMine() && state.mine.graph && !state.mine.graph.steps ? state.mine.source.trim() : "";
  const text = own.startsWith("---") ? own.replace(/^(---\n[\s\S]*?\n---\n)/, (front) => `${front}${theme}\n`) : `${theme}${own && `\n${own}`}`;
  void copyText(text, t("Mermaid 主題，貼在圖的第一行"));
  count("copy-theme");
}

export function startTakeAway() {
  onChange(() => { byId("btnCompPng").textContent = t(canSendPicture() ? "傳送或儲存圖片" : "下載 PNG"); });
  byId("btnCompPng").onclick = takePNG;
  byId("btnCompCopyImage").onclick = copyPicture;
  byId("btnCompCopyImage").hidden = !("ClipboardItem" in window && navigator.clipboard && "write" in navigator.clipboard) || canSendPicture();
  byId("btnCompSvg").onclick = () => takeFile("download-svg", () => saveSVG(fileName(), pictureToSave()));
  byId("btnCompHtml").onclick = () => takeFile("download-html", () => saveHTML(fileName(), pageOf(state.kind)));
  byId("btnCompDownloadAll").onclick = takeAllExamples;
  byId("btnCompShare").onclick = shareNow;
  byId("btnCompCopyPrompt").onclick = () => copyText(promptNow(), t("給 AI 的說明"));
  byId("btnCompTheme").onclick = copyTheme;
}
