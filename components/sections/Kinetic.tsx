"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const rows = ["React · Node · Express · MongoDB ·", "n8n · Ollama · Automation · AI ·", "Design · Build · Ship · Repeat ·"]

// Huge words that slide in opposite directions as the page scrolls.
export default function Kinetic() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row, i) => {
        gsap.fromTo(row, { xPercent: i % 2 ? -35 : 0 }, {
          xPercent: i % 2 ? 0 : -35,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.5 },
        })
      })
    })
  }, { scope: root })

  return (
    <div ref={root} className="overflow-hidden border-t py-12" aria-hidden>
      {rows.map((r, i) => (
        <div key={r} data-row className={`w-max whitespace-nowrap text-[clamp(3rem,10vw,8rem)] font-semibold uppercase leading-none tracking-tighter ${i === 1 ? "text-primary" : "text-transparent [-webkit-text-stroke:1px_hsl(var(--muted-foreground))]"}`}
          style={{ fontFamily: "var(--font-display)" }}>
          {r} {r} {r}
        </div>
      ))}
    </div>
  )
}
