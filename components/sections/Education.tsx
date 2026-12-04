const journey = [
  { when: "Feb – Apr 2025", title: "MERN Stack Developer", place: "Diligent Technologies, Islamabad", text: "Worked with the MERN stack as a developer." },
  { when: "2021 – 2025", title: "Bachelor of Science in Computer Science", place: "SZABIST Islamabad",
    text: "Completed a Bachelor's degree in Computer Science with a focus on web development. Final year project: an AI Video Creation System through Chat Interaction." },
  { when: "2018 – 2021", title: "High School Diploma", place: "Spring Field College", text: "Completed high school education with a focus on computer science and mathematics." },
]

export default function Education() {
  return (
    <section id="education" className="border-t py-24">
      <div className="wrap grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="self-start lg:sticky lg:top-28">
          <p data-reveal className="label mb-4">02 / Journey</p>
          <h2 data-reveal className="display">Experience &amp; education</h2>
        </div>
        <ol className="relative space-y-12 pl-8">
          <span data-line className="absolute bottom-0 left-0 top-2 w-px bg-primary" aria-hidden />
          {journey.map((j) => (
            <li key={j.title} data-reveal className="relative">
              <span className="absolute -left-[37px] top-1 h-2.5 w-2.5 rotate-45 bg-primary" aria-hidden />
              <p className="label">{j.when}</p>
              <h3 className="mt-2 text-2xl font-semibold">{j.title}</h3>
              <p className="mt-1 text-primary">{j.place}</p>
              <p className="mt-3 text-muted-foreground">{j.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
