"use client"

import { useEffect, useRef } from "react"

// Original code-drawn "AI brain": a rotating sphere of connected nodes with
// signals travelling between them. It leans toward the mouse, pauses when off
// screen and draws one still frame for reduced motion.
export default function NeuralField({ className = "", points = 110 }: { className?: string; points?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const n = window.innerWidth < 768 ? Math.round(points * 0.6) : points

    // evenly spread points on a sphere, then link close neighbours
    const nodes = Array.from({ length: n }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / n
      const r = Math.sqrt(1 - y * y)
      const a = i * 2.39996
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
    const links: [number, number][] = []
    nodes.forEach((p, i) =>
      nodes.forEach((q, j) => {
        if (j > i && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 3.4 / Math.sqrt(n)) links.push([i, j])
      }),
    )

    let w = 0, h = 0, frame = 0, mx = 0, my = 0, visible = true
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const t = time / 1000
      const ry = t * 0.16 + mx * 0.6
      const rx = 0.35 + my * 0.4
      const radius = Math.min(w, h) * 0.52
      const color = ctx.createLinearGradient(0, 0, w, h)
      ;["#8b5cf6", "#ec4899", "#f97316"].forEach((c, i) => color.addColorStop(i / 2, c))
      const pos = nodes.map(([x, y, z]) => {
        const x1 = x * Math.cos(ry) + z * Math.sin(ry)
        const z1 = z * Math.cos(ry) - x * Math.sin(ry)
        const y1 = y * Math.cos(rx) - z1 * Math.sin(rx)
        const z2 = y * Math.sin(rx) + z1 * Math.cos(rx)
        const s = 1 / (1.6 - z2 * 0.45)
        return [w / 2 + x1 * radius * s * 1.45, h / 2 + y1 * radius * s * 1.45, (z2 + 1) / 2]
      })
      ctx.clearRect(0, 0, w, h)
      ctx.strokeStyle = ctx.fillStyle = color
      ctx.lineWidth = 1
      links.forEach(([i, j], k) => {
        const a = pos[i], b = pos[j]
        ctx.globalAlpha = 0.07 + a[2] * 0.28
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke()
        if (k % 9 === 0) {
          const f = (t * 0.6 + k * 0.137) % 1
          ctx.globalAlpha = 0.9 * a[2] + 0.1
          ctx.beginPath(); ctx.arc(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 2, 0, 7); ctx.fill()
        }
      })
      pos.forEach(([x, y, d]) => {
        ctx.globalAlpha = 0.2 + d * 0.8
        ctx.beginPath(); ctx.arc(x, y, 1 + d * 2.2, 0, 7); ctx.fill()
      })
      ctx.globalAlpha = 1
    }

    const loop = (time: number) => {
      if (visible) draw(time)
      frame = requestAnimationFrame(loop)
    }
    const move = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5
      my = e.clientY / window.innerHeight - 0.5
    }
    const ro = new ResizeObserver(() => { resize(); if (still) draw(0) })
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    ro.observe(canvas)
    io.observe(canvas)
    resize()
    if (still) draw(0)
    else {
      window.addEventListener("pointermove", move, { passive: true })
      frame = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
      ro.disconnect()
      io.disconnect()
    }
  }, [points])

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden />
}
