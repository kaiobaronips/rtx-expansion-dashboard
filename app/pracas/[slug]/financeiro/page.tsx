import { notFound } from "next/navigation"
import { getPracaBySlug } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"

export default async function FinanceiroPage({ params }: { params: Promise<{ slug: string }> }) {
  const praca = getPracaBySlug((await params).slug)
  if (!praca) notFound()

  const totalCustoFixo = praca.projecoes.reduce((s, p) => s + p.custoFixo, 0)
  const totalRTXLiquido = praca.projecoes.reduce((s, p) => {
    const rtx = p.metaSaldo * 0.02 - p.custoFixo
    return s + (rtx > 0 ? rtx : 0)
  }, 0)

  return (
    <div className="space-y-6">
      {/* P&L por mês */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-4 text-sm font-semibold text-[#2E2E2E]">P&L Mensal da Praça (Projeção)</h3>
        <div className="overflow-hidden rounded-[4px] border border-[#E2E2E2]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E2E2] bg-[#E2E2E2]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#919191]">Mês</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Saldo (meta)</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Receita RTX (2%)</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Custo Fixo</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">RTX Líquido</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Realizado</th>
              </tr>
            </thead>
            <tbody>
              {praca.projecoes.map((p) => {
                const receita = p.metaSaldo * 0.02
                const liquido = receita - p.custoFixo
                return (
                  <tr key={p.mes} className="border-b border-[#E2E2E2] last:border-0 transition-colors hover:bg-[#F9F9F9]">
                    <td className="px-4 py-3 font-medium text-[#2E2E2E]">{p.label} <span className="text-xs text-[#919191]">(M{p.mes})</span></td>
                    <td className="px-4 py-3 text-right text-[#5E5E5E]">{formatCurrency(p.metaSaldo)}</td>
                    <td className="px-4 py-3 text-right text-[#2E2E2E]">{formatCurrency(receita)}</td>
                    <td className="px-4 py-3 text-right text-[#f43f5e]">({formatCurrency(p.custoFixo)})</td>
                    <td className={`px-4 py-3 text-right font-semibold ${liquido >= 0 ? "text-[#3780B7]" : "text-[#f43f5e]"}`}>
                      {liquido >= 0 ? "+" : ""}{formatCurrency(liquido)}
                    </td>
                    <td className="px-4 py-3 text-right text-[#919191]">
                      {p.realizadoSaldo !== null ? formatCurrency(p.realizadoSaldo) : "—"}
                    </td>
                  </tr>
                )
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-[#E2E2E2] bg-[#E2E2E2]">
                <td className="px-4 py-3 font-semibold text-[#2E2E2E]">Total 6 meses</td>
                <td className="px-4 py-3 text-right text-[#5E5E5E]">—</td>
                <td className="px-4 py-3 text-right text-[#2E2E2E]">{formatCurrency(praca.projecoes.reduce((s, p) => s + p.metaSaldo * 0.02, 0))}</td>
                <td className="px-4 py-3 text-right text-[#f43f5e]">({formatCurrency(totalCustoFixo)})</td>
                <td className="px-4 py-3 text-right font-bold text-[#3780B7]">+{formatCurrency(totalRTXLiquido)}</td>
                <td className="px-4 py-3 text-right text-[#919191]">—</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Estrutura de remuneração */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-4 text-sm font-semibold text-[#2E2E2E]">Estrutura de Remuneração — Todas as Camadas</h3>
        <div className="space-y-2">
          {[
            { camada: "Dividendo Cotista (fixo)", pct: "2,0%", base: "Saldo total da praça", cor: "text-[#3780B7]" },
            { camada: "Margem RTX (líquida fixa)", pct: "2,0%", base: "Saldo total da praça", cor: "text-[#3780B7]" },
            { camada: "Diretoria de Expansão", pct: "0,3%", base: "Capital da praça (por praça)", cor: "text-[#5F9BC8]" },
            { camada: "Executivo — gestão", pct: "0,2%", base: "Capital total da praça", cor: "text-[#5E5E5E]" },
            { camada: "Executivo — carteira própria", pct: "0,65–0,80%", base: "Carteira própria do executivo", cor: "text-[#5E5E5E]" },
            { camada: "Assessor — carteira própria", pct: "0,65–0,80%", base: "Carteira própria de cada assessor", cor: "text-[#5E5E5E]" },
          ].map((item) => (
            <div key={item.camada} className="flex items-center justify-between rounded-[8px] bg-[#E2E2E2] px-4 py-3">
              <div>
                <span className="text-sm text-[#5E5E5E]">{item.camada}</span>
                <p className="text-xs text-[#919191]">{item.base}</p>
              </div>
              <span className={`text-base font-bold ${item.cor}`}>{item.pct}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-[8px] border border-[#71B62B]/20 bg-[#71B62B]/5 p-3">
          <p className="text-xs text-[#71B62B]">
            Bruto implícito necessário ≈ <strong>5,3% a.m.</strong> (~80% a.a.) para cobrir todas as camadas — premissa-chave do modelo.
          </p>
        </div>
      </div>

      {/* Break-even */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
          <p className="text-xs text-[#919191]">Break-even (pré-estrutura)</p>
          <p className="mt-1 text-2xl font-bold text-[#2E2E2E]">R$ 300.000,00</p>
          <p className="mt-0.5 text-xs text-[#919191]">Custo fixo R$ 6.000,00 ÷ 2% = R$ 300.000,00 saldo</p>
        </div>
        <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
          <p className="text-xs text-[#919191]">Break-even (com estrutura)</p>
          <p className="mt-1 text-2xl font-bold text-[#2E2E2E]">R$ 500.000,00</p>
          <p className="mt-0.5 text-xs text-[#919191]">Custo fixo R$ 10.000,00 ÷ 2% = R$ 500.000,00 saldo</p>
        </div>
      </div>
    </div>
  )
}
