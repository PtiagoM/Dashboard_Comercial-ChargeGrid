# ChargeGrid Intelligence

Prova funcional web de um módulo comercial para gestão de recarga veicular, visualmente integrado ao SEMS+ da GoodWe.

O ChargeGrid organiza a operação comercial sobre dados energéticos e técnicos representados localmente. O painel atende exclusivamente ao gestor comercial da planta.

## Funcionalidades

- Lista de plantas no padrão visual SEMS+.
- Visão executiva com KPIs, gráficos, pressão comercial e condição energética.
- Gestão de seis carregadores, sessões, fila e ociosidade.
- Operação comercial com receita, tarifa, pagamentos simulados e perdas estimadas.
- Controle inteligente de demanda e gestão sustentável de energia.
- Relatórios comerciais, operacionais, energéticos e de infraestrutura.
- Recomendações determinísticas com evidências, impactos e ações sugeridas.
- Área de integração simulada com status, eventos e payload local.

## Arquitetura local

- Vite com HTML, CSS e JavaScript modular.
- Regras de negócio puras em `src/core`.
- Dados locais em JSON dentro de `src/data`.
- Assets visuais do SEMS+ em `public/assets`.
- Testes unitários com Vitest e testes E2E/visuais com Playwright.

## Dados simulados

Sessões, pagamentos, carregadores, fila, energia, integração e recomendações são representados por dados locais e lógica determinística. Não existe comunicação real com SEMS+, carregadores ou serviços de pagamento.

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
