import { notFound } from "next/navigation"
import { getPracaBySlug } from "@/lib/data"
import { formatCurrency, formatPercent } from "@/lib/utils"
import { User, DollarSign, AlertTriangle } from "lucide-react"
import ComissaoExecutivoCard from "@/components/praca/ComissaoExecutivoCard"
import AssessoresResumoCard from "@/components/praca/AssessoresResumoCard"
import ProjecaoCaptacaoCard from "@/components/praca/ProjecaoCaptacaoCard"

function InfoCard({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-4">
      <p className="text-xs text-[#919191]">{label}</p>
      <p className={`mt-1 text-xl font-bold ${accent ? "text-[#3780B7]" : "text-[#2E2E2E]"}`}>{value}</p>
      {sub && <p className="mt-0.5 text-xs text-[#919191]">{sub}</p>}
    </div>
  )
}

export default async function PracaResumoPage({ params }: { params: Promise<{ slug: string }> }) {
  const praca = getPracaBySlug((await params).slug)
  if (!praca) notFound()

  const projecaoRTXm1 = praca.projecoes[0]
    ? praca.projecoes[0].metaSaldo * 0.02 - praca.projecoes[0].custoFixo
    : 0

  const mesIdx = praca.mesAtual > 0 ? praca.mesAtual - 1 : 0
  const mesRef = praca.projecoes[mesIdx]
  const mesLabel = mesRef?.label ?? "—"
  const captacaoMes = mesRef?.realizadoSaldo ?? 0
  const metaMes = mesRef?.captacao ?? 0
  const delta = captacaoMes - metaMes
  const deltaPct = metaMes > 0 ? (delta / metaMes) * 100 : 0
  const acumuladoTotal = praca.saldoAtual

  return (
    <div className="space-y-6">
      {/* Alerta de bloqueio */}
      {praca.status === "bloqueada" && (
        <div className="flex items-start gap-3 rounded-[4px] border border-[#f43f5e]/30 bg-[#f43f5e]/5 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#f43f5e]" />
          <div>
            <p className="font-semibold text-[#f43f5e]">Bloqueador Hard — Praça não pode iniciar</p>
            <p className="mt-0.5 text-sm text-[#5E5E5E]">
              O executivo local é obrigatório antes de qualquer operação comercial. Sem esse perfil,
              a praça permanece bloqueada. Início planejado: agosto/2026 (defasagem de 1 mês em relação a Curitiba).
            </p>
          </div>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <InfoCard
          label="Captação Total"
          value={formatCurrency(captacaoMes)}
          sub={mesLabel}
        />
        <InfoCard
          label="Meta Mês"
          value={formatCurrency(metaMes)}
          sub={mesLabel}
          accent
        />
        <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-4">
          <p className="text-xs text-[#919191]">Negativo</p>
          <p className={`mt-1 text-xl font-bold ${delta < 0 ? "text-[#f43f5e]" : "text-[#15803D]"}`}>
            {delta >= 0 ? "+" : ""}{formatCurrency(delta)}
          </p>
          <p className={`mt-0.5 text-xs font-medium ${delta < 0 ? "text-[#f43f5e]" : "text-[#15803D]"}`}>
            {deltaPct >= 0 ? "+" : ""}{formatPercent(Math.abs(deltaPct))} da meta · {mesLabel}
          </p>
        </div>
        <InfoCard
          label="Acumulado Total"
          value={formatCurrency(acumuladoTotal)}
          sub="Soma total da praça"
        />
      </div>

      {/* Executivo + Assessores */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Executivo */}
        <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
          <div className="mb-4 flex items-center gap-2">
            <User className="h-4 w-4 text-[#919191]" />
            <h3 className="text-sm font-semibold text-[#2E2E2E]">Executivo</h3>
          </div>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[8px] bg-[#E2E2E2] p-3">
                <p className="text-xs text-[#919191]">Carteira Própria</p>
                <p className="text-base font-bold text-[#2E2E2E]">{formatCurrency(praca.executivo.carteiraPropriaAtual)}</p>
                <p className="text-xs text-[#919191]">captação do executivo</p>
              </div>
              <div className="rounded-[8px] bg-[#E2E2E2] p-3">
                <p className="text-xs text-[#919191]">Meta Mensal</p>
                <p className="text-base font-bold text-[#2E2E2E]">{formatCurrency(metaMes)}</p>
                <p className="text-xs text-[#919191]">{mesLabel}</p>
              </div>
              <ComissaoExecutivoCard
                carteira={praca.executivo.carteiraPropriaAtual}
                captado={praca.executivo.carteiraPropriaAtual}
                meta={metaMes}
              />
            </div>
          </div>
        </div>

        {/* Assessores */}
        <AssessoresResumoCard />
      </div>

      {/* Projeção de Captação */}
      <ProjecaoCaptacaoCard
        projecoes={praca.projecoes.slice(0, 3)}
        custoFixoPadrao={praca.custoFixoAtual}
      />

      {/* Estrutura de Custos — full width */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-4 flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-[#919191]" />
          <h3 className="text-sm font-semibold text-[#2E2E2E]">Estrutura de Custos</h3>
        </div>
        <div className="grid grid-cols-1 gap-2 text-sm md:grid-cols-2 lg:grid-cols-3">
          {[
            { label: "Custo fixo atual (pré-estrutura)", value: formatCurrency(praca.custoFixoAtual) + "/mês", highlight: false },
            { label: "Custo com estrutura física", value: "R$ 10.000/mês", highlight: false },
            { label: "Gatilho estrutura física", value: formatCurrency(praca.gatilhoEstruturaFisica), highlight: true },
            { label: "Diretoria de Expansão", value: "0,30% s/ capital", highlight: false },
            { label: "Executivo (gestão)", value: "0,20% s/ capital total", highlight: false },
            { label: "Assessores (carteira própria)", value: "0,65–0,80% recorrente", highlight: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-[8px] bg-[#E2E2E2] px-4 py-2.5">
              <span className="text-[#5E5E5E]">{item.label}</span>
              <span className={item.highlight ? "font-semibold text-[#3780B7]" : "text-[#2E2E2E]"}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
