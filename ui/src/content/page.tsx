import { motion, useReducedMotion } from "framer-motion"
import { MapView } from "../figures/MapView"
import { PileView } from "../figures/PileView"
import { ScalingChart } from "../figures/ScalingChart"
import { ShiftView } from "../figures/ShiftView"
import { CodeBlock } from "../ui/CodeBlock"
import { Glass } from "../ui/Glass"
import { Section } from "../ui/Section"

export const toc = [
  { id: "places", label: "50,000 places" },
  { id: "pan", label: "The pan locked" },
  { id: "pairs", label: "Every later point" },
  { id: "cells", label: "Cells instead of pairs" },
  { id: "bench", label: "The bench" },
  { id: "step", label: "The markers still step" },
]

const LOOP = `for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    const dx = ix - points[j * 2];
    const dy = iy - points[j * 2 + 1];
    if (dx * dx + dy * dy <= r2) {
      // union i and j
    }
  }
}`

const ROWS: [string, string, string][] = [
  ["200", "0.049", "0.009"],
  ["400", "0.181", "0.015"],
  ["800", "0.687", "0.023"],
  ["1,600", "2.702", "0.043"],
  ["3,200", "10.644", "0.089"],
  ["6,400", "42.096", "0.206"],
  ["12,000", "", "0.384"],
  ["25,000", "", "0.824"],
  ["50,000", "2,562.259", "1.594"],
]

export function Page() {
  const reduce = useReducedMotion()
  return (
    <>
      <motion.header
        className="hero"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="kicker">Synthetic points. The code and the timings are real.</p>
        <h1>Clustering 50,000 points on the main thread</h1>
        <p className="lede">
          Pairwise on all 50,000 points, radius 0.02, took 2,562.259 ms and returned 1 cluster.
          <code>buildGrid</code> on the same points took 1.594 ms and returned 2,497 clusters.
          The grid averages a cell. It does not chain neighbors, so those two counts are different answers.
          The grid is what I can pan.
        </p>
        <div className="stats">
          <Glass radius={20} padding="14px 16px">
            <div className="stat-label">Pairwise, 50,000</div>
            <div className="stat-value">2,562.259<span>ms</span></div>
          </Glass>
          <Glass radius={20} padding="14px 16px">
            <div className="stat-label">Grid build, 50,000</div>
            <div className="stat-value">1.594<span>ms</span></div>
          </Glass>
          <Glass radius={20} padding="14px 16px">
            <div className="stat-label">Clusters, pairwise / grid</div>
            <div className="stat-value">1<span>/</span>2,497</div>
          </Glass>
        </div>
      </motion.header>

      <Section id="places" title="50,000 places">
        <p>You pan and zoom. Dots that sit together should be one marker with a count, or the map is mud.</p>
        <p>
          The places are made up. <code>makePoints()</code> draws 74% of them around five centers and the rest at random,
          with <code>mulberry32</code> seeded to 1592651789 (<code>0x5eedf00d</code>). Same seed, same points.
          The bench and this page import that file.
        </p>
      </Section>

      <Section id="pan" title="The pan locked">
        <p>I reclustered on the main thread every time the view moved.</p>
        <p>
          Viewport 0.35 to 0.65, both axes: 8,532 points inside. Pairwise at radius 0.005 took 72.391 ms,
          36,393,246 comparisons, 457 clusters. A 60Hz frame is about 16.7 ms. That one pass already used four frames,
          and nothing had been drawn yet.
        </p>
        <MapView />
      </Section>

      <Section id="pairs" title="Every point against every later point">
        <p>
          n points means n(n−1)/2 comparisons. At 50,000 that is 1,249,975,000. The bench counted 1,249,975,000.
          <code>expectedComparisons</code> in <code>results.json</code> is the same number.
        </p>
        <PileView />
        <p>
          Pairwise is transitive. If A is near B and B is near C, A joins C. At radius 0.02 the full set came back as 1 cluster.
          At 6,400 points the same radius still had 348. I did not expect the 1. <code>clusterPairwise</code> returned it.
        </p>
      </Section>

      <Section id="cells" title="Cells instead of pairs">
        <p>
          Each point goes in a cell whose side equals the radius. I average the points in that cell. One pass, a hash map, no pairs.
          That is <code>buildGrid</code>. A pan keeps the cells that hit the view. That is <code>queryGrid</code>.
          On the full index at cell 0.02, the query took 0.005 ms.
        </p>
        <p>
          I skipped the KD-tree. A grid was enough to draw, and I can show the cells. I also skipped a worker.
          A worker would hide a 2.5 second stall. It would not stop the radius graph from chaining into one cluster.
        </p>
        <CodeBlock code={LOOP} />
      </Section>

      <Section id="bench" title="The bench">
        <p>
          Node v22.23.4, linux 6.12.113+ x64, Intel(R) Xeon(R) Processor. <code>generatedAt</code> is 2026-11-30T14:16:50.958Z.
          Small timings are the median of five loops, each at least 50 ms for pairwise and 40 ms for grid build, divided by the number of calls.
          The 50,000-point pairwise number is one call.
        </p>
        <figure>
          <Glass radius={28} padding="8px 8px 4px">
            <ScalingChart />
          </Glass>
          <figcaption>
            Pairwise in black, grid build in blue. Empty pairwise cells at 12,000 and 25,000 are runs I did not do. Both axes are log.
          </figcaption>
        </figure>
        <Glass radius={20} padding="8px 16px 12px">
          <table>
            <thead>
              <tr><th>Points</th><th>Pairwise ms</th><th>Grid build ms</th></tr>
            </thead>
            <tbody>
              {ROWS.map(([points, pair, grid]) => (
                <tr key={points}>
                  <td>{points}</td>
                  <td>{pair}</td>
                  <td>{grid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Glass>
        <p>The 200-point grid query rounded to 0.000 ms in the JSON. I am not filling in another digit.</p>
        <p>
          At cell 0.005, building the grid for all 50,000 points took 4.910 ms in the viewport section of the same file, one call.
          Querying the 0.35–0.65 window took 0.197 ms and returned 2,120 clusters.
        </p>
      </Section>

      <Section id="step" title="The markers still step">
        <p>
          A group that straddles a cell wall splits. Halving the cell from 0.04 to 0.02 moved a point's centroid by a median of 0.0135 of the world,
          0.01751 at the 95th percentile, and 0.02799 at the farthest point. On a map 640 pixels wide that median is 0.0135 × 640 = 8.64 pixels.
          The markers step. The frames were the thing that hurt.
        </p>
        <ShiftView />
        <p>
          <code>flips.fraction</code> in the JSON is 1. All 50,000 points changed cell-count when the cell halved.
          That happens when you halve the cell, so I am not using it as evidence of popping. It stays in the file because I computed it.
        </p>
        <p>Numbers that update on the map are this browser. They are not the table.</p>
        <p>
          Next I would precompute a grid per zoom, the way supercluster does, and I would stop treating a cell average as if it were a radius cluster.
        </p>
      </Section>
    </>
  )
}
