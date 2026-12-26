import { CJK } from "../text.js";

export const STEP_ARROW = /\s*(<?[-－—–]+[>＞]+|<?[-－]\.+[-－][>＞]|<?[=＝]+[>＞]|[→⟶➔➜➝⇒▶►➤]|\s[>＞](?=\s))\s*/;
export const OPEN_END = new RegExp(`(?:${STEP_ARROW.source})$`);
export const OPEN_START = new RegExp(`^(?:${STEP_ARROW.source})`);

export const NUM = "[一二三四五六七八九十]{1,3}";
export const NUMBERED = new RegExp(`^(?:\\d\\ufe0f?\\u20e3|\\d+(?:\\.\\d+)+\\s|\\d+\\s*[.)、．](?!\\d)|[（(](?:\\d+|${NUM})[)）]|${NUM}\\s*[、.．]|[①-⑳]|第.{1,3}步\\s*[:：、]?|步驟\\s*(?:\\d+|${NUM})\\s*[:：.、]?|step\\s*\\d+\\s*[:：.]?)\\s*`, "i");
export const BULLET = /^(?:[*•·・‧▪◦●○■□☐☑✅]|[-－–—](?![-－–—=＝>＞.]))\s*/;
export const GREETING = /^(?:hi|hello|hey|dear|嗨|哈囉|您好|你好|大家好|各位)(?=$|[\s,，!！:：、~～])/i;
export const SIGNOFF = /^(?:謝謝|感謝|多謝|謝啦|祝好|敬上|thanks|thank you|best(?: regards)?|regards|cheers)(?=$|[\s,，!！。.~～]|大家|各位|[您你])/i;
export const SMALL_TALK = /^(?:好的|當然|沒問題|以下[是為]|希望(?:這|能|對)|(?:如果|如|若)(?:你|您)?(?:有|需要|想要?)(?:任何|其他|需要|更|的話|[，,]|我)|(?:需要|要不要)我|if you(?:'d| would)? (?:like|want|need)\b|feel free\b|sure\b|of course\b|certainly\b|here(?:'s| is| are)\b|let me know\b|(?:i )?hope\b)/i;
export const OTHERWISE = /^(?:否則|不然|若否|反之|(?:沒有|不是|不行|有|是)(?=的話|就)|otherwise\b|else\b)\s*(?:的話)?\s*[，,:：]?\s*(?:就|則)?\s*/i;
export const IF_AT = /(?:^|[，。；、,]\s*)(?=(?:如果|若是|若|假如|要是)\S|if\s)/i;
export const IF = /^(?:如果|若是|若|假如|要是|if\s)\s*(.+?)\s*(?:[，,]\s*(?:那?就|則|便|then\s)?|就|則|\sthen\s)\s*(.+)$/i;
export const CONNECTIVE = /^(?:首先|然後|接著|接下來|最後|(?:then|finally)\b|(?:first|next)\b(?=\s*[,:：，]|\s+\S+\s+\S))[，,:：]?\s*(?=\S{2})/i;
export const LEAVES = /不能|不可|不得|不予|不受理|無法|拒絕|婉拒|駁回|結束|終止|中止|停止|取消|放棄|作廢|退回|重新|重做|重試|重填|回到|返回|\b(?:end|stop|cancel|abort|exit|retry|re-?run|redo|repeat|return|go back|start over|refuse|reject|deny|decline)\b/i;
export const NOTE = /^(?:※|＊|\*(?=\S)(?!\*)|註\s*\d*\s*[:：]|[【［「[]?(?:備註|附註|注意事項|補充說明)|(?:notes?|remarks?)\s*:)/i;
export const NOTE_HEAD = /^[【［「[]?(?:注意事項|備註|附註|補充說明|notes?|remarks?)[】］」\]]?\s*[:：]?$/i;
export const PROCESS = /(?:流程圖?|步驟|程序|作業|SOP|process|workflow|steps|procedure)$/i;
export const ANSWER = /^(?:是的?|否|有的?|沒有?|無|對|錯|不對|不是|要|不要|可以?|不可以?|行|不行|能|不能|會|不會|(?:不|未|沒)?(?:同意|核准|通過|合格|完整|符合|足夠|成功|滿意|合理|及格|正確)|失敗|退件|超過|(?:沒|未|不)超過|懂了?|(?:還)?不懂|yes|no|y|n|true|false|ok|pass(?:ed)?|fail(?:ed)?|approved?|rejected?|valid|invalid|success|failure|found|not found)$/i;
export const ASKS = /[?？]$|是否|有沒有|有無|是不是|能不能|可不可以|能否|可否|要不要|會不會|夠不夠|\bwhether\b/i;
const BRANCH = /^(.{1,14}?)\s*(?:[-－—–]+[>＞]|[=＝]+[>＞]|[→⟶➔➜➝⇒▶►➤]|[:：](?!\d))\s*(\S.*)$/;
export const JUMP = /^(?:請|則|就)?(?:(?:進入|進行|進到|執行|回到|返回|重回|退回到?|退至|退到|回|跳到?|跳至|前往|接續?|到|至|go (?:back )?to|back to|return to|jump to|continue (?:to|with)|proceed to)\s*)?(?:第\s*(\d+|[一二三四五六七八九十]{1,3})\s*[步項點]驟?|步驟\s*(\d+|[一二三四五六七八九十]{1,3})|step\s*(\d+)|(?<=[到至回])\s*[（(]?(\d+|[一二三四五六七八九十]{1,3})[）)]?)$/i;
export const BACK_TO = /^(?:請|則|就|再|並)?(?:重新)?(?:回到|返回|退回到?|跳回|再?回去?|(?:go |jump |loop )?back to|return to)\s*[「『"“]?(.+?)[」』"”]?$/i;
export const GO_ON = /^(?:請|則|就)?(?:(?:進入|進行|進到|執行|前往|到)?下一步驟?|繼續(?:下一步|流程|往下)?|往下|continue|next step|go on|proceed)$/i;
const bareCondition = (text) => text.replace(/沒有|不是|是否|的話|[沒未不無有是已了\s?？]|\b(?:not|no|is|are|do|does|doesn't|don't|isn't|aren't)\b/gi, "").toLowerCase();
const NEGATIONS = /[沒未不無]|\bnot\b|n't\b|\bno\b/gi;
export const areOpposites = (a, b) => {
  const [x, y] = [bareCondition(a), bareCondition(b)];
  const negated = (t) => (t.replace(/是否|有沒有|是不是/g, "").match(NEGATIONS) || []).length % 2;
  return Math.min(x.length, y.length) > 1 && (x.includes(y) || y.includes(x)) && negated(a) !== negated(b);
};
export const WISH = /^(?:請|麻煩)?(?:幫我|幫忙|可以|能不能|我想要?|我要)?.{0,6}(?:畫|做|產生|設計|製作)(?:一?[個張份])?.{0,20}(?:流程圖|圖表|圖)[。.!！?？]?$|^(?:please |can you |i want to |help me )*(?:draw|make|create|generate|design) .{0,40}(?:chart|diagram|flow|process)[.!?]?$/i;
export const untab = (text) => text.replace(new RegExp(`^([ \\t]*)(\\d+(?:\\.\\d+)*[.)、．]|\\d+(?:\\.\\d+)+|${NUM}[、.．]|[（(](?:\\d+|${NUM})[)）]|[*•·・‧▪◦●○■□○-])\\t+`, "gm"), "$1$2 ");
const HAN = "一二三四五六七八九";
export const hanNumber = (text) => {
  const [, tens, ten, ones] = text.match(/^([一二三四五六七八九])?(十)?([一二三四五六七八九])?$/) || [];
  return ten ? (tens ? HAN.indexOf(tens) + 1 : 1) * 10 + (ones ? HAN.indexOf(ones) + 1 : 0) : tens ? HAN.indexOf(tens) + 1 : 0;
};
export const numberOf = (mark) => {
  const circled = mark.match(/[①-⑳]/);
  if (circled) return circled[0].codePointAt(0) - 0x245f;
  return Number((mark.match(/\d+/) || [0])[0]) || hanNumber((mark.match(/[一二三四五六七八九十]+/) || [""])[0]);
};

export const branchOf = (text) => {
  const [, label, to] = text.match(BRANCH) || [];
  if (label && !STEP_ARROW.test(label)) return { label: label.trim(), text: to.trim().replace(/[。；;]$/, "") };
  const [, answer, then] = text.match(/^(\S{1,4})[ \u3000]+(\S.*)$/) || [];
  return answer && CJK.test(answer) && ANSWER.test(answer) ? { label: answer, text: then.trim().replace(/[。；;]$/, "") } : null;
};

export const NAME = /^(.{1,16}?)\s*[:：](?!\d)\s*(.{2,40})$/;
export const LONG_NAME = /^(.{1,32}?)\s*[:：](?!\d|\/\/)\s*(.{1,39}[^?？])$/;

export const sameName = (text) => {
  const plain = text.normalize("NFKC").replace(/[ \t]+/g, " ").replace(/ (?=[\u3000-\u9fff])|(?<=[\u3000-\u9fff]) /g, "");
  return plain.length > 3 ? plain.toLowerCase() : plain;
};
