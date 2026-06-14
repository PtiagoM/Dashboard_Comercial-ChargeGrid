import { assets } from '../constants/assets.js';
import devices from '../data/devices.json';
import energy from '../data/energy.json';
import queueData from '../data/queue.json';
import sessionsData from '../data/ev-sessions.json';
import { getDemandState } from '../core/demand-state.js';
import { calculateQueuePositions } from '../core/queue.js';
import { generateRecommendations } from '../core/recommendations.js';
import { generateCommercialReport } from '../core/reports.js';
import { enrichCommercialSession } from '../core/sessions.js';
import { formatDateTime, formatMoney, formatNumber } from '../ui/format.js';

const sessions = sessionsData.map(enrichCommercialSession);
const queue = calculateQueuePositions(queueData);
const demand = getDemandState({ powerMarginPercent: energy.snapshot.powerMarginPercent, socPercent: energy.snapshot.batterySocPercent });
const report = generateCommercialReport(sessions, queue);
const recommendations = generateRecommendations({
  demandState: demand.state,
  queueLength: queue.length,
  peakHour: energy.snapshot.peakHour,
  highSolar: energy.snapshot.highSolarGeneration,
  idleSessionsCount: sessions.filter((session) => session.idleBillableMinutes > 0).length,
  pendingPayments: report.pendingPayments,
  concentratedChargers: true
});

const tabs = [
  ['overview', 'Visão geral'],
  ['chargers', 'Carregadores'],
  ['sessions', 'Sessões'],
  ['queue', 'Fila comercial'],
  ['energy', 'Energia e sustentabilidade'],
  ['reports', 'Relatórios'],
  ['recommendations', 'Recomendações']
];

const tone = (value) => ({
  active: 'green', finished: 'blue', blocked: 'danger', charging: 'green', available: 'green',
  occupied: 'yellow', idle: 'yellow', limited: 'yellow', offline: 'gray', fault: 'danger',
  Aprovado: 'green', Pendente: 'yellow', Recusado: 'danger', Alerta: 'yellow', Favorável: 'green', Crítico: 'danger'
}[value] ?? 'gray');

const sectionHeading = (eyebrow, title, action = '') => `
  <div class="section-heading"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2></div>${action}</div>`;

const kpi = (id, label, value, detail, accent = '') => `
  <article class="kpi-card ${accent}" data-testid="${id}"><div><span>${label}</span><strong>${value}</strong><small>${detail}</small></div></article>`;

const sessionRows = (items = sessions) => items.map((session) => `
  <tr data-testid="session-row-${session.id}">
    <td><strong>${session.id}</strong><span>${session.chargerName} · Porta ${session.port}</span></td>
    <td>${session.cardId}</td>
    <td><span class="badge badge-${tone(session.status)}" data-testid="session-status-${session.id}">${session.status === 'active' ? 'Ativa' : session.status === 'finished' ? 'Finalizada' : 'Bloqueada'}</span></td>
    <td><strong>${formatDateTime(session.startedAt)}</strong><span>${session.durationMinutes} min</span></td>
    <td><strong data-testid="session-energy-${session.id}">${formatNumber(session.energyKwh)} kWh</strong><span>${formatNumber(session.estimatedRangeKm)} km estimados</span></td>
    <td><strong>${formatMoney(session.tariff.ratePerKwh)}/kWh</strong></td>
    <td><strong data-testid="session-value-${session.id}">${formatMoney(session.commercialValue)}</strong><span>${session.idleBillableMinutes} min ociosos</span></td>
    <td><span class="badge badge-${tone(session.payment.status)}" data-testid="session-payment-${session.id}">${session.payment.status}</span></td>
    <td><strong data-testid="session-origin-${session.id}">${session.origin.label}</strong></td>
    <td><button class="asset-action" data-testid="session-receipt-button-${session.id}"><img src="${assets.icons.reports}" alt="Comprovante" /></button></td>
  </tr>`).join('');

const sessionsTable = (items = sessions) => `
  <div class="table-wrap"><table class="data-table sessions-table" data-testid="commercial-sessions-table">
    <thead><tr><th>Sessão</th><th>Identificação</th><th>Status</th><th>Início / duração</th><th>Energia / autonomia</th><th>Tarifa</th><th>Valor / ociosidade</th><th>Pagamento</th><th>Origem estimada</th><th></th></tr></thead>
    <tbody>${sessionRows(items)}</tbody>
  </table></div>`;

