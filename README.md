# ChargeGrid Intelligence

Prova funcional web de um módulo comercial para gestão de recarga veicular, visualmente integrado ao SEMS+ da GoodWe.

O ChargeGrid organiza a operação comercial sobre dados energéticos e técnicos representados localmente. O painel atende exclusivamente ao gestor comercial da planta.

## Funcionalidades

- Lista de plantas no padrão visual SEMS+.
- Visão executiva com KPIs, gráficos e decisão atual do sistema.
- Gestão de seis carregadores, sessões, fila contextual e ociosidade.
- Operação comercial com receita comparativa, tarifa, pagamentos simulados e perdas estimadas.
- Controle inteligente de demanda com visualização de pressão, dispersão dos carregadores e matriz de decisão.
- Central de relatórios comerciais, energéticos, tarifários, operacionais e de recomendações.
- Recomendações determinísticas com evidências, impactos e ações sugeridas.

## Arquitetura local

- Vite com HTML, CSS e JavaScript modular.
- Regras de negócio puras em `src/core`.
- Dados locais em JSON dentro de `src/data`.
- Assets visuais do SEMS+ em `public/assets`.
- Testes unitários com Vitest e testes E2E/visuais com Playwright.

## Dados simulados

Sessões, pagamentos, carregadores, fila, energia e recomendações são representados por dados locais e lógica determinística. Não existe comunicação real com SEMS+, carregadores ou serviços de pagamento.

## Limitações

Não inclui app/PWA de motorista, QR Code funcional, backend, banco de dados, gateway real, controle real do carregador, OCPP/OCPI ativo ou integração real com SEMS+.

## Como rodar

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
