"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { getPracaBySlug } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { ClipboardList, Plus } from "lucide-react"
import type { SemaforoStatus } from "@/lib/types"

const SEMAFORO_OPTS: { value: SemaforoStatus; label: string; cor: string }[] = [
  { value: "verde", label: "Verde ≥95%", cor: "bg-[#15803D]/20 text-[#15803D] border-[#15803D]/30" },
  { value: "amarelo", label: "Amarelo 80–94%", cor: "bg-[#71B62B]/20 text-[#71B62B] border-[#71B62B]/30" },
  { value: "vermelho", label: "Vermelho <80%", cor: "bg-[#f43f5e]/20 text-[#f43f5e] border-[#f43f5e]/30" },
]

type FormState = {
  saldoAtual: string
  novosCotistas: string
  reunioes: string
  pipelineAtivo: string
  semaforo: SemaforoStatus
  observacoes: string
}

export default function RitualPage() {
  const params = useParams()
  const praca = getPracaBySlug(params.slug as string)

  const [form, setForm] = useState<FormState>({
    saldoAtual: "",
    novosCotistas: "",
    reunioes: "",
    pipelineAtivo: "",
    semaforo: "verde",
    observacoes: "",
  })
  const [historico, setHistorico] = useState(praca?.rituais ?? [])
  const [saved, setSaved] = useState(false)

  if (!praca) return null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const semana = `W${Math.ceil(new Date().getDate() / 7)}/${new Date().getFullYear()}`
    const data = new Date().toLocaleDateString("pt-BR")
    setHistorico((prev) => [
      {
        semana,
        data,
        saldoAtual: Number(form.saldoAtual.replace(/\D/g, "")),
        novosCotistas: Number(form.novosCotistas),
        reunioesRealizadas: Number(form.reunioes),
        pipelineAtivo: Number(form.pipelineAtivo.replace(/\D/g, "")),
        semaforo: form.semaforo,
        observacoes: form.observacoes,
        acumuladoPercent: 0,
        metaAcumulada: 0,
      },
      ...prev,
    ])
    setForm({ saldoAtual: "", novosCotistas: "", reunioes: "", pipelineAtivo: "", semaforo: "verde", observacoes: "" })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const semaforoCor = {
    verde: "bg-[#15803D]",
    amarelo: "bg-[#71B62B]",
    vermelho: "bg-[#f43f5e]",
    cinza: "bg-[#919191]",
  }

  return (
    <div className="space-y-6">
      {/* Instrução */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-4">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-[#3780B7]" />
          <p className="text-sm font-semibold text-[#2E2E2E]">Ritual de Governança — Segunda-feira · 30 min</p>
        </div>
        <p className="mt-1 text-xs text-[#919191]">
          Conduzido por João Perez (Diretor de Expansão) + Kaio Pirolo (Gerente de Expansão). O executivo preenche este formulário <strong className="text-[#5E5E5E]">antes</strong> da reunião. Sem número pronto, não há reunião.
        </p>
      </div>

      {/* Formulário */}
      <form onSubmit={handleSubmit} className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[#2E2E2E]">One-pager Semanal</h3>
          <span className="text-xs text-[#919191]">{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" })}</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-xs text-[#919191]">Saldo Atual da Praça (R$)</label>
            <input
              className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] px-3 py-2 text-sm text-[#2E2E2E] placeholder-[#E2E2E2] focus:border-[#3780B7] focus:outline-none"
              placeholder="Ex: 800000"
              value={form.saldoAtual}
              onChange={(e) => setForm((f) => ({ ...f, saldoAtual: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#919191]">Novos Cotistas Integrados</label>
            <input
              type="number"
              min="0"
              className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] px-3 py-2 text-sm text-[#2E2E2E] placeholder-[#E2E2E2] focus:border-[#3780B7] focus:outline-none"
              placeholder="0"
              value={form.novosCotistas}
              onChange={(e) => setForm((f) => ({ ...f, novosCotistas: e.target.value }))}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#919191]">Reuniões Realizadas na Semana</label>
            <input
              type="number"
              min="0"
              className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] px-3 py-2 text-sm text-[#2E2E2E] placeholder-[#E2E2E2] focus:border-[#3780B7] focus:outline-none"
              placeholder="0"
              value={form.reunioes}
              onChange={(e) => setForm((f) => ({ ...f, reunioes: e.target.value }))}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#919191]">Pipeline Ativo Total (R$)</label>
            <input
              className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] px-3 py-2 text-sm text-[#2E2E2E] placeholder-[#E2E2E2] focus:border-[#3780B7] focus:outline-none"
              placeholder="Ex: 1500000"
              value={form.pipelineAtivo}
              onChange={(e) => setForm((f) => ({ ...f, pipelineAtivo: e.target.value }))}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs text-[#919191]">Semáforo da Semana</label>
          <div className="flex gap-2">
            {SEMAFORO_OPTS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setForm((f) => ({ ...f, semaforo: opt.value }))}
                className={`flex-1 rounded-[8px] border px-3 py-2.5 text-xs font-medium transition-all ${
                  form.semaforo === opt.value ? opt.cor : "border-[#E2E2E2] bg-[#E2E2E2] text-[#919191]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#919191]">Observações / Plano de Recuperação</label>
          <textarea
            rows={3}
            className="w-full rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] px-3 py-2 text-sm text-[#2E2E2E] placeholder-[#E2E2E2] focus:border-[#3780B7] focus:outline-none resize-none"
            placeholder="Obstáculos, ações de recuperação, insights do executivo..."
            value={form.observacoes}
            onChange={(e) => setForm((f) => ({ ...f, observacoes: e.target.value }))}
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#3780B7] py-2.5 text-sm font-semibold text-[#F9F9F9] transition-opacity hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          {saved ? "Registrado ✓" : "Registrar One-pager"}
        </button>
      </form>

      {/* Histórico */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <h3 className="mb-4 text-sm font-semibold text-[#2E2E2E]">Histórico de Rituais</h3>
        {historico.length === 0 ? (
          <div className="flex items-center justify-center rounded-[4px] border border-dashed border-[#E2E2E2] py-8 text-center">
            <p className="text-sm text-[#919191]">Nenhum ritual registrado ainda</p>
          </div>
        ) : (
          <div className="space-y-3">
            {historico.map((r, i) => (
              <div key={i} className="rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${semaforoCor[r.semaforo]}`} />
                    <span className="text-sm font-medium text-[#2E2E2E]">{r.semana}</span>
                    <span className="text-xs text-[#919191]">{r.data}</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  <div>
                    <p className="text-xs text-[#919191]">Saldo</p>
                    <p className="text-sm font-semibold text-[#2E2E2E]">{formatCurrency(r.saldoAtual)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#919191]">Cotistas</p>
                    <p className="text-sm font-semibold text-[#2E2E2E]">+{r.novosCotistas}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#919191]">Reuniões</p>
                    <p className="text-sm font-semibold text-[#2E2E2E]">{r.reunioesRealizadas}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#919191]">Pipeline</p>
                    <p className="text-sm font-semibold text-[#2E2E2E]">{formatCurrency(r.pipelineAtivo)}</p>
                  </div>
                </div>
                {r.observacoes && (
                  <p className="mt-2 text-xs text-[#919191]">"{r.observacoes}"</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
