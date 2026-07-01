import { DataTable, MetricCard, Panel, StatusPill } from "./DashboardCards"

type ModulePageProps = {
  title: string
  description: string
  metrics: Array<{ label: string; value: string; helper?: string; status?: "neutral" | "primary" | "success" | "warning" | "danger" }>
  columns: string[]
  rows: Array<Array<React.ReactNode>>
  risks?: Array<{ title: string; owner: string; due: string; tone: "success" | "warning" | "danger" | "neutral" }>
}

export function ModulePage({ title, description, metrics, columns, rows, risks = [] }: ModulePageProps) {
  return (
    <div className="space-y-6 p-6">
      <div>
        <p className="ds-text-caption text-subtle-foreground">Módulo operacional</p>
        <h1 className="ds-text-heading-lg mt-2 text-foreground">{title}</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel title={`${title} — base operacional`} description="Registros iniciais e campos principais conforme especificação do produto.">
          <DataTable columns={columns} rows={rows} />
        </Panel>

        <Panel title="Alertas e governança" description="Pendências que exigem acompanhamento executivo.">
          <div className="space-y-3">
            {(risks.length ? risks : [
              { title: "Integração CRM pendente", owner: "Produto", due: "Pré-go-live", tone: "warning" as const },
              { title: "Dados manuais em validação", owner: "Operação", due: "Semanal", tone: "neutral" as const },
              { title: "Semáforo automático em implantação", owner: "Tech", due: "MVP", tone: "neutral" as const },
            ]).map((risk) => (
              <div key={risk.title} className="rounded-md border border-border bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-foreground">{risk.title}</p>
                  <StatusPill tone={risk.tone}>{risk.tone === "danger" ? "Crítico" : risk.tone === "warning" ? "Atenção" : "Aberto"}</StatusPill>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Responsável: {risk.owner}</p>
                <p className="text-xs text-muted-foreground">Prazo: {risk.due}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  )
}
