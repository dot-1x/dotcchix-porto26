export const skills = [
  "Python",
  "TypeScript",
  "Next.js",
  "Node.js",
  "Docker",
  "Git",
  "REST API",
  "FastAPI",
  "TensorFlow",
  "Linux",
] as const

export type ExperienceType = {
  key?: number
  title: string
  company: string
  duration: string
  description: string
}

export const experiences: ExperienceType[] = [
  {
    title: "General Programming Knowledge",
    company: "-",
    duration: "Lifetime",
    description:
      "I can say, I have decent general programming language knowladge. thus, I can easily switch between programming language as long as it has garbage collection :p",
  },
  {
    title: "Python Programming Knowledge",
    company: "-",
    duration: "Lifetime",
    description:
      "I have a good understanding of the language and its ecosystem. I've been using Python for 5 Years,  \
      This was my first programming language and used as my primary programming language.",
  },
  {
    title: "TypeScript Programming Knowledge",
    company: "-",
    duration: "Lifetime",
    description:
      "I've used Typescript for around 3 years, building mini web-app with NextJS. I don't understand the frontend stuffs but I know how to use the language properly",
  },
  {
    title: "Community Administrator",
    company: "-",
    duration: "2019 - 2021",
    description:
      "Managing community server for CS:GO Zombie Escape during covid pandemic. Mainly creating plugins using SourcePawn language.",
  },
  {
    title: "Discord Bot Developer",
    company: "Ninja Heroes: New Era",
    duration: "2022 - 2024",
    description:
      "Created discord bot for Ninja Heroes discord community, a mobile game by Kagehero Studio. The bot is used for managing the community server and small minigames for in-game rewards.\
      I also created a tools for the game using NextJS, such as a tool for calculating the deploy attribute and ninjas database.",
  },
]

export const educations: ExperienceType[] = [
  {
    title: "Asah - Machine Learning Cohort",
    company: "Asah led by Dicoding in Association with Accenture",
    duration: "August - December | 2025",
    description:
      "Asah, led by Dicoding in association with Accenture, is a program to develop future tech talent. \
      Presented as a Certified Independent Study - Independent Impact Campus, accepting 2,000 students through three training packages to help develop industry-required skills and prepare participants to become tech talent. \
      This program runs throughout the odd semester (July - December 2025). \
      During this program, I learned Machine Learning, Deep Learning, and ML Ops.",
  },
  {
    title: "Event Facilitator",
    company: "UNSIQ Informatics Student Association",
    duration: "2023, 2024, 2025",
    description:
      "Appointed as event facilitator to provide a little guidance in explaining the work of web developers to new informatics students",
  },
  {
    title: "Education Mentor",
    company: "UNSIQ Informatics Student Association",
    duration: "2025",
    description:
      "Mentoring informatics student about Building portofolio website using NextJS SPA.\
      During this workshop, I provide guidance and support to students in building their own portofolio website using NextJS SPA. \
      I cover topics such as project setup, GitHub integration, best-practices, and deployment. \
      The goal is to help students create a professional and personalized online presence to showcase their skills and projects. \
      the workshop is running around 2 months, with 1 session per week and each session is around 2-3 hours.",
  },
]
