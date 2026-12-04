import { Code, Database, Server, Globe, Bot, GitBranch } from "lucide-react"

const groups = [
  { title: "Frontend Development", Icon: Code, span: "lg:col-span-3", skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS"] },
  { title: "AI & Automation", Icon: Bot, span: "lg:col-span-3", skills: ["n8n Workflows", "Ollama (Local LLMs)", "Gmail API", "Airtable API"] },
  { title: "Backend Development", Icon: Server, span: "lg:col-span-2", skills: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"] },
  { title: "Database", Icon: Database, span: "lg:col-span-2", skills: ["MongoDB", "Airtable"] },
  { title: "Web Technologies", Icon: Globe, span: "lg:col-span-2", skills: ["Responsive Design", "Mobile-First Layouts", "Basic SEO", "Web3Forms"] },
  { title: "Tools & Deployment", Icon: GitBranch, span: "lg:col-span-6", skills: ["Git", "GitHub", "Vercel", "Photoshop", "Illustrator"] },
]

export default function Skills() {
  return (
    <section id="skills" className="border-t py-24">
      <div className="wrap">
        <p data-reveal className="label mb-4">03 / Skills</p>
        <h2 data-reveal className="display max-w-2xl">The stack I work with</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {groups.map(({ title, Icon, span, skills }) => (
            <div key={title} data-reveal className={span}>
              <div className="group h-full rounded-3xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary">
                <Icon className="mb-6 text-primary transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
                <h3 className="mb-4 text-xl font-semibold">{title}</h3>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((s) => <li key={s} className="pill">{s}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
