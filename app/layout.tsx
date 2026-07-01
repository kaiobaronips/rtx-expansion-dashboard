import type { Metadata } from "next"
import { Inter } from "next/font/google"
import localFont from "next/font/local"
import "./globals.css"
import ConditionalLayout from "@/components/layout/ConditionalLayout"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const gilroy = localFont({
  src: [
    { path: "./fonts/Gilroy-Light.otf", weight: "300", style: "normal" },
    { path: "./fonts/Gilroy-ExtraBold.otf", weight: "800", style: "normal" },
  ],
  variable: "--font-gilroy",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Grupo RTX | Expansão — Dashboard Operacional",
  description: "Acompanhamento do processo de expansão regional do Grupo RTX",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`h-full ${inter.variable} ${gilroy.variable}`}>
      <body className="flex h-full overflow-hidden bg-background text-foreground">
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}
