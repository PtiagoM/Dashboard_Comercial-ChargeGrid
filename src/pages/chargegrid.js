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
const demand = getDemandState({
  powerMarginPercent: energy.snapshot.powerMarginPercent,
  socPercent: energy.snapshot.batterySocPercent
});
const report = generateCommercialReport(sessions, queue);
const recommendations = generateRecommendations({
  demandState: demand.state,
  queueLength: queue.length,
  peakHour: energy.snapshot.peakHour,
  highSolar: energy.snapshot.highSolarGeneration,
  idleSessionsCount: sessions.filter((session) => session.idleBillableMinutes > 0).length,
  pendingPayments: report.pendingPayments
});

const badgeTone = (value) => {
  const tones = {
    active: 'green',
    finished: 'blue',
    blocked: 'danger',
    Aprovado: 'green',
    Pendente: 'yellow',
    Recusado: 'danger',
    Alerta: 'yellow',
    Favorável: 'green',
    Crítico: 'danger'
  };
  return tones[value] ?? 'gray';
};

const kpi = (testId, icon, label, value, detail, tone = '') => `
  <article class="kpi-card ${tone}" data-testid="${testId}">
    <div class="kpi-icon">${icon}</div>
    <div><span>${label}</span><strong>${value}</strong><small>${detail}</small></div>
  </article>
`;

const sessionRows = sessions
  .map(
    (session) => `
      <tr data-testid="session-row-${session.id}">
        <td><strong>${session.id}</strong><span>${session.chargerName} · Porta ${session.port}</span></td>
        <td><span class="badge badge-${badgeTone(session.status)}" data-testid="session-status-${session.id}">${session.status === 'active' ? 'Ativa' : session.status === 'finished' ? 'Finalizada' : 'Bloqueada'}</span></td>
        <td><strong data-testid="session-energy-${session.id}">${formatNumber(session.energyKwh)} kWh</strong><span>${formatNumber(session.estimatedRangeKm)} km estimados</span></td>
        <td><strong>${formatMoney(session.tariff.ratePerKwh)}/kWh</strong><span>${session.tariff.appliedRules.length ? 'Tarifa dinâmica' : 'Tarifa base'}</span></td>
        <td><strong data-testid="session-value-${session.id}">${formatMoney(session.commercialValue)}</strong><span>${session.idleBillableMinutes} min. ociosos</span></td>
        <td><span class="badge badge-${badgeTone(session.payment.status)}" data-testid="session-payment-${session.id}">${session.payment.status}</span></td>
        <td><strong data-testid="session-origin-${session.id}">${session.origin.label}</strong><span>${session.origin.renewableSharePercent || 0}% sustentável</span></td>
        <td><button class="receipt-button" data-testid="session-receipt-button-${session.id}" aria-label="Ver comprovante">▤</button></td>
      </tr>`
  )
  .join('');

const queueRows = queue
  .map(
    (item) => `
      <tr data-testid="queue-row-${item.id}">
        <td><span class="queue-position" data-testid="queue-position-${item.id}">${item.position}</span></td>
        <td><strong>${item.cardId}</strong><span>Entrada ${formatDateTime(item.enteredAt)}</span></td>
        <td>${item.chargerName}</td>
        <td><strong data-testid="queue-wait-time-${item.id}">~ ${item.estimatedWaitMinutes} min</strong></td>
        <td><span class="badge badge-yellow">Aguardando</span></td>
      </tr>`
  )
  .join('');

const reportItems = [
  ['report-total-sessions', 'Sessões', report.totalSessions],
  ['report-total-energy', 'Energia entregue', `${formatNumber(report.totalEnergyKwh)} kWh`],
  ['report-total-revenue', 'Receita estimada', formatMoney(report.estimatedRevenue)],
  ['report-average-tariff', 'Tarifa média', `${formatMoney(report.averageTariff)}/kWh`],
  ['report-idle-minutes', 'Ociosidade cobrável', `${report.totalIdleMinutes} min`],
  ['report-dominant-origin', 'Origem predominante', `${report.dominantOrigin} estimada`],
  ['report-approved-payments', 'Pagamentos aprovados', report.approvedPayments],
  ['report-pending-payments', 'Pagamentos pendentes', report.pendingPayments],
  ['report-declined-payments', 'Pagamentos recusados', report.declinedPayments]
];

