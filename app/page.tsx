import Hero from "@/components/sections/Hero"
import Reel from "@/components/sections/Reel"
import Kinetic from "@/components/sections/Kinetic"
import AutomationStory from "@/components/sections/AutomationStory"
import About from "@/components/sections/About"
import Education from "@/components/sections/Education"
import Skills from "@/components/sections/Skills"
import Projects from "@/components/sections/Projects"
import Services from "@/components/sections/Services"
import Contact from "@/components/sections/Contact"
import Faq from "@/components/sections/Faq"
import Footer from "@/components/sections/Footer"

export default function Home() {
  return (
    <main>
      <Hero />
      <Reel />
      <About />
      <Kinetic />
      <Education />
      <Skills />
      <AutomationStory />
      <Projects />
      <Services />
      <Faq />
      <Contact />
      <Footer />
    </main>
  )
}
