const f = (n) => +n.toFixed(1);
const rect = (x, y, w, h, fill, more = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"${more}/>`;

export const rivets = ({ x, y, w, h }, inset, size, fill) => [[x + inset, y + inset], [x + w - inset, y + inset], [x + inset, y + h - inset], [x + w - inset, y + h - inset]]
  .map(([cx, cy]) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${size}" fill="${fill}"/>`).join("");

export function enamelRim({ x, y, w, h }, line, hasRivets = true) {
  return rect(x + 4.5, y + 4.5, w - 9, h - 9, "none", ` stroke="${line}" stroke-width="1.1"`) + (hasRivets ? rivets({ x, y, w, h }, 9.5, 1.3, line) : "");
}

export function nameplateRim({ x, y, w, h }, ink) {
  return rect(x + 4, y + 4, w - 8, h - 8, "none", ` stroke="${ink}" stroke-width="2.4"`) + rivets({ x, y, w, h }, 11, 1.5, ink);
}

export function stationBand({ x, y, w }, thick, strip, spot) {
  const [end, middle] = [x + w, y + thick / 2];
  return `<path d="M${f(x)} ${f(y)}H${f(end - thick * 0.9)}L${f(end)} ${f(middle)}L${f(end - thick * 0.9)} ${f(y + thick)}H${f(x)}Z" fill="${strip}"/>${rect(x + w / 2 - thick / 2, y, thick, thick, spot)}`;
}

export function balcony({ x, y, w, h }, rail, { stone, moulding, iron }) {
  const top = y + h - rail;
  const step = (w + 4) / Math.round((w + 4) / 5);
  const bars = Array.from({ length: Math.round((w + 4) / step) + 1 }, (_, i) => `M${f(x - 2 + i * step)} ${f(top)}v${rail}`).join("");
  return rect(x - 4, y - 1.4, w + 8, 3.2, stone, ` stroke="${moulding}" stroke-width="0.8"`) + rect(x - 1, y + 2.2, w + 2, 1.6, moulding, ' fill-opacity="0.4"')
    + `<path d="${bars}" stroke="${iron}" stroke-width="0.9"/>`
    + rect(x - 4, top - 0.8, w + 8, 1.7, iron) + rect(x - 2, top + rail * 0.38, w + 4, 0.8, iron) + rect(x - 4, y + h - 1, w + 8, 1.7, iron);
}

export function railing({ x, y, w }, iron) {
  const count = Math.max(4, Math.round(w / 13));
  const spears = Array.from({ length: count + 1 }, (_, i) => {
    const at = x + (w * i) / count;
    return `M${f(at)} ${f(y)}v-3.4l-1.9 -1.8l1.9 -4.2l1.9 4.2l-1.9 1.8`;
  });
  return `<path d="${spears.join("")}" fill="${iron}" stroke="${iron}" stroke-width="0.8" stroke-linejoin="round"/>`;
}

export function tactileStrip(W, H, thick, tile, ink) {
  const count = Math.max(1, Math.round(W / thick));
  const step = W / count;
  const y = H - thick;
  const dots = [];
  for (let i = 0; i < count; i++) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) dots.push(`M${f(i * step + step * (0.24 + a * 0.26))} ${f(y + thick * (0.24 + b * 0.26))}h0`);
  const joints = Array.from({ length: count - 1 }, (_, i) => `M${f((i + 1) * step)} ${y}v${thick}`).join("");
  return rect(0, y, W, thick, tile) + `<path d="${joints}" stroke="${ink}" stroke-opacity="0.25" stroke-width="0.8"/><path d="${dots.join("")}" stroke="${ink}" stroke-opacity="0.28" stroke-width="3.6" stroke-linecap="round"/>`;
}
