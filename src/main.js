import { renderChargeGridPage } from './pages/chargegrid.js';
import { renderPlantsPage } from './pages/plants.js';
import './styles/main.css';
import { renderShell } from './ui/shell.js';

const app = document.querySelector('#app');

function renderRoute() {
  const isChargeGrid = window.location.hash.startsWith('#/chargegrid');
  app.innerHTML = renderShell(isChargeGrid ? renderChargeGridPage() : renderPlantsPage(), isChargeGrid ? 'chargegrid' : 'plants');
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
