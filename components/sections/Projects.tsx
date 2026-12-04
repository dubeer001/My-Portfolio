"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Github } from "lucide-react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const projectsData = [
  {
    id: "1",
    title: "Edusity University Website",
    description:
      "A responsive university website with a sticky navbar, image gallery, testimonials slider, video section and a working contact form.",
    image: "/images/edusity.jpg",
    category: "frontend",
    technologies: ["React.js", "CSS3", "React Scroll", "Web3Forms"],
    githubUrl: "https://github.com/dubeer001/Edusity",
    liveUrl: "https://edusity-six-rust.vercel.app",
  },
  {
    id: "2",
    title: "Medical Billing Management Tool",
    description:
      "A full-stack billing app for clinics with role-based login, claims management, insurance tracking, invoices, document upload and a reports dashboard.",
    image: "/images/concept-billing.jpg",
    concept: true,
    category: "fullstack",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/dubeer001/medical-billing-",
    liveUrl: "",
  },
  {
    id: "3",
    title: "Personal Portfolio Website",
    description:
      "This website: a responsive portfolio with smooth animations and a dark mode, built to present my skills and projects.",
    image: "/images/portfolio.jpg",
    category: "frontend",
    technologies: ["Next.js", "React.js", "Tailwind CSS", "GSAP"],
    githubUrl: "https://github.com/dubeer001/My-Portfolio",
    liveUrl: "https://my-portfolio-chi-ten-57.vercel.app",
  },
  {
    id: "4",
    title: "NewsMonkey News App",
    description:
      "A React news app that loads the latest headlines by category from NewsAPI, with infinite scrolling and a top loading bar.",
    image: "/images/concept-news.jpg",
    concept: true,
    category: "frontend",
    technologies: ["React.js", "React Router", "NewsAPI", "Infinite Scroll"],
    githubUrl: "https://github.com/dubeer001/newsMonkey",
    liveUrl: "",
  },
  {
    id: "5",
    title: "AI Email Support Agent",
    description:
      "An n8n workflow that reads new Gmail messages, sorts them with a local AI model, drafts accurate replies and sends them in the same thread.",
    image: "/images/concept-email.jpg",
    concept: true,
    category: "automation",
    technologies: ["n8n", "Ollama", "Gmail API"],
    githubUrl: "",
    liveUrl: "",
  },
  {
    id: "6",
    title: "AI Inventory Manager",
    description:
      "Update stock with a chat or voice command like \"Update Brown Rice to 30 kg\". Ollama understands it, n8n handles the logic and Airtable saves it.",
    image: "/images/concept-inventory.jpg",
    concept: true,
    category: "automation",
    technologies: ["n8n", "Ollama", "Airtable"],
    githubUrl: "",
    liveUrl: "",
  },
]

const filters = [
  ["all", "All"],
  ["frontend", "Frontend"],
  ["fullstack", "Full Stack"],
  ["automation", "AI Automation"],
]

export default function Projects() {
  const [active, setActive] = useState("all")
  const shown = projectsData.filter((p) => active === "all" || p.category === active)

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [active])

  return (
    <section id="projects" className="border-t py-24">
      <div className="wrap">
        <p data-reveal className="label mb-4">04 / Projects</p>
        <h2 data-reveal className="display">Selected work</h2>
        <div data-reveal className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map(([key, label]) => (
            <button key={key} onClick={() => setActive(key)} aria-pressed={active === key}
              className={`rounded-full border px-4 py-2 text-sm transition-colors ${active === key ? "border-transparent bg-grad text-primary-foreground" : "hover:border-primary"}`}>
              {label}
            </button>
          ))}
        </div>

        <div className="mt-14 space-y-20">
          {shown.map((p, i) => (
            <article key={p.id} className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
              <div data-wipe className={`overflow-hidden rounded-3xl border bg-card lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="flex gap-1.5 border-b px-4 py-3" aria-hidden>
                  {[0, 1, 2].map((d) => <span key={d} className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />)}
                </div>
                <div className="relative aspect-[16/10] overflow-hidden">
                  {p.concept && <span className="absolute bottom-2 right-2 z-10 rounded-full bg-white/90 px-2 py-0.5 text-[10px] sm:bottom-3 sm:right-3 sm:px-3 sm:py-1 sm:text-xs text-slate-700 shadow">Concept preview · sample data</span>}
                  <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                    <Image src={p.image} alt={p.concept ? `Concept illustration of ${p.title} with sample data` : `Screenshot of ${p.title}`} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 58vw" />
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="label">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-4 text-muted-foreground">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.technologies.map((t) => <li key={t} className="pill">{t}</li>)}
                </ul>
                {(p.githubUrl || p.liveUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.liveUrl && <a className="btn-solid" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={16} /></a>}
                    {p.githubUrl && <a className="btn-line" href={p.githubUrl} target="_blank" rel="noopener noreferrer"><Github size={16} /> Code</a>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
