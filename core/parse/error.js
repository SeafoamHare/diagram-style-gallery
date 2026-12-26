export class ParseError extends Error {
  constructor(line, code, detail) {
    super(code);
    this.line = line;
    this.code = code;
    this.detail = detail || "";
  }
}

export const PARSE_ERRORS = {
  empty: "還沒有內容",
  unsupported: "這裡還不會畫 {0}，可以請 AI 照這個風格畫",
  syntax: "看不懂「{0}」",
  unclosed: "括號或引號沒有收尾：「{0}」",
  dangling: "連線後面缺少節點：「{0}」",
  end: "多了一個 end",
  noend: "subgraph「{0}」缺少 end",
  noblockend: "「{0}」沒有收尾",
  inside: "不能連到包住自己的 subgraph「{0}」",
  toobig: "圖太大（{0}），請拆成幾張",
  wish: "這裡不會自己想內容，請選一個範本來改，或請 AI 列出步驟再貼上",
  compare: "這看起來是比較表，不是有先後的流程，畫成流程圖會讓人誤會",
  boxart: "這是用符號拼出來的圖，方塊並排時讀不出誰連到誰，可以請 AI 改寫成步驟",
  picture: "這是 SVG 圖檔的內容，請貼上原本的步驟或 Mermaid",
};
