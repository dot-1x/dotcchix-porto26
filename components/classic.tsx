"use client"

import { Sidebar } from "@/components/sidebar"
import type { PortfolioProps } from "./portfolio"
import { AboutSection } from "@/components/sections/about/about-section"
import { ScrollArea } from "@/components/ui/scroll-area"

const sectionTitles = {
  about: "about.me",
  hobbies: "hobbies.stuff",
  projects: "projects.py",
  contact: "contact.md",
}

export function Classic({ section, navigate, picker, children }: PortfolioProps) {
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {/* Sidebar */}
      <Sidebar
        activeSection={section}
        onSectionChange={navigate}
      />

      {/* Main Content */}
      <main className="relative flex-1 overflow-hidden">
        {/* Gradient background: transparent black to blue */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-[#0b1120]/90 to-[#306998]/20" />

        <ScrollArea key={section} className="relative h-full">
          <div className="mx-auto max-w-3xl px-3 py-5 sm:px-6 sm:py-8">
            {/* Breadcrumb */}
            <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="text-primary">~</span>
              <span>/</span>
              <span className="text-secondary">
                {sectionTitles[section]}
              </span>
              <div className="ml-auto">{picker}</div>
            </div>

            {/* Section Content */}
            {children ?? <AboutSection />}

            {/* Footer */}
            <div className="mt-12 border-t border-border/30 pt-4">
              <p className="text-center font-mono text-[10px] text-muted-foreground">
                &copy; 2026 dotcchix &mdash; Vibe Coded with Claude Opus 4.6 |{" "}
                <span className="text-primary">Py</span>
                <span className="text-secondary">thon</span> themed
              </p>
            </div>
          </div>
        </ScrollArea>
      </main>
    </div>
  )
}