const queueTable = () => `
  <div class="table-wrap"><table class="data-table queue-table" data-testid="queue-table">
    <thead><tr><th>Posição</th><th>Identificação</th><th>Carregador solicitado</th><th>Entrada</th><th>Espera estimada</th><th>Status</th><th>Motivo / recomendação</th></tr></thead>
    <tbody>${queue.map((item) => `<tr data-testid="queue-row-${item.id}">
      <td><span class="queue-position" data-testid="queue-position-${item.id}">${item.position}</span></td>
      <td><strong>${item.cardId}</strong></td><td>${item.chargerName}</td><td>${formatDateTime(item.enteredAt)}</td>
      <td><strong data-testid="queue-wait-time-${item.id}">~ ${item.estimatedWaitMinutes} min</strong></td>
      <td><span class="badge badge-yellow">Aguardando</span></td><td><strong>${item.reason}</strong><span>${item.recommendation}</span></td>
    </tr>`).join('')}</tbody>
  </table></div>`;

const recommendationCards = (items = recommendations) => `
  <div class="recommendation-grid">${items.map((rec) => `
    <article class="recommendation-card severity-${rec.severity}" data-testid="recommendation-card-${rec.id}">
      <div data-testid="recommendation-card"><div class="recommendation-top"><span data-testid="recommendation-severity-${rec.id}">${rec.severity.toUpperCase()}</span><small>${rec.module}</small></div>
      <h3 data-testid="recommendation-title-${rec.id}">${rec.title}</h3><p>${rec.description}</p>
      <dl><div><dt>Regra simulada</dt><dd>${rec.rule}</dd></div><div><dt>Ação sugerida</dt><dd>${rec.action}</dd></div></dl></div>
    </article>`).join('')}</div>`;

const reportItems = [
  ['report-total-sessions', 'Total de sessões', report.totalSessions],
  ['report-total-energy', 'Energia total entregue', `${formatNumber(report.totalEnergyKwh)} kWh`],
  ['report-total-revenue', 'Receita estimada', formatMoney(report.estimatedRevenue)],
  ['report-average-tariff', 'Tarifa média', `${formatMoney(report.averageTariff)}/kWh`],
  ['report-approved-payments', 'Pagamentos aprovados', report.approvedPayments],
  ['report-pending-payments', 'Pagamentos pendentes', report.pendingPayments],
  ['report-declined-payments', 'Pagamentos recusados', report.declinedPayments],
  ['report-idle-minutes', 'Ociosidade cobrável', `${report.totalIdleMinutes} min`],
  ['report-most-used-charger', 'Carregador mais usado', 'CG-EV-02'],
  ['report-dominant-origin', 'Origem predominante', `${report.dominantOrigin} estimada`]
];

const barChart = (items, valueKey, label, testId) => {
  const max = Math.max(...items.map((item) => item[valueKey]), 1);
  return `<div class="bar-chart" data-testid="${testId}">${items.map((item) => `
    <div class="bar-column"><div class="bar-value">${formatNumber(item[valueKey])}</div><div class="bar-track"><i style="height:${Math.max(7, item[valueKey] / max * 100)}%"></i></div><span>${item[label]}</span></div>`).join('')}</div>`;
};

