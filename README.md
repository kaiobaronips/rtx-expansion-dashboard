# Dashboard Operacional de Expansão — Grupo RTX

Sistema de gestão operacional para controle da expansão regional do Grupo RTX, integrando CRM comercial, gestão de praças, pipeline de captação, acompanhamento de executivos e assessores, indicadores financeiros, governança semanal, monitoramento de riscos e relatórios executivos.

Este documento funciona como especificação mestre do produto. Ele deve orientar o time de produto, design, desenvolvimento, gestão operacional, expansão, financeiro e governança na construção de um dashboard corporativo robusto, escalável e orientado à execução.

---

## 1. Objetivo do Sistema

O Dashboard Operacional de Expansão deve permitir à diretoria acompanhar, em tempo real, a performance comercial e operacional da expansão regional do Grupo RTX.

O sistema deve centralizar os dados necessários para:

- Visualizar a performance consolidada da expansão.
- Acompanhar cada praça individualmente.
- Controlar o funil comercial de captação.
- Medir evolução de AUM, captação bruta e captação líquida.
- Comparar meta planejada versus realizado.
- Monitorar performance de executivos e assessores.
- Acompanhar pipeline aberto e pipeline ponderado.
- Medir cobertura de pipeline em relação à meta restante.
- Controlar riscos comerciais, operacionais, financeiros e de performance.
- Registrar decisões de governança semanal.
- Manter histórico de evolução por praça, mês, executivo, assessor e responsável.
- Gerar relatórios executivos para tomada de decisão.

---

## 2. Contexto Operacional

O Grupo RTX é uma holding multimercado que atua como ecossistema financeiro, captando capital de investidores e alocando recursos na gestão e expansão das empresas do grupo.

A expansão regional funciona por meio de praças operacionais, com executivos locais, assessores comerciais e acompanhamento centralizado pela Diretoria de Expansão.

Cada praça deve possuir metas próprias, pipeline próprio, equipe própria, indicadores próprios e visão financeira individualizada. O dashboard deve consolidar esses dados em uma visão executiva única, permitindo leitura rápida da operação como um todo e análise detalhada por cidade.

### Praça inicial

- Curitiba

### Praças futuras suportadas pela arquitetura

- Cornélio Procópio
- Arapongas
- Cascavel
- Foz do Iguaçu
- Umuarama
- Pato Branco
- Toledo
- Guarapuava
- Campo Mourão
- Francisco Beltrão

A arquitetura deve permitir inclusão futura de novas praças sem necessidade de refatoração estrutural.

---

## 3. Princípios de Produto

O sistema deve seguir os seguintes princípios:

1. **Gestão executiva primeiro**  
   A primeira camada do dashboard deve responder rapidamente: a expansão está performando, atrasada ou em risco?

2. **Operação por praça**  
   Toda informação comercial, financeira e de equipe deve ser atribuída a uma praça.

3. **Pipeline como indicador antecedente**  
   A gestão não deve olhar apenas captação realizada. O dashboard deve antecipar risco por meio de pipeline, cobertura, conversão e próximas ações.

4. **Acumulado versus meta**  
   A leitura de performance deve ser baseada em meta acumulada, e não apenas em semanas isoladas.

5. **Governança com registro**  
   Toda reunião semanal deve gerar one-pager, decisões, responsáveis e próximos passos.

6. **Escalabilidade**  
   O sistema deve permitir expansão para novas praças, novos executivos, novos assessores, novos produtos e novos conectores de CRM.

7. **Rigor visual**  
   A interface deve ser corporativa, rígida, clássica e operacional. Não deve parecer um layout genérico gerado por IA.

---

## 4. Perfis de Usuário e Permissões

### 4.1 Administrador Geral

Responsável pela configuração global do sistema.

Permissões:

- Acesso total ao sistema.
- Criar, editar e excluir praças.
- Criar, editar e excluir usuários.
- Criar, editar e excluir metas.
- Configurar produtos.
- Configurar contratos.
- Configurar etapas do funil.
- Configurar permissões.
- Configurar integrações.
- Acessar logs de auditoria.

### 4.2 Diretoria de Expansão

Responsável pela visão consolidada, governança e tomada de decisão estratégica.

Permissões:

- Acessar visão consolidada.
- Acessar todas as praças.
- Visualizar indicadores comerciais, financeiros, operacionais e de risco.
- Registrar decisões estratégicas.
- Alterar metas.
- Avaliar performance de executivos.
- Acompanhar relatórios de governança.
- Visualizar riscos críticos e planos de mitigação.

### 4.3 Executivo da Praça

Responsável pela operação comercial local.

Permissões:

- Acompanhar a praça vinculada.
- Visualizar metas, pipeline, reuniões, propostas, integralizações e carteira da praça.
- Gerenciar assessores da praça.
- Preencher one-pager semanal.
- Registrar evolução da base comercial.
- Atualizar oportunidades.
- Registrar próximas ações.
- Visualizar sua própria performance e a performance da equipe.

### 4.4 Assessor

Responsável pela prospecção, relacionamento e captação de clientes.

Permissões:

- Visualizar leads atribuídos.
- Visualizar oportunidades atribuídas.
- Atualizar status dos leads.
- Registrar reuniões.
- Registrar propostas.
- Registrar próximas ações.
- Visualizar meta individual.
- Visualizar carteira própria.
- Visualizar comissão estimada.

### 4.5 Financeiro

Responsável por validação de dados financeiros, comissões, custos e resultados.

Permissões:

- Visualizar saldos por praça.
- Validar valores integralizados.
- Acompanhar captação bruta e líquida.
- Acompanhar custos fixos e variáveis.
- Acompanhar comissões.
- Acompanhar evolução mensal do saldo.
- Exportar relatórios financeiros.

### 4.6 Governança

