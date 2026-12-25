"use client"

import { useState, type ReactNode } from "react"
import { Check, ChevronDown, Palette, Terminal } from "lucide-react"
import { SiJupyter, SiPython } from "react-icons/si"
import { DropdownMenu } from "radix-ui"
import { type SectionId } from "./sidebar"
import { Classic } from "./classic"
import { StudioAbout } from "./sections/about/studio"
import { Notebook, Repl } from "./python-views"
import { ProjectsSection } from "./sections/projects-section"
import { HobbiesSection } from "./sections/hobbies/hobbies-section"
import { ContactSection } from "./sections/contact-section"

const themes = [
  { id: "studio", name: "PyStudio", hint: "Pixel art · dark", icon: SiPython, color: "#c4a2ff" },
  { id: "notebook", name: "Notebook", hint: "Jupyter · light", icon: SiJupyter, color: "#ff9849" },
  { id: "repl", name: "REPL", hint: "Interactive shell", icon: Terminal, color: "#70ebaf" },
  { id: "classic", name: "Classic", hint: "Original · blue & gold", icon: SiPython, color: "#ffd43b" },
]

const content = {
  about: null,
  projects: <ProjectsSection />,
  hobbies: <HobbiesSection />,
  contact: <ContactSection />,
}

export type PortfolioProps = {
  section: SectionId
  navigate: (section: SectionId) => void
  picker: ReactNode
  children: ReactNode
}

function ThemePicker({ theme, select }: {
  theme: typeof themes[number]
  select: (theme: typeof themes[number]) => void
}) {
  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger
        id="portfolio-theme"
        className="theme-trigger"
        aria-label={`Change theme, current theme ${theme.name}`}
      >
        <Palette size={17} /> {theme.name} <ChevronDown size={15} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          aria-labelledby="portfolio-theme"
          align="end"
          sideOffset={10}
          collisionPadding={12}
          className="theme-menu"
        >
          <DropdownMenu.Label className="px-3 py-2 font-mono text-xs text-zinc-400">
            Choose a theme
          </DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={theme.id} onValueChange={id => select(themes.find(t => t.id === id)!)}>
            {themes.map(({ id, name, icon: Icon, color, hint }) => (
              <DropdownMenu.RadioItem key={id} value={id} className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 outline-none data-highlighted:bg-white/10">
                <Icon size={21} color={color} />
                <span className="flex-1 text-sm font-medium">
                  {name}
                  <span className="block text-xs font-normal text-zinc-400">{hint}</span>
                </span>
                <DropdownMenu.ItemIndicator><Check size={16} /></DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

export function Portfolio({ initialTheme }: { initialTheme?: string }) {
  const [theme, setTheme] = useState(() => themes.find(t => t.id === initialTheme) ?? themes[0])
  const [section, setSection] = useState<SectionId>("about")

  function navigate(next: SectionId) {
    setSection(next)
    window.scrollTo(0, 0)
  }

  const picker = (
    <ThemePicker theme={theme} select={next => {
      setTheme(next)
      document.cookie = `portfolio-theme=${next.id}; Path=/; Max-Age=31536000; SameSite=Lax`
      window.scrollTo(0, 0)
    }} />
  )

  const props = { section, navigate, picker, children: content[section] }
  if (theme.id === "classic") return <Classic {...props} />

  const Icon = theme.icon
  return (
    <div className={`portfolio ${theme.id}`}>
      <header className="topbar">
        <div className="portfolio-width">
          <button className="brand" onClick={() => navigate("about")} aria-label="dotcchix home">
            <Icon size={30} />
            <span>dotcchix<span className="text-primary">{theme.id === "notebook" ? ".ipynb" : ".py"}</span></span>
          </button>
          <nav aria-label="Portfolio">
            {Object.keys(content).map(id => (
              <button key={id} aria-current={section === id ? "page" : undefined}
                onClick={() => navigate(id as SectionId)}>
                {theme.id === "repl" ? id + "()" : id}
              </button>
            ))}
          </nav>
          {picker}
        </div>
      </header>
      <main className="portfolio-width">
        {theme.id === "studio" && (content[section] ?? <StudioAbout navigate={navigate} />)}
        {theme.id === "notebook" && <Notebook {...props} />}
        {theme.id === "repl" && <Repl {...props} />}
      </main>
      <footer className="portfolio-width flex flex-wrap justify-between gap-2 border-t py-6 font-mono text-xs text-muted-foreground">
        <span>© 2026 dotcchix</span>
        <span># built with Claude Opus 4.6</span>
      </footer>
    </div>
  )
}
