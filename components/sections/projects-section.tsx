import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FolderGit2 } from "lucide-react"

const projects = [
  {
    title: "SIAKAD PPMAC",
    description:
      "A Next.js dashboard for managing student records, teachers, courses, and school schedules.",
    tech: ["TypeScript", "Next.js", "Prisma", "PostgreSQL"],
    status: "wip",
  },
  {
    title: "Sedayu Vibes",
    description:
      "A village website I built for my campus community service program. It brings local news, population data, and public services together.",
    tech: ["TypeScript", "Next.js", "Prisma"],
    status: "completed",
  },
  {
    title: "NHTools",
    description:
      "A deploy attribute calculator and ninja database for players of Ninja Heroes: New Era.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS"],
    status: "archived",
  },
  {
    title: "NH Socket Bot",
    description:
      "A Python command-line tool that uses WebSocket to automate farming and daily tasks in Ninja Heroes.",
    tech: ["Python", "WebSocket", "httpx"],
    status: "completed",
  },
  {
    title: "NH Cord",
    description:
      "A Discord bot that helps manage the Ninja Heroes community server and runs minigames with in-game rewards.",
    tech: ["Python", "Py-Cord"],
    status: "archived",
  },
  {
    title: "Sourcepawn CS:GO Mako Plugin",
    description:
      "A CS:GO Zombie Escape plugin that lets players select a stage after Extreme2 on FFVII Mako Reactor V5.",
    tech: ["SourcePawn"],
    status: "archived",
  },
]

const statusColors: Record<string, string> = {
  active: "bg-green-500/10 text-green-400 border-green-500/30",
  completed: "bg-primary/10 text-primary border-primary/30",
  wip: "bg-secondary/10 text-secondary border-secondary/30",
  archived: "bg-muted/10 text-muted-foreground border-muted/30",
}

const statusLabels: Record<string, string> = {
  active: "Active",
  completed: "Completed",
  wip: "WIP",
  archived: "Archived",
}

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
                <Badge
                  variant="outline"
                  className={`text-[10px] ${statusColors[project.status]}`}
                >
                  {statusLabels[project.status]}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              <p className="text-xs text-muted-foreground leading-relaxed">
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
