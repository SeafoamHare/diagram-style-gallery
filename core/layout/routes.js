export function placePorts(items, segments, horizontal) {
  for (const it of items) {
    if (it.dummy) continue;
    /** @type {[string, string, string, any[]][]} */
    const sides = [
      ["in", "to", "from", segments.filter((s) => s.to === it)],
      ["out", "from", "to", segments.filter((s) => s.from === it)],
    ];
    for (const [side, mine, other, seg] of sides) {
      seg.sort((p, q) => p[other].pos - q[other].pos || p.e.id - q.e.id);
      const room = seg.map((s) => (side === "in" && !horizontal && s.last && s.e.labelW ? s.e.labelW + 12 : horizontal ? 20 : 24));
      const total = room.reduce((a, b) => a + b, 0);
      let at = it.pos - total / 2;
      seg.forEach((s, i) => {
        s[`${mine}Port`] = at + room[i] / 2;
        s[`${mine}Solo`] = seg.length === 1;
        at += room[i];
      });
    }
  }
  for (const s of segments) {
    if (s.from.dummy) { s.fromPort = s.from.pos; s.fromSolo = false; }
    if (s.to.dummy) { s.toPort = s.to.pos; s.toSolo = false; }
  }
  for (const s of segments) {
    const d = s.toPort - s.fromPort;
    if (!d || Math.abs(d) > 26) continue;
    const fits = (it, v) => !it.dummy && it.node.shape !== "diamond" && Math.abs(v - it.pos) <= it.half - 14;
    if (s.toSolo && fits(s.to, s.fromPort) && !(s.last && s.e.labelW && !horizontal)) s.toPort = s.fromPort;
    else if (s.fromSolo && fits(s.from, s.toPort)) s.fromPort = s.toPort;
  }

  segments.forEach((s, i) => {
    if (Math.abs(s.toPort - s.fromPort) > 0.5) return;
    s.toPort = s.fromPort;
    if (s.to.dummy) segments[i + 1].fromPort = s.toPort;
  });
}

export function placeTracks(segments, layerCount) {
  const gaps = Array.from({ length: Math.max(0, layerCount - 1) }, () => []);
  for (const s of segments) if (Math.abs(s.toPort - s.fromPort) > 0.5) gaps[s.from.layer].push(s);
  const within = (v, s) => v > Math.min(s.fromPort, s.toPort) - 1 && v < Math.max(s.fromPort, s.toPort) + 1;
  const near = (u, v) => Math.abs(u - v) < 7;
  const penalty = (p, q) =>
    (within(p.toPort, q) ? 1 : 0) + (within(q.fromPort, p) ? 1 : 0) + (near(p.toPort, q.fromPort) ? 50 : 0);
  return gaps.map((list) => {
    const order = [];
    for (const s of list) {
      let bestAt = 0;
      let bestCost = Infinity;
      for (let at = 0; at <= order.length; at++) {
        let c = 0;
        order.forEach((o, i) => { c += i < at ? penalty(o, s) : penalty(s, o); });
        if (c < bestCost) { bestCost = c; bestAt = at; }
      }
      order.splice(bestAt, 0, s);
    }
    let used = 0;
    order.forEach((s, i) => {
      s.track = 0;
      const lo = Math.min(s.fromPort, s.toPort) - 9;
      const hi = Math.max(s.fromPort, s.toPort) + 9;
      for (let j = 0; j < i; j++) {
        const o = order[j];
        if (Math.min(o.fromPort, o.toPort) < hi && Math.max(o.fromPort, o.toPort) > lo) s.track = Math.max(s.track, o.track + 1);
      }
      used = Math.max(used, s.track + 1);
    });
    return used;
  });
}
