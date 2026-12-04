"use client"

import { useEffect, useRef } from "react"

export default function Reel() {
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = video.current
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section id="reel" className="border-t py-24">
      <div className="wrap">
        <p data-reveal className="label mb-4">Showreel</p>
        <h2 data-reveal className="display">A quick look at my work</h2>
        <div data-zoom className="mt-10 overflow-hidden rounded-3xl border">
          <video ref={video} className="aspect-video w-full" muted loop playsInline controls preload="none" poster="/videos/reel-poster.jpg"
            aria-label="Short silent animation about web apps and AI automation">
            <source src="/videos/reel.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  )
}
