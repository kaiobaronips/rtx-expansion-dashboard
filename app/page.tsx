import Link from "next/link"
import { AlertTriangle, CalendarDays, CheckCircle2, CircleDollarSign, Target, TrendingUp, Users } from "lucide-react"
import { pracas, metaRunRateMVP } from "@/lib/data"
import { formatCurrency, formatPercent } from "@/lib/utils"
import EvolutionChart from "@/components/charts/EvolutionChart"
import { DataTable, MetricCard, Panel, StatusPill } from "@/components/dashboard/DashboardCards"

export default function HomePage() {
  const curitiba = pracas[0]
  const cornelio = pracas[1]
  const activePracas = pracas.filter((p) => p.status === "ativa").length
  const activeExecutivos = pracas.filter((p) => p.executivo.status !== "nao_sourced").length
  const activeAssessores = pracas.flatMap((p) => p.assessores).filter((a) => a.status !== "vaga_aberta").length

  const totalMetaMensal = pracas.reduce((sum, p) => sum + (p.projecoes[p.mesAtual]?.captacao ?? 0), 0)
  const aumTotal = pracas.reduce((sum, p) => sum + p.saldoAtual, 0)
  const captacaoMes = pracas.reduce((sum, p) => {
    const mesIdx = p.mesAtual > 0 ? p.mesAtual - 1 : 0
    return sum + (p.projecoes[mesIdx]?.realizadoSaldo ?? 0)
  }, 0)
  const atingimento = totalMetaMensal > 0 ? (captacaoMes / totalMetaMensal) * 100 : 0
  const pipelineAberto = pracas.reduce((sum, p) => sum + p.pipeline.reduce((acc, stage) => acc + stage.valorEstimado, 0), 0)
  const pipelinePonderado = pracas.reduce(
    (sum, p) => sum + p.pipeline.reduce((acc, stage) => acc + stage.valorEstimado * (stage.taxaConversao / 100), 0),
    0
  )
  const metaRestante = Math.max(totalMetaMensal - captacaoMes, 0)
  const coberturaPipeline = metaRestante > 0 ? pipelineAberto / metaRestante : 0

  const chartData = curitiba.projecoes.map((p, i) => ({
    label: p.label,
    curitiba: p.realizadoSaldo,
    cornelio: cornelio.projecoes[i - 1]?.realizadoSaldo ?? null,
    metaCuritiba: p.metaSaldo,
    metaCornelio: cornelio.projecoes[i - 1]?.metaSaldo ?? 0,
  }))

  const rankingRows = pracas.map((p) => {
    const meta = p.projecoes[p.mesAtual]?.captacao ?? 0
    const realizado = p.mesAtual > 0 ? p.projecoes[p.mesAtual - 1]?.realizadoSaldo ?? 0 : 0
    const percentual = meta > 0 ? (realizado / meta) * 100 : 0
    return [
      <Link key="nome" href={`/pracas/${p.slug}`} className="font-semibold text-foreground hover:text-primary">{p.nome}</Link>,
      p.classe,
      formatCurrency(realizado),
      formatCurrency(meta),
      formatPercent(percentual),
      <StatusPill key="status" tone={p.semaforo === "verde" ? "success" : p.semaforo === "vermelho" ? "danger" : "warning"}>
        {p.semaforo === "verde" ? "Verde" : p.semaforo === "vermelho" ? "Vermelho" : "Amarelo"}
      </StatusPill>,
    ]
  })

  const actionRows = [
    ["Curitiba", "Início marketing digital", "Diretoria de Expansão", "01/07/2026", <StatusPill key="a" tone="warning">Pendente</StatusPill>],
    ["Curitiba", "Cocktail Open RTX", "Operação local", "15-30/07/2026", <StatusPill key="b" tone="neutral">Planejado</StatusPill>],
    ["Cornélio Procópio", "Sourcing do executivo", "Expansão", "Antes de 01/08/2026", <StatusPill key="c" tone="danger">Crítico</StatusPill>],
    ["Todas", "Definir conector CRM", "Produto/Tech", "MVP", <StatusPill key="d" tone="warning">Em aberto</StatusPill>],
  ]

  return (
    <div className="space-y-6 p-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="ds-text-caption text-subtle-foreground">Visão executiva consolidada</p>
          <h1 className="ds-text-heading-lg mt-2 text-foreground">Dashboard Operacional de Expansão</h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Leitura executiva da expansão regional: AUM, captação, meta versus realizado, pipeline, governança e riscos por praça.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3">
          <CheckCircle2 className="h-5 w-5 text-warning" />
          <div>
            <p className="text-sm font-semibold text-foreground">Semáforo geral: Amarelo</p>
            <p className="text-xs text-muted-foreground">Pipeline e CRM ainda dependem de ativação operacional.</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="AUM total consolidado" value={formatCurrency(aumTotal)} helper={`Run-rate MVP: ${formatCurrency(metaRunRateMVP)}`} status="primary" />
        <MetricCard label="Captação líquida do mês" value={formatCurrency(captacaoMes)} helper={`${formatPercent(atingimento)} da meta mensal consolidada`} status="warning" />
        <MetricCard label="Pipeline aberto" value={formatCurrency(pipelineAberto)} helper={`Cobertura atual: ${coberturaPipeline.toFixed(1)}x`} status={coberturaPipeline >= 3 ? "success" : "danger"} />
        <MetricCard label="Praças / equipe ativa" value={`${activePracas} / ${activeExecutivos + activeAssessores}`} helper={`${activeExecutivos} executivo(s), ${activeAssessores} assessor(es)`} status="neutral" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Panel title="Evolução mensal do AUM" description="Meta acumulada versus realizado por praça no ciclo MVP.">
          <EvolutionChart data={chartData} />
        </Panel>

        <Panel title="Alertas críticos" description="Riscos que afetam execução, pipeline e governança.">
          <div className="space-y-3">
            {[
              { icon: AlertTriangle, title: "Cornélio sem executivo sourced", tone: "danger" as const, detail: "Bloqueia início comercial em agosto/2026." },
              { icon: TrendingUp, title: "Pipeline abaixo de 3x", tone: "warning" as const, detail: "Cobertura mínima recomendada ainda não atingida." },
              { icon: CircleDollarSign, title: "CRM não integrado", tone: "warning" as const, detail: "Dados comerciais permanecem manuais até a conexão." },
            ].map((item) => (
              <div key={item.title} className="rounded-md border border-border bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex gap-3">
                    <item.icon className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.detail}</p>
                    </div>
                  </div>
                  <StatusPill tone={item.tone}>{item.tone === "danger" ? "Crítico" : "Atenção"}</StatusPill>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Ranking de praças" description="Atingimento, meta e semáforo por cidade operacional." action={{ label: "Abrir cidades", href: "/pracas/curitiba" }}>
          <DataTable columns={["Praça", "Classe", "Realizado", "Meta", "Atingimento", "Semáforo"]} rows={rankingRows} />
        </Panel>

        <Panel title="Próximas ações da semana" description="Pendências executivas priorizadas pela governança.">
          <DataTable columns={["Praça", "Ação", "Responsável", "Prazo", "Status"]} rows={actionRows} />
        </Panel>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: Target, label: "Meta mensal consolidada", value: formatCurrency(totalMetaMensal) },
          { icon: TrendingUp, label: "Pipeline ponderado", value: formatCurrency(pipelinePonderado) },
          { icon: Users, label: "Assessores planejados", value: pracas.flatMap((p) => p.assessores).length.toString() },
          { icon: CalendarDays, label: "Governança semanal", value: "Não validada" },
          { icon: AlertTriangle, label: "Riscos ativos", value: "3" },
          { icon: CircleDollarSign, label: "Meta restante", value: formatCurrency(metaRestante) },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-4 rounded-lg border border-border bg-surface p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary-soft text-primary">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{item.value}</p>
              <p className="text-xs text-muted-foreground">{item.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
