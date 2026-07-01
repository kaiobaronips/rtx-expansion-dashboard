// NoticeBar (Attio "Tag") — banner de aviso, design system Figma adaptado.
// Spec: rounded-12px, p-3, Inter Semi Bold 14px, ação inline + ícone cancel.

"use client"

import { useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Cancel } from "@/components/icons/attio"

type Tone = "dark" | "light" | "azul"

const toneClasses: Record<Tone, string> = {
  dark: "bg-[#2E2E2E] text-white",
  light: "bg-[#F9F9F9] text-[#474747] border border-[#E2E2E2]",
  azul: "bg-[#3780B7] text-white",
}

export function NoticeBar({
  children,
  tone = "dark",
  action,
  dismissible = true,
  className,
}: {
  children: React.ReactNode
  tone?: Tone
  action?: { label: string; href: string }
  dismissible?: boolean
  className?: string
}) {
  const [visible, setVisible] = useState(true)
  if (!visible) return null

  return (
    <div className={cn("flex items-center gap-3 rounded-[8px] p-3", toneClasses[tone], className)}>
      <div className="flex flex-1 items-center justify-center gap-3 text-center text-sm font-semibold">
        <span>{children}</span>
        {action && (
          <Link href={action.href} className="border-b border-current font-semibold">
            {action.label}
          </Link>
        )}
      </div>
      {dismissible && (
        <button
          onClick={() => setVisible(false)}
          aria-label="Fechar"
          className="shrink-0 opacity-70 transition-opacity hover:opacity-100"
        >
          <Cancel className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