const overview = () => `
  <div class="kpi-grid">
    ${kpi('kpi-active-sessions', 'Sessões ativas', report.activeSessions, '2 carregadores em operação', 'red')}
    ${kpi('kpi-energy-delivered', 'Energia entregue', `${formatNumber(report.totalEnergyKwh)} kWh`, 'sessões monitoradas')}
    ${kpi('kpi-estimated-revenue', 'Receita estimada', formatMoney(report.estimatedRevenue), 'pagamentos simulados')}
    ${kpi('kpi-average-tariff', 'Tarifa média', formatMoney(report.averageTariff), 'por kWh')}
    ${kpi('kpi-available-chargers', 'Carregadores disponíveis', '1 / 6', 'operação comercial')}
    ${kpi('kpi-queue-size', 'Fila atual', queue.length, '35 min primeira posição', 'yellow')}
    ${kpi('kpi-demand-state', 'Estado energético', demand.state, `${energy.snapshot.powerMarginPercent}% de margem`, tone(demand.state))}
    ${kpi('kpi-energy-origin', 'Origem predominante', `${report.dominantOrigin} estimada`, 'classificação comercial', 'green')}
  </div>
  <div class="overview-charts">
    <section class="surface content-card">${sectionHeading('Desempenho comercial', 'Energia entregue por carregador', '<a href="#/chargegrid/chargers">Ver carregadores</a>')}${barChart(devices, 'todayEnergyKwh', 'name', 'chart-energy-by-charger')}</section>
    <section class="surface content-card">${sectionHeading('Uso da infraestrutura', 'Ocupação dos carregadores', '<a href="#/chargegrid/chargers">Abrir operação</a>')}
      <div class="donut-layout" data-testid="chart-charger-occupancy"><div class="donut-chart"><strong>6</strong><span>carregadores</span></div><div class="legend-list">
        <span><i class="dot green"></i>Disponível / carregando <strong>2</strong></span><span><i class="dot yellow"></i>Ocupado / ocioso / limitado <strong>3</strong></span><span><i class="dot gray"></i>Offline <strong>1</strong></span>
      </div></div></section>
  </div>
  <div class="overview-previews">
    <section class="surface content-card" data-testid="commercial-sessions-section">${sectionHeading('Últimas movimentações', 'Últimas sessões', '<a href="#/chargegrid/sessions">Ver todas</a>')}${sessionsTable(sessions.slice(0, 4))}</section>
    <section class="surface content-card" data-testid="recommendations-panel">${sectionHeading('Lógica determinística', 'Recomendações principais', '<a href="#/chargegrid/recommendations">Ver todas</a>')}${recommendationCards(recommendations.slice(0, 3))}</section>
    <div class="overview-mini-grid">
      <section class="surface content-card" data-testid="commercial-queue-section">${sectionHeading('Gestão de espera', 'Fila comercial', '<a href="#/chargegrid/queue">Abrir fila</a>')}<div class="mini-summary"><strong>${queue.length}</strong><span>solicitações aguardando</span><small>Primeira posição: ~${queue[0].estimatedWaitMinutes} min</small></div></section>
      <section class="surface content-card" data-testid="commercial-report-section">${sectionHeading('Consolidado', 'Resumo comercial', '<a href="#/chargegrid/reports">Abrir relatórios</a>')}<div class="mini-report">${[...reportItems.slice(0, 4), reportItems[9]].map(([id, label, value]) => `<div data-testid="${id}"><span>${label}</span><strong>${value}</strong></div>`).join('')}<span class="contract-value" data-testid="report-idle-minutes">${report.totalIdleMinutes} min</span><span class="contract-value" data-testid="report-approved-payments">${report.approvedPayments}</span><span class="contract-value" data-testid="report-pending-payments">${report.pendingPayments}</span><span class="contract-value" data-testid="report-declined-payments">${report.declinedPayments}</span></div></section>
    </div>
  </div>`;

const chargers = () => `<section class="surface content-card" data-testid="chargers-section">${sectionHeading('Infraestrutura comercial', 'Carregadores da planta', '<span class="section-badge">6 unidades</span>')}
  <div class="charger-grid">${devices.map((device) => `<article class="charger-card" data-testid="charger-card-${device.id}">
    <div class="charger-card-top"><img src="${assets.charger}" alt="" /><div><strong>${device.id}</strong><span>Porta ${device.port} · ${device.maxPowerKw} kW</span></div><span class="badge badge-${tone(device.status)}">${device.statusLabel}</span></div>
    <div class="charger-power"><span>Potência atual</span><strong>${formatNumber(device.currentPowerKw)} kW</strong><i><b style="width:${device.currentPowerKw / device.maxPowerKw * 100}%"></b></i></div>
    <dl><div><dt>Sessão vinculada</dt><dd>${device.linkedSessionId ?? '--'}</dd></div><div><dt>Energia hoje</dt><dd>${formatNumber(device.todayEnergyKwh)} kWh</dd></div><div><dt>Receita estimada</dt><dd>${formatMoney(device.estimatedRevenue)}</dd></div><div><dt>Estado operacional</dt><dd>${device.operationalState}</dd></div></dl>
  </article>`).join('')}</div></section>`;

