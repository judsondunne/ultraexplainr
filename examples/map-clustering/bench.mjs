import { writeFileSync } from "node:fs";
import { cpus, platform, release, arch } from "node:os";
import { performance } from "node:perf_hooks";
import {
  POINT_COUNT,
  SEED,
  makePoints,
  slicePoints,
  clusterPairwise,
  buildGrid,
  queryGrid,
  membershipFlips,
  centroidShift,
  pointsInView,
} from "./cluster.mjs";

const now = () => performance.now();
const RADIUS = 0.02;
const PAIR_BUDGET_MS = 1500;
const pairSizes = [200, 400, 800, 1600, 3200, 6400, 50000];
const gridSizes = [200, 400, 800, 1600, 3200, 6400, 12000, 25000, 50000];

const all = makePoints(POINT_COUNT, SEED);
const cpu = cpus()[0]?.model ?? "unknown";

function median(values) {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

function timePerCall(fn, minMs = 40) {
  fn();
  const samples = [];
  for (let s = 0; s < 5; s++) {
    const t0 = now();
    let i = 0;
    do {
      fn();
      i++;
    } while (now() - t0 < minMs && i < 200);
    samples.push((now() - t0) / i);
  }
  return { ms: median(samples), samples };
}

const pairwise = [];
for (const n of pairSizes) {
  const pts = slicePoints(all, n);
  const expected = (n * (n - 1)) / 2;
  // One full pass, no budget, so the number is a finished run.
  // Above ~2s we still let it finish; the page must not do this on a frame.
  const once = clusterPairwise(pts, RADIUS, Infinity, now);
  let ms = once.ms;
  let method = "single call";
  if (once.ms < 80) {
    const timed = timePerCall(() => clusterPairwise(pts, RADIUS, Infinity, now), 50);
    ms = timed.ms;
    method = "median of 5 timed loops, each >= 50ms, divided by calls";
  }
  pairwise.push({
    n,
    radius: RADIUS,
    ms: Number(ms.toFixed(3)),
    method,
    comparisons: once.comparisons,
    expectedComparisons: expected,
    aborted: once.aborted,
    clusterCount: once.clusterCount,
  });
  console.log("pair", n, pairwise[pairwise.length - 1]);
}

const grid = [];
for (const n of gridSizes) {
  const pts = slicePoints(all, n);
  const last = buildGrid(pts, RADIUS, now);
  const timed = timePerCall(() => buildGrid(pts, RADIUS, now), 40);
  const view = { x0: 0.3, y0: 0.3, x1: 0.7, y1: 0.7 };
  const qTimed = timePerCall(() => queryGrid(last.clusters, view), 20);
  const hit = queryGrid(last.clusters, view);
  grid.push({
    n,
    cell: RADIUS,
    buildMs: Number(timed.ms.toFixed(3)),
    buildMethod: "median of 5 timed loops, each >= 40ms, divided by calls",
    queryMs: Number(qTimed.ms.toFixed(3)),
    clusters: last.clusters.length,
    queryHits: hit.length,
  });
  console.log("grid", n, grid[grid.length - 1]);
}

const viewport = { x0: 0.35, y0: 0.35, x1: 0.65, y1: 0.65 };
const visible = pointsInView(all, viewport);
const oldView = clusterPairwise(visible, RADIUS / 4, PAIR_BUDGET_MS, now);
const built = buildGrid(all, RADIUS / 4, now);
const qStart = now();
const newView = queryGrid(built.clusters, viewport);
const newQueryMs = now() - qStart;

const flips = membershipFlips(all, 0.04, 0.02);
const shift = centroidShift(all, 0.04, 0.02);

const results = {
  generatedAt: new Date().toISOString(),
  node: process.version,
  platform: `${platform()} ${release()} ${arch()}`,
  cpu,
  seed: SEED,
  pointCount: POINT_COUNT,
  radius: RADIUS,
  note: "Synthetic points from mulberry32(SEED). 74% drawn around 5 fixed centers, 26% uniform. Same cluster.mjs as the page.",
  pairwise,
  grid,
  viewport: {
    view: viewport,
    visiblePoints: visible.length / 2,
    old: {
      ms: Number(oldView.ms.toFixed(3)),
      comparisons: oldView.comparisons,
      aborted: oldView.aborted,
      clusterCount: oldView.clusterCount,
      radius: RADIUS / 4,
    },
    gridBuildMs: Number(built.ms.toFixed(3)),
    gridQueryMs: Number(newQueryMs.toFixed(3)),
    gridClustersInView: newView.length,
    gridCell: RADIUS / 4,
  },
  flips,
  centroidShift: {
    median: Number(shift.median.toFixed(5)),
    p95: Number(shift.p95.toFixed(5)),
    max: Number(shift.max.toFixed(5)),
    cellA: shift.cellA,
    cellB: shift.cellB,
    note: "World-unit distance between a point's cell centroid at cell 0.04 and cell 0.02. The count-change fraction in flips is nearly tautological when the cell size halves, so the page uses this distance, plus frame time, as the symptom.",
  },
};

writeFileSync(new URL("./results.json", import.meta.url), JSON.stringify(results, null, 2));
console.log("wrote results.json");
