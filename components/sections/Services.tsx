const services = [
  {
    title: "Web Development",
    description: "Custom websites built with the latest technologies to provide a seamless user experience.",
  },
  {
    title: "Frontend Development",
    description: "Responsive and interactive user interfaces built with React, Next.js, and modern CSS frameworks.",
  },
  {
    title: "Backend Development",
    description: "Robust server-side applications with Node.js, Express, and MongoDB for efficient data management.",
  },
  {
    title: "AI Automation",
    description: "n8n workflows with local AI (Ollama) for email replies, inventory updates and other repetitive tasks.",
  },
  {
    title: "UI/UX Design",
    description: "User-centered design solutions that enhance usability and create engaging digital experiences.",
  },
  {
    title: "Bug Fixing",
    description: "Identification and resolution of issues in existing web applications to improve performance.",
  },
  {
    title: "Responsive Design",
    description: "Websites that look and function perfectly on all devices, from desktops to smartphones.",
  },
  {
    title: "Website Redesign",
    description: "Modernization of outdated websites with fresh designs and improved functionality.",
  },
]

export default function Services() {
  return (
    <section id="services" className="border-t py-24">
      <div className="wrap">
        <p data-reveal className="label mb-4">05 / Services</p>
        <h2 data-reveal className="display">What I offer</h2>
        <ul className="mt-12 border-t">
          {services.map((s, i) => (
            <li key={s.title} data-reveal>
              <a href="#contact" className="group grid gap-2 border-b py-6 transition-all duration-300 hover:bg-card hover:px-4 sm:grid-cols-[4rem_1fr_1.4fr_auto] sm:items-center sm:gap-6">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-2xl font-semibold group-hover:text-primary">{s.title}</h3>
                <p className="text-muted-foreground">{s.description}</p>
                <span className="hidden text-2xl text-primary opacity-0 transition-opacity group-hover:opacity-100 sm:block" aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
