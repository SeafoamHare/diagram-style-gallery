import { buildStandaloneHTML, idPrefix } from "../../../../core/draw/file.js";
import { MAX_SOURCE, encodeRecipe } from "../../../../core/link.js";
import { mermaidTheme } from "../../../../core/style/prompt.js";
import { diagramWords } from "../../pictures";
import { SPECIMENS } from "../../styles";
import { siteAddress } from "../ask-ai";
import { byId, isNarrow } from "../dom";
import { asDataUrl, pngOf, saveFile, saveHTML, saveSVG } from "../export";
import { language, t } from "../language";
import { KEYS, read, write } from "../storage";
import { copyText, shareLink, toast } from "../toast";
import { count } from "../visits";
import { titleOf } from "./diagram";
import { myPicture, pictureNow } from "./preview";
import { promptNow } from "./prompts";
import { type Kind, firstWords, isMine, keptDecorations, onChange, state } from "./state";
import { isChanged } from "./style";

const PNG = "image/png";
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

function taken(event: string) {
  count(event);
  askForStar();
}
function askForStar() {
  if (read(KEYS.starAsked) || !write(KEYS.starAsked, "1")) return;
  byId("starAskText").textContent = t(isChanged() ? "這套風格是你調出來的，要不要放進圖鑑？" : "覺得好用嗎？傳給也要畫流程圖的人。");
  byId("btnAskSubmit").hidden = !isChanged();
  byId("btnAskShare").hidden = isChanged();
  byId("starAsk").hidden = false;
}

const pngFile = (name: string, data: BlobPart) => new File([data], name, { type: PNG });
const canSendPicture = () => isNarrow() && "canShare" in navigator && navigator.canShare({ files: [pngFile("a.png", "")] });
async function sendPicture(file: File) {
  try {
    await navigator.share({ files: [file] });
    taken("share-image");
    return true;
  } catch (error) { return error instanceof Error && error.name === "AbortError"; }
}
async function showToHold(blob: Blob, name: string) {
  const picture = byId<HTMLImageElement>("heldPicture");
  picture.src = await asDataUrl(blob);
  picture.alt = name;
  byId<HTMLDialogElement>("pictureDialog").showModal();
  taken("hold-image");
}
async function takePNG() {
  if (isBlocked()) return;
  toast(t("正在產生圖片…"));
  try {
    const name = `${fileName()}.png`;
    const blob = await pngOf(pictureToSave());
    if (canSendPicture() && (await sendPicture(pngFile(name, blob)))) return;
    if (isInsideAnApp) {
      await showToHold(blob, name);
      return;
    }
    toast(t("已下載 {0}", saveFile(name, blob)));
    taken("download-png");
  } catch { toast(t(FAILED)); }
}
async function copyPicture() {
  if (isBlocked()) return;
  toast(t("正在產生圖片…"));
  try {
    await navigator.clipboard.write([new ClipboardItem({ [PNG]: pngOf(pictureToSave()) })]);
    toast(t("已複製圖片，可以直接貼到簡報"));
    taken("copy-image");
  } catch { toast(t("這個瀏覽器不能複製圖片，請改用下載 PNG")); }
}
function takeFile(event: string, save: () => string) {
  if (isBlocked()) return;
  try {
    toast(t("已下載 {0}", save()));
    taken(event);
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
  const code = encodeRecipe({ name, diagram: kind, recipe, mine: { ...mine, decorations: keptDecorations(), dir: mine.graph?.auto ? mine.graph.direction : "" } });
  void shareLink(`${siteAddress()}#r/${code}`, (isMine() && (titleOf() || firstWords())) || name || t("自訂風格")).then((isShared) => isShared && askForStar());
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
  byId("btnAskShare").onclick = () => shareLink(siteAddress(), document.title);
  byId("starAskLink").onclick = () => { byId("starAsk").hidden = true; };
  byId("btnStarAskClose").onclick = () => {
    byId("starAsk").hidden = true;
    byId("btnCompPng").focus({ preventScroll: true });
  };
}
