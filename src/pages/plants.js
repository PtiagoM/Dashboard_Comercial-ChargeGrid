import plants from '../data/plants.json';
import { formatNumber } from '../ui/format.js';

const statusTabs = [
  ['all', 'Todos', 2, 'red'],
  ['new-month', 'Novo Este Mês', 0, 'plain'],
  ['working', 'Funcionando', 0, 'green'],
  ['waiting', 'Aguardando', 0, 'yellow'],
  ['offline', 'Offline', 1, 'gray'],
  ['fault', 'Falha', 0, 'danger'],
  ['building', 'Construindo', 1, 'blue']
];

const plantRow = (plant) => `
  <tr data-testid="plant-row-${plant.id === 'plant-test' ? 'test' : 'lab-fiap'}">
    <td>
      <div class="plant-info">
        <img src="${plant.image}" alt="" />
        <div>
          <div class="plant-name-line">
            <strong data-testid="plant-name-${plant.id === 'plant-test' ? 'test' : 'lab-fiap'}">${plant.shortName ?? plant.name}</strong>
            ${plant.shared ? '<span class="badge badge-shared" data-testid="plant-shared-badge-lab-fiap">Partilhado</span>' : ''}
          </div>
          <span>${plant.subtitle ?? plant.address}</span>
          <small>▣ ${String(plant.installedPowerKw).replace('.', ',')} kW</small>
        </div>
      </div>
    </td>
    <td><span class="badge badge-${plant.status}" data-testid="plant-status-${plant.id === 'plant-test' ? 'test' : 'lab-fiap'}">● ${plant.statusLabel}</span></td>
    <td><strong>${formatNumber(plant.todayGenerationKwh)}</strong></td>
    <td><strong>${formatNumber(plant.totalGenerationKwh)}</strong></td>
    <td><strong>${plant.pvPowerKw === null ? '--' : formatNumber(plant.pvPowerKw)}</strong></td>
    <td><span class="observation">${plant.observation}</span></td>
    <td>
      <div class="row-actions">
        ${
          plant.chargeGridEnabled
            ? '<a href="#/chargegrid" class="chargegrid-shortcut" data-testid="plant-chargegrid-shortcut">ChargeGrid</a>'
            : ''
        }
        <button aria-label="Favoritar">☆</button><button aria-label="Mais ações">•••</button>
      </div>
    </td>
  </tr>
`;

export function renderPlantsPage() {
  return `
    <section class="page page-plants" data-testid="page-plants">
      <h1 data-testid="plants-title">Lista de plantas</h1>
      <div class="surface plants-surface">
        <div class="filter-row">
          <button class="filter-button" data-testid="filter-button"><span>⌘</span> Filtro</button>
          <label class="search-field"><span>▣</span><input data-testid="search-plant-input" placeholder="Estação/Dispositivo Nome, SN" /></label>
          <label class="search-field"><span>⌾</span><input data-testid="search-address-input" placeholder="Endereço da planta" /></label>
          <label class="search-field email-field"><span>▢</span><input data-testid="search-email-input" placeholder="Email" /></label>
          <button class="icon-button" data-testid="search-button" aria-label="Pesquisar">⌕</button>
          <button class="icon-button" data-testid="refresh-button" aria-label="Atualizar">↻</button>
          <button class="new-installation" data-testid="new-installation-button"><span>＋</span> Nova Instalação</button>
        </div>
        <div class="status-tabs" data-testid="status-tabs">
          ${statusTabs
            .map(
              ([id, label, count, tone], index) => `
                <button class="${index === 0 ? 'is-active' : ''} tab-${tone}" data-testid="status-tab-${id}">
                  ${index > 1 ? '<i></i>' : ''}${label} <strong>(${count})</strong>
                </button>`
            )
            .join('')}
        </div>
        <div class="table-wrap">
          <table class="plants-table" data-testid="plants-table">
            <thead>
              <tr>
                <th>Informações da planta</th><th>Status da usina</th><th>Geração de hoje (kWh)</th>
                <th>Geração de energia<br/>cumulativa (kWh)</th><th>Potência PV (kW)</th><th>Observação</th><th>Operação</th>
              </tr>
            </thead>
            <tbody>${plants.map(plantRow).join('')}</tbody>
          </table>
        </div>
        <div class="pagination" data-testid="pagination">
          <button disabled>‹</button><button class="current">1</button><button disabled>›</button><button class="per-page">15 / página⌄</button>
        </div>
      </div>
      <div class="assistant-orb" aria-hidden="true"><span>′′</span></div>
    </section>
  `;
}
