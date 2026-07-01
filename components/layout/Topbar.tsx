"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { AlertTriangle, Bell, CalendarDays, Database, Plus, Search } from "lucide-react"
import { ArrowRight as ChevronRight } from "@/components/icons/attio"
import { Avatar } from "@/components/ui/Avatar"
import { ButtonLink } from "@/components/ui/Button"
import { getPracaBySlug } from "@/lib/data"

type Crumb = { label: string; href?: string }

const routeLabels: Record<string, string> = {
  crm: "CRM",
  funil: "Funil",
  pipeline: "Pipeline",
  leads: "Leads",
  executivos: "Executivos",
  assessores: "Assessores",
  financeiro: "Financeiro",
  governanca: "Governança",
  riscos: "Riscos",
  pendencias: "Pendências",
  relatorios: "Relatórios",
  roadmap: "Roadmap",
  configuracoes: "Configurações",
}

const tabLabels: Record<string, string> = {
  "": "Resumo",
  pipeline: "Pipeline",
  assessores: "Assessores",
  financeiro: "Financeiro",
  ritual: "Ritual Semanal",
}

const alerts = [
  {
    title: "Pipeline abaixo da cobertura desejada",
    detail: "Curitiba ainda precisa de cobertura 3x sobre a meta restante.",
    icon: AlertTriangle,
    tone: "text-warning",
  },
  {
    title: "Kickoff de Curitiba",
    detail: "Início comercial planejado para 01/07/2026 com marketing e ritual semanal.",
    icon: CalendarDays,
    tone: "text-primary",
  },
  {
    title: "Integração CRM pendente",
    detail: "Leads, pipeline e atividades ainda dependem de conexão externa.",
    icon: Database,
    tone: "text-subtle-foreground",
  },
]

function buildBreadcrumb(pathname: string): Crumb[] {
  const seg = pathname.split("/").filter(Boolean)

  if (seg.length === 0) return [{ label: "Visão Executiva" }]

  if (seg[0] === "pracas") {
    const slug = seg[1]
    const praca = getPracaBySlug(slug)
    const base = `/pracas/${slug}`
    const tab = seg[2] ?? ""
    return [
      { label: "Cidades" },
      { label: praca?.nome ?? slug, href: base },
      { label: tabLabels[tab] ?? tab },
    ]
  }

  return [{ label: routeLabels[seg[0]] ?? seg[0] }]
}

export default function Topbar() {
  const pathname = usePathname()
  const crumbs = buildBreadcrumb(pathname)
  const [open, setOpen] = useState(false)

  return (
    <header className="relative flex h-[72px] shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <div className="min-w-0">
        <nav className="flex min-w-0 items-center gap-1.5 text-sm">
          {crumbs.map((crumb, index) => {
            const last = index === crumbs.length - 1
            return (
              <span key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
                {crumb.href && !last ? (
                  <Link href={crumb.href} className="truncate text-muted-foreground transition-colors hover:text-foreground">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={last ? "truncate font-semibold text-foreground" : "truncate text-muted-foreground"}>
                    {crumb.label}
                  </span>
                )}
                {!last && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" />}
              </span>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden h-10 w-[320px] items-center gap-2 rounded-sm border border-border-strong bg-surface px-3 lg:flex">
          <Search className="h-4 w-4 shrink-0 text-subtle-foreground" />
          <input
            type="text"
            placeholder="Buscar no dashboard"
            className="w-full bg-transparent text-sm text-foreground placeholder:text-subtle-foreground focus:outline-none"
          />
        </div>
        <ButtonLink href="/leads" variant="blue" size="md" className="h-10 px-3">
          <Plus className="h-4 w-4" />
          Novo lead
        </ButtonLink>
        <button
          aria-label="Notificações"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="relative rounded-sm p-2 text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
        </button>
        <Avatar name="Kaio Pirolo" size="sm" />
      </div>

      {open && (
        <div className="absolute right-6 top-[80px] z-50 w-[380px] overflow-hidden rounded-md border border-border bg-surface shadow-md">
          <div className="border-b border-border px-4 py-3">
            <p className="text-sm font-semibold text-foreground">Informações importantes</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Alertas executivos da expansão</p>
          </div>
          <div className="divide-y divide-border">
            {alerts.map((alert) => (
              <div key={alert.title} className="flex gap-3 px-4 py-3">
                <alert.icon className={`mt-0.5 h-4 w-4 shrink-0 ${alert.tone}`} />
                <div>
                  <p className="text-sm font-medium text-foreground">{alert.title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{alert.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