Responsável pelo acompanhamento dos rituais, decisões e pendências.

Permissões:

- Visualizar one-pagers semanais.
- Criar e acompanhar pendências.
- Registrar decisões de reunião.
- Acompanhar status de execução.
- Visualizar histórico de evolução por praça.

---

## 5. Módulos Principais do Dashboard

O sistema deve conter os módulos descritos abaixo.

---

## 6. Módulo A — Visão Executiva Consolidada

Tela inicial do sistema. Deve oferecer leitura rápida e objetiva da expansão.

### Indicadores principais

- AUM total consolidado.
- Captação bruta do mês.
- Captação líquida do mês.
- Meta mensal consolidada.
- Percentual de atingimento da meta.
- Número total de leads gerados.
- Número total de leads qualificados.
- Reuniões realizadas.
- Propostas apresentadas.
- Cotistas integralizados.
- Ticket médio real.
- Conversão líquida lead → cotista.
- Cobertura de pipeline.
- Número de praças ativas.
- Número de executivos ativos.
- Número de assessores ativos.
- Semáforo geral da expansão: Verde, Amarelo ou Vermelho.

### Componentes recomendados

- Cards de KPIs no topo.
- Gráfico de evolução mensal do AUM.
- Gráfico de captação por praça.
- Ranking de praças por atingimento de meta.
- Ranking de executivos por captação.
- Ranking de assessores por captação.
- Tabela de alertas críticos.
- Tabela de próximas ações da semana.
- Bloco de riscos ativos.
- Bloco de pendências vencidas.

### Regras de consolidação

A visão executiva deve puxar automaticamente os dados das páginas individuais de:

- Praças.
- CRM.
- Pipeline.
- Metas.
- Executivos.
- Assessores.
- Financeiro.
- Governança.
- Riscos.

Nenhum número da visão geral deve ser digitado manualmente quando puder ser calculado a partir das bases operacionais.

---

## 7. Módulo B — Gestão de Praças

Cada praça deve possuir uma página própria com dados comerciais, financeiros, operacionais e de equipe.

### Campos da praça

| Campo | Descrição |
|---|---|
| Nome da praça | Cidade ou região operacional |
| Classe da praça | Tier A, Tier B ou Tier C |
| Status operacional | Planejamento, Implantação, Ativa, Em Atenção ou Pausada |
| Executivo responsável | Executivo local vinculado |
| Data de início | Data oficial de ativação comercial |
| Meta mensal | Meta de captação do mês |
| Meta de 6 meses | Saldo-alvo do primeiro ciclo de gestão |
| Meta de 12 meses | Saldo-alvo anual |
| Meta de 18 meses | Saldo-alvo intermediário |
| Meta de 24 meses | Saldo-alvo de expansão plena |
| AUM atual | Saldo atual da praça |
| Captação acumulada | Total captado desde o início da praça |
| Captação do mês | Total captado no mês corrente |
| Quantidade de assessores | Número de assessores ativos |
| Quantidade de cotistas ativos | Número de cotistas ativos na praça |
| Pipeline aberto | Valor total em negociação |
| Pipeline ponderado | Valor do pipeline ajustado por probabilidade |
| Cobertura de pipeline | Pipeline dividido pela meta restante |
| Taxa de conversão | Conversão líquida lead → cotista |
| Ticket médio | Valor médio integralizado por cotista |
| Concentração no executivo | Percentual do book concentrado no executivo |
| Status do semáforo | Verde, Amarelo ou Vermelho |
| Principais alertas | Alertas ativos da praça |
| Próximas ações | Ações prioritárias da praça |

### Visões internas da praça

Cada página de praça deve conter:

- Resumo executivo da praça.
- Metas e realizado.
- Funil comercial.
- Pipeline.
- Equipe local.
- Cotistas ativos.
- Resultado financeiro.
- Riscos e alertas.
- Histórico de governança.
- Pendências abertas.

---

## 8. Módulo C — CRM de Leads e Cotistas

O CRM deve ser a base operacional de relacionamento comercial.

O sistema deve permitir cadastro interno de leads e também integração com CRMs externos, como HubSpot, Pipedrive, RD Station, Salesforce ou outros sistemas utilizados pela empresa.

### Requisito de integração

O dashboard deve possuir conectores via API ou MCP para consumir dados de CRMs externos. A integração deve puxar informações comerciais para o dashboard, mantendo a visão operacional centralizada.

O sistema deve suportar:

- Importação automática de leads.
- Sincronização de status do funil.
- Sincronização de reuniões.
- Sincronização de propostas.
- Sincronização de responsáveis.
- Sincronização de próximas ações.
- Atualização periódica dos dados.
- Registro de data/hora da última sincronização.
- Tratamento de duplicidade.
- Log de erro de integração.

### Campos obrigatórios do lead

| Campo | Descrição |
|---|---|
| ID do lead | Identificador único |
| Nome completo | Nome do prospect ou cotista |
| Tipo de pessoa | Física ou Jurídica |
| CPF/CNPJ | Documento do lead |
| Cidade | Cidade do lead |
| Estado | Estado do lead |
| Praça responsável | Praça vinculada |
| Origem do lead | Origem comercial |
| Canal de entrada | Indicação, evento, tráfego, base, outbound, rede local etc. |
| Perfil do lead | Empresário, Médico, Advogado, Produtor Rural, Executivo, Investidor ou Outro |
| Capacidade financeira estimada | Faixa de capacidade de aporte |
| Ticket potencial | Valor estimado de aporte |
| Interesse declarado | Grau de interesse identificado |
| Produto/plano de interesse | Produto indicado ao lead |
| Responsável comercial | Usuário responsável |
| Assessor vinculado | Assessor atribuído |
| Executivo vinculado | Executivo responsável pela praça |
| Etapa do funil | Etapa comercial atual |
| Status do lead | Status operacional |
| Temperatura | Frio, Morno ou Quente |
| Data de criação | Data de entrada no CRM |
| Data do primeiro contato | Data do contato inicial |
| Data da última interação | Última movimentação |
| Próxima ação | Próxima atividade prevista |
| Data da próxima ação | Data da próxima atividade |
| Observações comerciais | Anotações de relacionamento |
| Observações de compliance | Alertas ou restrições de discurso |
| Documentação recebida | Sim/Não |
| Contrato enviado | Sim/Não |
| Contrato assinado | Sim/Não |
| Data de integralização | Data do aporte |
| Valor integralizado | Valor efetivamente aportado |
| Status do cotista | Prospect, Em negociação, Contratado, Integralizado, Ativo, Resgatado ou Inativo |

