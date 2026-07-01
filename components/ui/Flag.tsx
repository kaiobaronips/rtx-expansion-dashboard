// Flag — design system Attio (Figma), adaptado ao tema claro.
// Pill com badge ("New") + label + seta. Spec: bg #F9F9F9, rounded-full,
// pl-2 pr-8 py-2, Inter 14px tracking -0.1px, ícone arrow-right Attio.

import Link from "next/link"
import { cn } from "@/lib/utils"
import { ArrowRight } from "@/components/icons/attio"

export function Flag({
  badge,
  children,
  href,
  showArrow = true,
  className,
}: {
  badge?: string
  children: React.ReactNode
  href?: string
  showArrow?: boolean
  className?: string
}) {
  const content = (
    <>
      {badge && (
        <span className="inline-flex items-center justify-center rounded-full bg-[#2E2E2E] px-2 py-0.5 text-[14px] leading-5 text-white">
          {badge}
        </span>
      )}
      <span className="text-[14px] leading-5 text-[#474747]">{children}</span>
      {showArrow && <ArrowRight className="h-3.5 w-3.5 text-[#474747]" />}
    </>
  )

  const classes = cn(
    "inline-flex items-center gap-1 rounded-full bg-[#F9F9F9] py-0.5 pl-0.5 pr-2",
    href && "transition-colors hover:bg-[#E2E2E2]",
    className
  )

  return href ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <span className={classes}>{content}</span>
  )
}
