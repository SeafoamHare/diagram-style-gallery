export const f = (n) => +n.toFixed(1);
export const rect = (x, y, w, h, fill, more = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"${more}/>`;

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

const petal = (turn, fill) => `<path transform="rotate(${turn})" d="M0 -1.2C-4.6 -3.6 -4.8 -8 -1.9 -10L0 -8.3L1.9 -10C4.8 -8 4.6 -3.6 0 -1.2Z" fill="${fill}"/>`;

export function punchedTicket({ x, y }, { paper, ink, band, wall }) {
  const card = "M-16 -17.5H4.4V-13.6L7 -15.4L9.6 -13.6V-17.5H16V-0.5H-16Z";
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(-22)" style="pointer-events:none">`
    + `<path d="${card}" fill="${wall}" stroke="${wall}" stroke-width="4" stroke-linejoin="round"/><path d="${card}" fill="${paper}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`
    + `<path d="M-15.3 -2.9H15.3" stroke="${band}" stroke-width="3.4"/><path d="M-9 -9.2H4" stroke="${ink}" stroke-width="1.8"/><path d="M3 -12L8 -9.2L3 -6.4Z" fill="${ink}"/></g>`;
}

export function cherryStamp({ x, y }, { red, paper, wall }) {
  return `<g transform="translate(${f(x + 2.2)} ${f(y - 8.7)}) rotate(6)" style="pointer-events:none"><circle r="15.5" fill="${wall}"/><circle r="13" fill="${paper}" stroke="${red}" stroke-width="1.7"/>`
    + `${[0, 72, 144, 216, 288].map((turn) => petal(turn, red)).join("")}<circle r="1.7" fill="${paper}"/></g>`;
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

export const TRAIN = { w: 40, h: 18.5 };
export function railCar({ x, y }, { body, ink, glass, band }) {
  const doors = [7.6, 23.4];
  const pane = (dx, w) => `M${dx} 3.8h${w}v4.8h${-w}z`;
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M2 0.8H35.4Q39 0.8 39.2 5V15.2H0.8V2Q0.8 0.8 2 0.8Z" fill="${body}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`
    + `<path d="M1.4 11.6H38.6" stroke="${band}" stroke-width="2.6"/><path d="${pane(2.6, 3.6)}${pane(14.8, 7)}M31.4 3.8H34.8Q37 3.8 37.2 6V8.6H31.4Z" fill="${glass}"/>`
    + `<path d="${doors.map((dx) => `M${dx} 3.4h5.6v11.6h-5.6zM${f(dx + 2.8)} 3.4v11.6`).join("")}" fill="${body}" stroke="${ink}" stroke-width="0.7"/><path d="${doors.flatMap((dx) => [dx + 0.9, dx + 3.5]).map((dx) => `M${f(dx)} 4.8h1.2v3.6h-1.2z`).join("")}" fill="${glass}"/>`
    + `${[7.5, 13, 27, 32.5].map((cx) => `<circle cx="${cx}" cy="16.3" r="2" fill="${ink}"/>`).join("")}</g>`;
}

export const TAXI = { w: 40, h: 17.5 };
export function taxi({ x, y }, { body, ink, glass, hub }) {
  const squares = Array.from({ length: 13 }, (_, i) => `M${f(1.6 + i * 2.8)} ${i % 2 ? 9.6 : 8.2}h2.8v1.4h-2.8z`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M17 0.6H23V3H17Z" fill="${hub}" stroke="${ink}" stroke-width="0.8"/>`
    + `<path d="M0.8 13.6V9.4Q0.8 7.6 3 7.4L8.6 7L12 3.6Q12.8 2.8 14 2.8H26Q27.2 2.8 28 3.6L31.4 7L36.4 7.8Q39.2 8.4 39.2 10.6V13.6Z" fill="${body}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/>`
    + `<path d="M10.8 7L13.2 4.4H18.9V7ZM20.5 4.4H26L28.8 7H20.5Z" fill="${glass}"/><path d="${squares}" fill="${ink}"/>`
    + `${[9.4, 30.6].map((cx) => `<circle cx="${cx}" cy="13.8" r="3.2" fill="${ink}"/><circle cx="${cx}" cy="13.8" r="1.2" fill="${hub}"/>`).join("")}</g>`;
}

export const TRAM = { w: 30, h: 26 };
export function doubleDeckTram({ x, y }, { body, ink, glass, band }) {
  const panes = (dy) => [3, 8.4, 13.8, 19.2].map((dx) => `M${dx} ${dy}h4v4.6h-4z`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M15 3.4L20.5 0.6" stroke="${ink}" stroke-width="1"/>`
    + `<path d="M2 3.4H26.4Q28 3.4 28 5.2V22.4H1.4V4.4Q1.4 3.4 2 3.4Z" fill="${body}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M1.6 12.4H27.8" stroke="${band}" stroke-width="1.8"/>`
    + `<path d="${panes(5.8)}${panes(14.6)}M24.2 5.8H26.4V10.4H24.2ZM24.2 14.6H26.4V21.4H24.2Z" fill="${glass}"/><path d="M4 23.4H25.4" stroke="${ink}" stroke-width="2"/>`
    + `${[9, 20.4].map((cx) => `<circle cx="${cx}" cy="23.6" r="2.2" fill="${ink}"/>`).join("")}</g>`;
}

export const FERRY = { w: 44, h: 19 };
export function ferry({ x, y }, { hull, cabin, ink, glass, sea }) {
  const panes = (from, count, dy) => Array.from({ length: count }, (_, i) => `M${f(from + i * 4.4)} ${dy}h2.8v2.4h-2.8z`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M20 0.8H25V4.4H20Z" fill="${hull}" stroke="${ink}" stroke-width="0.9"/><path d="M11 4.2H33V7.8H37.4V12H6.6V7.8H11Z" fill="${cabin}" stroke="${ink}" stroke-width="1" stroke-linejoin="round"/>`
    + `<path d="${panes(12.8, 5, 5)}${panes(8.8, 6, 8.7)}" fill="${glass}"/><path d="M1.4 11.6H42.6L39.4 17H4.6Z" fill="${hull}" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"/>`
    + `<path d="M0.6 17.8q2.7 -2.4 5.4 0t5.4 0t5.4 0t5.4 0t5.4 0t5.4 0t5.4 0t5.4 0" fill="none" stroke="${sea}" stroke-width="1.5"/></g>`;
}

export const TEA = { w: 19, h: 29 };
export function bubbleTea({ x, y }, { tea, milk, pearl, ink, straw, glass }) {
  const pearls = [[6.6, 25], [9.6, 25.4], [12.4, 24.9], [5.9, 22.3], [8.8, 22.7], [11.7, 22.2], [13.4, 22.6]].map(([cx, cy]) => `M${cx} ${cy}h0`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M9.2 9L12.4 0.8" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/><path d="M9.2 9L12.4 0.8" stroke="${straw}" stroke-width="1.9" stroke-linecap="round"/>`
    + `<path d="M1.8 9.6H17.2L15 27.6Q14.9 28.4 14 28.4H5Q4.1 28.4 4 27.6Z" fill="${tea}"/><path d="M2.4 13.6L1.9 9.6H17.1L16.6 13.6Q12 15.8 9.5 13.8T2.4 13.6Z" fill="${milk}"/><path d="${pearls}" stroke="${pearl}" stroke-width="2.9" stroke-linecap="round"/>`
    + `<path d="M1.8 9.6H17.2L15 27.6Q14.9 28.4 14 28.4H5Q4.1 28.4 4 27.6Z" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M0.8 7.4H18.2V9.8H0.8Z" fill="${glass}" stroke="${ink}" stroke-width="1" stroke-linejoin="round"/></g>`;
}

export const BIKE = { w: 36, h: 24 };
export function shareBike({ x, y }, { body, ink, tyre }) {
  const frame = "M8 16.6L13.6 7.4M13 10.6Q17 16.8 20 16.4Q23.4 15.6 25.6 5.4L28.4 16.6M8 16.6L19.4 16.6";
  const guards = "M2 14.4A6.6 6.6 0 0 1 13.4 13.2M22.9 13.4A6.6 6.6 0 0 1 32.6 11.8";
  return `<g transform="translate(${f(x)} ${f(y)})" fill="none" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none">`
    + `<path d="M8 11.4a5.4 5.4 0 1 0 0.01 0ZM28.4 11.4a5.4 5.4 0 1 0 0.01 0Z" stroke="${tyre}" stroke-width="1.7"/><path d="M8 12.6V21M3.8 16.8H12.2M28.4 12.6V21M24.2 16.8H32.6" stroke="${tyre}" stroke-opacity="0.5" stroke-width="0.6"/>`
    + `<path d="${frame}${guards}" stroke="${ink}" stroke-width="3.6"/><path d="${frame}${guards}" stroke="${body}" stroke-width="2.1"/>`
    + `<path d="M10.4 6.2H16.6" stroke="${tyre}" stroke-width="2.6"/><path d="M25.8 5.6L24.8 2.6L21.8 2.2" stroke="${tyre}" stroke-width="1.6"/>`
    + `<path d="M27.2 3.6H34.6L33.4 9.2H28.4Z" fill="${body}" stroke="${ink}" stroke-width="0.9"/><path d="M29.7 4.2L30 8.6M32.1 4.2L31.8 8.6" stroke="${ink}" stroke-width="0.7"/><circle cx="19.6" cy="16.6" r="1.9" fill="${tyre}"/></g>`;
}

export const STEAMER = { w: 30.4, h: 20.8 };
export function soupDumplings({ x, y }, { cane, dark, dough, ink, steam }) {
  const bun = (cx, top) => `<path d="M${cx - 6.2} 16.4Q${cx - 6.6} ${top + 3.6} ${cx - 1} ${top + 1.2}Q${cx} ${top - 0.6} ${cx + 1} ${top + 1.2}Q${cx + 6.6} ${top + 3.6} ${cx + 6.2} 16.4Z" fill="${dough}" stroke="${ink}" stroke-width="0.9" stroke-linejoin="round"/><path d="M${cx - 0.9} ${top + 1.6}Q${cx - 3.6} ${top + 3} ${cx - 3.8} ${top + 5.6}M${cx} ${top + 1.6}V${top + 5.4}M${cx + 0.9} ${top + 1.6}Q${cx + 3.6} ${top + 3} ${cx + 3.8} ${top + 5.6}" fill="none" stroke="${dark}" stroke-width="0.7" stroke-linecap="round"/>`;
  const slats = Array.from({ length: 8 }, (_, i) => `M${f(5.4 + i * 3.9)} 17.6V23`).join("");
  return `<g transform="translate(${f(x)} ${f(y)}) scale(0.8)" style="pointer-events:none"><path d="M12.4 5.2q-1.8 -1.4 0 -2.6t0 -2M25.6 5.2q-1.8 -1.4 0 -2.6t0 -2" fill="none" stroke="${steam}" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round"/>`
    + `${bun(9.4, 7.6)}${bun(28.6, 7.6)}${bun(19, 6.2)}<path d="M1.4 14.8H36.6V24Q36.6 25.4 35 25.4H3Q1.4 25.4 1.4 24Z" fill="${cane}" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"/><path d="${slats}" stroke="${dark}" stroke-opacity="0.6" stroke-width="0.7"/><path d="M1.8 17.2H36.2M1.8 23.2H36.2" stroke="${dark}" stroke-width="0.9"/></g>`;
}