### Status recomendados

- Novo.
- Em qualificação.
- Qualificado.
- Reunião agendada.
- Reunião realizada.
- Proposta enviada.
- Em negociação.
- Contrato enviado.
- Contrato assinado.
- Integralizado.
- Ativo.
- Perdido.
- Inativo.
- Resgatado.

---

## 9. Módulo D — Pipeline e Forecast

A tela de Pipeline e Forecast deve consolidar as oportunidades comerciais puxadas do CRM integrado e dos registros internos do dashboard.

### Indicadores obrigatórios

- Pipeline total aberto.
- Pipeline por praça.
- Pipeline por executivo.
- Pipeline por assessor.
- Pipeline por etapa.
- Pipeline ponderado.
- Meta restante do mês.
- Cobertura de pipeline.
- Cobertura mínima desejada: 3x a meta restante.
- Forecast de fechamento.
- Valor provável de integralização.
- Data provável de fechamento.
- Probabilidade de fechamento.
- Semáforo de pipeline.

### Probabilidade por etapa

| Etapa | Probabilidade padrão |
|---|---:|
| Lead gerado | 5% |
| Lead qualificado | 15% |
| Reunião realizada | 30% |
| Proposta apresentada | 60% |
| Cotista integralizado | 100% |

As probabilidades devem ser editáveis pelo Administrador Geral ou pela Diretoria de Expansão.

### Fórmulas

```text
pipeline_ponderado = valor_potencial × probabilidade_da_etapa

meta_restante = meta_mensal - realizado_acumulado

cobertura_pipeline = pipeline_aberto / meta_restante

forecast_fechamento = soma(pipeline_ponderado)
```

### Regras de alerta

- Se cobertura de pipeline < 2x: status Vermelho.
- Se cobertura de pipeline >= 2x e < 3x: status Amarelo.
- Se cobertura de pipeline >= 3x: status Verde.

---

## 10. Módulo E — Funil Comercial

O funil deve representar o processo comercial de captação.

### Etapas obrigatórias

1. Lead gerado.
2. Lead qualificado.
3. Reunião realizada.
4. Proposta apresentada.
5. Cotista integralizado.

### Métricas por etapa

- Quantidade de leads.
- Valor potencial.
- Valor ponderado.
- Conversão para próxima etapa.
- Conversão acumulada.
- Tempo médio na etapa.
- Responsável.
- Praça.
- Origem.
- Motivo de perda.
- Taxa de perda.

### Critério de lead qualificado

Um lead só deve ser classificado como qualificado quando atender aos três critérios abaixo:

1. Perfil adequado.
2. Capacidade financeira compatível com o ticket mínimo.
3. Abertura concreta para reunião.

---

## 11. Módulo F — Metas e Ritmo Comercial

O sistema deve acompanhar metas por múltiplas dimensões.

### Dimensões

- Praça.
- Executivo.
- Assessor.
- Mês.
- Trimestre.
- Semestre.
- Ano.

### Campos obrigatórios

| Campo | Descrição |
|---|---|
| Meta mensal | Valor planejado para o mês |
| Meta acumulada esperada | Meta proporcional esperada até a data atual |
| Realizado acumulado | Total efetivamente realizado |
| Gap para meta | Diferença entre meta e realizado |
| Percentual de atingimento | Realizado dividido pela meta |
| Meta restante | Valor restante para bater a meta |
| Pipeline necessário | Pipeline mínimo desejado |
| Pipeline disponível | Pipeline atual |
| Status do semáforo | Verde, Amarelo ou Vermelho |

### Lógica de acompanhamento

O dashboard deve trabalhar com acompanhamento por acumulado versus meta.

A análise semanal deve seguir curva comercial back-loaded:

| Semana | Peso da meta mensal |
|---|---:|
| Semana 1 | 20% |
| Semana 2 | 25% |
| Semana 3 | 25% |
| Semana 4 | 30% |

### Fórmulas

```text
percentual_atingimento = realizado_acumulado / meta_mensal

gap_meta = meta_mensal - realizado_acumulado

meta_restante = max(meta_mensal - realizado_acumulado, 0)

pipeline_necessario = meta_restante × 3
```

---

## 12. Módulo G — Gestão de Executivos

O módulo de executivos deve controlar cadastro, metas, carteira, performance e alertas de concentração.

### Campos obrigatórios

