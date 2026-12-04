"use client"

import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

// All page motion lives here. Content is fully visible without JavaScript
// and when the visitor asks for reduced motion.
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-word]", { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.09, delay: 1.7 })
      gsap.from("[data-hero]", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1, delay: 1.9 })

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } })
      })

      // video frame grows into place; project previews wipe open
      gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) => {
        gsap.fromTo(el, { scale: 0.78, rotateX: 18, transformPerspective: 1000 },
          { scale: 1, rotateX: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 30%", scrub: 0.4 } })
      })
      gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
        gsap.from(el, { clipPath: "inset(0 100% 0 0 round 24px)", scale: 0.92, duration: 1.1, ease: "power4.inOut",
          scrollTrigger: { trigger: el, start: "top 85%", once: true } })
      })
      gsap.to("#home .wrap", { yPercent: -12, opacity: 0.3, ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } })

      gsap.from("[data-line]", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: { trigger: "[data-line]", start: "top 75%", end: "bottom 60%", scrub: true },
      })

      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } })
    })
  })
  return null
}
