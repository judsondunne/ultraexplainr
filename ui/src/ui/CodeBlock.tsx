import { useState } from "react"
import { Glass } from "./Glass"

export function CodeBlock({ code }: { code: string }) {
  const [label, setLabel] = useState("Copy")

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setLabel("Copied")
    } catch {
      setLabel("Copy failed")
    }
    window.setTimeout(() => setLabel("Copy"), 1200)
  }

  return (
    <div className="code-wrap">
      <Glass radius={16} padding="16px 18px 16px 18px">
        <pre>
          <code>{code}</code>
        </pre>
      </Glass>
      <button type="button" className="copy" onClick={copy} aria-label={label}>
        <CopyIcon />
        <span>{label}</span>
      </button>
    </div>
  )
}

function CopyIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true">
      <rect x="5" y="3" width="8" height="9" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <rect x="2" y="1" width="8" height="9" rx="1.6" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}
