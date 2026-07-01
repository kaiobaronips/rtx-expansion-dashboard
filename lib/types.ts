export type SemaforoStatus = "verde" | "amarelo" | "vermelho" | "cinza"
export type StatusPraca = "ativa" | "planejada" | "bloqueada"
export type ClassePraca = "Hub (Tier A)" | "Hub" | "Hub regional" | "Tier A" | "Intermediária" | "Compacta" | "Regional"

export interface Assessor {
  id: string
  nome: string
  carteira: number
  meta: number
  realizado: number
  reunioesSemana: number
  status: "ativo" | "em_onboarding" | "prospectado" | "vaga_aberta"
  tipo: "mercado_financeiro" | "corretor_relacional"
}

export interface Executivo {
  nome: string
  carteiraPropriaAtual: number
  status: "confirmado" | "candidato" | "nao_sourced"
}

export interface PipelineEtapa {
  nome: string
  quantidade: number
  valorEstimado: number
  taxaConversao: number
}

export interface RitualSemanal {
  semana: string
  data: string
  saldoAtual: number
  novosCotistas: number
  reunioesRealizadas: number
  pipelineAtivo: number
  semaforo: SemaforoStatus
  observacoes: string
  acumuladoPercent: number
  metaAcumulada: number
}

export interface MesProjecao {
  mes: number
  label: string
  metaSaldo: number
  realizadoSaldo: number | null
  rtxLiquido: number | null
  custoFixo: number
  captacao: number
}

export interface Praca {
  id: string
  slug: string
  nome: string
  estado: string
  classe: ClassePraca
  status: StatusPraca
  mesAtual: number
  saldoAtual: number
  executivo: Executivo
  assessores: Assessor[]
  pipeline: PipelineEtapa[]
  rituais: RitualSemanal[]
  projecoes: MesProjecao[]
  semaforo: SemaforoStatus
  inicioMarketing: string
  eventoLancamento: string
  gatilhoEstruturaFisica: number
  custoFixoAtual: number
  ticketMedioHipotese: number
  concentracaoExecutivo: number
}

export interface CidadeRoadmap {
  nome: string
  estado: string
  classe: ClassePraca
  metaMensal: number
  status: StatusPraca
  pracaSlug?: string
  executivo?: string
  observacao?: string
}
