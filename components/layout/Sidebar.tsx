"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AlertTriangle,
  BarChart3,
  BriefcaseBusiness,
  ClipboardCheck,
  FileBarChart,
  Flag,
  GitBranch,
  ListChecks,
  Map,
  MapPin,
  Settings,
  Target,
  TrendingUp,
  UserRound,
  Users,
  WalletCards,
} from "lucide-react"
import { ArrowDown as ChevronDown, ArrowRight as ChevronRight } from "@/components/icons/attio"
import { cn } from "@/lib/utils"
import { pracas } from "@/lib/data"

const primaryNav = [
  { label: "Visão Executiva", href: "/", icon: BarChart3 },
  { label: "CRM", href: "/crm", icon: BriefcaseBusiness },
  { label: "Funil", href: "/funil", icon: GitBranch },
  { label: "Pipeline", href: "/pipeline", icon: TrendingUp },
  { label: "Leads", href: "/leads", icon: Users },
  { label: "Executivos", href: "/executivos", icon: UserRound },
  { label: "Assessores", href: "/assessores", icon: ClipboardCheck },
  { label: "Financeiro", href: "/financeiro", icon: WalletCards },
  { label: "Governança", href: "/governanca", icon: ListChecks },
  { label: "Riscos", href: "/riscos", icon: AlertTriangle },
  { label: "Pendências", href: "/pendencias", icon: Target },
  { label: "Relatórios", href: "/relatorios", icon: FileBarChart },
]

const cityTabs = [
  { label: "Resumo", href: "", icon: Flag },
  { label: "Pipeline", href: "/pipeline", icon: TrendingUp },
  { label: "Assessores", href: "/assessores", icon: ClipboardCheck },
  { label: "Financeiro", href: "/financeiro", icon: WalletCards },
  { label: "Ritual Semanal", href: "/ritual", icon: ListChecks },
]

function NavLink({
  href,
  label,
  icon: Icon,
  active,
}: {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-10 items-center gap-3 rounded-sm px-3 text-sm font-medium transition-colors",
        active
          ? "bg-primary-soft text-primary"
          : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
      )}
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span className="truncate">{label}</span>
    </Link>
  )
}

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="flex h-full w-[264px] shrink-0 flex-col border-r border-border bg-surface">
      <button
        aria-label="Alternar workspace"
        className="group mx-4 my-4 flex h-14 items-center justify-between rounded-sm px-3 transition-colors hover:bg-surface-muted"
      >
        <Image
          src="/rtx-horizontal.png"
          alt="Grupo RTX"
          width={336}
          height={95}
          priority
          className="h-6 w-auto max-w-[156px] object-contain"
        />
        <ChevronDown className="h-4 w-4 shrink-0 text-subtle-foreground transition-colors group-hover:text-foreground" />
      </button>

      <nav className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="space-y-1">
          {primaryNav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              active={item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)}
            />
          ))}
        </div>

        <div className="mt-6 border-t border-border pt-5">
          <div className="mb-2 flex items-center justify-between px-3">
            <p className="ds-text-caption text-subtle-foreground">Cidades</p>
            <Map className="h-4 w-4 text-subtle-foreground" />
          </div>

          <div className="space-y-1">
            {pracas.filter((p) => p.slug === "curitiba").map((praca) => {
              const basePath = `/pracas/${praca.slug}`
              const activeCity = pathname.startsWith(basePath)

              return (
                <div key={praca.slug}>
                  <Link
                    href={basePath}
                    className={cn(
                      "flex h-10 items-center gap-3 rounded-sm px-3 text-sm font-medium transition-colors",
                      activeCity
                        ? "bg-primary-soft text-primary"
                        : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                    )}
                  >
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span className="min-w-0 flex-1 truncate">{praca.nome}</span>
                    <span className="h-2 w-2 rounded-full bg-warning" />
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>

                  {activeCity && (
                    <div className="mt-1 space-y-1 pl-5">
                      {cityTabs.map((tab) => {
                        const href = `${basePath}${tab.href}`
                        return (
                          <NavLink
                            key={href}
                            href={href}
                            label={tab.label}
                            icon={tab.icon}
                            active={pathname === href}
                          />
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </nav>

      <div className="border-t border-border p-4">
        <NavLink href="/configuracoes" label="Configurações" icon={Settings} active={pathname.startsWith("/configuracoes")} />
      </div>
    </aside>
  )
}