| Campo | Descrição |
|---|---|
| Nome do executivo | Nome completo |
| Praça vinculada | Praça sob responsabilidade |
| Status | Em contratação, Ativo, Em atenção, Substituição ou Desligado |
| Data de início | Data de início na operação |
| Meta mensal | Meta mensal de captação |
| Meta de 6 meses | Saldo-alvo de 6 meses |
| Meta de 12 meses | Saldo-alvo de 12 meses |
| Meta de 18 meses | Saldo-alvo de 18 meses |
| Meta de 24 meses | Saldo-alvo de 24 meses |
| Carteira própria | Book próprio do executivo |
| Carteira total da praça | Book total da praça |
| Percentual de concentração | Carteira própria / carteira total da praça |
| Captação própria | Captação feita diretamente pelo executivo |
| Captação da equipe | Captação dos assessores vinculados |
| Assessores vinculados | Número de assessores sob gestão |
| Reuniões realizadas | Quantidade de reuniões |
| Propostas apresentadas | Quantidade de propostas |
| Cotistas integralizados | Quantidade de clientes integralizados |
| Conversão por etapa | Eficiência comercial |
| Ticket médio | Valor médio por integralização |
| Fee de gestão | Percentual de gestão aplicado |
| Comissão sobre carteira | Comissão recorrente |
| Bônus aplicável | Valor condicional por performance |
| Status de performance | Verde, Amarelo ou Vermelho |
| Histórico de avaliação | Registro de avaliações anteriores |

### Regras de performance

- Se atingir 100% ou mais da meta, aplicar fee de gestão integral de 0,2% sobre a gestão da praça.
- Se ficar abaixo de 100% da meta, aplicar fee reduzido de 0,1% sobre a gestão da praça.
- Se o executivo concentrar mais de 60% do book por 2 meses consecutivos, gerar alerta automático de recrutamento de assessor adicional.
- Se o executivo permanecer em status Vermelho por ciclos recorrentes, o sistema deve registrar necessidade de avaliação pela Diretoria de Expansão.

---

## 13. Módulo H — Gestão de Assessores

O módulo de assessores deve controlar produtividade, carteira, rampa, metas e comissão.

### Campos obrigatórios

| Campo | Descrição |
|---|---|
| Nome do assessor | Nome completo |
| Praça | Praça vinculada |
| Executivo responsável | Executivo gestor |
| Status | Em onboarding, Ativo, Em atenção ou Desligado |
| Data de entrada | Data de início |
| Data de conclusão do onboarding | Data de liberação para operação |
| Carteira própria | Book do assessor |
| Captação do mês | Valor captado no mês |
| Captação acumulada | Valor acumulado |
| Meta mensal | Meta mensal individual |
| Percentual de atingimento | Realizado / meta |
| Comissão aplicável | 0,65% ou 0,80% |
| Leads ativos | Leads sob gestão |
| Reuniões | Reuniões realizadas |
| Propostas | Propostas apresentadas |
| Integralizações | Cotistas integralizados |
| Ticket médio | Valor médio por cotista |
| Conversão lead → cotista | Conversão líquida individual |

### Regras de comissão

| Situação | Comissão |
|---|---:|
| Abaixo da meta mensal | 0,65% |
| Igual ou acima da meta mensal | 0,80% |

### Alertas de performance

- Assessor abaixo da meta mensal.
- Assessor sem integralização no mês.
- Assessor com baixa conversão.
- Assessor com leads sem próxima ação.
- Assessor sem onboarding concluído.
- Assessor com carteira sem evolução.

---

## 14. Módulo I — Cotistas

O módulo de cotistas deve controlar clientes integralizados e ativos.

### Campos obrigatórios

| Campo | Descrição |
|---|---|
| Nome do cotista | Nome completo ou razão social |
| CPF/CNPJ | Documento |
| Praça | Praça responsável |
| Responsável comercial | Executivo ou assessor |
| Produto/plano | Produto contratado |
| Data de entrada | Data de entrada na operação |
| Valor integralizado | Valor aportado |
| Saldo atual | Saldo atualizado |
| Status | Integralizado, Ativo, Resgatado ou Inativo |
| Data de vencimento | Data contratual relevante |
| Próxima ação | Renovação, contato, revisão ou acompanhamento |
| Observações | Histórico operacional |

### Visões recomendadas

- Cotistas por praça.
- Cotistas por responsável.
- Cotistas por produto.
- Cotistas por ticket.
- Cotistas novos no mês.
- Cotistas ativos.
- Cotistas resgatados.
- Cotistas com próxima ação vencida.

---

## 15. Módulo J — Financeiro e P&L por Praça

A tela financeira deve calcular resultados com base nos valores captados, saldos acumulados, custos fixos, custos variáveis e comissões.

### Campos obrigatórios

| Campo | Descrição |
|---|---|
| Saldo total por praça | AUM atual |
| Custo fixo | Custo mensal fixo da praça |
| Custo variável | Custos condicionados à performance |
| Comissão de executivo | Comissão vinculada à carteira e/ou gestão |
| Comissão de assessor | Comissão sobre carteira do assessor |
| Fee da Diretoria de Expansão | Fee aplicado por praça |
| Marketing | Custo de marketing da praça |
| Estrutura física | Custo de escritório ou base local |
| Evolução mensal do saldo | Histórico de AUM por mês |
| Comparativo entre praças | Comparação financeira e operacional |

### Fórmulas recomendadas

```text
captação_liquida = captação_bruta - resgates

saldo_final_mes = saldo_inicial_mes + captação_liquida

comissão_assessor = carteira_assessor × taxa_comissão_assessor

fee_executivo = saldo_praça × taxa_fee_executivo

fee_diretoria_expansão = saldo_praça × taxa_fee_diretoria

resultado_operacional = receita_operacional - custo_fixo - custo_variável - comissões
```

As fórmulas devem ser parametrizáveis para permitir atualização das regras de negócio sem alteração estrutural do sistema.

---

## 16. Módulo K — Governança Semanal

O módulo de governança deve registrar o one-pager semanal por praça, decisões de reunião, pendências e responsáveis.

### Campos do one-pager

| Campo | Descrição |
|---|---|
| Praça | Praça analisada |
| Semana de referência | Semana operacional |
| Executivo responsável | Executivo local |
| Meta mensal | Meta da praça |
| Realizado acumulado | Valor captado até a data |
| Percentual de atingimento | Realizado / meta |
| Pipeline aberto | Valor total em negociação |
| Pipeline ponderado | Pipeline ajustado por probabilidade |
| Cobertura de pipeline | Pipeline / meta restante |
| Leads qualificados | Número de leads qualificados |
| Reuniões realizadas | Número de reuniões |
| Integralizações | Número de cotistas integralizados |
| Status do semáforo | Verde, Amarelo ou Vermelho |

