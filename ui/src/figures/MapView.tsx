import { useEffect, useMemo, useRef, useState } from "react"
import {
  POINT_COUNT,
  SEED,
  makePoints,
  clusterPairwise,
  buildGrid,
  queryGrid,
  type Cluster,
} from "../../../examples/map-clustering/cluster.mjs"
import { Glass } from "../ui/Glass"

const points = makePoints(POINT_COUNT, SEED)

export function MapView() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mode, setMode] = useState<"old" | "new">("new")
  const [zoom, setZoom] = useState(2)
  const [center, setCenter] = useState({ x: 0.5, y: 0.5 })
  const [readout, setReadout] = useState("…")
  const [frames, setFrames] = useState<number[]>([])
  const [stall, setStall] = useState("")
  const drag = useRef<{ x: number; y: number } | null>(null)

  const view = useMemo(() => {
    const span = 1 / 2 ** zoom
    return {
      x0: center.x - span / 2,
      y0: center.y - span / 2,
      x1: center.x + span / 2,
      y1: center.y + span / 2,
      span,
    }
  }, [center, zoom])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const width = canvas.width
    const height = canvas.height
    const radius = (36 / width) * view.span
    const t0 = performance.now()
    let clusters: Cluster[] = []
    let note = ""
    let comparisons = 0

    if (mode === "new") {
      const built = buildGrid(points, radius)
      clusters = queryGrid(built.clusters, view)
      note = `${POINT_COUNT.toLocaleString()} points, cell ${radius.toFixed(4)}`
    } else {
      const visible: number[] = []
      const n = points.length / 2
      for (let i = 0; i < n; i++) {
        const x = points[i * 2]
        const y = points[i * 2 + 1]
        if (x >= view.x0 && x < view.x1 && y >= view.y0 && y < view.y1) visible.push(x, y)
      }
      const count = visible.length / 2
      if (count > 1800) {
        note = `skipped pairwise, ${count.toLocaleString()} points in view`
      } else {
        const result = clusterPairwise(Float64Array.from(visible), radius, Infinity)
        clusters = result.clusters ?? []
        comparisons = result.comparisons
        note = `${count.toLocaleString()} points in view`
      }
    }
    const ms = performance.now() - t0

    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = "#8e8e93"
    const n = points.length / 2
    for (let i = 0; i < n; i += 3) {
      const x = points[i * 2]
      const y = points[i * 2 + 1]
      if (x < view.x0 || x >= view.x1 || y < view.y0 || y >= view.y1) continue
      const px = ((x - view.x0) / (view.x1 - view.x0)) * width
      const py = ((y - view.y0) / (view.y1 - view.y0)) * height
      ctx.fillRect(px, py, 1.5, 1.5)
    }
    ctx.strokeStyle = mode === "old" ? "#1d1d1f" : "#007aff"
    ctx.fillStyle = ctx.strokeStyle
    ctx.lineWidth = 1.25
    for (const cluster of clusters) {
      const px = ((cluster.x - view.x0) / (view.x1 - view.x0)) * width
      const py = ((cluster.y - view.y0) / (view.y1 - view.y0)) * height
      const r = 5 + Math.sqrt(cluster.count) * 1.3
      ctx.beginPath()
      ctx.arc(px, py, r, 0, Math.PI * 2)
      ctx.globalAlpha = 0.14
      ctx.fill()
      ctx.globalAlpha = 1
      ctx.stroke()
      if (cluster.count > 1) {
        ctx.font = "12px 'Geist Mono Variable', ui-monospace, monospace"
        ctx.fillText(String(cluster.count), px + r + 3, py)
      }
    }

    setReadout(
      `${ms.toFixed(2)} ms · ${clusters.length.toLocaleString()} clusters · ${note}` +
        (comparisons ? ` · ${comparisons.toLocaleString()} comparisons` : ""),
    )
    setFrames((current) => [...current, ms].slice(-24))
  }, [mode, view])

  function pointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    drag.current = { x: event.clientX, y: event.clientY }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function pointerUp() {
    drag.current = null
  }
  function pointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drag.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - drag.current.x
    const dy = event.clientY - drag.current.y
    drag.current = { x: event.clientX, y: event.clientY }
    setCenter((current) => ({
      x: current.x - (dx / rect.width) * view.span,
      y: current.y - (dy / rect.height) * view.span,
    }))
  }

  function runAll() {
    setStall("running…")
    window.setTimeout(() => {
      const result = clusterPairwise(points, 0.02, Infinity)
      const noun = result.clusterCount === 1 ? "cluster" : "clusters"
      setStall(
        `${result.ms.toFixed(1)} ms in this browser, ${result.clusterCount} ${noun}, ${result.comparisons.toLocaleString()} comparisons`,
      )
    }, 30)
  }

  const max = Math.max(16.7, ...frames, 1)
  const spark = frames
    .map((value, index) => {
      const x = (index / 23) * 240
      const y = 34 - (value / max) * 30
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(" ")

  return (
    <figure>
      <div className="tools">
        <button type="button" className={mode === "old" ? "seg on" : "seg"} onClick={() => setMode("old")}>
          Old pairs
        </button>
        <button type="button" className={mode === "new" ? "seg on" : "seg"} onClick={() => setMode("new")}>
          Grid
        </button>
        <label className="zoom">
          Zoom
          <input type="range" min={0} max={5} step={1} value={zoom} onChange={(event) => setZoom(Number(event.target.value))} />
        </label>
        <span className="readout">{readout}</span>
      </div>
      <Glass height={470} radius={28} padding="12px">
        <canvas
          ref={canvasRef}
          width={720}
          height={420}
          aria-label="Synthetic map. Drag to pan. No tiles."
          onPointerDown={pointerDown}
          onPointerUp={pointerUp}
          onPointerMove={pointerMove}
        />
        <svg className="spark" viewBox="0 0 240 36" width="240" height="36" aria-hidden="true">
          <line
            x1="0"
            x2="240"
            y1={34 - (16.7 / max) * 30}
            y2={34 - (16.7 / max) * 30}
            stroke="#d2d2d7"
            strokeDasharray="3 3"
          />
          <polyline fill="none" stroke={mode === "old" ? "#1d1d1f" : "#007aff"} strokeWidth="1.6" points={spark} />
        </svg>
      </Glass>
      <figcaption>
        Drag the map. Old mode runs pairwise on the points in view, and skips once that set is over 1,800, because the full 50,000-point pass took 2.56 seconds in Node. Grid mode rebuilds the bins for this zoom. The number is this browser, not the table.
      </figcaption>
      <div className="tools">
        <button type="button" className="text-btn" onClick={runAll}>
          Run all 50,000 pairs in this tab
        </button>
        <span className="readout">{stall}</span>
      </div>
    </figure>
  )
}
