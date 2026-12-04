"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const steps = [
  ["Email arrives", "n8n notices a new Gmail message."],
  ["AI reads it", "A local Ollama model sorts the message."],
  ["Reply is drafted", "The model writes an answer."],
  ["Sent", "The reply goes out in the same thread."],
]
const nodes = [
  { x: 70, label: "Gmail" },
  { x: 250, label: "Ollama" },
  { x: 430, label: "Draft" },
  { x: 610, label: "Sent" },
]

export default function AutomationStory() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.4 },
      })
      gsap.set("[data-node]", { opacity: 0.25, scale: 0.85, transformOrigin: "50% 50%" })
      gsap.set("[data-step]", { opacity: 0.25 })
      gsap.set("[data-typed]", { scaleX: 0, transformOrigin: "left" })
      gsap.set("[data-check]", { strokeDasharray: 60, strokeDashoffset: 60 })
      gsap.set("[data-wire]", { strokeDasharray: 540, strokeDashoffset: 540 })
      nodes.forEach((n, i) => {
        if (i) {
          tl.to("[data-packet]", { x: n.x - nodes[0].x, duration: 1 })
            .to("[data-wire]", { strokeDashoffset: 540 - i * 180, duration: 1 }, "<")
        }
        tl.to(`[data-node="${i}"]`, { opacity: 1, scale: 1, duration: 0.4 })
          .to(`[data-step="${i}"]`, { opacity: 1, duration: 0.4 }, "<")
        if (i === 2) tl.to("[data-typed]", { scaleX: 1, duration: 0.5, stagger: 0.25 })
        if (i === 3) tl.to("[data-check]", { strokeDashoffset: 0, duration: 0.6 })
      })
      tl.to({}, { duration: 0.6 })
    })
  }, { scope: root })

  return (
    <section ref={root} id="automation" className="relative border-t motion-safe:h-[320vh]">
      <div className="flex flex-col justify-center overflow-hidden py-20 motion-safe:sticky motion-safe:top-0 motion-safe:h-[100svh]">
        <div className="wrap">
          <p className="label mb-4">Automation in motion</p>
          <h2 className="display">Scroll to run the workflow</h2>
          <svg viewBox="0 0 680 220" className="mt-8 w-full" role="img" aria-label="Email moves from Gmail to Ollama, becomes a draft and is sent">
            <path d="M70 90H610" stroke="hsl(var(--border))" strokeWidth="3" />
            <path data-wire d="M70 90H610" stroke="hsl(var(--primary))" strokeWidth="3" />
            {nodes.map((n, i) => (
              <g key={n.label} data-node={i}>
                <circle cx={n.x} cy="90" r="46" fill="hsl(var(--card))" stroke="hsl(var(--primary))" strokeWidth="2" />
                <text x={n.x} y="170" textAnchor="middle" fontSize="18" fill="hsl(var(--foreground))">{n.label}</text>
              </g>
            ))}
            <g stroke="hsl(var(--foreground))" strokeWidth="3" fill="none" strokeLinecap="round">
              {[0, 1, 2].map((l) => <path key={l} data-typed d={`M410 ${78 + l * 12}h${l === 2 ? 26 : 40}`} />)}
              <path data-check d="M592 90l12 13 24-27" stroke="hsl(var(--primary))" strokeWidth="6" />
            </g>
            <g data-packet>
              <rect x="50" y="22" width="40" height="28" rx="5" fill="hsl(var(--primary))" />
              <path d="M52 25l18 13 18-13" stroke="hsl(var(--primary-foreground))" strokeWidth="2.5" fill="none" />
            </g>
          </svg>
          <ol className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} data-step={i} className="rounded-2xl border bg-card p-4">
                <span className="label">Step {i + 1}</span>
                <h3 className="mt-1 text-lg font-semibold">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
