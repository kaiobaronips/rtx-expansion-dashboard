// Tab — design system Attio (Figma), adaptado ao tema claro.
// Spec: px-4 py-2, Inter 16px, tracking -0.2px, badge de contagem opcional (pill).
// Estado ativo adicionado para uso em dashboard (sublinhado accent).

import Link from "next/link"
import { cn } from "@/lib/utils"
import { Badge } from "./Badge"

export function Tab({
  label,
  href,
  active = false,
  count,
}: {
  label: string
  href: string
  active?: boolean
  count?: number
}) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex items-center gap-1.5 px-4 py-2 text-base transition-colors",
        active ? "text-[#3780B7]" : "text-[#919191] hover:text-[#2E2E2E]"
      )}
    >
      {label}
      {count !== undefined && (
        <Badge tone={active ? "azul" : "neutral"} className="normal-case">
          {count}
        </Badge>
      )}
      {active && (
        <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t bg-[#3780B7]" />
      )}
    </Link>
  )
}

export function Tabs({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-1 border-b border-[#E2E2E2]">{children}</div>
}
