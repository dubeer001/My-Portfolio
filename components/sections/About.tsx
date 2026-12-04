import Image from "next/image"

const facts = [
  ["Name", "Dubeer ul Hassan"],
  ["Email", "dubeer009@gmail.com"],
  ["Location", "Satellite Town, Rawalpindi, Pakistan"],
  ["Availability", "Freelance Available"],
]

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div data-reveal className="relative aspect-[3/4] overflow-hidden rounded-3xl border">
          <div data-parallax className="absolute -inset-y-[8%] inset-x-0">
            <Image src="/images/about.jpg" alt="Dubeer ul Hassan standing in front of a brick building" fill
              className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
          </div>
        </div>
        <div>
          <p data-reveal className="label mb-4">01 / About</p>
          <h2 data-reveal className="display">I build the web, then teach it to do the busywork.</h2>
          <p data-reveal className="mt-6 text-muted-foreground sm:text-lg">
            I have a Bachelor&apos;s degree in Computer Science from SZABIST Islamabad (2025) and worked as a MERN Stack
            Developer at Diligent Technologies, Islamabad. I build responsive websites and full-stack web apps with
            React.js, Node.js, Express.js and MongoDB.
          </p>
          <p data-reveal className="mt-4 text-muted-foreground sm:text-lg">
            I also build AI automation workflows with n8n and locally run Ollama models, such as an email support agent and
            a chat-based inventory manager, to help small businesses save time.
          </p>
          <dl data-reveal className="mt-8 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-card p-5">
                <dt className="label">{k}</dt>
                <dd className="mt-2 break-words font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
