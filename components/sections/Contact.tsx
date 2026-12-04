"use client"

import { useState } from "react"
import NeuralField from "@/components/motion/NeuralField"
import { Send, Loader2, CheckCircle } from "lucide-react"

const contactInfo = [
  ["Email", "dubeer009@gmail.com", "mailto:dubeer009@gmail.com"],
  ["Phone", "0311-1585261", "tel:03111585261"],
  ["Location", "Satellite Town, Rawalpindi, Pakistan", "https://maps.google.com/?q=Satellite+Town,+Rawalpindi,+Pakistan"],
  ["GitHub", "github.com/dubeer001", "https://github.com/dubeer001"],
  ["LinkedIn", "Dubeer ul Hassan", "https://www.linkedin.com/in/dubeer-ul-hassan-55887a226/"],
]

const field = "w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition-colors focus:border-primary"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      // Messages are delivered to my email through Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "1b92b0d0-46be-49e4-80d3-2ecabd489ed5",
          from_name: "Portfolio Website",
          ...formData,
        }),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error("Failed to submit form")

      setIsSubmitted(true)
      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })

      // Reset submission status after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
      }, 3000)
    } catch (error) {
      setError("Failed to send message. Please try again or email me directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t py-24">
      <div className="glow pointer-events-none absolute -bottom-72 -left-40 h-[42rem] w-[42rem]" aria-hidden />
      <NeuralField points={80} className="absolute -right-24 -top-16 h-[30rem] w-[30rem] opacity-50 sm:h-[38rem] sm:w-[38rem]" />
      <div className="wrap relative">
        <p data-reveal className="label mb-4">06 / Contact</p>
        <h2 data-reveal className="text-[clamp(2.8rem,9vw,6rem)] font-semibold leading-[0.95] tracking-tighter">
          Let&apos;s build <span className="text-primary">something.</span>
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <ul data-reveal className="border-t">
            {contactInfo.map(([title, value, link]) => (
              <li key={title}>
                <a href={link} {...(link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group block border-b py-4">
                  <span className="label">{title}</span>
                  <span className="mt-1 block break-words text-lg transition-colors group-hover:text-primary">{value}</span>
                </a>
              </li>
            ))}
          </ul>

          <form data-reveal onSubmit={handleSubmit} className="space-y-5 rounded-3xl border bg-card p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">Your name
                <input className={`${field} mt-2`} name="name" value={formData.name} onChange={handleChange} placeholder="Your full name" required />
              </label>
              <label className="block text-sm font-medium">Your email
                <input className={`${field} mt-2`} type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
              </label>
            </div>
            <label className="block text-sm font-medium">Subject
              <input className={`${field} mt-2`} name="subject" value={formData.subject} onChange={handleChange} placeholder="Project inquiry" required />
            </label>
            <label className="block text-sm font-medium">Message
              <textarea className={`${field} mt-2`} name="message" rows={6} value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." required />
            </label>
            <button type="submit" className="btn-solid w-full disabled:opacity-60 sm:w-auto" disabled={isSubmitting || isSubmitted}>
              {isSubmitting ? (<><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>)
                : isSubmitted ? (<><CheckCircle className="h-4 w-4" /> Sent successfully</>)
                : (<><Send className="h-4 w-4" /> Send message</>)}
            </button>
            <p role="status" className="text-sm text-destructive">{error}</p>
          </form>
        </div>
      </div>
    </section>
  )
}
