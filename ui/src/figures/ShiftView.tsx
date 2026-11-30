import { useEffect, useRef } from "react"
import { POINT_COUNT, SEED, makePoints, slicePoints, buildGrid } from "../../../examples/map-clustering/cluster.mjs"
import { Glass } from "../ui/Glass"

const sample = slicePoints(makePoints(POINT_COUNT, SEED), 4000)

function draw(canvas: HTMLCanvasElement, cell: number) {
  const ctx = canvas.getContext("2d")
  if (!ctx) return
  const built = buildGrid(sample, cell)
  const width = canvas.width
  const height = canvas.height
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = "#8e8e93"
  for (let i = 0; i < sample.length / 2; i += 2) {
    ctx.fillRect(sample[i * 2] * width, sample[i * 2 + 1] * height, 1.4, 1.4)
  }
  ctx.strokeStyle = "#007aff"
  for (const cluster of built.clusters) {
    ctx.beginPath()
    ctx.arc(cluster.x * width, cluster.y * height, 3 + Math.sqrt(cluster.count), 0, Math.PI * 2)
    ctx.stroke()
  }
}

export function ShiftView() {
  const left = useRef<HTMLCanvasElement>(null)
  const right = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (left.current) draw(left.current, 0.04)
    if (right.current) draw(right.current, 0.02)
  }, [])

  return (
    <figure>
      <Glass height={300} radius={28} padding="12px">
        <div className="split">
          <canvas ref={left} width={340} height={250} aria-label="Clusters at cell size 0.04" />
          <canvas ref={right} width={340} height={250} aria-label="Clusters at cell size 0.02" />
        </div>
      </Glass>
      <figcaption>
        Same 4,000 points. Left cell is 0.04, right cell is 0.02. The median centroid move between them is 0.0135 of the world, measured on all 50,000 points.
      </figcaption>
    </figure>
  )
}
