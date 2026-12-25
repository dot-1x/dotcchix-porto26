import { useState, type ReactNode } from "react"
import Image from "next/image"
import { CornerDownLeft, Minus, Play } from "lucide-react"
import { SiPython } from "react-icons/si"
import type { PortfolioProps } from "./portfolio"
import { sections } from "./sidebar"
import { Bio, History, Stack } from "./sections/about/studio"

function Cell({ index, method, children }: {
  index: number
  method: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(true)
  return (
    <section className="cell">
      <span className="cell-index">[{open ? index : " "}]</span>
      <button aria-expanded={open} onClick={() => setOpen(!open)} title={open ? "Hide output" : "Show output"}>
        <code>nizar.<b>{method}</b>()</code>
        {open ? <Minus size={17} /> : <Play size={16} />}
      </button>
      {open && <div className="cell-output">{children}</div>}
    </section>
  )
}

export function Notebook({ section, children }: PortfolioProps) {
  return (
    <div className="notebook-page">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5 font-mono text-sm">
        <code><b className="text-primary">from</b> dotcchix <b className="text-primary">import</b> nizar</code>
        <span className="flex items-center gap-2 text-muted-foreground"><SiPython /> Python 3</span>
      </div>
      <Cell key={section} index={1} method={section}>
        {children ?? (
          <>
            <div className="mb-5 flex items-center gap-5">
              <Image src="/profile.png" width={82} height={82} alt="Nizar’s avatar" className="size-16 rounded-full sm:size-20" />
              <div>
                <h1>Nizar <em>/ Zex</em></h1>
                <p>Backend Developer &amp; ML Enthusiast</p>
              </div>
            </div>
            <Bio />
          </>
        )}
      </Cell>
      {section === "about" && (
        <>
          <Cell index={2} method="skills"><Stack /></Cell>
          <Cell index={3} method="history"><History /></Cell>
        </>
      )}
    </div>
  )
}

function Prompt({ navigate }: Pick<PortfolioProps, "navigate">) {
  const [message, setMessage] = useState("")
  return (
    <>
      <form className="prompt" onSubmit={event => {
        event.preventDefault()
        const form = event.currentTarget
        const command = String(new FormData(form).get("command")).trim().toLowerCase().replace(/\(\)$/, "")
        const target = sections.find(s => s.id === command)
        if (target) {
          setMessage("")
          navigate(target.id)
        } else {
          setMessage(command === "help"
            ? "Commands: about(), projects(), hobbies(), contact()"
            : "Unknown command. Type help() for the list of commands.")
        }
        form.reset()
      }}>
        <b>&gt;&gt;&gt;</b>
        <input aria-label="Portfolio command" autoCapitalize="none" autoComplete="off" spellCheck="false"
          name="command" placeholder="Type help() for commands" />
        <button aria-label="Run command"><CornerDownLeft size={18} /></button>
      </form>
      <p role="status" className="mt-2 text-sm text-secondary">{message}</p>
    </>
  )
}

export function Repl({ navigate, section, children }: PortfolioProps) {
  return (
    <div className="shell">
      <div className="shell-bar">
        <span className="flex gap-1.5" aria-hidden><i /><i /><i /></span>
        dotcchix@portfolio ~ python3
      </div>
      <div className="shell-body">
        <div className="mb-5 text-sm text-muted-foreground">Python 3 · Interactive portfolio</div>
        <Prompt navigate={navigate} />
        <code className="my-6 block text-lg"><b>&gt;&gt;&gt;</b> {section}()</code>
        {children ?? (
          <>
            <div className="shell-profile">
              <SiPython aria-hidden />
              <div>
                <h1>Nizar <span>/ dotcchix</span></h1>
                <p className="text-secondary">Backend Developer &amp; ML Enthusiast</p>
              </div>
            </div>
            <Bio />
            <h2># Tech stack</h2>
            <Stack />
            <History />
          </>
        )}
      </div>
    </div>
  )
}
