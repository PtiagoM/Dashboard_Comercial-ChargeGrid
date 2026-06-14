const menuItems = [
  { id: 'sidebar-plants', href: '#/plants', icon: '⌂', label: 'Plantas', route: 'plants' },
  { id: 'sidebar-devices', href: '#', icon: '▱', label: 'Dispositivos' },
  { id: 'sidebar-alarms', href: '#', icon: '◉', label: 'Alarmes' },
  { id: 'sidebar-reports', href: '#', icon: '▤', label: 'Relatórios' },
  { id: 'sidebar-chargegrid', href: '#/chargegrid', icon: '⚡', label: 'ChargeGrid', route: 'chargegrid' }
];

export function renderShell(content, activeRoute) {
  const menu = menuItems
    .map(
      (item) => `
        <a
          class="sidebar-item ${item.route === activeRoute ? 'is-active' : ''}"
          href="${item.href}"
          data-testid="${item.id}"
          title="${item.label}"
          aria-label="${item.label}"
        >
          <span>${item.icon}</span>
          ${item.route === activeRoute ? '<i data-testid="sidebar-active-indicator"></i>' : ''}
        </a>
      `
    )
    .join('');

  return `
    <div class="app-shell" data-testid="app-shell">
      <aside class="sidebar" data-testid="sidebar">
        <a class="sidebar-logo" href="#/plants" data-testid="sidebar-logo" aria-label="SEMS+">
          <strong>W</strong><small>SEMS+</small>
        </a>
        <nav>${menu}</nav>
        <button class="sidebar-item sidebar-bottom" type="button" title="Configurações"><span>◇</span></button>
      </aside>
      <main class="main-area">
        <header class="topbar" data-testid="topbar">
          <div class="topbar-promo"><span>▣</span> Centro de Informações sobre Energia Solar</div>
          <div class="topbar-actions" aria-label="Ações">
            <button aria-label="Pesquisar">⌕</button>
            <button aria-label="Alertas">◉</button>
            <button aria-label="Mensagens">▢</button>
            <button aria-label="Idioma">◎</button>
            <img src="/assets/sems/avatars/personal_installer.d222d640.png" alt="Perfil" />
          </div>
        </header>
        <div class="page-content" data-testid="page-content">${content}</div>
      </main>
    </div>
  `;
}