### Regra de governança

Sem one-pager preenchido, a reunião semanal não deve ser considerada válida no sistema.

### Campos adicionais recomendados

- Principais oportunidades.
- Principais riscos.
- Principais perdas.
- Ações da semana.
- Responsáveis.
- Prazo.
- Decisões tomadas.
- Pendências abertas.
- Pendências concluídas.
- Comentários da Diretoria de Expansão.

---

## 17. Módulo L — Riscos e Alertas

O módulo de riscos deve permitir identificação, classificação, priorização e acompanhamento de riscos por praça.

### Criticidade

- Crítico.
- Alto.
- Médio.
- Baixo.

### Categorias de risco

- Financeiro.
- Operacional.
- Comercial.
- Performance.
- Governança.
- Recrutamento.
- Marketing.
- Tecnologia.

### Riscos monitorados

- Concentração excessiva da carteira no executivo.
- Falta de assessores suficientes.
- Pipeline abaixo de 3x a meta restante.
- Ticket médio abaixo do planejado.
- Meta mensal em atraso.
- Praça em status Vermelho.
- One-pager não preenchido.
- Próxima ação comercial vencida.
- Baixa conversão lead → cotista.
- Baixa produtividade de assessor.
- Baixa produtividade de executivo.
- Falha de integração com CRM externo.

### Campos obrigatórios do risco

| Campo | Descrição |
|---|---|
| Título | Nome do risco |
| Categoria | Tipo do risco |
| Praça afetada | Praça impactada |
| Responsável | Responsável pela mitigação |
| Criticidade | Crítico, Alto, Médio ou Baixo |
| Probabilidade | Baixa, Média ou Alta |
| Impacto | Baixo, Médio ou Alto |
| Status | Aberto, Em tratamento, Mitigado ou Encerrado |
| Plano de mitigação | Ação definida |
| Prazo | Data limite |
| Última atualização | Última movimentação |

---

## 18. Módulo M — Pendências e Plano de Ação

O sistema deve possuir controle de tarefas e pendências operacionais.

### Categorias

- Comercial.
- Operacional.
- Financeiro.
- Governança.
- Recrutamento.
- Marketing.
- Tecnologia.

### Campos obrigatórios

| Campo | Descrição |
|---|---|
| Título | Nome da pendência |
| Categoria | Área relacionada |
| Praça | Praça vinculada |
| Responsável | Usuário responsável |
| Prioridade | Alta, Média ou Baixa |
| Status | Aberta, Em andamento, Concluída, Vencida ou Cancelada |
| Data de abertura | Data de criação |
| Data limite | Prazo |
| Descrição | Detalhamento |
| Próxima ação | Ação necessária |
| Histórico | Registro de movimentações |

---

## 19. Módulo N — Relatórios e Exportações

O sistema deve permitir exportações em:

- PDF.
- Excel.
- CSV.

### Relatórios obrigatórios

- Relatório executivo consolidado.
- Relatório por praça.
- Relatório de funil.
- Relatório de pipeline.
- Relatório de captação.
- Relatório de cotistas.
- Relatório de comissões.
- Relatório de governança semanal.
- Relatório de riscos.
- Relatório de pendências.
- Relatório de performance de executivos.
- Relatório de performance de assessores.

### Filtros obrigatórios

- Período.
- Praça.
- Executivo.
- Assessor.
- Status.
- Etapa do funil.
- Origem do lead.
- Produto/plano.
- Categoria de risco.
- Prioridade.
- Semáforo.

---

## 20. Indicadores-Chave

### 20.1 KPIs Comerciais

- Leads gerados.
- Leads qualificados.
- Reuniões realizadas.
- Cotistas integralizados.
- Conversão líquida lead → cotista.
- Ticket médio.
- Ciclo médio de venda.
- Origem dos clientes.
- Taxa de perda.

### 20.2 KPIs Financeiros

- AUM por praça.
- AUM consolidado.
- Captação bruta.
- Captação líquida.
- Custo fixo.
- Custo variável.

### 20.3 KPIs Operacionais

- Cobertura de pipeline.
- Meta versus realizado.
- Semáforo por praça.
- One-pager preenchido.
- Pendências abertas.
- Pendências vencidas.
- Riscos críticos ativos.
- Atividades por responsável.

### 20.4 KPIs de Equipe

- Captação por executivo.
- Captação por assessor.
- Carteira própria.
- Carteira da equipe.
- Concentração no executivo.
- Assessores abaixo da meta.
- Turnover.
- Status de onboarding.

---

## 21. Regras de Semáforo

O semáforo deve ser calculado automaticamente para praças, executivos, assessores e visão consolidada.

### Verde

Status Verde quando:

- Atingimento igual ou superior a 95% da meta acumulada.
- Pipeline igual ou superior a 3x a meta restante.
- Nenhum risco crítico ativo.
- One-pager semanal preenchido.

### Amarelo

Status Amarelo quando:

- Atingimento entre 80% e 94% da meta acumulada.
- Pipeline entre 2x e 3x a meta restante.
- Existência de alerta relevante ativo.
- Dois ciclos consecutivos abaixo da meta semanal.

### Vermelho

Status Vermelho quando:

- Atingimento abaixo de 80%.
- Pipeline inferior a 2x a meta restante.
- Risco crítico ativo.
- Atraso em dividendos, quando aplicável ao produto.
- Conversão crítica abaixo do mínimo.
- Falta de executivo ou assessor essencial.
- One-pager não preenchido.

