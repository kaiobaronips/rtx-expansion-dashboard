import type { Praca, CidadeRoadmap } from "./types"

export const pracas: Praca[] = [
  {
    id: "curitiba",
    slug: "curitiba",
    nome: "Curitiba",
    estado: "PR",
    classe: "Hub (Tier A)",
    status: "ativa",
    mesAtual: 0,
    saldoAtual: 0,
    semaforo: "amarelo",
    inicioMarketing: "01/07/2026",
    eventoLancamento: "15–30/07/2026 — Cocktail Open RTX",
    gatilhoEstruturaFisica: 3_000_000,
    custoFixoAtual: 6_000,
    ticketMedioHipotese: 40_000,
    concentracaoExecutivo: 0.60,
    executivo: {
      nome: "Fernando Lopes",
      carteiraPropriaAtual: 0,
      status: "candidato",
    },
    assessores: [
      { id: "c1", nome: "Vaga 1", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "mercado_financeiro" },
      { id: "c2", nome: "Vaga 2", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "corretor_relacional" },
      { id: "c3", nome: "Vaga 3", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "corretor_relacional" },
      { id: "c4", nome: "Vaga 4", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "mercado_financeiro" },
    ],
    pipeline: [
      { nome: "Lead Gerado", quantidade: 0, valorEstimado: 0, taxaConversao: 40 },
      { nome: "Qualificado", quantidade: 0, valorEstimado: 0, taxaConversao: 60 },
      { nome: "Reunião", quantidade: 0, valorEstimado: 0, taxaConversao: 50 },
      { nome: "Proposta", quantidade: 0, valorEstimado: 0, taxaConversao: 40 },
      { nome: "Integralizado", quantidade: 0, valorEstimado: 0, taxaConversao: 100 },
    ],
    rituais: [],
    projecoes: [
      { mes: 1, label: "Jul/26", metaSaldo: 300_000,  realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 300_000 },
      { mes: 2, label: "Ago/26", metaSaldo: 800_000,  realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 500_000 },
      { mes: 3, label: "Set/26", metaSaldo: 1_500_000, realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 700_000 },
      { mes: 4, label: "Out/26", metaSaldo: 1_800_000, realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 300_000 },
      { mes: 5, label: "Nov/26", metaSaldo: 2_300_000, realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 500_000 },
      { mes: 6, label: "Dez/26", metaSaldo: 3_000_000, realizadoSaldo: null, rtxLiquido: null, custoFixo: 10_000, captacao: 700_000 },
    ],
  },
  {
    id: "cornelio-procopio",
    slug: "cornelio-procopio",
    nome: "Cornélio Procópio",
    estado: "PR",
    classe: "Regional",
    status: "bloqueada",
    mesAtual: 0,
    saldoAtual: 0,
    semaforo: "vermelho",
    inicioMarketing: "01/08/2026",
    eventoLancamento: "15–30/08/2026 — Cocktail Open RTX",
    gatilhoEstruturaFisica: 1_100_000,
    custoFixoAtual: 6_000,
    ticketMedioHipotese: 40_000,
    concentracaoExecutivo: 0.65,
    executivo: {
      nome: "Não sourced",
      carteiraPropriaAtual: 0,
      status: "nao_sourced",
    },
    assessores: [
      { id: "p1", nome: "Vaga 1", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "corretor_relacional" },
      { id: "p2", nome: "Vaga 2", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "corretor_relacional" },
      { id: "p3", nome: "Vaga 3", carteira: 0, meta: 50_000, realizado: 0, reunioesSemana: 0, status: "vaga_aberta", tipo: "mercado_financeiro" },
    ],
    pipeline: [
      { nome: "Lead Gerado", quantidade: 0, valorEstimado: 0, taxaConversao: 40 },
      { nome: "Qualificado", quantidade: 0, valorEstimado: 0, taxaConversao: 60 },
      { nome: "Reunião", quantidade: 0, valorEstimado: 0, taxaConversao: 50 },
      { nome: "Proposta", quantidade: 0, valorEstimado: 0, taxaConversao: 40 },
      { nome: "Integralizado", quantidade: 0, valorEstimado: 0, taxaConversao: 100 },
    ],
    rituais: [],
    projecoes: [
      { mes: 1, label: "Ago/26", metaSaldo: 250_000,   realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 250_000 },
      { mes: 2, label: "Set/26", metaSaldo: 600_000,   realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 350_000 },
      { mes: 3, label: "Out/26", metaSaldo: 1_100_000,  realizadoSaldo: null, rtxLiquido: null, custoFixo: 6_000,  captacao: 500_000 },
      { mes: 4, label: "Nov/26", metaSaldo: 1_550_000,  realizadoSaldo: null, rtxLiquido: null, custoFixo: 10_000, captacao: 450_000 },
      { mes: 5, label: "Dez/26", metaSaldo: 2_050_000,  realizadoSaldo: null, rtxLiquido: null, custoFixo: 10_000, captacao: 500_000 },
      { mes: 6, label: "Jan/27", metaSaldo: 2_600_000,  realizadoSaldo: null, rtxLiquido: null, custoFixo: 10_000, captacao: 550_000 },
    ],
  },
]

export const cidadesRoadmap: CidadeRoadmap[] = [
  { nome: "Curitiba",          estado: "PR", classe: "Hub (Tier A)",  metaMensal: 2_000_000, status: "ativa",     pracaSlug: "curitiba",          executivo: "Fernando Lopes" },
  { nome: "Cornélio Procópio", estado: "PR", classe: "Regional",      metaMensal: 1_100_000, status: "bloqueada", pracaSlug: "cornelio-procopio", observacao: "⚠️ Executivo não sourced — hard blocker" },
  { nome: "Londrina",          estado: "PR", classe: "Hub",           metaMensal: 1_500_000, status: "planejada" },
  { nome: "Maringá",           estado: "PR", classe: "Hub",           metaMensal: 1_500_000, status: "planejada" },
  { nome: "Paranavaí",         estado: "PR", classe: "Hub regional",  metaMensal: 1_000_000, status: "planejada", observacao: "Descoped do MVP" },
  { nome: "Arapongas",         estado: "PR", classe: "Intermediária", metaMensal: 600_000,   status: "planejada" },
  { nome: "Cascavel",          estado: "PR", classe: "Tier A",        metaMensal: 600_000,   status: "planejada" },
  { nome: "Foz do Iguaçu",    estado: "PR", classe: "Intermediária", metaMensal: 600_000,   status: "planejada" },
  { nome: "Umuarama",          estado: "PR", classe: "Intermediária", metaMensal: 600_000,   status: "planejada" },
  { nome: "Pato Branco",       estado: "PR", classe: "Compacta",      metaMensal: 300_000,   status: "planejada" },
  { nome: "Toledo",            estado: "PR", classe: "Compacta",      metaMensal: 300_000,   status: "planejada" },
  { nome: "Guarapuava",        estado: "PR", classe: "Compacta",      metaMensal: 300_000,   status: "planejada" },
  { nome: "Campo Mourão",      estado: "PR", classe: "Compacta",      metaMensal: 300_000,   status: "planejada" },
  { nome: "Francisco Beltrão", estado: "PR", classe: "Compacta",      metaMensal: 300_000,   status: "planejada" },
]

export function getPracaBySlug(slug: string): Praca | undefined {
  return pracas.find((p) => p.slug === slug)
}

export const metaEstadualPR = 10_000_000
export const totalCidadesPR = 13
export const metaRunRateMVP = 5_600_000
export const custoFixoTotalMVP = 88_000
export const rtxLiquidoRunRateM6 = 92_000
