// Avatar — design system Attio (Figma), adaptado ao tema claro.
// Default Attio: bg #E2E2E2, rounded-full, ícone de pessoa.
// Adaptado: mostra iniciais do nome (uso em assessores) com fallback de ícone.

import { User } from "lucide-react"
import { cn } from "@/lib/utils"

const sizes = {
  sm: "size-[28px] text-[10px]",
  md: "size-[34px] text-xs",
  lg: "size-[44px] text-sm",
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0 || !parts[0]) return ""
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name?: string
  size?: keyof typeof sizes
  className?: string
}) {
  const ini = name ? initials(name) : ""
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-[#E2E2E2] font-semibold text-[#5E5E5E]",
        sizes[size],
        className
      )}
    >
      {ini || <User className="size-[55%] text-[#919191]" />}
    </span>
  )
}