export function renderChargeGridPage() {
  return `
    <section class="page chargegrid-page" data-testid="page-chargegrid-dashboard">
      <div class="page-heading">
        <div>
          <a href="#/plants" data-testid="chargegrid-back-to-plants">‹ Lista de plantas</a>
          <h1 data-testid="chargegrid-title">ChargeGrid <span>Intelligence</span></h1>
          <p data-testid="chargegrid-plant-name">LAB FIAP Eco Smart Home <i></i> Operação comercial</p>
        </div>
        <div class="heading-status">
          <span>Última atualização</span><strong>14 jun 2026, 18:42</strong>
          <button>↻ Atualizar dados</button>
        </div>
      </div>

      <div class="kpi-grid">
        ${kpi('kpi-active-sessions', '↯', 'Sessões ativas', report.activeSessions, 'de 1 carregador', 'red')}
        ${kpi('kpi-energy-delivered', '⌁', 'Energia entregue', `${formatNumber(report.totalEnergyKwh)} kWh`, 'sessões monitoradas')}
        ${kpi('kpi-estimated-revenue', 'R$', 'Receita estimada', formatMoney(report.estimatedRevenue), 'pagamentos simulados')}
        ${kpi('kpi-average-tariff', '↗', 'Tarifa média', formatMoney(report.averageTariff), 'por kWh')}
        ${kpi('kpi-queue-size', '≡', 'Fila atual', queue.length, `espera média ${queue[0].estimatedWaitMinutes} min`, 'yellow')}
        ${kpi('kpi-available-chargers', '⊙', 'Carregadores disponíveis', '0 / 1', '1 sessão ativa')}
        ${kpi('kpi-demand-state', '◫', 'Estado energético', demand.state, `${energy.snapshot.powerMarginPercent}% de margem`, badgeTone(demand.state))}
        ${kpi('kpi-energy-origin', '☼', 'Origem predominante', `${report.dominantOrigin} estimada`, 'classificação comercial', 'green')}
      </div>

      <div class="dashboard-grid">
        <section class="surface dashboard-section sessions-panel" data-testid="commercial-sessions-section">
          <div class="section-heading"><div><span class="eyebrow">Operação em tempo real</span><h2>Sessões comerciais</h2></div><button class="outline-button">Exportar relatório</button></div>
          <div class="table-wrap">
            <table class="data-table" data-testid="commercial-sessions-table">
              <thead><tr><th>Sessão</th><th>Status</th><th>Energia</th><th>Tarifa</th><th>Valor</th><th>Pagamento</th><th>Origem</th><th></th></tr></thead>
              <tbody>${sessionRows}</tbody>
            </table>
          </div>
        </section>

        <aside class="surface recommendations-panel" data-testid="recommendations-panel">
          <div class="section-heading compact"><div><span class="eyebrow">Lógica determinística</span><h2>Recomendações</h2></div><span class="recommendation-count">${recommendations.length}</span></div>
          <div class="recommendation-list">
            ${recommendations
              .map(
                (recommendation) => `
                  <article class="recommendation-card severity-${recommendation.severity}" data-testid="recommendation-card-${recommendation.id}">
                    <div data-testid="recommendation-card">
                      <div class="recommendation-top"><span data-testid="recommendation-severity-${recommendation.id}">${recommendation.severity}</span><small>Regra simulada</small></div>
                      <h3 data-testid="recommendation-title-${recommendation.id}">${recommendation.title}</h3>
                      <p>${recommendation.description}</p>
                    </div>
                  </article>`
              )
              .join('')}
          </div>
        </aside>

        <section class="surface dashboard-section queue-panel" data-testid="commercial-queue-section">
          <div class="section-heading"><div><span class="eyebrow">Visão do gestor</span><h2>Fila comercial</h2></div><span class="section-badge">${queue.length} aguardando</span></div>
          <div class="table-wrap">
            <table class="data-table queue-table" data-testid="queue-table">
              <thead><tr><th>Posição</th><th>Identificação</th><th>Carregador</th><th>Espera estimada</th><th>Status</th></tr></thead>
              <tbody>${queueRows}</tbody>
            </table>
          </div>
        </section>

        <section class="surface dashboard-section report-panel" data-testid="commercial-report-section">
          <div class="section-heading"><div><span class="eyebrow">Consolidado comercial</span><h2>Relatório da operação</h2></div><button class="outline-button">Este mês⌄</button></div>
          <div class="report-grid">
            ${reportItems
              .map(
                ([id, label, value]) => `
                  <div class="report-item" data-testid="${id}"><span>${label}</span><strong>${value}</strong></div>`
              )
              .join('')}
          </div>
        </section>
      </div>
    </section>
  `;
}
