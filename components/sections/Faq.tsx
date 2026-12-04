import { faqs } from "@/lib/site"

export default function Faq() {
  return (
    <section id="faq" className="border-t py-24">
      <div className="wrap">
        <p data-reveal className="label mb-4">Quick answers</p>
        <h2 data-reveal className="display">Common questions</h2>
        <div className="mt-10 border-t">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                {q}
                <span className="text-2xl text-primary transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
