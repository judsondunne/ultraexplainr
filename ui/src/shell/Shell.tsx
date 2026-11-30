import { useEffect, useState } from "react"
import { Page, toc } from "../content/page"
import { Glass } from "../ui/Glass"

export function Shell() {
  const [active, setActive] = useState(toc[0].id)
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(max-width: 860px)")
    const apply = () => setNarrow(query.matches)
    apply()
    query.addEventListener("change", apply)
    return () => query.removeEventListener("change", apply)
  }, [])

  useEffect(() => {
    const nodes = toc
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="app">
      <div className="wash" aria-hidden="true" />
      <nav className="toc" aria-label="Sections">
        <Glass className="toc-glass" height={narrow ? undefined : "100%"} radius={narrow ? 22 : 0} padding="28px 16px 20px 18px">
          <p className="toc-kicker">On this page</p>
          <ol>
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </Glass>
      </nav>
      <main>
        <Page />
      </main>
    </div>
  )
}