---

## 22. Estrutura Recomendada de Banco de Dados

A estrutura abaixo é recomendada para desenvolvimento relacional. Pode ser adaptada para arquitetura híbrida, desde que preserve integridade, rastreabilidade e relacionamentos.

### 22.1 users

Usuários do sistema.

Campos principais:

- id
- name
- email
- password_hash
- role_id
- status
- created_at
- updated_at

Relacionamentos:

- users.role_id → roles.id
- users pode estar vinculado a executives ou advisors.

### 22.2 roles

Perfis de acesso.

Campos principais:

- id
- name
- description
- created_at
- updated_at

Relacionamentos:

- roles possui várias permissions.
- roles possui vários users.

### 22.3 permissions

Permissões por perfil.

Campos principais:

- id
- role_id
- resource
- action
- allowed
- created_at
- updated_at

Relacionamentos:

- permissions.role_id → roles.id

### 22.4 branches

Praças operacionais.

Campos principais:

- id
- name
- state
- tier
- status
- start_date
- monthly_goal
- goal_6m
- goal_12m
- goal_18m
- goal_24m
- executive_id
- created_at
- updated_at

Relacionamentos:

- branches possui executives.
- branches possui advisors.
- branches possui leads.
- branches possui investors.
- branches possui goals.
- branches possui financial_results.

### 22.5 executives

Executivos de praça.

Campos principais:

- id
- user_id
- branch_id
- name
- status
- start_date
- monthly_goal
- own_book
- total_branch_book
- concentration_percentage
- management_fee_rate
- commission_rate
- performance_status
- created_at
- updated_at

Relacionamentos:

- executives.user_id → users.id
- executives.branch_id → branches.id
- executives possui advisors.
- executives possui leads.
- executives possui opportunities.

### 22.6 advisors

Assessores comerciais.

Campos principais:

- id
- user_id
- branch_id
- executive_id
- name
- status
- onboarding_start_date
- onboarding_completed_at
- own_book
- monthly_goal
- commission_rate
- performance_status
- created_at
- updated_at

Relacionamentos:

- advisors.user_id → users.id
- advisors.branch_id → branches.id
- advisors.executive_id → executives.id
- advisors possui leads.
- advisors possui opportunities.

### 22.7 leads

Leads e prospects.

Campos principais:

- id
- external_crm_id
- full_name
- person_type
- document_number
- city
- state
- branch_id
- origin
- channel
- profile
- estimated_capacity
- potential_ticket
- declared_interest
- product_id
- commercial_owner_id
- advisor_id
- executive_id
- funnel_stage
- lead_status
- temperature
- created_at
- first_contact_at
- last_interaction_at
- next_action
- next_action_date
- commercial_notes
- compliance_notes

Relacionamentos:

- leads.branch_id → branches.id
- leads.product_id → products.id
- leads.advisor_id → advisors.id
- leads.executive_id → executives.id

### 22.8 opportunities

Oportunidades comerciais.

Campos principais:

- id
- lead_id
- branch_id
- executive_id
- advisor_id
- stage
- potential_value
- weighted_value
- probability
- expected_close_date
- status
- lost_reason
- created_at
- updated_at

Relacionamentos:

- opportunities.lead_id → leads.id
- opportunities.branch_id → branches.id
- opportunities.executive_id → executives.id
- opportunities.advisor_id → advisors.id

### 22.9 investors

Cotistas.

Campos principais:

- id
- lead_id
- branch_id
- responsible_user_id
- product_id
- full_name
- document_number
- entry_date
- invested_amount
- current_balance
- status
- next_action
- next_action_date
- notes
- created_at
- updated_at

Relacionamentos:

- investors.lead_id → leads.id
- investors.branch_id → branches.id
- investors.product_id → products.id

### 22.10 contracts

Contratos.

Campos principais:

- id
- investor_id
- product_id
- contract_number
- status
- sent_at
- signed_at
- start_date
- end_date
- amount
- document_url
- created_at
- updated_at

Relacionamentos:

- contracts.investor_id → investors.id
- contracts.product_id → products.id

### 22.11 products

Produtos e planos.

Campos principais:

- id
- name
- description
- minimum_investment
- term_days
- expected_return
- status
- created_at
- updated_at

Relacionamentos:

- products possui leads.
- products possui investors.
- products possui contracts.

### 22.12 goals

Metas.

Campos principais:

- id
- branch_id
- executive_id
- advisor_id
- period_type
- period_start
- period_end
- target_amount
- realized_amount
- status
- created_at
- updated_at

Relacionamentos:

- goals.branch_id → branches.id
- goals.executive_id → executives.id
- goals.advisor_id → advisors.id

### 22.13 weekly_reports

One-pagers semanais.

Campos principais:

- id
- branch_id
- executive_id
- week_start
- week_end
- monthly_goal
- realized_amount
- achievement_percentage
- open_pipeline
- weighted_pipeline
- pipeline_coverage
- qualified_leads
- meetings_done
- contributions_done
- traffic_light_status
- notes
- created_at
- updated_at

Relacionamentos:

- weekly_reports.branch_id → branches.id
- weekly_reports.executive_id → executives.id

### 22.14 activities

Atividades comerciais.

Campos principais:

- id
- lead_id
- opportunity_id
- user_id
- activity_type
- description
- due_date
- completed_at
- status
- created_at
- updated_at

Relacionamentos:

- activities.lead_id → leads.id
- activities.opportunity_id → opportunities.id
- activities.user_id → users.id

### 22.15 meetings

Reuniões comerciais.

Campos principais:

- id
- lead_id
- opportunity_id
- user_id
- scheduled_at
- completed_at
- status
- notes
- created_at
- updated_at

Relacionamentos:

- meetings.lead_id → leads.id
- meetings.opportunity_id → opportunities.id
- meetings.user_id → users.id

