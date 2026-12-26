export const FONT = { title: 13, sub: 11, label: 11 };
export const LINE = { title: 18, sub: 15 };

export const WIDE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/;

export function textWidth(text, size, latinEm) {
  let em = 0;
  for (const ch of text) em += WIDE.test(ch) || ch.codePointAt(0) > 0xffff ? 1.02 : latinEm;
  return em * size;
}

export function wrapText(text, size, latinEm, maxWidth) {
  const pieces = text.match(/[\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]|[^\s\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]+|\s+/g) || [];
  const lines = [];
  let cur = "";
  for (const piece of pieces) {
    if (cur.trim() && textWidth(cur + piece, size, latinEm) > maxWidth) {
      lines.push(cur.trim());
      cur = piece.trim() ? piece : "";
    } else {
      cur += piece;
    }
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines.length ? lines : [""];
}

export const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;
export const FULL_WIDTH = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]/;

export function escapeHtml(value) {
  return String(value)
    .replace(/[\0-\x08\x0b\x0c\x0e-\x1f]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
