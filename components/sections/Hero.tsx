import Image from "next/image"
import NeuralField from "@/components/motion/NeuralField"
import { ArrowDownRight, Send } from "lucide-react"

const stack = ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "n8n", "Ollama", "Tailwind CSS"]

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="glow pointer-events-none absolute -right-40 top-10 h-[44rem] w-[44rem]" aria-hidden />

      <NeuralField points={170} className="absolute -right-[20%] top-6 h-[95%] w-full opacity-40 lg:-right-[7%] lg:w-[62%] lg:opacity-100" />

      <div className="wrap relative grid flex-1 items-center gap-6 py-4 lg:gap-12 lg:py-8 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p data-hero className="label mb-3 lg:mb-6">Computer Science graduate · Pakistan</p>
          <h1 className="text-[clamp(3.2rem,11vw,7.5rem)] font-semibold leading-[0.95] tracking-tighter">
            {["Dubeer", "ul Hassan"].map((word, i) => (
              <span key={word} className="block overflow-hidden pb-2">
                <span data-hero-word className={`block ${i ? "text-grad" : ""}`}>{word}</span>
              </span>
            ))}
          </h1>
          <h2 data-hero className="mt-4 text-xl font-medium sm:text-2xl">MERN Stack &amp; React.js Developer</h2>
          <p data-hero className="mt-4 max-w-xl text-muted-foreground sm:text-lg">
            I build fast, responsive websites and full-stack web apps with React.js, Node.js, Express.js and MongoDB, and I
            automate business tasks with AI tools like n8n and Ollama.
          </p>
          <div data-hero className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-solid">View my work <ArrowDownRight size={18} /></a>
            <a href="#contact" className="btn-line">Hire me <Send size={16} /></a>
          </div>
        </div>

        <div data-hero className="relative order-first mx-auto w-40 lg:order-none lg:w-full lg:max-w-[20rem]">
          <div className="overflow-hidden rounded-full border bg-card p-1.5 shadow-xl lg:rounded-t-full lg:rounded-b-3xl lg:p-2 lg:shadow-none">
            <Image src="/images/profile.jpg" alt="Dubeer ul Hassan" width={640} height={640} priority
              className="aspect-square w-full rounded-full object-cover object-top lg:aspect-[4/5] lg:rounded-t-full lg:rounded-b-2xl lg:object-center" />
          </div>
          {/* the "automation pipeline" motif: input -> agent -> output */}
          <div className="absolute -bottom-6 left-1/2 hidden sm:block w-[19rem] max-w-full -translate-x-1/2 rounded-2xl border bg-card/90 p-3 shadow-2xl backdrop-blur">
            <svg viewBox="0 0 280 44" className="w-full" role="img" aria-label="Automation flow: input, AI agent, output">
              <path d="M62 22H112M170 22H218" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" className="flow" />
              {[["Email", 2], ["AI agent", 112], ["Reply", 218]].map(([t, x]) => (
                <g key={t as string}>
                  <rect x={x as number} y="6" width="60" height="32" rx="10" fill="hsl(var(--muted))" stroke="hsl(var(--border))" />
                  <text x={(x as number) + 30} y="26" textAnchor="middle" fontSize="11" fill="hsl(var(--foreground))">{t}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      <div className="relative mt-10 overflow-hidden border-y py-4" aria-hidden>
        <div className="marquee flex w-max">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="label flex items-center whitespace-nowrap px-6">
              <span className="mr-12 inline-block h-1.5 w-1.5 rotate-45 bg-primary" />{s}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
