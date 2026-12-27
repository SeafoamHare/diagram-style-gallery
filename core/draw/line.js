export function handLine(points, closed, seed) {
  let n = Math.abs(Math.round(seed)) % 2147483646 + 1;
  const off = (size) => { n = (n * 48271) % 2147483647; return +(((n / 2147483647) * 2 - 1) * size).toFixed(2); };
  const pts = closed ? [...points, points[0]] : points;
  const f = (v) => +v.toFixed(1);
  const strokes = [];
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i < pts.length; i++) {
      const [[x1, y1], [x2, y2]] = [pts[i - 1], pts[i]];
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len < 1) continue;
      const bend = Math.min(3.2, len / 26);
      const slip = Math.min(1.6, len / 30);
      const at = (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
      const [[ax, ay], [bx, by]] = [at(0.33), at(0.68)];
      strokes.push(`M${f(x1 + off(slip))} ${f(y1 + off(slip))}C${f(ax + off(bend))} ${f(ay + off(bend))} ${f(bx + off(bend))} ${f(by + off(bend))} ${f(x2 + off(slip))} ${f(y2 + off(slip))}`);
    }
  }
  return strokes.join("");
}

export function handOutline({ x, y, w, h, shape }, rx, ry, hx) {
  const seed = x * 7 + y * 13;
  if (shape === "hex") return handLine([[x + hx, y], [x + w - hx, y], [x + w, y + h / 2], [x + w - hx, y + h], [x + hx, y + h], [x, y + h / 2]], true, seed);
  const cy = shape === "store" ? ry : Math.min(rx, h / 2);
  if (cy < 6) return handLine([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, seed);
  const cx = shape === "store" ? w / 2 : cy;
  const f = (v) => +v.toFixed(1);
  const loop = (k) => {
    const [l, t, rr, b] = [x - 1.2 * k, y + 0.9 * k, x + w + 1.4 * k, y + h - 1.1 * k];
    const bend = 1.6 * k;
    return `M${f(l + cx)} ${f(t)}Q${f((l + rr) / 2)} ${f(t - bend)} ${f(rr - cx)} ${f(t + bend / 2)}`
      + `A${f(cx + k)} ${f(cy)} 0 0 1 ${f(rr)} ${f(t + cy)}L${f(rr - bend / 2)} ${f(b - cy)}A${f(cx)} ${f(cy + k)} 0 0 1 ${f(rr - cx)} ${f(b)}`
      + `Q${f((l + rr) / 2)} ${f(b + bend)} ${f(l + cx)} ${f(b - bend / 2)}A${f(cx - k)} ${f(cy)} 0 0 1 ${f(l)} ${f(b - cy)}L${f(l + bend / 2)} ${f(t + cy)}`
      + `A${f(cx)} ${f(cy - k)} 0 0 1 ${f(l + cx + 7 * k)} ${f(t - 0.8 * k)}`;
  };
  return loop(0.5) + loop(-0.9);
}

export function roundedPath(points, radius) {
  const pts = points.filter((q, i) => i === 0 || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.5);
  const f = (n) => +n.toFixed(1);
  let d = `M ${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { d += ` L ${f(x)},${f(y)}`; break; }
    const [px, py] = pts[i - 1];
    const [nx, ny] = pts[i + 1];
    const a = Math.hypot(x - px, y - py);
    const b = Math.hypot(nx - x, ny - y);
    const k = Math.min(radius, a / 2, b / 2);
    d += ` L ${f(x - ((x - px) / a) * k)},${f(y - ((y - py) / a) * k)} Q ${f(x)},${f(y)} ${f(x + ((nx - x) / b) * k)},${f(y + ((ny - y) / b) * k)}`;
  }
  return d;
}

export function bevelledPath(points, size) {
  const f = (n) => +n.toFixed(1);
  const corners = points.slice(1, -1).map(([x, y], i) => {
    const [[ax, ay], [bx, by]] = [points[i], points[i + 2]];
    const [a, b] = [Math.hypot(x - ax, y - ay), Math.hypot(bx - x, by - y)];
    const cut = Math.min(size, a / 2, b / 2);
    if (cut < 0.5) return `L${f(x)} ${f(y)}`;
    return `L${f(x + ((ax - x) / a) * cut)} ${f(y + ((ay - y) / a) * cut)}L${f(x + ((bx - x) / b) * cut)} ${f(y + ((by - y) / b) * cut)}`;
  });
  const [from, to] = [points[0], points[points.length - 1]];
  return `M${f(from[0])} ${f(from[1])}${corners.join("")}L${f(to[0])} ${f(to[1])}`;
}

export function handPath(points) {
  const pts = points.filter((q, i) => i === 0 || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.5);
  const f = (n) => +n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  let from = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    const last = i === pts.length - 1;
    const [px, py] = from;
    const len = Math.hypot(x - px, y - py);
    const cut = last ? 0 : Math.min(12, len / 2, Math.hypot(pts[i + 1][0] - x, pts[i + 1][1] - y) / 2);
    const [ex, ey] = [x - ((x - px) / len) * cut, y - ((y - py) / len) * cut];
    const bend = Math.min(3, len / 28) * (Math.round(px + py * 3 + i) % 2 ? 1 : -1);
    const [nx, ny] = [-(y - py) / len, (x - px) / len];
    d += `C${f(px + (ex - px) * 0.35 + nx * bend)} ${f(py + (ey - py) * 0.35 + ny * bend)} ${f(px + (ex - px) * 0.7 - nx * bend * 0.8)} ${f(py + (ey - py) * 0.7 - ny * bend * 0.8)} ${f(ex)} ${f(ey)}`;
    if (last) break;
    const [qx, qy] = pts[i + 1];
    const next = Math.hypot(qx - x, qy - y);
    from = [x + ((qx - x) / next) * cut, y + ((qy - y) / next) * cut];
    d += `Q${f(x)} ${f(y)} ${f(from[0])} ${f(from[1])}`;
  }
  return d;
}

export const piecesOf = (points) => points.slice(1).map(([x2, y2], i) => {
  const [x1, y1] = points[i];
  return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
});
