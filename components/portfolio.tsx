"use client"

import { useState } from "react"
import { SiPython } from "react-icons/si"
import { StudioAbout } from "./sections/about/studio"
import { ProjectsSection } from "./sections/projects-section"
import { HobbiesSection } from "./sections/hobbies/hobbies-section"
import { ContactSection } from "./sections/contact-section"

const sections = ["about", "projects", "hobbies", "contact"] as const
type SectionId = (typeof sections)[number]

export function Portfolio() {
  const [section, setSection] = useState<SectionId>("about")

  function navigate(next: SectionId) {
    setSection(next)
    window.scrollTo(0, 0)
  }

  return (
    <div className="portfolio">
      <header className="topbar">
        <div className="portfolio-width">
          <button className="brand" onClick={() => navigate("about")} aria-label="dotcchix home">
            <SiPython size={30} />
            <span>dotcchix<span className="text-primary">.py</span></span>
          </button>
          <nav aria-label="Portfolio">
            {sections.map(id => (
              <button
                key={id}
                aria-current={section === id ? "page" : undefined}
                onClick={() => navigate(id)}
              >
                {id}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main className="portfolio-width">
        {section === "about" && <StudioAbout navigate={navigate} />}
        {section === "projects" && <ProjectsSection />}
        {section === "hobbies" && <HobbiesSection />}
        {section === "contact" && <ContactSection />}
      </main>
      <footer className="portfolio-width flex flex-wrap justify-between gap-2 border-t py-6 font-mono text-xs text-muted-foreground">
        <span>© 2026 dotcchix</span>
        <span># built with Claude Opus 4.6</span>
      </footer>
    </div>
  )
}
