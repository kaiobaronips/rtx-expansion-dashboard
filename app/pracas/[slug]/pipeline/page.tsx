import { notFound } from "next/navigation"
import { getPracaBySlug } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { Info } from "lucide-react"

const ETAPA_CORES = ["#3780B7", "#5F9BC8", "#71B62B", "#3780B7", "#15803D"]

const conversoesBenchmark = [
  { de: "Lead Gerado", para: "Qualificado", taxa: 40 },
  { de: "Qualificado", para: "Reunião", taxa: 60 },
  { de: "Reunião", para: "Proposta", taxa: 50 },
  { de: "Proposta", para: "Integralizado", taxa: 40 },
]

const widths = ["100%", "40%", "24%", "12%", "4.8%"]

export default async function PipelinePage({ params }: { params: Promise<{ slug: string }> }) {
  const praca = getPracaBySlug((await params).slug)
  if (!praca) notFound()

  const totalNoFunil = praca.pipeline.reduce((s, e) => s + e.quantidade, 0)
  const empty = totalNoFunil === 0

  return (
    <div className="space-y-6">
      {/* Benchmarks */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Info className="h-4 w-4 text-[#919191]" />
          <h3 className="text-sm font-semibold text-[#2E2E2E]">Benchmarks de Conversão (hipóteses de partida)</h3>
          <span className="rounded-full bg-[#E2E2E2] px-2 py-0.5 text-xs text-[#919191]">Recalibrar com dado real do MVP</span>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {conversoesBenchmark.map((c) => (
            <div key={c.de} className="rounded-[8px] bg-[#E2E2E2] p-3 text-center">
              <p className="text-xs text-[#919191]">{c.de} → {c.para}</p>
              <p className="mt-1 text-xl font-bold text-[#3780B7]">{c.taxa}%</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          <div className="rounded-[8px] bg-[#E2E2E2] p-3 text-center">
            <p className="text-xs text-[#919191]">Conversão Líquida Lead → Cotista</p>
            <p className="mt-1 text-lg font-bold text-[#71B62B]">~4,8%</p>
          </div>
          <div className="rounded-[8px] bg-[#E2E2E2] p-3 text-center">
            <p className="text-xs text-[#919191]">Ticket Médio Hipótese</p>
            <p className="mt-1 text-lg font-bold text-[#2E2E2E]">R$ 40.000,00</p>
          </div>
          <div className="rounded-[8px] bg-[#E2E2E2] p-3 text-center">
            <p className="text-xs text-[#919191]">Reuniões/semana (pico)</p>
            <p className="mt-1 text-lg font-bold text-[#5F9BC8]">
              {praca.slug === "curitiba" ? "4,4" : "3,9"} por assessor
            </p>
          </div>
        </div>
      </div>

      {/* Funil visual */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-5 text-sm font-semibold text-[#2E2E2E]">Funil de Captação — Dados Atuais</h3>

        {empty ? (
          <div className="flex flex-col items-center justify-center rounded-[4px] border border-dashed border-[#E2E2E2] py-12 text-center">
            <p className="text-[#919191]">Sem dados de pipeline ainda</p>
            <p className="mt-1 text-xs text-[#919191]">
              {praca.status === "bloqueada"
                ? "Praça bloqueada — aguardando sourcing do executivo"
                : "Os dados do CRM aparecerão aqui após a integração"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {praca.pipeline.map((etapa, i) => (
              <div key={etapa.nome}>
                <div className="mb-1 flex items-center justify-between text-xs text-[#919191]">
                  <span>{etapa.nome}</span>
                  <span>{etapa.quantidade} leads · {formatCurrency(etapa.valorEstimado)}</span>
                </div>
                <div className="h-10 rounded-[8px] bg-[#E2E2E2] overflow-hidden">
                  <div
                    className="h-full rounded-[8px] transition-all"
                    style={{
                      width: widths[i],
                      backgroundColor: ETAPA_CORES[i] + "33",
                      borderLeft: `3px solid ${ETAPA_CORES[i]}`,
                    }}
                  />
                </div>
                {i < praca.pipeline.length - 1 && (
                  <div className="my-1 flex items-center justify-center text-xs text-[#919191]">
                    ↓ {praca.pipeline[i].taxaConversao}% convertem
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Critério de qualificação */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-3 text-sm font-semibold text-[#2E2E2E]">Critério de Qualificação de Lead (3 critérios obrigatórios)</h3>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {[
            {
              num: "1",
              titulo: "Perfil",
              desc: "Empresário, médico, advogado, produtor rural, executivo ou investidor com capacidade declarada",
            },
            {
              num: "2",
              titulo: "Capacidade Financeira",
              desc: "≥ ticket mínimo do plano (R$ 5.000,00 EVOLVE / R$ 10.000,00 PRIVATE-PRO / R$ 50.000,00 SELECT)",
            },
            {
              num: "3",
              titulo: "Abertura para Reunião",
              desc: "Disponibilidade concreta para reunião comercial agendada",
            },
          ].map((c) => (
            <div key={c.num} className="rounded-[8px] bg-[#E2E2E2] p-4">
              <div className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#3780B7]/20 text-xs font-bold text-[#3780B7]">
                {c.num}
              </div>
              <p className="text-sm font-medium text-[#2E2E2E]">{c.titulo}</p>
              <p className="mt-1 text-xs text-[#919191]">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Curva back-loaded */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-3 text-sm font-semibold text-[#2E2E2E]">Ritmo Semanal — Curva Back-loaded</h3>
        <div className="mb-3 grid grid-cols-4 gap-3">
          {[
            { semana: "S1", pct: 20 },
            { semana: "S2", pct: 25 },
            { semana: "S3", pct: 25 },
            { semana: "S4", pct: 30 },
          ].map((s) => (
            <div key={s.semana} className="rounded-[8px] bg-[#E2E2E2] p-3 text-center">
              <p className="text-xs text-[#919191]">{s.semana}</p>
              <p className="text-xl font-bold text-[#3780B7]">{s.pct}%</p>
              <div className="mt-1 h-1.5 rounded-full bg-[#E2E2E2]">
                <div
                  className="h-full rounded-full bg-[#3780B7]"
                  style={{ width: `${s.pct / 30 * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#919191]">
          Acompanhamento por acumulado vs. meta — não por semana isolada. Indicador antecedente: cobertura de pipeline ≥ 3× a meta restante do mês.
        </p>
      </div>
    </div>
  )
}
