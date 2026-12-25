import Image from "next/image"
import { useState } from "react"
import { ArrowRight, BriefcaseBusiness, Globe, GraduationCap, Layers, Mail, UserRound } from "lucide-react"
import { SiDocker, SiFastapi, SiGit, SiLinux, SiNextdotjs, SiNodedotjs, SiPython, SiTensorflow, SiTypescript } from "react-icons/si"
import type { PortfolioProps } from "../../portfolio"
import { socialLinks } from "../contact-section"
import { experiences, educations, skills } from "./about"

const logos = {
  Python: [SiPython, "#ffda61"],
  TypeScript: [SiTypescript, "#539fff"],
  "Next.js": [SiNextdotjs, "currentColor"],
  "Node.js": [SiNodedotjs, "#82c655"],
  Docker: [SiDocker, "#39a6ff"],
  Git: [SiGit, "#f47153"],
  "REST API": [Globe, "#bca2ff"],
  FastAPI: [SiFastapi, "#2dd4bf"],
  TensorFlow: [SiTensorflow, "#ffa52c"],
  Linux: [SiLinux, "currentColor"],
} as const

export function Stack() {
  return (
    <ul className="stack flex flex-wrap gap-2.5">
      {skills.map(skill => {
        const [Icon, color] = logos[skill]
        return (
          <li key={skill} className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-medium">
            <Icon size={18} style={{ color }} /> {skill}
          </li>
        )
      })}
    </ul>
  )
}

export function Bio() {
  return (
    <div className="bio">
      <p>I’m a final-year Informatics student from Indonesia. My friends call me Zar, but online I go by <strong>Zex</strong> or <strong>dotcchix</strong>.</p>
      <p>Python was my first language. These days I’m using open-source models to build my own chatbot.</p>
      <div className="mt-5 flex gap-5">
        {socialLinks.slice(0, 3).map(({ label, url, icon: Icon }) => (
          <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
            <Icon size={21} />
          </a>
        ))}
      </div>
    </div>
  )
}

export function History() {
  const [education, setEducation] = useState(false)
  return (
    <section className="history">
      <div className="mb-6 flex gap-6">
        <button aria-pressed={!education} onClick={() => setEducation(false)}>
          <BriefcaseBusiness size={19} /> Experience
        </button>
        <button aria-pressed={education} onClick={() => setEducation(true)}>
          <GraduationCap size={21} /> Education
        </button>
      </div>
      {(education ? educations : experiences).map(item => (
        <details key={item.title}>
          <summary>
            <span>{item.title}</span>
            <small>{item.duration}</small>
          </summary>
          {item.company !== "-" && <strong>{item.company}</strong>}
          <p>{item.description}</p>
        </details>
      ))}
    </section>
  )
}

export function StudioAbout({ navigate }: Pick<PortfolioProps, "navigate">) {
  return (
    <>
      <section className="hero">
        <div>
          <code className="greeting">
            <b>&gt;&gt;&gt;</b> print(<span>&quot;Hello, world!&quot;</span>)<i />
          </code>
          <h1>Hi, I’m <span>Nizar</span>.</h1>
          <h2>Backend Developer <span>&amp;</span> ML Enthusiast</h2>
          <p>I build backend services and Discord bots with <strong>Python</strong> and <strong>TypeScript</strong>. Lately, I’ve been exploring machine learning.</p>
          <div className="hero-actions">
            <button onClick={() => navigate("projects")}>View projects <ArrowRight size={18} /></button>
            <button onClick={() => navigate("contact")}><Mail size={17} /> Get in touch</button>
          </div>
        </div>
        <Image src="/pystudio.webp" width={1536} height={1024} alt="A pixel cat napping on a lavender computer running Python" unoptimized priority />
      </section>
      <div className="studio-info">
        <section>
          <h2><UserRound /> About me</h2>
          <Bio />
        </section>
        <section>
          <h2><Layers /> Tech stack</h2>
          <Stack />
        </section>
      </div>
      <History />
    </>
  )
}
