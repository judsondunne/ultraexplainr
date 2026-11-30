import { useEffect, useRef, useState } from "react"
import { Glass } from "../ui/Glass"

function mulberry(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function PileView() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [n, setN] = useState(12)
  const comparisons = (n * (n - 1)) / 2

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const width = canvas.width
    const height = canvas.height
    ctx.clearRect(0, 0, width, height)
    const rand = mulberry(3)
    const pts: [number, number][] = []
    for (let i = 0; i < n; i++) pts.push([36 + rand() * (width - 72), 28 + rand() * (height - 56)])
    ctx.strokeStyle = "#1d1d1f"
    ctx.globalAlpha = Math.max(0.08, 0.45 - n / 90)
    ctx.beginPath()
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        ctx.moveTo(pts[i][0], pts[i][1])
        ctx.lineTo(pts[j][0], pts[j][1])
      }
    }
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.fillStyle = "#1d1d1f"
    for (const point of pts) {
      ctx.beginPath()
      ctx.arc(point[0], point[1], 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }, [n])

  return (
    <figure>
      <div className="tools">
        <label className="zoom">
          Points
          <input type="range" min={6} max={48} step={1} value={n} onChange={(event) => setN(Number(event.target.value))} />
        </label>
        <span className="readout">{comparisons.toLocaleString()} comparisons</span>
      </div>
      <Glass height={340} radius={28} padding="12px">
        <canvas ref={canvasRef} width={720} height={300} aria-label="Lines between every pair of a small point set" />
      </Glass>
      <figcaption>
        Each line is one comparison. The count is n(n−1)/2, drawn from the slider, not estimated.
      </figcaption>
    </figure>
  )
}
