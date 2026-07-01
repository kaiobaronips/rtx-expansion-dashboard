// Button — botões compactos no padrão Close CRM.

import Link from "next/link"
import { cn } from "@/lib/utils"

type Variant = "primary" | "secondary" | "blue"
type Size = "lg" | "md"

const variantClasses: Record<Variant, string> = {
  primary: "border border-[#2E2E2E] bg-[#2E2E2E] text-white hover:bg-[#191919]",
  secondary: "border border-[#E2E2E2] bg-white text-[#2E2E2E] hover:bg-[#F1F1F1]",
  blue: "border border-transparent bg-[#3780B7] text-white hover:bg-[#2D6A99]",
}

const sizeClasses: Record<Size, string> = {
  lg: "px-4 py-3 text-base",
  md: "px-4 py-2 text-sm",
}

type BaseProps = {
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
}

function classes({ variant = "primary", size = "md", className }: Omit<BaseProps, "children">) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-[8px] font-medium tracking-normal transition-colors",
    variantClasses[variant],
    sizeClasses[size],
    className
  )
}

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({
  variant,
  size,
  className,
  children,
  href,
}: BaseProps & { href: string }) {
  return (
    <Link href={href} className={classes({ variant, size, className })}>
      {children}
    </Link>
  )
}
