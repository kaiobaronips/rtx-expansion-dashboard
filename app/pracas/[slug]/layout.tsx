"use client"

import { use } from "react"
import { usePathname, notFound } from "next/navigation"
import { getPracaBySlug } from "@/lib/data"
import { Tab, Tabs } from "@/components/ui/Tabs"

const tabs = [
  { label: "Resumo", href: "" },
  { label: "Pipeline", href: "/pipeline" },
  { label: "Assessores", href: "/assessores" },
  { label: "Financeiro", href: "/financeiro" },
  { label: "Ritual Semanal", href: "/ritual" },
]

export default function PracaLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ slug: string }>
}) {
  const pathname = usePathname()
  const { slug } = use(params)
  const praca = getPracaBySlug(slug)

  if (!praca) notFound()

  const basePath = `/pracas/${praca.slug}`

  return (
    <div className="min-h-full">
      {/* Cabeçalho da praça */}
      <div className="border-b border-[#E2E2E2] bg-[#FFFFFF] px-6 pt-6 pb-0">
        <div className="mb-4">
          <h1 className="text-xl font-bold text-[#2E2E2E]">{praca.nome}</h1>
          <p className="mt-0.5 text-xs text-[#919191]">Executivo: {praca.executivo.nome}</p>
        </div>

        {/* Tabs */}
        <Tabs>
          {tabs.map((tab) => {
            const href = `${basePath}${tab.href}`
            return (
              <Tab
                key={tab.href}
                label={tab.label}
                href={href}
                active={pathname === href}
              />
            )
          })}
        </Tabs>
      </div>

      {/* Conteúdo */}
      <div className="p-6">{children}</div>
    </div>
  )
}