### 22.16 proposals

Propostas apresentadas.

Campos principais:

- id
- opportunity_id
- lead_id
- product_id
- proposed_amount
- status
- sent_at
- accepted_at
- rejected_at
- created_at
- updated_at

Relacionamentos:

- proposals.opportunity_id → opportunities.id
- proposals.lead_id → leads.id
- proposals.product_id → products.id

### 22.17 capital_contributions

Integralizações.

Campos principais:

- id
- investor_id
- branch_id
- product_id
- amount
- contribution_date
- status
- created_at
- updated_at

Relacionamentos:

- capital_contributions.investor_id → investors.id
- capital_contributions.branch_id → branches.id
- capital_contributions.product_id → products.id

### 22.18 commissions

Comissões.

Campos principais:

- id
- user_id
- branch_id
- advisor_id
- executive_id
- base_amount
- commission_rate
- commission_amount
- period_start
- period_end
- status
- created_at
- updated_at

Relacionamentos:

- commissions.user_id → users.id
- commissions.branch_id → branches.id
- commissions.advisor_id → advisors.id
- commissions.executive_id → executives.id

### 22.19 financial_results

Resultados financeiros por praça.

Campos principais:

- id
- branch_id
- period_start
- period_end
- opening_balance
- gross_contribution
- net_contribution
- closing_balance
- fixed_cost
- variable_cost
- executive_commission
- advisor_commission
- expansion_fee
- marketing_cost
- office_cost
- operational_result
- created_at
- updated_at

Relacionamentos:

- financial_results.branch_id → branches.id

### 22.20 risks

Riscos.

Campos principais:

- id
- branch_id
- title
- category
- owner_id
- severity
- probability
- impact
- status
- mitigation_plan
- due_date
- last_updated_at
- created_at
- updated_at

Relacionamentos:

- risks.branch_id → branches.id
- risks.owner_id → users.id

### 22.21 tasks

Pendências e planos de ação.

Campos principais:

- id
- branch_id
- owner_id
- title
- category
- priority
- status
- description
- next_action
- due_date
- completed_at
- created_at
- updated_at

Relacionamentos:

- tasks.branch_id → branches.id
- tasks.owner_id → users.id

### 22.22 governance_decisions

Decisões de governança.

Campos principais:

- id
- weekly_report_id
- branch_id
- decision
- owner_id
- due_date
- status
- created_at
- updated_at

Relacionamentos:

- governance_decisions.weekly_report_id → weekly_reports.id
- governance_decisions.branch_id → branches.id
- governance_decisions.owner_id → users.id

### 22.23 audit_logs

Registro de auditoria.

Campos principais:

- id
- user_id
- resource
- resource_id
- action
- old_value
- new_value
- ip_address
- created_at

Relacionamentos:

- audit_logs.user_id → users.id

---

## 23. Interface UI/UX

A interface deve ser profissional, limpa, executiva e adequada para uso corporativo.

O dashboard não deve parecer genérico, lúdico ou excessivamente moderno. A linguagem visual deve ser clássica, rígida, institucional e compatível com sistemas corporativos de gestão.

### Direção visual

- Layout corporativo.
- Grid rígido.
- Hierarquia clara.
- Pouco uso de elementos decorativos.
- Sem badges excessivamente coloridos.
- Sem componentes arredondados de aparência informal.
- Sem sombras exageradas.
- Sem gradientes não autorizados.
- Uso consistente de tabelas, cards, filtros e gráficos.
- Aparência de sistema operacional sério, não de landing page.

### Fonte de verdade visual

O desenvolvimento visual deve seguir os arquivos abaixo como fonte de verdade:

```text
/docs/design-system.md
/docs/dashboard-spec.md
/src/styles/tokens.css
```

Também considerar os arquivos locais de referência do projeto:

```text
/Users/kaiobp/Desktop/rtx-expansion-dashboard/design-system.md
/Users/kaiobp/Desktop/rtx-expansion-dashboard/dashboard-spec.md
/Users/kaiobp/Desktop/rtx-expansion-dashboard/tokens.css
```

### Importação de estilos

O arquivo global de estilos deve importar Tailwind e os tokens do projeto:

```css
@import "tailwindcss";
@import "../styles/tokens.css";
```

### Regra de design

Construir o dashboard usando os arquivos de design como fonte de verdade visual.

Não inventar:

- Cores.
- Fontes.
- Espaçamentos.
- Bordas.
- Radius.
- Sombras.
- Tokens.
- Estilos de botão.
- Estilos de card.
- Estilos de tabela.
- Estilos de formulário.

Tudo deve respeitar os tokens definidos no projeto.

---

## 24. Telas Obrigatórias

O sistema deve conter as seguintes telas:

1. Login.
2. Home executiva.
3. Praças.
4. CRM.
5. Funil.
6. Pipeline.
7. Leads.
8. Executivos.
9. Assessores.
10. Financeiro.
11. Governança semanal.
12. Riscos.
13. Pendências.
14. Relatórios.
15. Configurações.

---

## 25. Automações

O sistema deve prever automações operacionais para reduzir retrabalho e garantir consistência dos dados.

### Automações obrigatórias

- Conexão automática dos dados entre visão geral e abas individuais.
- Atualização automática dos cálculos quando dados forem alterados.
- Alerta quando pipeline ficar abaixo de 3x a meta restante.
- Alerta quando praça entrar em status Amarelo ou Vermelho.
- Alerta quando assessor não atingir meta.
- Alerta quando executivo ultrapassar limite de concentração.
- Alerta de próxima ação vencida.
- Alerta de risco crítico.
- Geração automática do one-pager semanal.
- Envio de resumo semanal para diretoria.
- Atualização automática de forecast.
- Registro de logs de integração com CRM externo.
- Detecção de duplicidade de leads.
- Atualização de status de oportunidade conforme mudança no funil.

