"use client"

import { useState } from "react"
import { TrendingUp, Plus, Trash2 } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import type { MesProjecao } from "@/lib/types"

export default function ProjecaoCaptacaoCard({
  projecoes: inicial,
  custoFixoPadrao,
}: {
  projecoes: MesProjecao[]
  custoFixoPadrao: number
}) {
  const [meses, setMeses] = useState<MesProjecao[]>(inicial)

  function update(idx: number, campo: "label" | "metaSaldo" | "captacao", valor: string) {
    setMeses((prev) =>
      prev.map((m, i) =>
        i === idx
          ? { ...m, [campo]: campo === "label" ? valor : Number(valor) || 0 }
          : m
      )
    )
  }

  function addMes() {
    setMeses((prev) => [
      ...prev,
      {
        mes: (prev[prev.length - 1]?.mes ?? 0) + 1,
        label: "",
        metaSaldo: 0,
        realizadoSaldo: null,
        rtxLiquido: null,
        custoFixo: custoFixoPadrao,
        captacao: 0,
      },
    ])
  }

  function removeMes(idx: number) {
    setMeses((prev) => prev.filter((_, i) => i !== idx))
  }

  return (
    <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-[#919191]" />
        <h3 className="text-sm font-semibold text-[#2E2E2E]">Projeção de Captação</h3>
      </div>

      <div className="space-y-2">
        {meses.map((m, idx) => {
          const rtx = m.metaSaldo * 0.02 - m.custoFixo
          return (
            <div key={idx} className="group rounded-[8px] bg-[#E2E2E2] px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <input
                  value={m.label}
                  onChange={(e) => update(idx, "label", e.target.value)}
                  placeholder={`Mês ${m.mes}`}
                  className="w-28 rounded border border-transparent bg-transparent px-1 py-0.5 text-sm text-[#5E5E5E] outline-none placeholder:text-[#919191] hover:border-[#E2E2E2] focus:border-[#3780B7] focus:bg-white transition-colors"
                />
                <div className="flex items-center gap-1">
                  <span className="text-xs text-[#919191]">R$</span>
                  <input
                    type="number"
                    value={m.metaSaldo || ""}
                    onChange={(e) => update(idx, "metaSaldo", e.target.value)}
                    placeholder="0"
                    className="w-28 rounded border border-transparent bg-transparent px-1 py-0.5 text-right text-sm font-semibold text-[#2E2E2E] outline-none placeholder:text-[#919191] hover:border-[#E2E2E2] focus:border-[#3780B7] focus:bg-white transition-colors"
                  />
                  <button
                    onClick={() => removeMes(idx)}
                    aria-label="Excluir mês"
                    className="rounded p-1 text-[#919191] opacity-0 transition-all hover:bg-[#f43f5e]/10 hover:text-[#f43f5e] group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-[#919191]">
                  <span>+ R$</span>
                  <input
                    type="number"
                    value={m.captacao || ""}
                    onChange={(e) => update(idx, "captacao", e.target.value)}
                    placeholder="0"
                    className="w-24 rounded border border-transparent bg-transparent px-1 py-0.5 text-xs text-[#919191] outline-none placeholder:text-[#919191] hover:border-[#E2E2E2] focus:border-[#3780B7] focus:bg-white transition-colors"
                  />
                  <span>captação</span>
                </div>
                <span className={`text-xs ${rtx >= 0 ? "text-[#3780B7]" : "text-[#f43f5e]"}`}>
                  RTX: {rtx >= 0 ? "+" : ""}{formatCurrency(rtx)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      <button
        onClick={addMes}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-[8px] border border-dashed border-[#E2E2E2] py-2 text-sm text-[#919191] transition-colors hover:border-[#3780B7] hover:text-[#3780B7]"
      >
        <Plus className="h-4 w-4" />
        Adicionar mês
      </button>
    </div>
  )
}
