"use client"

import { useParams } from "next/navigation"
import { useState } from "react"
import { getPracaBySlug } from "@/lib/data"
import { formatCurrency, formatPercent } from "@/lib/utils"
import { Plus, PlugZap, Pencil, Check } from "lucide-react"
import { Cancel as X } from "@/components/icons/attio"
import { Avatar } from "@/components/ui/Avatar"
import type { Assessor } from "@/lib/types"

export default function AssessoresPage() {
  const { slug } = useParams<{ slug: string }>()
  const praca = getPracaBySlug(slug)

  const [assessores, setAssessores] = useState<Assessor[]>(praca?.assessores ?? [])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValues, setEditValues] = useState<{ nome: string; meta: number }>({ nome: "", meta: 0 })
  const [showAddForm, setShowAddForm] = useState(false)
  const [newNome, setNewNome] = useState("")
  const [newMeta, setNewMeta] = useState("")

  if (!praca) return null

  function startEdit(a: Assessor) {
    setEditingId(a.id)
    setEditValues({ nome: a.nome, meta: a.meta })
  }

  function saveEdit() {
    setAssessores((prev) =>
      prev.map((a) => (a.id === editingId ? { ...a, nome: editValues.nome, meta: editValues.meta } : a))
    )
    setEditingId(null)
  }

  function addAssessor() {
    if (!newNome.trim()) return
    const novo: Assessor = {
      id: Date.now().toString(),
      nome: newNome.trim(),
      carteira: 0,
      meta: Number(newMeta) || 0,
      realizado: 0,
      reunioesSemana: 0,
      status: "vaga_aberta",
      tipo: "corretor_relacional",
    }
    setAssessores((prev) => [...prev, novo])
    setNewNome("")
    setNewMeta("")
    setShowAddForm(false)
  }

  function cancelAdd() {
    setNewNome("")
    setNewMeta("")
    setShowAddForm(false)
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5 rounded-[8px] border border-[#3780B7]/30 bg-[#3780B7]/5 px-3 py-1.5 text-xs text-[#3780B7]">
            <PlugZap className="h-3 w-3" />
            Dados via CRM — placeholder
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            disabled={showAddForm}
            className="flex items-center gap-1.5 rounded-[8px] bg-[#3780B7] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1a5cd4] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="h-3.5 w-3.5" />
            Novo Assessor
          </button>
        </div>

        <div className="overflow-hidden rounded-[4px] border border-[#E2E2E2]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E2E2E2] bg-[#E2E2E2]">
                <th className="px-4 py-3 text-left text-xs font-medium text-[#919191]">Assessor</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Meta</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Carteira</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Realizado</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">% Meta</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-[#919191]">Reuniões/sem</th>
                <th className="px-4 py-3 text-center text-xs font-medium text-[#919191]">Status</th>
                <th className="w-16 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {assessores.map((a) => {
                const pct = a.meta > 0 ? (a.realizado / a.meta) * 100 : 0
                const isEditing = editingId === a.id
                return (
                  <tr key={a.id} className="border-b border-[#E2E2E2] last:border-0 hover:bg-[#E2E2E2]/50">
                    <td className="px-4 py-3">
                      {isEditing ? (
                        <input
                          className="w-full rounded border border-[#3780B7] bg-transparent px-2 py-1 text-sm text-[#2E2E2E] outline-none"
                          value={editValues.nome}
                          onChange={(e) => setEditValues((v) => ({ ...v, nome: e.target.value }))}
                          autoFocus
                        />
                      ) : (
                        <div className="flex items-center gap-2.5">
                          <Avatar name={a.status === "vaga_aberta" ? undefined : a.nome} size="sm" />
                          <span className="font-medium text-[#2E2E2E]">{a.nome}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {isEditing ? (
                        <input
                          className="w-28 rounded border border-[#3780B7] bg-transparent px-2 py-1 text-right text-sm text-[#2E2E2E] outline-none"
                          type="number"
                          value={editValues.meta}
                          onChange={(e) => setEditValues((v) => ({ ...v, meta: Number(e.target.value) }))}
                        />
                      ) : (
                        <span className="text-[#919191]">{formatCurrency(a.meta)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right text-[#919191]">
                      {a.carteira > 0 ? formatCurrency(a.carteira) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-[#2E2E2E]">
                      {a.realizado > 0 ? formatCurrency(a.realizado) : "—"}
                    </td>
                    <td className={`px-4 py-3 text-right font-medium ${
                      a.meta === 0 ? "text-[#919191]" :
                      pct >= 95 ? "text-green-500" :
                      pct >= 80 ? "text-[#71B62B]" :
                      "text-[#f43f5e]"
                    }`}>
                      {a.meta > 0 ? formatPercent(pct) : "—"}
                    </td>
                    <td className="px-4 py-3 text-right text-[#919191]">
                      {a.reunioesSemana > 0 ? a.reunioesSemana : "—"}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`rounded-full px-2 py-0.5 text-xs ${
                        a.status === "ativo" ? "bg-[#15803D]/10 text-[#15803D]" :
                        a.status === "em_onboarding" ? "bg-[#71B62B]/10 text-[#71B62B]" :
                        "bg-[#E2E2E2] text-[#919191]"
                      }`}>
                        {a.status === "ativo" ? "Ativo" : a.status === "em_onboarding" ? "Onboarding" : "Vaga aberta"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {isEditing ? (
                        <div className="flex items-center justify-center gap-1">
                          <button onClick={saveEdit} className="rounded p-1 text-[#3780B7] hover:bg-[#3780B7]/10">
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button onClick={() => setEditingId(null)} className="rounded p-1 text-[#919191] hover:bg-[#E2E2E2]">
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button onClick={() => startEdit(a)} className="rounded p-1 text-[#919191] hover:bg-[#E2E2E2] hover:text-[#2E2E2E]">
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}

              {showAddForm && (
                <tr className="border-b border-[#E2E2E2] bg-[#3780B7]/5">
                  <td className="px-4 py-3">
                    <input
                      className="w-full rounded border border-[#3780B7] bg-white px-2 py-1 text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191]"
                      placeholder="Nome do assessor"
                      value={newNome}
                      onChange={(e) => setNewNome(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addAssessor()}
                      autoFocus
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      className="w-full rounded border border-[#3780B7] bg-white px-2 py-1 text-right text-sm text-[#2E2E2E] outline-none placeholder:text-[#919191]"
                      placeholder="Meta mensal"
                      type="number"
                      value={newMeta}
                      onChange={(e) => setNewMeta(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addAssessor()}
                    />
                  </td>
                  <td colSpan={5} />
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={addAssessor} className="rounded p-1 text-[#3780B7] hover:bg-[#3780B7]/10">
                        <Check className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={cancelAdd} className="rounded p-1 text-[#919191] hover:bg-[#E2E2E2]">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
