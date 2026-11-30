import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import LiquidGlass from "liquid-glass-react"

type Props = {
  children: ReactNode
  height?: number | string
  radius?: number
  padding?: string
  className?: string
  onClick?: () => void
  pressed?: boolean
}

/**
 * liquid-glass-react centers itself with translate(-50%, -50%).
 * The slot reserves height, and the glass is pinned to the slot's center
 * so it sits in normal layout instead of floating at 50% of the page.
 */
export function Glass({
  children,
  height,
  radius = 22,
  padding = "18px 20px",
  className = "",
  onClick,
  pressed = false,
}: Props) {
  const probe = useRef<HTMLDivElement>(null)
  const [measured, setMeasured] = useState<number | null>(null)

  useLayoutEffect(() => {
    if (height != null) return
    const node = probe.current
    if (!node) return
    const apply = () => setMeasured(node.offsetHeight)
    apply()
    const observer = new ResizeObserver(apply)
    observer.observe(node)
    return () => observer.disconnect()
  }, [height, children])

  const resolved = height ?? measured ?? undefined

  return (
    <div className={`glass-slot ${pressed ? "is-pressed" : ""} ${className}`} style={{ height: resolved }}>
      {height == null && (
        <div ref={probe} className="glass-probe" style={{ padding }} aria-hidden>
          {children}
        </div>
      )}
      <LiquidGlass
        overLight
        cornerRadius={radius}
        padding={padding}
        displacementScale={64}
        blurAmount={0.11}
        saturation={160}
        aberrationIntensity={1.1}
        elasticity={onClick ? 0.18 : 0.05}
        onClick={onClick}
        className="flow-glass"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100%",
          height: resolved,
        }}
      >
        {children}
      </LiquidGlass>
    </div>
  )
}
