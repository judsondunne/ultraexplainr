# I was clustering 50,000 points on the main thread

**Fictional scenario.** I did not ship this map. The points are synthetic. The code and the timings are real.

Open the interactive page for the map, the comparison slider, and a live millisecond readout: [explainer.html](explainer.html). GitHub will not run that JavaScript. The chart below is the same series, as a static SVG.

![Pairwise time against grid build time, log scale](scaling.svg)

At radius 0.02, a pairwise pass over all 50,000 points took 2,562.259 ms and returned 1 cluster. Building a grid of the same points took 1.594 ms and returned 2,497 clusters. The grid is not the same answer. It was fast enough to pan.

## What this is

A map with about 50,000 places. You pan and zoom. Places that sit near each other should draw as one marker with a count, so the screen is not a smear of dots.

The places are not a city. `makePoints()` in `cluster.mjs` draws 74% of them around five fixed centers and the rest at random, with `mulberry32` seeded to 1592651789 (`0x5eedf00d`). Same seed, same points. The bench and the page import that file.

## The problem

Panning felt stuck. I was reclustering on the main thread every time the view moved.

On a viewport from 0.35 to 0.65 on both axes, 8,532 points were inside, and the pairwise pass at radius 0.005 took 72.391 ms. It did 36,393,246 comparisons and returned 457 clusters. A frame at 60Hz has about 16.7 ms. One pan already used four of them, and the frame still had to draw.

The interactive page has a button that runs the full 50,000-point pass. It locks the tab for about two and a half seconds. That stall is the bug.

## Why it happens

Every point is compared with every later point. For n points that is n(n-1)/2 comparisons. At 50,000 that is 1,249,975,000. The bench counted 1,249,975,000, and `expectedComparisons` in `results.json` is the same number.

The slider on the interactive page draws those comparisons for a small n. The square fills in. That is the whole algorithm, small enough to see.

There is a second failure, and it is not the clock. Pairwise clustering is transitive. If A is near B and B is near C, A joins C even when they are far apart. At radius 0.02 the 50,000-point set came back as 1 cluster. At 6,400 points the same radius still had 348 clusters. The set got dense enough to connect. I did not guess the 1 before the run. `clusterPairwise` returned it.

## How I fixed it

I drop each point into a cell of side equal to the radius, and I average the points that land in that cell. One pass over the array, a hash map, no pairs. That is `buildGrid`. A pan only keeps the cells that intersect the view. That is `queryGrid`. On the full 50,000-point index at cell 0.02, the query took 0.005 ms.

I did not build a KD-tree. A grid was enough to draw, and the cells are easy to show. I did not move the work onto a worker. A worker would hide a 2.5 second stall. It would not stop the radius graph from chaining into one cluster. The grid avoids the stall by doing different work.

The nested loop it replaces is the obvious one. `i` walks the points, `j` walks everything after `i`, and a close pair unions the two indexes:

```js
for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    const dx = ix - points[j * 2];
    const dy = iy - points[j * 2 + 1];
    if (dx * dx + dy * dy <= r2) {
      // union i and j
    }
  }
}
```

## The result

Every number in this section is from `results.json`, written by `node bench.mjs` on Node v22.23.4, linux 6.12.113+ x64, Intel(R) Xeon(R) Processor. The file's `generatedAt` is 2026-11-30T14:16:50.958Z. Small timings are the median of five loops that each ran at least 50 ms (pairwise) or 40 ms (grid build), divided by the number of calls. The 50,000-point pairwise number is one call, because that call already took seconds.

| points | pairwise ms | grid build ms |
| ---: | ---: | ---: |
| 200 | 0.049 | 0.009 |
| 400 | 0.181 | 0.015 |
| 800 | 0.687 | 0.023 |
| 1,600 | 2.702 | 0.043 |
| 3,200 | 10.644 | 0.089 |
| 6,400 | 42.096 | 0.206 |
| 12,000 |  | 0.384 |
| 25,000 |  | 0.824 |
| 50,000 | 2,562.259 | 1.594 |

I did not run pairwise at 12,000 or 25,000. Those cells are empty on purpose. The 200-point grid query rounded to 0.000 ms in the JSON. I am not filling in another digit.

At cell 0.005, building the grid for all 50,000 points took 4.910 ms in the viewport section of the same file (one call, not the timed loop above). Querying the 0.35–0.65 window took 0.197 ms and returned 2,120 clusters.

## What is still not great

The grid does not chain, so a group that straddles a cell wall splits. Halving the cell from 0.04 to 0.02 moved the centroid a point belongs to by a median of 0.0135 of the world, 0.01751 at the 95th percentile, and 0.02799 at the farthest point. On a map 640 pixels wide that median is 0.0135 × 640 = 8.64 pixels. The markers step. I would not call it a dramatic pop. The frames were the pain.

`flips.fraction` in the JSON is 1. All 50,000 points changed cell-count when the cell halved. That is close to guaranteed, so I am not using it as evidence of popping. It stays in the file because I computed it.

Numbers you see update in the browser are `performance.now()` on your machine. They are not this table.

Next I would precompute a grid per zoom, the way supercluster does, and I would stop treating a cell average as if it were a radius cluster.

## Ledger

| Claim | Source |
| --- | --- |
| 50,000 points, seed 1592651789, 74% around five centers | `cluster.mjs` `POINT_COUNT`, `SEED`, `makePoints` |
| Pairwise 2,562.259 ms, 1 cluster, 1,249,975,000 comparisons | `results.json` `pairwise` where `n` is 50000 |
| Grid build 1.594 ms, 2,497 clusters, query 0.005 ms | `results.json` `grid` where `n` is 50000 |
| Viewport 8,532 points, 72.391 ms, 457 clusters | `results.json` `viewport` |
| Centroid shift 0.0135 / 0.01751 / 0.02799 | `results.json` `centroidShift` |
| Machine | `results.json` `node`, `platform`, `cpu`, `generatedAt` |
