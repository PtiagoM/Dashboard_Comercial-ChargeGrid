# ChargeGrid Intelligence

## Visão geral

O ChargeGrid Intelligence é uma prova funcional web de um módulo comercial para gestão de recarga veicular, visualmente integrado ao SEMS+ da GoodWe.

**O SEMS+ monitora a operação energética. O ChargeGrid organiza a operação comercial da recarga.**

## Objetivo

O sistema demonstra como dados de planta, carregadores, sessões, energia, fila, tarifas e recomendações podem ser organizados em um dashboard para apoiar as decisões do gestor comercial.

## Funcionalidades

- Lista de plantas no estilo visual do SEMS+.
- Acesso ao módulo ChargeGrid pelo menu lateral e pela planta comercial.
- Gestão de múltiplos carregadores e seus estados operacionais.
- Sessões comerciais com energia, autonomia, tarifa, valor e status financeiro.
- Operação comercial com receita, desempenho financeiro, fila e demanda.
- Energia e sustentabilidade com decisão energética, demanda da planta e origem energética estimada.
- Central de relatórios comerciais, energéticos, tarifários e operacionais.
- Recomendações determinísticas com evidência, impacto e ação sugerida.
- Dados locais estruturados em JSON.

## Estrutura do sistema

- **Visão geral:** síntese executiva, decisão atual, gráficos, últimas sessões e recomendações.
- **Carregadores:** situação operacional e comercial dos seis carregadores.
- **Sessões:** tabela completa das sessões comerciais.
- **Operação comercial:** receita, conversão financeira, fila, demanda e desempenho por carregador.
- **Energia e sustentabilidade:** controle de demanda, dispersão dos carregadores, composição estimada e matriz de decisão.
- **Relatórios:** central de relatórios disponíveis para análise e exportação.
- **Recomendações:** decisões gerenciais geradas por regras determinísticas.

## Regras implementadas

- Tarifa base de R$ 2,00/kWh.
- Multiplicador de 1,30 em horário de pico.
- Multiplicador de 1,20 em estado energético crítico.
- Multiplicador de 0,85 em alta geração solar.
- Valor da sessão calculado pela energia consumida, tarifa aplicada e taxa de ociosidade.
- Autonomia estimada de 5 km por kWh entregue.
- Estado energético classificado como Favorável, Alerta ou Crítico.
- Origem energética estimada classificada como Solar/Bateria, Híbrida ou Rede.
- Tolerância de 15 minutos antes da cobrança de ociosidade.
- Recomendações determinísticas baseadas nos dados comerciais e energéticos.

## Dados

Os dados de plantas, carregadores, sessões, fila e energia são locais e simulados para demonstrar o comportamento do sistema. Não existe comunicação real com o SEMS+, carregadores ou serviços de pagamento.

## Limitações

- Sem backend ou banco de dados real.
- Sem gateway de pagamento real.
- Sem integração real com o SEMS+.
- Sem comando ou controle real de carregador.
- Sem OCPP/OCPI ativo.
- Sem app/PWA ou fluxo de motorista.
- A origem energética é estimada.
- As recomendações são determinísticas.

## Como executar

```bash
npm install
npm run dev
```

A aplicação fica disponível em `http://127.0.0.1:5173`.

## Como testar

```bash
npm run test
npm run test:e2e
npm run build
```

## Stack

- HTML
- CSS
- JavaScript modular
- Vite
- Vitest
- Playwright
- JSON local

## Status

Prova funcional em frontend, preparada para execução, testes e apresentação do fluxo comercial.