---

## 26. Integrações

O dashboard deve suportar integração com sistemas externos de CRM e ferramentas operacionais.

### CRMs previstos

- HubSpot.
- Pipedrive.
- RD Station.
- Salesforce.
- Outros CRMs via API ou MCP.

### Requisitos técnicos de integração

- Autenticação segura.
- Mapeamento de campos.
- Sincronização periódica.
- Sincronização manual sob demanda.
- Logs de erro.
- Tratamento de duplicidade.
- Registro da origem do dado.
- Campo `external_crm_id` para rastrear registros externos.
- Campo `last_synced_at` para data/hora da última sincronização.

### Diretriz de integração

O CRM externo pode ser a origem primária de leads, mas o dashboard deve ser a origem executiva da verdade para gestão da expansão, metas, performance, governança e leitura consolidada.

---

## 27. Critérios de Aceite

O sistema será considerado pronto quando cumprir os critérios abaixo.

### Funcionalidades

- Todas as praças podem ser cadastradas e acompanhadas.
- Leads podem ser criados, importados e atualizados.
- O funil comercial funciona de ponta a ponta.
- O pipeline aberto e ponderado são calculados automaticamente.
- A cobertura de pipeline é calculada por praça, executivo e assessor.
- Metas são acompanhadas por período e responsável.
- AUM, captação e resultado por praça são visualizados em tempo real.
- Executivos possuem painel próprio de performance.
- Assessores possuem painel próprio de produtividade.
- O módulo financeiro calcula custos, comissões e evolução de saldo.
- O módulo de governança permite preenchimento e histórico do one-pager semanal.
- O módulo de riscos gera alertas por criticidade.
- O semáforo funciona automaticamente.
- Relatórios podem ser exportados em PDF, Excel e CSV.
- O sistema está preparado para inclusão de novas praças.

### Integrações

- Conector com CRM externo implementado ou preparado.
- Campos externos mapeados para campos internos.
- Dados importados com rastreabilidade.
- Logs de sincronização disponíveis.
- Duplicidades tratadas.

### UI/UX

- Design alinhado aos arquivos de tokens.
- Layout corporativo e rígido.
- Componentes consistentes.
- Tabelas legíveis.
- Filtros funcionais.
- Responsividade mínima para desktop e tablet.
- Ausência de elementos visuais genéricos ou excessivamente informais.

---

## 28. Backlog Inicial Recomendado

### Sprint 1 — Fundação

- Criar estrutura do projeto.
- Configurar autenticação.
- Criar banco de dados.
- Criar modelos principais.
- Configurar tema visual com tokens.
- Criar layout base.
- Criar navegação lateral.
- Criar tela de login.

### Sprint 2 — Cadastros Operacionais

- Criar cadastro de praças.
- Criar cadastro de executivos.
- Criar cadastro de assessores.
- Criar cadastro de produtos.
- Criar permissões por perfil.
- Criar logs de auditoria.

### Sprint 3 — CRM e Funil

- Criar cadastro de leads.
- Criar etapas do funil.
- Criar oportunidades.
- Criar kanban ou tabela de funil.
- Criar próximas ações.
- Criar atividades comerciais.

### Sprint 4 — Pipeline e Metas

- Criar pipeline aberto.
- Criar pipeline ponderado.
- Criar cálculo de cobertura.
- Criar metas por praça.
- Criar metas por executivo.
- Criar metas por assessor.
- Criar regras de semáforo.

### Sprint 5 — Financeiro

- Criar tela financeira por praça.
- Criar cálculo de saldo.
- Criar cálculo de captação líquida.
- Criar cálculo de comissões.
- Criar comparativo entre praças.
- Criar evolução mensal.

### Sprint 6 — Governança, Riscos e Relatórios

- Criar one-pager semanal.
- Criar módulo de riscos.
- Criar módulo de pendências.
- Criar relatórios.
- Criar exportações.
- Criar automações e alertas.

### Sprint 7 — Integrações

- Criar conector com CRM externo.
- Criar mapeamento de campos.
- Criar sincronização.
- Criar logs de integração.
- Criar tratamento de duplicidade.
- Criar monitoramento de falhas.

---

## 29. Convenções de Desenvolvimento

### Nomenclatura

- Usar nomes de tabelas em inglês no banco de dados.
- Usar nomes de campos em snake_case.
- Usar componentes em PascalCase.
- Usar funções em camelCase.
- Usar rotas claras e sem ambiguidade.

### Exemplos de rotas

```text
/login
/dashboard
/branches
/branches/:id
/crm
/funnel
/pipeline
/leads
/executives
/advisors
/financial
/governance
/risks
/tasks
/reports
/settings
```

### Regras de código

- Separar lógica de negócio da camada visual.
- Centralizar fórmulas em serviços ou helpers.
- Não duplicar regra de semáforo em múltiplos componentes.
- Não hardcodar cores, fontes ou espaçamentos.
- Não hardcodar metas ou taxas.
- Usar variáveis configuráveis para regras comerciais.
- Registrar alterações relevantes em audit_logs.

---

## 30. Resultado Esperado

O resultado final deve ser um Dashboard Operacional de Expansão completo, profissional e escalável.

O sistema deve funcionar como central de comando da expansão regional do Grupo RTX, permitindo que a diretoria acompanhe:

- O que está performando.
- O que está atrasado.
- Onde há risco.
- Qual praça exige intervenção.
- Qual executivo ou assessor precisa de atenção.
- Qual pipeline sustenta a meta.
- Qual resultado financeiro está sendo gerado.
- Quais decisões foram tomadas.
- Quais ações ainda precisam ser executadas.

O produto final deve ser adequado para uso corporativo, com padrão visual institucional, dados integrados, governança clara e foco em execução.