const sessionsSection = () => `<section class="surface content-card" data-testid="commercial-sessions-section">${sectionHeading('Operação comercial', 'Sessões comerciais completas', '<button class="outline-button">Exportar relatório</button>')}${sessionsTable()}</section>`;
const queueSection = () => `<section class="surface content-card" data-testid="commercial-queue-section">${sectionHeading('Gestão de espera', 'Fila comercial', `<span class="section-badge">${queue.length} aguardando</span>`)}${queueTable()}</section>`;

const energySection = () => `<div class="energy-layout">
  <section class="surface content-card energy-status">${sectionHeading('Estado da planta', 'Energia e sustentabilidade')}
    <div class="energy-hero"><div><span>Estado energético</span><strong class="state-${tone(demand.state)}">${demand.state}</strong><small>${demand.action}</small></div><div class="energy-metrics"><div><span>Margem de potência</span><strong>${energy.snapshot.powerMarginPercent}%</strong></div><div><span>SOC simulado</span><strong>${energy.snapshot.batterySocPercent}%</strong></div><div><span>Origem predominante estimada</span><strong>${report.dominantOrigin} estimada</strong></div><div><span>CO₂ evitado estimado</span><strong>31,8 kg</strong></div></div></div>
  </section>
  <section class="surface content-card">${sectionHeading('Composição estimada', 'Energia entregue por origem')}
    <div class="origin-composition" data-testid="energy-origin-estimated"><div class="composition-bar"><i class="solar" style="width:42%"></i><i class="hybrid" style="width:35%"></i><i class="grid" style="width:23%"></i></div>
    <div class="origin-cards"><article><span>Solar/Bateria estimada</span><strong>42%</strong><small>26,15 kWh</small></article><article><span>Híbrida estimada</span><strong>35%</strong><small>21,79 kWh</small></article><article><span>Rede estimada</span><strong>23%</strong><small>14,32 kWh</small></article></div></div>
  </section></div>`;

const reportsSection = () => `<section class="surface content-card" data-testid="commercial-report-section">${sectionHeading('Consolidado comercial', 'Relatórios da operação', '<button class="outline-button">Este mês⌄</button>')}<div class="report-grid">${reportItems.map(([id, label, value]) => `<article class="report-item" data-testid="${id}"><span>${label}</span><strong>${value}</strong></article>`).join('')}</div></section>`;
const recommendationsSection = () => `<section class="surface content-card" data-testid="recommendations-panel">${sectionHeading('Regras simuladas', 'Recomendações determinísticas', `<span class="section-badge">${recommendations.length} ativas</span>`)}${recommendationCards()}</section>`;

export function renderChargeGridPage(activeTab = 'overview') {
  const content = ({ overview, chargers, sessions: sessionsSection, queue: queueSection, energy: energySection, reports: reportsSection, recommendations: recommendationsSection }[activeTab] ?? overview)();
  return `<section class="page chargegrid-page" data-testid="page-chargegrid-dashboard">
    <div class="page-heading"><div><a href="#/plants" data-testid="chargegrid-back-to-plants">‹ Lista de plantas</a><h1 data-testid="chargegrid-title">ChargeGrid <span>Intelligence</span></h1><p data-testid="chargegrid-plant-name">LAB FIAP Eco Smart Home <i></i> Operação comercial · 6 carregadores</p></div><div class="heading-status"><span>Última atualização</span><strong>14 jun 2026, 18:42</strong><button>↻ Atualizar dados</button></div></div>
    <nav class="chargegrid-tabs" data-testid="chargegrid-tabs">${tabs.map(([id, label]) => `<a href="#/chargegrid/${id}" class="${activeTab === id ? 'is-active' : ''}" data-testid="chargegrid-tab-${id}">${label}</a>`).join('')}</nav>
    <div class="tab-content" data-testid="chargegrid-view-${activeTab}">${content}</div>
  </section>`;
}
