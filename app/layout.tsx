import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const title = "Nizar (dotcchix) | Backend Developer & System Administrator"
const description =
  "I build backend services with Python and TypeScript and manage Linux servers at a local foundation. Explore my projects and get in touch."

export const metadata: Metadata = {
  metadataBase: new URL("https://dotcchix.dev"),
  generator: "6.3 Astra",
  title,
  description,
  openGraph: {
    title,
    description,
    images: [
      {
        url: "/profile.png",
        width: 612,
        height: 612,
        alt: "Nizar (dotcchix)",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/profile.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
