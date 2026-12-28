import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, FolderGit2, Github, LockKeyhole } from "lucide-react"

type Project = {
  title: string
  description: string
  tech: string[]
  github?: string
  liveUrl?: string
}

const projects: Project[] = [
  {
    title: "SALAM!",
    description:
      "A management system for Islamic boarding schools. Staff can manage student records, track attendance, and organize grades and exams across institutions.",
    tech: ["TypeScript", "Next.js", "Prisma", "PostgreSQL"],
  },
  {
    title: "SALAM! PSB",
    description:
      "An admissions portal for new students at Citangkolo. Families can register and track applications while staff verify documents and manage enrollment quotas.",
    tech: ["TypeScript", "Next.js", "Prisma", "PostgreSQL"],
  },
  {
    title: "Citangkolo",
    description:
      "The official website of Pondok Pesantren Miftahul Huda Al-Azhar Citangkolo. A custom CMS lets staff publish program profiles, photos, and admissions information.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://alazharcitangkolo.com/",
  },
  {
    title: "Gonshin",
    description:
      "A Genshin Impact profile showcase I rebuilt in Go. Players can explore character builds, team lineups, and endgame results from HoYoLAB.",
    tech: ["Go", "Templ", "HTMX", "Tailwind CSS"],
    github: "https://github.com/dot-1x/gonshin",
    liveUrl: "https://gonshin.dotcchix.dev/",
  },
  {
    title: "Sulikalk",
    description:
      "A Genshin Impact character guide based on Panduan Suli's spreadsheets. Players can compare weapons, artifact sets, and constellations and see how much damage each team deals.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "shadcn/ui"],
    github: "https://github.com/dot-1x/sulikalk",
    liveUrl: "https://sulicalcs.dotcchix.dev/",
  },
  {
    title: "Hoyo-apy",
    description:
      "A REST API for Genshin Impact and Honkai: Star Rail profiles. Scheduled background jobs refresh cached HoYoLAB data so requests can read it directly.",
    tech: ["Python", "FastAPI", "HTTPX", "APScheduler"],
    github: "https://github.com/dot-1x/hoyo-apy",
  },
  {
    title: "Ninja Heroes Automation",
    description:
      "A Python tool that claims daily event rewards in Ninja Heroes and optionally sends notifications through Discord or Telegram.",
    tech: ["Python", "Discord", "Telegram"],
    github: "https://github.com/dot-1x/nh_income",
  },
]

export function ProjectsSection() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="section-heading border-border/50 bg-card backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-mono text-base text-secondary">
            <FolderGit2 className="h-4 w-4" />
            projects.py
          </CardTitle>
          <CardDescription className="font-mono text-xs">
            # a collection of things I&apos;ve built
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Projects List */}
      <div className="project-list grid gap-4">
        {projects.map((project, index) => (
          <Card
            key={project.title}
            className="gap-4 border-border/50 bg-card backdrop-blur-sm"
          >
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index).padStart(2, "0")}
                  </span>
                  <CardTitle className="font-mono text-base leading-snug text-foreground">
                    {project.title}
                  </CardTitle>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-accent"
                    >
                      <Github size={14} /> GitHub <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <Badge variant="outline" title="Private repository" className="gap-1.5 rounded-md px-2.5 py-1.5 text-muted-foreground">
                      <LockKeyhole /> Private
                    </Badge>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-transparent bg-primary/15 px-2.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/25"
                    >
                      Live <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              <p className="text-xs leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className="font-mono text-[11px]"
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
