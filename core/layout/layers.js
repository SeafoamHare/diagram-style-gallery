export function breakCycles(n, edges) {
  const out = Array.from({ length: n }, () => []);
  edges.forEach((e, i) => { if (e.a !== e.b) out[e.a].push(i); });
  const mark = new Array(n).fill(0);
  for (let root = 0; root < n; root++) {
    if (mark[root]) continue;
    const stack = [[root, 0]];
    mark[root] = 1;
    while (stack.length) {
      const top = stack[stack.length - 1];
      const [v, k] = top;
      if (k >= out[v].length) { mark[v] = 2; stack.pop(); continue; }
      top[1]++;
      const e = edges[out[v][k]];
      if (mark[e.b] === 1) e.reversed = true;
      else if (mark[e.b] === 0) { mark[e.b] = 1; stack.push([e.b, 0]); }
    }
  }
  for (const e of edges) if (e.reversed) [e.a, e.b] = [e.b, e.a];
}

export function assignLayers(n, edges) {
  const layer = new Array(n).fill(0);
  const real = edges.filter((e) => e.a !== e.b);
  const indeg = new Array(n).fill(0);
  real.forEach((e) => indeg[e.b]++);
  const order = [];
  const queue = [];
  for (let i = 0; i < n; i++) if (!indeg[i]) queue.push(i);
  while (queue.length) {
    const v = queue.shift();
    order.push(v);
    for (const e of real) {
      if (e.a !== v) continue;
      layer[e.b] = Math.max(layer[e.b], layer[v] + 1);
      if (--indeg[e.b] === 0) queue.push(e.b);
    }
  }
  for (const v of order.slice().reverse()) {
    if (real.some((e) => e.b === v)) continue;
    const succ = real.filter((e) => e.a === v).map((e) => layer[e.b]);
    if (succ.length) layer[v] = Math.min(...succ) - 1;
  }
  const lo = Math.min(...layer);
  return layer.map((l) => l - lo);
}
