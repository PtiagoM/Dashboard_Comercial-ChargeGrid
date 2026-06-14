import { renderChargeGridPage } from './pages/chargegrid.js';
import { renderPlantsPage } from './pages/plants.js';
import './styles/main.css';
import { renderShell } from './ui/shell.js';

const app = document.querySelector('#app');

function renderRoute() {
  const isChargeGrid = window.location.hash.startsWith('#/chargegrid');
  const tab = isChargeGrid ? window.location.hash.split('/')[2] || 'overview' : null;
  app.innerHTML = renderShell(isChargeGrid ? renderChargeGridPage(tab) : renderPlantsPage(), isChargeGrid ? 'chargegrid' : 'plants');
  document.body.classList.toggle('sidebar-expanded', localStorage.getItem('sidebarExpanded') === 'true');
  document.querySelector('[data-testid="sidebar-toggle"]')?.addEventListener('click', () => {
    const expanded = !document.body.classList.contains('sidebar-expanded');
    document.body.classList.toggle('sidebar-expanded', expanded);
    localStorage.setItem('sidebarExpanded', String(expanded));
  });
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
