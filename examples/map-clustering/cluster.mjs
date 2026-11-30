// Shared by the Node benchmark and the explainer page.
// World coordinates are the unit square. Synthetic points, seeded.

export const SEED = 0x5eedf00d;
export const POINT_COUNT = 50000;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gaussian(rand) {
  let u = 0;
  let v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

const CENTERS = [
  [0.25, 0.32],
  [0.7, 0.28],
  [0.48, 0.56],
  [0.78, 0.74],
  [0.2, 0.76],
];

export function makePoints(n, seed = SEED) {
  const rand = mulberry32(seed);
  const points = new Float64Array(n * 2);
  for (let i = 0; i < n; i++) {
    let x;
    let y;
    if (rand() < 0.74) {
      const c = CENTERS[i % CENTERS.length];
      x = c[0] + gaussian(rand) * 0.045;
      y = c[1] + gaussian(rand) * 0.04;
    } else {
      x = rand();
      y = rand();
    }
    if (x < 0) x = 0;
    if (x > 0.999) x = 0.999;
    if (y < 0) y = 0;
    if (y > 0.999) y = 0.999;
    points[i * 2] = x;
    points[i * 2 + 1] = y;
  }
  return points;
}

export function slicePoints(points, n) {
  return points.subarray(0, n * 2);
}

function findRoot(parent, a) {
  while (parent[a] !== a) {
    parent[a] = parent[parent[a]];
    a = parent[a];
  }
  return a;
}

// Naive pairwise union within radius. budgetMs aborts the nested loops.
export function clusterPairwise(points, radius, budgetMs = Infinity, now = () => performance.now()) {
  const n = points.length / 2;
  const parent = new Uint32Array(n);
  for (let i = 0; i < n; i++) parent[i] = i;
  const r2 = radius * radius;
  let comparisons = 0;
  const t0 = now();
  let aborted = false;
  outer: for (let i = 0; i < n; i++) {
    const ix = points[i * 2];
    const iy = points[i * 2 + 1];
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      if ((comparisons & 8191) === 0 && now() - t0 > budgetMs) {
        aborted = true;
        break outer;
      }
      const dx = ix - points[j * 2];
      const dy = iy - points[j * 2 + 1];
      if (dx * dx + dy * dy <= r2) {
        const ri = findRoot(parent, i);
        const rj = findRoot(parent, j);
        if (ri !== rj) parent[rj] = ri;
      }
    }
  }
  const ms = now() - t0;
  if (aborted) {
    return { ms, comparisons, aborted: true, clusters: null, clusterCount: null };
  }
  const buckets = new Map();
  for (let i = 0; i < n; i++) {
    const r = findRoot(parent, i);
    let b = buckets.get(r);
    if (!b) {
      b = { sx: 0, sy: 0, n: 0 };
      buckets.set(r, b);
    }
    b.sx += points[i * 2];
    b.sy += points[i * 2 + 1];
    b.n++;
  }
  const clusters = [];
  for (const b of buckets.values()) {
    clusters.push({ x: b.sx / b.n, y: b.sy / b.n, count: b.n });
  }
  return { ms, comparisons, aborted: false, clusters, clusterCount: clusters.length };
}

export function buildGrid(points, cell, now = () => performance.now()) {
  const n = points.length / 2;
  const map = new Map();
  const t0 = now();
  for (let i = 0; i < n; i++) {
    const x = points[i * 2];
    const y = points[i * 2 + 1];
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    const key = cx * 131071 + cy;
    let b = map.get(key);
    if (!b) {
      b = { sx: 0, sy: 0, n: 0, cx, cy };
      map.set(key, b);
    }
    b.sx += x;
    b.sy += y;
    b.n++;
  }
  const clusters = new Array(map.size);
  let k = 0;
  for (const b of map.values()) {
    clusters[k++] = { x: b.sx / b.n, y: b.sy / b.n, count: b.n, cx: b.cx, cy: b.cy };
  }
  return { ms: now() - t0, clusters, cell, assignments: n };
}

export function queryGrid(clusters, view) {
  const out = [];
  for (let i = 0; i < clusters.length; i++) {
    const c = clusters[i];
    if (c.x >= view.x0 && c.x < view.x1 && c.y >= view.y0 && c.y < view.y1) out.push(c);
  }
  return out;
}

// Points whose cell-mate count changes when the cell size changes.
export function membershipFlips(points, cellA, cellB) {
  const a = buildGrid(points, cellA);
  const b = buildGrid(points, cellB);
  const countA = new Map();
  const countB = new Map();
  for (const c of a.clusters) countA.set(c.cx * 131071 + c.cy, c.count);
  for (const c of b.clusters) countB.set(c.cx * 131071 + c.cy, c.count);
  const n = points.length / 2;
  let changed = 0;
  for (let i = 0; i < n; i++) {
    const x = points[i * 2];
    const y = points[i * 2 + 1];
    const ka = Math.floor(x / cellA) * 131071 + Math.floor(y / cellA);
    const kb = Math.floor(x / cellB) * 131071 + Math.floor(y / cellB);
    if (countA.get(ka) !== countB.get(kb)) changed++;
  }
  return {
    changed,
    n,
    fraction: changed / n,
    clustersA: a.clusters.length,
    clustersB: b.clusters.length,
    cellA,
    cellB,
  };
}

export function centroidShift(points, cellA, cellB) {
  const a = buildGrid(points, cellA);
  const b = buildGrid(points, cellB);
  const centA = new Map();
  const centB = new Map();
  for (const c of a.clusters) centA.set(c.cx * 131071 + c.cy, c);
  for (const c of b.clusters) centB.set(c.cx * 131071 + c.cy, c);
  const n = points.length / 2;
  const dists = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const x = points[i * 2];
    const y = points[i * 2 + 1];
    const ca = centA.get(Math.floor(x / cellA) * 131071 + Math.floor(y / cellA));
    const cb = centB.get(Math.floor(x / cellB) * 131071 + Math.floor(y / cellB));
    dists[i] = Math.hypot(ca.x - cb.x, ca.y - cb.y);
  }
  const sorted = Array.from(dists).sort((p, q) => p - q);
  return {
    median: sorted[Math.floor(n / 2)],
    p95: sorted[Math.floor(n * 0.95)],
    max: sorted[n - 1],
    cellA,
    cellB,
  };
}

export function pointsInView(points, view) {
  const n = points.length / 2;
  const kept = [];
  for (let i = 0; i < n; i++) {
    const x = points[i * 2];
    const y = points[i * 2 + 1];
    if (x >= view.x0 && x < view.x1 && y >= view.y0 && y < view.y1) {
      kept.push(x, y);
    }
  }
  return Float64Array.from(kept);
}
