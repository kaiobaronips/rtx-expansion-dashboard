import Link from "next/link"
import { ArrowTr } from "@/components/icons/attio"
import { cn } from "@/lib/utils"

export function MetricCard({
  label,
  value,
  helper,
  status = "neutral",
}: {
  label: string
  value: string
  helper?: string
  status?: "neutral" | "primary" | "success" | "warning" | "danger"
}) {
  const statusClass = {
    neutral: "bg-surface-muted text-muted-foreground",
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    danger: "bg-danger-soft text-danger",
  }[status]

  return (
    <div className="rounded-lg border border-border bg-surface p-6 shadow-xs">
      <div className="flex items-start justify-between gap-4">
        <p className="ds-text-body-xs font-medium text-muted-foreground">{label}</p>
        <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-semibold", statusClass)}>
          {status === "neutral" ? "Atual" : status}
        </span>
      </div>
      <p className="mt-4 text-[28px] font-semibold leading-8 tracking-[-0.3px] text-foreground">{value}</p>
      {helper && <p className="mt-2 text-xs leading-5 text-muted-foreground">{helper}</p>}
    </div>
  )
}

export function Panel({
  title,
  description,
  children,
  action,
}: {
  title: string
  description?: string
  children: React.ReactNode
  action?: { label: string; href: string }
}) {
  return (
    <section className="rounded-lg border border-border bg-surface shadow-xs">
      <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <h2 className="ds-text-heading-sm text-foreground">{title}</h2>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {action && (
          <Link href={action.href} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover">
            {action.label}
            <ArrowTr className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
      <div className="p-6">{children}</div>
    </section>
  )
}

export function StatusPill({ tone, children }: { tone: "success" | "warning" | "danger" | "neutral"; children: React.ReactNode }) {
  const className = {
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    danger: "bg-danger-soft text-danger",
    neutral: "bg-surface-muted text-muted-foreground",
  }[tone]

  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", className)}>{children}</span>
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[]
  rows: Array<Array<React.ReactNode>>
}) {
  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[720px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border bg-surface-muted">
            {columns.map((column) => (
              <th key={column} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.04em] text-subtle-foreground">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-border last:border-b-0 hover:bg-surface-muted/70">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-4 py-3 text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
