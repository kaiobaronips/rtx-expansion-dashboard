import { StatusPill } from "@/components/dashboard/DashboardCards"
import { formatCurrency } from "@/lib/utils"

export const modulePages = {
  crm: {
    title: "CRM",
    description: "Base executiva de leads, relacionamento comercial, status do funil, próximas ações e rastreabilidade da integração externa.",
    metrics: [
      { label: "Leads gerados", value: "0", helper: "Aguardando integração CRM", status: "warning" as const },
      { label: "Leads qualificados", value: "0", helper: "Critério: perfil, capacidade e abertura", status: "neutral" as const },
      { label: "Próximas ações vencidas", value: "0", helper: "Sem dados importados", status: "neutral" as const },
      { label: "Última sincronização", value: "Pendente", helper: "Conector ainda não configurado", status: "danger" as const },
    ],
    columns: ["Lead", "Praça", "Origem", "Etapa", "Responsável", "Status"],
    rows: [
      ["Base CRM externa", "Todas", "API/MCP", "Mapeamento", "Produto/Tech", <StatusPill key="s" tone="warning">Pendente</StatusPill>],
      ["Cadastro manual", "Curitiba", "Operação", "MVP", "Expansão", <StatusPill key="a" tone="neutral">Preparado</StatusPill>],
    ],
  },
  funil: {
    title: "Funil Comercial",
    description: "Controle das etapas obrigatórias: lead gerado, qualificado, reunião, proposta e cotista integralizado.",
    metrics: [
      { label: "Lead gerado", value: "0", helper: "5% probabilidade padrão", status: "neutral" as const },
      { label: "Lead qualificado", value: "0", helper: "15% probabilidade padrão", status: "neutral" as const },
      { label: "Reuniões realizadas", value: "0", helper: "30% probabilidade padrão", status: "neutral" as const },
      { label: "Cotistas integralizados", value: "0", helper: "100% probabilidade padrão", status: "neutral" as const },
    ],
    columns: ["Etapa", "Probabilidade", "Quantidade", "Valor potencial", "Valor ponderado", "Conversão"],
    rows: [
      ["Lead gerado", "5%", "0", formatCurrency(0), formatCurrency(0), "—"],
      ["Lead qualificado", "15%", "0", formatCurrency(0), formatCurrency(0), "—"],
      ["Reunião realizada", "30%", "0", formatCurrency(0), formatCurrency(0), "—"],
      ["Proposta apresentada", "60%", "0", formatCurrency(0), formatCurrency(0), "—"],
      ["Cotista integralizado", "100%", "0", formatCurrency(0), formatCurrency(0), "—"],
    ],
  },
  pipeline: {
    title: "Pipeline e Forecast",
    description: "Pipeline aberto, ponderado, meta restante e cobertura mínima de 3x por praça, executivo e assessor.",
    metrics: [
      { label: "Pipeline aberto", value: formatCurrency(0), helper: "Dados comerciais pendentes", status: "danger" as const },
      { label: "Pipeline ponderado", value: formatCurrency(0), helper: "Forecast calculado por etapa", status: "neutral" as const },
      { label: "Cobertura", value: "0.0x", helper: "Mínimo desejado: 3.0x", status: "danger" as const },
      { label: "Meta restante", value: formatCurrency(550000), helper: "Curitiba + Cornélio", status: "warning" as const },
    ],
    columns: ["Praça", "Pipeline aberto", "Ponderado", "Meta restante", "Cobertura", "Semáforo"],
    rows: [
      ["Curitiba", formatCurrency(0), formatCurrency(0), formatCurrency(300000), "0.0x", <StatusPill key="c" tone="danger">Vermelho</StatusPill>],
      ["Cornélio Procópio", formatCurrency(0), formatCurrency(0), formatCurrency(250000), "0.0x", <StatusPill key="p" tone="danger">Vermelho</StatusPill>],
    ],
  },
  leads: {
    title: "Leads",
    description: "Gestão dos leads e prospects com praça, origem, temperatura, responsável comercial e próxima ação.",
    metrics: [
      { label: "Leads ativos", value: "0", helper: "Aguardando CRM", status: "neutral" as const },
      { label: "Leads quentes", value: "0", helper: "Temperatura comercial", status: "neutral" as const },
      { label: "Sem próxima ação", value: "0", helper: "Alerta automático previsto", status: "neutral" as const },
      { label: "Duplicidades", value: "0", helper: "Tratamento previsto na integração", status: "neutral" as const },
    ],
    columns: ["Lead", "Praça", "Perfil", "Ticket potencial", "Temperatura", "Próxima ação"],
    rows: [["Importação CRM", "Todas", "A mapear", formatCurrency(0), "—", "Configurar conector"]],
  },
  executivos: {
    title: "Executivos",
    description: "Performance, carteira própria, concentração, captação da equipe e status de cada executivo de praça.",
    metrics: [
      { label: "Executivos vinculados", value: "1", helper: "Curitiba com candidato", status: "warning" as const },
      { label: "Executivos ativos", value: "0", helper: "Aguardando ativação", status: "warning" as const },
      { label: "Concentração crítica", value: "0", helper: "Limite: 60% por 2 meses", status: "neutral" as const },
      { label: "Praças sem executivo", value: "1", helper: "Cornélio Procópio", status: "danger" as const },
    ],
    columns: ["Executivo", "Praça", "Status", "Carteira própria", "Meta mensal", "Alerta"],
    rows: [
      ["Fernando Lopes", "Curitiba", <StatusPill key="f" tone="warning">Candidato</StatusPill>, formatCurrency(0), formatCurrency(300000), "Validar início"],
      ["Não sourced", "Cornélio Procópio", <StatusPill key="n" tone="danger">Bloqueado</StatusPill>, formatCurrency(0), formatCurrency(250000), "Sourcing obrigatório"],
    ],
  },
  assessores: {
    title: "Assessores",
    description: "Produtividade, onboarding, carteira, meta individual, comissão e alertas de performance da equipe comercial.",
    metrics: [
      { label: "Assessores planejados", value: "7", helper: "Curitiba + Cornélio", status: "primary" as const },
      { label: "Assessores ativos", value: "0", helper: "Todas as posições abertas", status: "danger" as const },
      { label: "Em onboarding", value: "0", helper: "Sem cadastro ativo", status: "neutral" as const },
      { label: "Abaixo da meta", value: "0", helper: "Sem operação iniciada", status: "neutral" as const },
    ],
    columns: ["Assessor", "Praça", "Status", "Meta", "Realizado", "Comissão"],
    rows: [
      ["Vaga 1", "Curitiba", <StatusPill key="v1" tone="warning">Aberta</StatusPill>, formatCurrency(50000), formatCurrency(0), "0,65%"],
      ["Vaga 2", "Curitiba", <StatusPill key="v2" tone="warning">Aberta</StatusPill>, formatCurrency(50000), formatCurrency(0), "0,65%"],
      ["Vaga 1", "Cornélio Procópio", <StatusPill key="v3" tone="warning">Aberta</StatusPill>, formatCurrency(50000), formatCurrency(0), "0,65%"],
    ],
  },
  financeiro: {
    title: "Financeiro",
    description: "AUM, captação bruta e líquida, custos fixos, comissões, fees e resultado operacional por praça.",
    metrics: [
      { label: "AUM consolidado", value: formatCurrency(0), helper: "Saldo atual", status: "neutral" as const },
      { label: "Custo fixo MVP", value: formatCurrency(12000), helper: "Curitiba + Cornélio pré-estrutura", status: "warning" as const },
      { label: "Fee expansão", value: "0,30%", helper: "Sobre capital por praça", status: "primary" as const },
      { label: "Resultado operacional", value: formatCurrency(-12000), helper: "Antes da captação", status: "danger" as const },
    ],
    columns: ["Praça", "AUM", "Custo fixo", "Marketing", "Estrutura", "Resultado"],
    rows: [
      ["Curitiba", formatCurrency(0), formatCurrency(6000), "A iniciar", "Pré-estrutura", formatCurrency(-6000)],
      ["Cornélio Procópio", formatCurrency(0), formatCurrency(6000), "Bloqueado", "Pré-estrutura", formatCurrency(-6000)],
    ],
  },
  governanca: {
    title: "Governança Semanal",
    description: "One-pager semanal por praça, decisões, responsáveis, prazos, pendências e histórico executivo.",
    metrics: [
      { label: "One-pagers válidos", value: "0", helper: "Sem preenchimento inicial", status: "danger" as const },
      { label: "Decisões registradas", value: "0", helper: "Histórico começa no kickoff", status: "neutral" as const },
      { label: "Pendências abertas", value: "4", helper: "Ações iniciais", status: "warning" as const },
      { label: "Ritual semanal", value: "Pendente", helper: "Segunda-feira semanal", status: "warning" as const },
    ],
    columns: ["Praça", "Semana", "Executivo", "Status", "Decisões", "Pendências"],
    rows: [
      ["Curitiba", "Kickoff", "Fernando Lopes", <StatusPill key="c" tone="warning">A preencher</StatusPill>, "—", "Marketing / evento"],
      ["Cornélio Procópio", "Pré-operação", "Não sourced", <StatusPill key="p" tone="danger">Inválido</StatusPill>, "—", "Executivo local"],
    ],
  },
  riscos: {
    title: "Riscos",
    description: "Identificação, classificação, priorização e acompanhamento de riscos por praça e categoria.",
    metrics: [
      { label: "Riscos críticos", value: "1", helper: "Cornélio sem executivo", status: "danger" as const },
      { label: "Riscos altos", value: "2", helper: "Pipeline e CRM", status: "warning" as const },
      { label: "Mitigados", value: "0", helper: "Sem histórico", status: "neutral" as const },
      { label: "Vencidos", value: "0", helper: "Prazos em abertura", status: "neutral" as const },
    ],
    columns: ["Risco", "Categoria", "Praça", "Responsável", "Criticidade", "Plano"],
    rows: [
      ["Falta de executivo", "Recrutamento", "Cornélio Procópio", "Expansão", <StatusPill key="r" tone="danger">Crítico</StatusPill>, "Sourcing obrigatório"],
      ["Pipeline abaixo de 3x", "Comercial", "Curitiba", "Executivo", <StatusPill key="p" tone="warning">Alto</StatusPill>, "Ativar CRM e geração de leads"],
      ["CRM externo pendente", "Tecnologia", "Todas", "Produto/Tech", <StatusPill key="t" tone="warning">Alto</StatusPill>, "Selecionar conector"],
    ],
  },
  pendencias: {
    title: "Pendências",
    description: "Plano de ação operacional com responsável, prioridade, status, prazo e próxima ação.",
    metrics: [
      { label: "Abertas", value: "4", helper: "Pendências iniciais do MVP", status: "warning" as const },
      { label: "Vencidas", value: "0", helper: "Sem prazos vencidos", status: "neutral" as const },
      { label: "Alta prioridade", value: "2", helper: "Sourcing e CRM", status: "danger" as const },
      { label: "Concluídas", value: "0", helper: "Sem histórico", status: "neutral" as const },
    ],
    columns: ["Pendência", "Categoria", "Praça", "Responsável", "Prioridade", "Prazo"],
    rows: [
      ["Selecionar CRM", "Tecnologia", "Todas", "Produto", <StatusPill key="crm" tone="danger">Alta</StatusPill>, "MVP"],
      ["Sourcing executivo local", "Recrutamento", "Cornélio Procópio", "Expansão", <StatusPill key="ex" tone="danger">Alta</StatusPill>, "Pré-agosto"],
      ["Preparar kickoff Curitiba", "Operacional", "Curitiba", "Operação", <StatusPill key="ki" tone="warning">Média</StatusPill>, "01/07/2026"],
    ],
  },
  relatorios: {
    title: "Relatórios",
    description: "Exportações executivas em PDF, Excel e CSV para visão consolidada, praça, funil, captação, riscos e governança.",
    metrics: [
      { label: "Relatórios obrigatórios", value: "11", helper: "Conforme especificação", status: "primary" as const },
      { label: "Exportações ativas", value: "0", helper: "PDF/Excel/CSV pendentes", status: "warning" as const },
      { label: "Filtros previstos", value: "10", helper: "Período, praça, responsável etc.", status: "primary" as const },
      { label: "Última geração", value: "Nunca", helper: "Aguardando dados", status: "neutral" as const },
    ],
    columns: ["Relatório", "Formato", "Filtro principal", "Status", "Destino", "Responsável"],
    rows: [
      ["Executivo consolidado", "PDF", "Período", <StatusPill key="e" tone="warning">Pendente</StatusPill>, "Diretoria", "Produto"],
      ["Pipeline", "CSV", "Praça / etapa", <StatusPill key="p" tone="warning">Pendente</StatusPill>, "Operação", "Tech"],
      ["Governança semanal", "PDF", "Praça / semana", <StatusPill key="g" tone="warning">Pendente</StatusPill>, "Diretoria", "Governança"],
    ],
  },
}
