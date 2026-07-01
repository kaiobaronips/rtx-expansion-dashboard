"use client"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ReferenceLine,
} from "recharts"
import { formatCurrency } from "@/lib/utils"

interface DataPoint {
  label: string
  curitiba?: number | null
  cornelio?: number | null
  metaCuritiba: number
  metaCornelio: number
}

interface Props {
  data: DataPoint[]
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-[8px] border border-[#E2E2E2] bg-[#E2E2E2] p-3 text-xs shadow-xl">
      <p className="mb-2 font-semibold text-[#2E2E2E]">{label}</p>
      {payload.map((entry: any) => (
        <p key={entry.dataKey} style={{ color: entry.color }} className="mb-0.5">
          {entry.name}: {formatCurrency(entry.value ?? 0)}
        </p>
      ))}
    </div>
  )
}

export default function EvolutionChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E2E2" vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fill: "#919191", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => formatCurrency(v)}
          tick={{ fill: "#919191", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
          width={72}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: 11, color: "#919191" }}
          iconType="circle"
          iconSize={8}
        />
        <Line
          dataKey="metaCuritiba"
          name="Meta Curitiba"
          stroke="#E2E2E2"
          strokeDasharray="5 4"
          strokeWidth={1.5}
          dot={false}
        />
        <Line
          dataKey="metaCornelio"
          name="Meta Cornélio"
          stroke="#E2E2E2"
          strokeDasharray="5 4"
          strokeWidth={1.5}
          dot={false}
        />
        <Line
          dataKey="curitiba"
          name="Curitiba"
          stroke="#3780B7"
          strokeWidth={2.5}
          dot={{ fill: "#3780B7", r: 4 }}
          connectNulls={false}
        />
        <Line
          dataKey="cornelio"
          name="Cornélio P."
          stroke="#5F9BC8"
          strokeWidth={2.5}
          dot={{ fill: "#5F9BC8", r: 4 }}
          connectNulls={false}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
