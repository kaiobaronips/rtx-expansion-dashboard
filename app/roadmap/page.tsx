import Link from "next/link"
import { cidadesRoadmap, metaEstadualPR } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { AlertTriangle } from "lucide-react"
import { ArrowRight } from "@/components/icons/attio"
import { PageHeader } from "@/components/layout/PageHeader"

const statusConfig = {
  ativa: { label: "Ativa", dot: "bg-[#15803D]", badge: "bg-[#15803D]/10 text-[#15803D]" },
  bloqueada: { label: "Bloqueada", dot: "bg-[#f43f5e]", badge: "bg-[#f43f5e]/10 text-[#f43f5e]" },
  planejada: { label: "Planejada", dot: "bg-[#919191]", badge: "bg-[#E2E2E2] text-[#919191]" },
}

export default function RoadmapPage() {
  const totalMetas = cidadesRoadmap.reduce((s, c) => s + c.metaMensal, 0)
  const ativas = cidadesRoadmap.filter((c) => c.status === "ativa").length
  const bloqueadas = cidadesRoadmap.filter((c) => c.status === "bloqueada").length

  const sequencia = ["Maringá", "Londrina", "Arapongas", "Curitiba", "Sorocaba", "SC", "São Paulo", "Cascavel"]

  return (
    <div className="min-h-full p-6 space-y-6">
      <PageHeader
        title="Roadmap Paraná"
        subtitle="Plano de expansão estadual — 13 unidades · meta R$ 10.000.000,00/mês"
      />

      {/* KPIs do roadmap */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Cidades Mapeadas", value: cidadesRoadmap.length.toString(), cor: "text-[#2E2E2E]" },
          { label: "Praças Ativas", value: ativas.toString(), cor: "text-[#3780B7]" },
          { label: "Bloqueadas", value: bloqueadas.toString(), cor: "text-[#f43f5e]" },
          { label: "Meta Estadual/mês", value: formatCurrency(metaEstadualPR), cor: "text-[#3780B7]" },
        ].map((item) => (
          <div key={item.label} className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-4 text-center">
            <p className={`text-2xl font-bold ${item.cor}`}>{item.value}</p>
            <p className="mt-1 text-xs text-[#919191]">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Sequência sugerida */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-3 text-sm font-semibold text-[#2E2E2E]">Sequência de Expansão Sugerida</h3>
        <div className="flex flex-wrap items-center gap-2">
          {sequencia.map((cidade, i) => (
            <div key={cidade} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 rounded-[8px] bg-[#E2E2E2] px-3 py-1.5 text-sm text-[#5E5E5E]">
                <span className="text-xs text-[#919191]">{i + 1}.</span>
                {cidade}
              </div>
              {i < sequencia.length - 1 && <ArrowRight className="h-3 w-3 text-[#E2E2E2]" />}
            </div>
          ))}
        </div>
      </div>

      {/* Tabela de cidades */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-4 text-sm font-semibold text-[#2E2E2E]">Mapa de Cidades</h3>
        <div className="overflow-hidden rounded-[4px] border border-[#E2E2E2]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E2E2] bg-[#E2E2E2]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#919191]">Cidade</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#919191]">Classe</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Meta/mês</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-[#919191]">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#919191]">Executivo</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-[#919191]">Obs.</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-[#919191]">Ação</th>
              </tr>
            </thead>
            <tbody>
              {cidadesRoadmap.map((cidade) => {
                const cfg = statusConfig[cidade.status]
                return (
                  <tr key={cidade.nome} className="border-b border-[#E2E2E2] last:border-0 hover:bg-[#E2E2E2]/50">
                    <td className="px-4 py-3 font-medium text-[#2E2E2E]">
                      {cidade.nome}
                      <span className="ml-1 text-xs text-[#919191]">{cidade.estado}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#919191]">{cidade.classe}</td>
                    <td className="px-4 py-3 text-right font-semibold text-[#2E2E2E]">{formatCurrency(cidade.metaMensal)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${cfg.badge}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#919191]">{cidade.executivo ?? "—"}</td>
                    <td className="px-4 py-3 text-xs">
                      {cidade.observacao ? (
                        <span className={cidade.status === "bloqueada" ? "text-[#f43f5e]" : "text-[#919191]"}>
                          {cidade.observacao}
                        </span>
                      ) : "—"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      {cidade.pracaSlug ? (
                        <Link
                          href={`/pracas/${cidade.pracaSlug}`}
                          className="rounded-[8px] bg-[#E2E2E2] px-3 py-1 text-xs text-[#5E5E5E] transition-colors hover:bg-[#E2E2E2] hover:text-[#2E2E2E]"
                        >
                          Ver praça
                        </Link>
                      ) : (
                        <span className="text-xs text-[#E2E2E2]">Planejada</span>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-[#E2E2E2] bg-[#E2E2E2]">
                <td colSpan={2} className="px-4 py-3 font-semibold text-[#2E2E2E]">Total Estadual</td>
                <td className="px-4 py-3 text-right font-bold text-[#3780B7]">{formatCurrency(totalMetas)}/mês</td>
                <td colSpan={4} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Alerta Cornélio */}
      <div className="flex items-start gap-3 rounded-[4px] border border-[#f43f5e]/30 bg-[#f43f5e]/5 p-4">
        <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#f43f5e]" />
        <div>
          <p className="font-semibold text-[#f43f5e]">Ação Urgente — Cornélio Procópio</p>
          <p className="mt-0.5 text-sm text-[#5E5E5E]">
            Sourcing do executivo local é o único bloqueador da segunda praça do MVP. Sem esse perfil, a praça não pode iniciar em agosto/2026 conforme planejado.
          </p>
        </div>
      </div>
    </div>
  )
}
