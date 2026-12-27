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

function hat({ x, y, lean }, felt, wall, trim) {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${lean})" style="pointer-events:none">`
    + `<path d="${felt.shape}" fill="${wall}" stroke="${wall}" stroke-width="4" stroke-linejoin="round"/><path d="${felt.shape}" fill="${felt.ink}" stroke="${felt.ink}" stroke-width="0.8" stroke-linejoin="round"/>`
    + `${trim}</g>`;
}

export function bowlerHat(place, ink, band, wall) {
  const crown = "M-10.4 -2.6V-6.4C-10.4 -11.6 -6.4 -14 0 -14S10.4 -11.6 10.4 -6.4V-2.6Z";
  const brim = "M-16.6 -5C-14.8 -0.4 -9 -0.6 0 -0.6S14.8 -0.4 16.6 -5C12.6 -2.9 9 -3.4 0 -3.4S-12.6 -2.9 -16.6 -5Z";
  return hat(place, { shape: `${crown}${brim}`, ink }, wall, `<path d="M-10.4 -5.2H10.4" stroke="${band}" stroke-width="1.1"/>`);
}

export function flowerHat(place, ink, band, bloom, wall) {
  const crown = "M-9 -4.4C-9.2 -8 -9 -11 -8 -13C-6.8 -15.6 -3.6 -16.4 0 -16.4S6.8 -15.6 8 -13C9 -11 9.2 -8 9 -4.4Z";
  const brim = "M-17.4 -7.6C-15.6 -5 -9.6 -4.6 0 -4.6S13 -4.2 18.4 0.8C13.4 0 8 -0.4 0 -0.4S-15.4 -0.6 -17.4 -7.6Z";
  const flower = (cx, cy, size) => [0, 72, 144, 216, 288].map((a) => (a * Math.PI) / 180)
    .map((a) => `<circle cx="${f(cx + size * Math.cos(a))}" cy="${f(cy + size * Math.sin(a))}" r="${f(size * 0.86)}" fill="${bloom}"/>`).join("")
    + `<circle cx="${cx}" cy="${cy}" r="${f(size * 0.6)}" fill="${ink}"/>`;
  return hat(place, { shape: `${crown}${brim}`, ink }, wall, `<path d="M-9 -6.4C-4 -5.8 4 -5.8 9 -6.4" fill="none" stroke="${band}" stroke-width="1.5"/>${flower(-7.2, -8, 2.1)}${flower(-3, -6.2, 1.5)}`);
}

export function glassArches({ x, y, w }, { glass, shine, bar, rim }) {
  const [inset, bay, rise] = [10, 34, 9.5];
  const span = w - inset * 2;
  const count = Math.max(3, 2 * Math.round((span / bay - 1) / 2) + 1);
  const half = span / count / 2;
  const radius = (half * half + rise * rise) / (2 * rise);
  const topAt = (share) => f(y - rise + radius - Math.sqrt(radius * radius - (share * half) ** 2));
  const curve = (cx, from, to) => `${f(cx + from * half)} ${topAt(from)}A${f(radius)} ${f(radius)} 0 0 1 ${f(cx + to * half)} ${topAt(to)}`;
  const each = (draw) => Array.from({ length: count }, (_, i) => draw(x + inset + (2 * i + 1) * half)).join("");
  return `<g style="pointer-events:none"><path d="${each((cx) => `M${curve(cx, -1, 1)}Z`)}" fill="${glass}" fill-opacity="0.75"/>`
    + `<path d="${each((cx) => `M${f(cx - 0.7 * half)} ${f(y)}L${curve(cx, -0.7, -0.38)}V${f(y)}Z`)}" fill="#ffffff" fill-opacity="${shine}"/>`
    + `<path d="${each((cx) => [-0.55, 0, 0.55].map((share) => `M${f(cx)} ${f(y)}L${f(cx + share * half)} ${topAt(share)}`).join(""))}" stroke="${bar}" stroke-width="0.7"/>`
    + `<path d="${each((cx) => `M${curve(cx, -1, 1)}`)}" fill="none" stroke="${rim}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

export const BUS = { w: 34, h: 22.5 };
export function doubleDecker({ x, y }, { body, ink, glass, hub }) {
  const pane = (dx, dy, h) => `M${f(x + dx)} ${f(y + dy)}h4.8v${h}h-4.8z`;
  const row = (count, dy, h) => Array.from({ length: count }, (_, i) => pane(2.6 + i * 6, dy, h)).join("");
  const wheels = (radius, fill) => [8, 22].map((dx) => `<circle cx="${f(x + dx)}" cy="${f(y + BUS.h - 3.4)}" r="${radius}" fill="${fill}"/>`).join("");
  return `<g style="pointer-events:none"><rect x="${f(x)}" y="${f(y)}" width="${BUS.w}" height="19.5" rx="2.6" fill="${body}" stroke="${ink}" stroke-width="1.3"/>`
    + `<path d="${row(5, 2.8, 4.6)}${row(4, 10, 4.2)}${pane(26.6, 10, 8)}" fill="${glass}"/>${wheels(3.4, ink)}${wheels(1.2, hub)}</g>`;
}
