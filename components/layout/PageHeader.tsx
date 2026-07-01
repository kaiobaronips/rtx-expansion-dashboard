// PageHeader — header compacto no padrão do dashboard de referência.

export function PageHeader({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children?: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#E2E2E2] bg-white px-6 py-5">
      <div className="min-w-0">
        <h1 className="text-xl font-bold text-[#2E2E2E]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-[#767676]">{subtitle}</p>}
      </div>
      {children && <div className="flex shrink-0 items-center gap-2">{children}</div>}
    </div>
  )
}
