import { PlugZap, Database, Bell, Users } from "lucide-react"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"

const crms = [
  { nome: "HubSpot", desc: "CRM completo com automação de vendas e pipeline visual", status: "disponível" },
  { nome: "Salesforce", desc: "Plataforma enterprise com relatórios avançados", status: "disponível" },
  { nome: "Pipedrive", desc: "Focado em pipeline de vendas — fácil adoção", status: "disponível" },
  { nome: "RD Station CRM", desc: "CRM brasileiro com boa integração local", status: "disponível" },
  { nome: "Planilha (Google Sheets)", desc: "Integração via API para dados manuais durante o MVP", status: "disponível" },
]

export default function ConfiguracoesPage() {
  return (
    <div className="min-h-full p-6 space-y-6">
      <PageHeader
        title="Configurações"
        subtitle="Integrações, CRM e preferências do dashboard"
      />

      {/* CRM */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-4 flex items-center gap-2">
          <PlugZap className="h-4 w-4 text-[#3780B7]" />
          <h3 className="text-sm font-semibold text-[#2E2E2E]">Integração CRM</h3>
          <Badge tone="amarelo">Pendente</Badge>
        </div>
        <p className="mb-4 text-sm text-[#919191]">
          O CRM ainda não foi escolhido. Assim que selecionado, os dados de assessores e pipeline serão importados automaticamente via API.
          Os dados das abas Pipeline e Assessores deixarão de ser placeholders e passarão a exibir dados em tempo real.
        </p>
        <div className="space-y-2">
          {crms.map((crm) => (
            <div key={crm.nome} className="flex items-center justify-between rounded-[8px] bg-[#E2E2E2] px-4 py-3">
              <div>
                <p className="text-sm font-medium text-[#2E2E2E]">{crm.nome}</p>
                <p className="text-xs text-[#919191]">{crm.desc}</p>
              </div>
              <Button
                variant="secondary"
                disabled
                className="px-3 py-1.5 text-xs text-[#919191] opacity-60 cursor-not-allowed"
              >
                Conectar
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Dados manuais */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Database className="h-4 w-4 text-[#3780B7]" />
          <h3 className="text-sm font-semibold text-[#2E2E2E]">Dados Manuais</h3>
        </div>
        <p className="text-sm text-[#919191]">
          Enquanto o CRM não está integrado, os seguintes dados são inseridos manualmente via formulário:
        </p>
        <div className="mt-3 space-y-2">
          {[
            { campo: "Ritual Semanal (One-pager)", onde: "Aba Ritual de cada praça", status: "Ativo" },
            { campo: "Saldo por assessor", onde: "Aba Assessores (após CRM)", status: "Placeholder" },
            { campo: "Pipeline por etapa", onde: "Aba Pipeline (após CRM)", status: "Placeholder" },
            { campo: "Datas e marcos do roadmap", onde: "Página Roadmap PR", status: "Ativo" },
          ].map((item) => (
            <div key={item.campo} className="flex items-center justify-between rounded-[8px] bg-[#E2E2E2] px-4 py-2.5">
              <div>
                <p className="text-sm text-[#5E5E5E]">{item.campo}</p>
                <p className="text-xs text-[#919191]">{item.onde}</p>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-xs ${
                item.status === "Ativo"
                  ? "bg-[#3780B7]/10 text-[#3780B7]"
                  : "bg-[#E2E2E2] text-[#919191]"
              }`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Usuários */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Users className="h-4 w-4 text-[#5F9BC8]" />
          <h3 className="text-sm font-semibold text-[#2E2E2E]">Usuários do Dashboard</h3>
        </div>
        <div className="space-y-2">
          {[
            { nome: "Rafael Tostes", cargo: "Diretor-Presidente", acesso: "Visão Geral + Roadmap" },
            { nome: "João Perez", cargo: "Diretor de Expansão", acesso: "Acesso completo" },
            { nome: "Kaio Pirolo", cargo: "Gerente de Expansão", acesso: "Acesso completo" },
          ].map((u) => (
            <div key={u.nome} className="flex items-center gap-3 rounded-[8px] bg-[#E2E2E2] px-4 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3780B7]/20 text-sm font-bold text-[#3780B7]">
                {u.nome.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-[#2E2E2E]">{u.nome}</p>
                <p className="text-xs text-[#919191]">{u.cargo}</p>
              </div>
              <span className="text-xs text-[#919191]">{u.acesso}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Notificações placeholder */}
      <div className="rounded-[4px] border border-[#E2E2E2] bg-[#FFFFFF] p-5">
        <div className="mb-2 flex items-center gap-2">
          <Bell className="h-4 w-4 text-[#71B62B]" />
          <h3 className="text-sm font-semibold text-[#2E2E2E]">Notificações</h3>
          <span className="rounded-full bg-[#919191]/10 px-2.5 py-0.5 text-xs text-[#919191]">Em breve</span>
        </div>
        <p className="text-sm text-[#919191]">
          Alertas automáticos por semáforo vermelho, pipeline abaixo de 3× e vereditos de fase. Disponível após integração com CRM.
        </p>
      </div>
    </div>
  )
}
