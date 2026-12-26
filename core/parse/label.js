function fromCode(code, n) {
  const ch = n < 0x110000 ? String.fromCodePoint(n) : "";
  return ch && !/[\p{Cc}\p{Cs}\p{Cn}]/u.test(ch) ? ch : code;
}

function decodeEntities(s) {
  return s
    .replace(/#quot;|&quot;/g, '"').replace(/#lt;|&lt;/g, "<").replace(/#gt;|&gt;/g, ">")
    .replace(/&?#(\d+);/g, fromCode).replace(/&amp;|#amp;/g, "&");
}

export function cleanLabel(raw) {
  let s = raw.trim();
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1);
  if (/^`[\s\S]*`$/.test(s)) s = s.slice(1, -1).replace(/(^|\s)_(\S.*?)_(?=\s|$)/gm, "$1$2");
  return s
    .split(/<br\s*\/?>|\\n|\n/i)
    .map((line) => decodeEntities(line.replace(/<\/?[a-z][^>]*>/gi, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/(^|\s)fa[bklrs]?:fa-[\w-]+\s?/g, "$1")).trim())
    .filter(Boolean);
}
