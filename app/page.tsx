import { cookies } from "next/headers"
import { Portfolio } from "@/components/portfolio"
import "./portfolio.css"

export default async function Home() {
  const saved = (await cookies()).get("portfolio-theme")?.value
  return <Portfolio initialTheme={saved} />
}
