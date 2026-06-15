import { expect, test } from '@playwright/test';

test('sidebar usa assets reais e alterna entre colapsada e expandida', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('goodwe-logo')).toHaveAttribute('src', /goodwe_logo/);
  await expect(page.getByTestId('goodwe-logo-collapsed')).toHaveAttribute('src', /goodwe_logo_w\.e0d65374/);
  await expect(page.getByTestId('sidebar-plants-asset')).toHaveAttribute('src', /icon_station_over/);
  await expect(page.getByTestId('filter-asset')).toHaveAttribute('src', /icon_filters/);
  await expect(page.getByTestId('assistant-asset')).toHaveAttribute('src', /ai_icon_no_eye/);

  const collapsedWidth = await page.getByTestId('sidebar').evaluate((element) => element.getBoundingClientRect().width);
  await page.getByTestId('sidebar-toggle').click();
  const expandedWidth = await page.getByTestId('sidebar').evaluate((element) => element.getBoundingClientRect().width);
  expect(expandedWidth).toBeGreaterThan(collapsedWidth);
});

test('ChargeGrid possui guias internas e seis carregadores', async ({ page }) => {
  await page.goto('/#/chargegrid/overview');
  await expect(page.getByTestId('chargegrid-tabs')).toBeVisible();
  await expect(page.getByTestId('chargegrid-view-overview')).toBeVisible();
  await expect(page.getByTestId('chart-energy-by-charger')).toBeVisible();
  await expect(page.getByTestId('chart-charger-occupancy')).toBeVisible();

  await page.getByTestId('chargegrid-tab-chargers').click();
  await expect(page.getByTestId('chargers-section')).toBeVisible();
  await expect(page.locator('[data-testid^="charger-card-CG-EV-"]')).toHaveCount(6);
});

test('guias analíticas são navegáveis sem fila ou integração independentes', async ({ page }) => {
  await page.goto('/#/chargegrid/sessions');
  await expect(page.getByTestId('commercial-sessions-table')).toBeVisible();
  await expect(page.getByTestId('chargegrid-tab-queue')).toHaveCount(0);
  await expect(page.getByTestId('chargegrid-tab-integration')).toHaveCount(0);

  await page.getByTestId('chargegrid-tab-energy').click();
  await expect(page.getByTestId('energy-origin-estimated')).toContainText('estimada');

  await page.getByTestId('chargegrid-tab-reports').click();
  await expect(page.getByTestId('report-total-revenue')).toContainText('R$');

  await page.getByTestId('chargegrid-tab-recommendations').click();
  await expect(page.getByTestId('recommendation-card').first()).toBeVisible();
});

test('operação comercial e decisão atual estão conectadas', async ({ page }) => {
  await page.goto('/#/chargegrid/overview');
  await expect(page.getByTestId('overview-current-decision')).toContainText('Decisão atual do sistema');
  await expect(page.getByTestId('overview-commercial-pressure')).toHaveCount(0);
  await expect(page.getByTestId('overview-energy-condition')).toHaveCount(0);
  await expect(page.getByText('Resumo comercial')).toHaveCount(0);

  await page.getByTestId('chargegrid-tab-commercial').click();
  await expect(page.getByTestId('commercial-operation-section')).toBeVisible();
  await expect(page.getByTestId('commercial-revenue-today')).toContainText('R$ 120,08');
  await expect(page.getByTestId('commercial-most-profitable')).toContainText('CG-EV-02');
  await expect(page.getByTestId('manager-reading')).toContainText('Leitura do gestor');
  await expect(page.getByTestId('chart-revenue-by-charger')).toBeVisible();
  await expect(page.getByTestId('chart-revenue-by-period')).toBeVisible();
  await expect(page.getByTestId('commercial-queue-context')).toContainText('Fila e demanda comercial');
});

test('energia mostra decisão, demanda, dispersão e classificação estimada', async ({ page }) => {
  await page.goto('/#/chargegrid/energy');
  await expect(page.getByTestId('energy-decision-panel')).toContainText('Limitar novas sessões rápidas');
  await expect(page.getByTestId('energy-demand-visualization')).toBeVisible();
  await expect(page.getByTestId('energy-charger-scatter')).toContainText('Relação entre ocupação');
  await expect(page.getByTestId('energy-charger-scatter')).toContainText('Baixa ocupação');
  await expect(page.getByTestId('energy-charger-scatter')).toContainText('Alta potência');
  await expect(page.getByTestId('energy-charger-scatter').locator('.scatter-point')).toHaveCount(6);
  await expect(page.getByTestId('energy-decision-matrix')).toContainText('Matriz de decisão operacional');
  await expect(page.getByTestId('hybrid-origin-explanation')).toContainText('Híbrida estimada indica');
  await expect(page.getByTestId('energy-plant-limit')).toContainText('90 kW');
  await expect(page.getByTestId('energy-building-demand')).toContainText('54 kW');
  await expect(page.getByTestId('energy-chargers-power')).toContainText('29 kW');
  await expect(page.getByTestId('energy-power-margin')).toContainText('24%');
  await expect(page.getByTestId('energy-battery-soc')).toContainText('73%');

  await page.getByTestId('chargegrid-tab-reports').click();
  await expect(page.getByTestId('report-sessions-card')).toContainText('Disponível para análise');
  await expect(page.getByTestId('report-energy-card')).toContainText('Disponível para análise');
  await expect(page.getByTestId('report-tariff-card')).toContainText('Disponível para análise');
  await expect(page.getByTestId('report-queue-card')).toContainText('Disponível para análise');
  await expect(page.getByTestId('report-recommendations-card')).toContainText('Disponível para análise');
});
