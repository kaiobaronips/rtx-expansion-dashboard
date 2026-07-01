"use client"

import { useEffect, useState } from "react"
import { formatCurrency, formatPercent } from "@/lib/utils"

export default function ComissaoExecutivoCard({
  carteira,
  captado,
  meta,
}: {
  carteira: number
  captado: number
  meta: number
}) {
  const progressoReal = meta > 0 ? (captado / meta) * 100 : 0
  const progressoBarra = Math.min(progressoReal, 100)
  const bateuMeta = meta > 0 && captado >= meta

  const taxa = bateuMeta ? 0.8 : 0.65
  const comissao = carteira * (taxa / 100)

  // Cor da barra conforme proximidade da meta
  const cor =
    progressoReal >= 100
      ? "#15803D" // verde
      : progressoReal >= 50
      ? "#A16207" // amarelo
      : "#f43f5e" // vermelho

  // Anima a barra de 0 até o valor alvo ao montar
  const [largura, setLargura] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setLargura(progressoBarra), 80)
    return () => clearTimeout(t)
  }, [progressoBarra])

  return (
    <div className="col-span-2 rounded-[8px] bg-[#E2E2E2] p-4">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="text-xs text-[#919191]">Comissão sobre a carteira</p>
          <p className="mt-0.5 text-xl font-bold text-[#2E2E2E]">{formatCurrency(comissao)}</p>
        </div>
        <div className="text-right">
          <span
            className="rounded-full px-2 py-0.5 text-xs font-semibold"
            style={{ color: cor, backgroundColor: `${cor}1a` }}
          >
            {bateuMeta ? "0,80% · meta batida" : "0,65% · abaixo da meta"}
          </span>
        </div>
      </div>

      {/* Barra de carregamento */}
      <div className="h-3 w-full overflow-hidden rounded-full bg-[#E2E2E2]">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${largura}%`, backgroundColor: cor }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="text-[#919191]">
          {formatCurrency(captado)} captado
        </span>
        <span className="font-medium" style={{ color: cor }}>
          {formatPercent(progressoReal)} da meta
        </span>
        <span className="text-[#919191]">
          Meta: {formatCurrency(meta)}
        </span>
      </div>
    </div>
  )
}
