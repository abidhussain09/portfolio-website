"use client"

import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Projects from "@/components/sections/Projects"
import Achievements from "@/components/sections/Achievements"
import Skills from "@/components/sections/Skills"
import Contact from "@/components/sections/Contact"
import Footer from "@/components/sections/Footer"

export default function FresherPortfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Achievements />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}