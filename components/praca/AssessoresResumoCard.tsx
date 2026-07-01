"use client"

import { useState } from "react"
import { Users, Plus, Trash2, X } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import type { Assessor } from "@/lib/types"

export default function AssessoresResumoCard() {
  const [assessores, setAssessores] = useState<Assessor[]>([])
  const [modalAberto, setModalAberto] = useState(false)
  const [form, setForm] = useState({ nome: "", meta: "", realizado: "" })
  const [erro, setErro] = useState("")

  function abrirModal() {
    setForm({ nome: "", meta: "", realizado: "" })
    setErro("")
    setModalAberto(true)
  }

  function confirmar() {
    if (!form.nome.trim()) {
      setErro("Informe o nome do assessor.")
      return
    }
    setAssessores((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        nome: form.nome.trim(),
        carteira: 0,
        meta: Number(form.meta) || 0,
        realizado: Number(form.realizado) || 0,
        reunioesSemana: 0,
        status: "vaga_aberta",
        tipo: "corretor_relacional",
      },
    ])
    setModalAberto(false)
  }

  function removeAssessor(id: string) {
    setAssessores((prev) => prev.filter((a) => a.id !== id))
  }

  return (
    <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
      <div className="mb-4 flex items-center gap-2">
        <Users className="h-4 w-4 text-[#919191]" />
        <h3 className="text-sm font-semibold text-[#2E2E2E]">Assessores</h3>
      </div>

      {assessores.length > 0 && (
        <div className="max-h-[280px] space-y-2 overflow-y-auto pr-1">
          {assessores.map((assessor) => (
            <div
              key={assessor.id}
              className="group flex items-center gap-3 rounded-[8px] bg-[#E2E2E2] px-4 py-2.5"
            >
              <div className="h-7 w-7 flex-shrink-0 rounded-full bg-[#E2E2E2] flex items-center justify-center text-xs font-bold text-[#5E5E5E]">
                {assessor.nome.trim().charAt(0).toUpperCase() || "?"}
              </div>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-[#2E2E2E]">
                {assessor.nome}
              </span>
              <div className="flex flex-shrink-0 items-center gap-4 text-right">
                <div>
                  <p className="text-[10px] text-[#919191]">Meta</p>
                  <p className="text-xs text-[#2E2E2E]">{formatCurrency(assessor.meta)}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#919191]">Captado</p>
                  <p className="text-xs font-semibold text-[#2E2E2E]">{formatCurrency(assessor.realizado)}</p>
                </div>
              </div>
              <button
                onClick={() => removeAssessor(assessor.id)}
                aria-label="Excluir assessor"
                className="flex-shrink-0 rounded p-1.5 text-[#919191] opacity-0 transition-all hover:bg-[#f43f5e]/10 hover:text-[#f43f5e] group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={abrirModal}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-[8px] border border-dashed border-[#E2E2E2] py-2 text-sm text-[#919191] transition-colors hover:border-[#3780B7] hover:text-[#3780B7]"
      >
        <Plus className="h-4 w-4" />
        Adicionar assessor
      </button>

      {/* Modal */}
      {modalAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setModalAberto(false)}
        >
          <div
            className="w-full max-w-sm rounded-[4px] border border-[#E2E2E2] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#2E2E2E]">Novo Assessor</h3>
              <button
                onClick={() => setModalAberto(false)}
                className="rounded p-1 text-[#919191] hover:bg-[#E2E2E2] hover:text-[#2E2E2E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5E5E5E]">Nome do Assessor</label>
                <input
                  value={form.nome}
                  onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                  placeholder="Nome completo"
                  autoFocus
                  className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#F9F9F9] px-3 py-2 text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191] focus:border-[#3780B7] focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5E5E5E]">Meta mensal (R$)</label>
                <input
                  type="number"
                  value={form.meta}
                  onChange={(e) => setForm((f) => ({ ...f, meta: e.target.value }))}
                  placeholder="0"
                  className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#F9F9F9] px-3 py-2 text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191] focus:border-[#3780B7] focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#5E5E5E]">Valor captado no mês (R$)</label>
                <input
                  type="number"
                  value={form.realizado}
                  onChange={(e) => setForm((f) => ({ ...f, realizado: e.target.value }))}
                  placeholder="0"
                  className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#F9F9F9] px-3 py-2 text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191] focus:border-[#3780B7] focus:bg-white transition-colors"
                />
              </div>

              {erro && <p className="text-xs text-[#f43f5e]">{erro}</p>}
            </div>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setModalAberto(false)}
                className="flex-1 rounded-[8px] border border-[#E2E2E2] py-2 text-sm text-[#5E5E5E] transition-colors hover:bg-[#E2E2E2]"
              >
                Cancelar
              </button>
              <button
                onClick={confirmar}
                className="flex-1 rounded-[8px] bg-[#3780B7] py-2 text-sm font-medium text-white transition-colors hover:bg-[#1a5cd4]"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
