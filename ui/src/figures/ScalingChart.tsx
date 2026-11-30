import { useMemo, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

const PAIR = [
  [200, 0.049],
  [400, 0.181],
  [800, 0.687],
  [1600, 2.702],
  [3200, 10.644],
  [6400, 42.096],
  [50000, 2562.259],
] as const

const GRID = [
  [200, 0.009],
  [400, 0.015],
  [800, 0.023],
  [1600, 0.043],
  [3200, 0.089],
  [6400, 0.206],
  [12000, 0.384],
  [25000, 0.824],
  [50000, 1.594],
] as const

const W = 640
const H = 320
const PAD = { l: 52, r: 16, t: 18, b: 36 }

function log(n: number) {
  return Math.log(n)
}

const x0 = log(200)
const x1 = log(50000)
const y0 = log(0.008)
const y1 = log(3000)

function px(n: number) {
  return PAD.l + ((log(n) - x0) / (x1 - x0)) * (W - PAD.l - PAD.r)
}
function py(ms: number) {
  return PAD.t + (1 - (log(ms) - y0) / (y1 - y0)) * (H - PAD.t - PAD.b)
}

function line(points: readonly (readonly [number, number])[]) {
  return points.map(([n, ms], i) => `${i === 0 ? "M" : "L"}${px(n).toFixed(1)},${py(ms).toFixed(1)}`).join(" ")
}

function area(points: readonly (readonly [number, number])[]) {
  const base = H - PAD.b
  const first = px(points[0][0])
  const last = px(points[points.length - 1][0])
  return `${line(points)} L${last.toFixed(1)},${base} L${first.toFixed(1)},${base} Z`
}

const yTicks = [0.01, 0.1, 1, 10, 100, 1000]
const xTicks = [200, 1000, 5000, 50000]

export function ScalingChart() {
  const reduce = useReducedMotion()
  const [hover, setHover] = useState<number | null>(null)
  const pairPath = useMemo(() => line(PAIR), [])
  const gridPath = useMemo(() => line(GRID), [])
  const gridArea = useMemo(() => area(GRID), [])
  const frameY = py(16.7)

  function move(event: React.MouseEvent<SVGSVGElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * W
    let best = 0
    let bestDist = Infinity
    PAIR.forEach(([n], i) => {
      const d = Math.abs(px(n) - x)
      if (d < bestDist) {
        best = i
        bestDist = d
      }
    })
    setHover(bestDist < 48 ? best : null)
  }

  const active = hover == null ? null : PAIR[hover]

  return (
    <div className="chart">
      <div className="chart-head">
        <div>
          <div className="chart-kicker">Build time</div>
          <div className="chart-value">{active ? active[1].toLocaleString() : "2,562.259"}<span>ms</span></div>
        </div>
        <div className="legend">
          <span><i className="swatch pair" /> Pairwise</span>
          <span><i className="swatch grid" /> Grid build</span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label="Log-log chart. Pairwise milliseconds climb from 0.049 at 200 points to 2562 at 50000. Grid build stays under 2 milliseconds."
        onMouseMove={move}
        onMouseLeave={() => setHover(null)}
      >
        {yTicks.map((tick) => (
          <g key={tick}>
            <line x1={PAD.l} x2={W - PAD.r} y1={py(tick)} y2={py(tick)} className="gridline" />
            <text x={PAD.l - 8} y={py(tick) + 4} textAnchor="end" className="tick">
              {tick >= 1 ? tick.toLocaleString() : tick}
            </text>
          </g>
        ))}
        {xTicks.map((tick) => (
          <text key={tick} x={px(tick)} y={H - 12} textAnchor="middle" className="tick">
            {tick >= 1000 ? `${tick / 1000}k` : tick}
          </text>
        ))}
        <line x1={PAD.l} x2={W - PAD.r} y1={frameY} y2={frameY} className="frame" />
        <text x={W - PAD.r} y={frameY - 6} textAnchor="end" className="frame-label">16.7 ms</text>
        <motion.path d={gridArea} className="area" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} />
        <motion.path
          d={gridPath}
          className="series grid"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={pairPath}
          className="series pair"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
        />
        {PAIR.map(([n, ms], i) => (
          <circle key={n} cx={px(n)} cy={py(ms)} r={hover === i ? 5 : 3} className="dot pair" />
        ))}
        {active && (
          <line x1={px(active[0])} x2={px(active[0])} y1={PAD.t} y2={H - PAD.b} className="hover-line" />
        )}
      </svg>
    </div>
  )
}
