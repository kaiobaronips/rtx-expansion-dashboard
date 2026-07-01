// Badge — design system Attio (Figma), adaptado ao tema claro.
// Pill: rounded-full, px-8 py-2, Inter Semi Bold 10px, tracking -0.1px.

import { cn } from "@/lib/utils"

type BadgeTone = "neutral" | "dark" | "verde" | "amarelo" | "vermelho" | "azul"

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-[#F9F9F9] text-[#474747]",
  dark: "bg-[#2E2E2E] text-white",
  verde: "bg-[#15803D]/10 text-[#15803D]",
  amarelo: "bg-[#71B62B]/10 text-[#71B62B]",
  vermelho: "bg-[#f43f5e]/10 text-[#f43f5e]",
  azul: "bg-[#3780B7]/10 text-[#3780B7]",
}

export function Badge({
  children,
  tone = "neutral",
  dot = false,
  className,
}: {
  children: React.ReactNode
  tone?: BadgeTone
  dot?: boolean
  className?: string
}) {
  const dotColor: Record<BadgeTone, string> = {
    neutral: "bg-[#919191]",
    dark: "bg-white",
    verde: "bg-[#15803D]",
    amarelo: "bg-[#71B62B]",
    vermelho: "bg-[#f43f5e]",
    azul: "bg-[#3780B7]",
  }
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
        toneClasses[tone],
        className
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dotColor[tone])} />}
      {children}
    </span>
  )
}
