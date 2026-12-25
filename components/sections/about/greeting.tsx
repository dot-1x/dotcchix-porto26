import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, CornerDownRight, Expand, Pause, Play, X } from "lucide-react"
import greetings from "./greetings.json"
import styles from "./greeting.module.css"

function Python({ code }: { code: string }) {
  // Only the string literals, keywords and integers used by these five snippets.
  const parts = code.split(/(f?"[^"\n]*"?|\b(?:from|import|def|for|in|if)\b|\b\d+\b)/g)
  return parts.map((part, i) => {
    if (i % 2 === 0) return part
    const color = part.includes('"') ? styles.string : /^\d/.test(part) ? styles.number : styles.keyword
    return <span key={i} className={color}>{part}</span>
  })
}

export function Greeting() {
  const container = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [hour, setHour] = useState(0)
  const [paused, setPaused] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)

  const { code, output, hours } = greetings[index]
  const result = hours && !hours.includes(hour) ? null : output
  const done = reduced || length === code.length
  const running = visible && !paused && !reduced && !expanded

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const syncMotion = () => setReduced(motion.matches)
    syncMotion()
    motion.addEventListener("change", syncMotion)

    let onScreen = false
    const syncVisibility = () => setVisible(onScreen && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      syncVisibility()
    })
    const terminal = container.current!
    observer.observe(terminal.closest("section") ?? terminal)
    document.addEventListener("visibilitychange", syncVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", syncVisibility)
      motion.removeEventListener("change", syncMotion)
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const delay = done
      ? (code.length > 60 ? 5200 : 2800)
      : Math.max(25, Math.min(72, 1650 / code.length))
    const timer = window.setTimeout(() => {
      if (done) {
        setIndex(i => (i + 1) % greetings.length)
        setLength(0)
      } else {
        if (length + 1 === code.length) setHour(new Date().getHours())
        setLength(length + 1)
      }
    }, delay)
    return () => window.clearTimeout(timer)
  }, [running, done, code, length])

  function select(step: number) {
    const next = (index + step + greetings.length) % greetings.length
    setIndex(next)
    setLength(running ? 0 : greetings[next].code.length)
    setHour(new Date().getHours())
  }

  function expand() {
    setHour(new Date().getHours())
    setExpanded(true)
    dialog.current?.showModal()
  }

  const pauseLabel = paused ? "Play animations" : "Pause animations"
  return (
    <div ref={container} className={styles.terminal} data-paused={!running || undefined}>
      <div className={styles.viewport}>
        <pre aria-hidden="true" className={styles.source}>
          <b>&gt;&gt;&gt;</b>
          <code>
            <Python code={done ? code : code.slice(0, length)} />
            <i className={styles.caret} />
          </code>
        </pre>
        <div className={styles.row}>
          <div className={styles.result}>
            {done && (
              <>
                <CornerDownRight size={16} aria-hidden="true" />
                {result ? <pre>{result}</pre> : <em>No output · active 05:00–20:59</em>}
              </>
            )}
          </div>
          <div className={styles.controls}>
            {!reduced && (
              <button onClick={() => setPaused(!paused)} title={pauseLabel} aria-label={pauseLabel}>
                {paused ? <Play /> : <Pause />}
              </button>
            )}
            <button onClick={() => select(1)} title="Next snippet" aria-label="Next snippet">
              <ChevronRight />
            </button>
            <button onClick={expand} title="View code and output" aria-label="View code and output" aria-haspopup="dialog">
              <Expand />
            </button>
          </div>
        </div>
      </div>
      <dialog ref={dialog} className={styles.dialog} onClose={() => setExpanded(false)} aria-label="Python code and output">
        <header className={styles.row}>
          <span>Python · {index + 1} / {greetings.length}</span>
          <div className={styles.controls}>
            <button aria-label="Previous snippet" onClick={() => select(-1)}><ChevronLeft /></button>
            <button aria-label="Next snippet" onClick={() => select(1)}><ChevronRight /></button>
            <button aria-label="Close" onClick={() => dialog.current?.close()}><X /></button>
          </div>
        </header>
        <pre><code>{expanded && <Python code={code} />}</code></pre>
        <h3>Output{hours && " · local time"}</h3>
        <pre>{result ?? "No output · active 05:00–20:59"}</pre>
        {hours && !result && (
          <>
            <h3>Example at 05:00</h3>
            <pre>{output}</pre>
          </>
        )}
      </dialog>
    </div>
  )
}
