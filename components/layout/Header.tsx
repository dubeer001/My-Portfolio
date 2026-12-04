"use client"

import { useState, useEffect } from "react"
import { ModeToggle } from "@/components/mode-toggle"
import { Menu, X } from "lucide-react"

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Journey", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${isScrolled || isMenuOpen ? "border-b bg-background/85 backdrop-blur-md" : ""}`}>
      <div data-progress className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-grad" />
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#home" className="text-lg font-semibold" style={{ fontFamily: "var(--font-display)" }}>
          dubeer<span className="text-primary">.</span>
        </a>
        <div className="flex items-center gap-2 md:gap-7">
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            {navLinks.map((l) => (
              <a key={l.name} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                {l.name}
              </a>
            ))}
          </nav>
          <ModeToggle />
          <button className="p-2 md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <nav className="wrap flex flex-col pb-4 md:hidden" aria-label="Mobile">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setIsMenuOpen(false)} className="border-t py-3 text-lg">
              {l.name}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
