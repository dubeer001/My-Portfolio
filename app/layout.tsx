import type React from "react"
import "@/app/globals.css"
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import { siteUrl, faqs } from "@/lib/site"
import AiBackdrop from "@/components/motion/AiBackdrop"
import Header from "@/components/layout/Header"
import Motion from "@/components/motion/Motion"
import SmoothScroll from "@/components/motion/SmoothScroll"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" })

const title = "Dubeer ul Hassan | MERN Stack & React.js Developer"
const description =
  "Dubeer ul Hassan is a MERN stack and React.js developer from Pakistan building responsive websites, full-stack web apps and AI automations with n8n and Ollama."

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Dubeer ul Hassan", url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title, description, siteName: "Dubeer ul Hassan", images: [{ url: "/images/portfolio.jpg", width: 960, height: 600, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/portfolio.jpg"] },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Dubeer ul Hassan",
      url: siteUrl,
      image: `${siteUrl}/images/profile.jpg`,
      jobTitle: "MERN Stack & React.js Developer",
      alumniOf: { "@type": "CollegeOrUniversity", name: "SZABIST Islamabad" },
      knowsAbout: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "n8n", "Ollama"],
      sameAs: ["https://github.com/dubeer001", "https://www.linkedin.com/in/dubeer-ul-hassan-55887a226/"],
    },
    { "@type": "ProfilePage", url: siteUrl, name: title, mainEntity: { "@id": `${siteUrl}/#person` } },
    { "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${display.variable} ${mono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="intro fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-background" aria-hidden>
            <p className="intro-name text-3xl font-semibold sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
              Dubeer<span className="text-primary">.</span>
            </p>
            <div className="h-px w-48 bg-border"><div className="intro-bar bg-grad h-full" /></div>
            <p className="label">Web · AI · Automation</p>
          </div>
          <AiBackdrop />
          <Header />
          {children}
          <Motion />
          <SmoothScroll />
        </ThemeProvider>
      </body>
    </html>
  )
}
