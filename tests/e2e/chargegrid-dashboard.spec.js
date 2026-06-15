import { expect, test } from '@playwright/test';

test('dashboard ChargeGrid exibe KPIs comerciais', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('page-chargegrid-dashboard')).toBeVisible();
  await expect(page.getByTestId('kpi-active-sessions')).toBeVisible();
  await expect(page.getByTestId('kpi-energy-delivered')).toBeVisible();
  await expect(page.getByTestId('kpi-estimated-revenue')).toBeVisible();
  await expect(page.getByTestId('kpi-average-tariff')).toBeVisible();
  await expect(page.getByTestId('kpi-queue-size')).toBeVisible();
  await expect(page.getByTestId('kpi-demand-state')).toBeVisible();
  await expect(page.getByTestId('kpi-energy-origin')).toContainText('estimada');
  await expect(page.getByTestId('chargegrid-plant-name')).toContainText('Operação comercial ativa');
  await expect(page.getByTestId('chargegrid-plant-name')).toContainText('Estado energético: Alerta');
  await expect(page.getByTestId('chargegrid-plant-name')).toContainText('Fila: 3 solicitações');
  await expect(page.getByTestId('kpi-estimated-revenue')).not.toContainText('simulado');
});

test('dashboard exibe decisão atual, sessões e recomendações', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('overview-current-decision')).toBeVisible();
  await expect(page.getByTestId('overview-current-decision')).toContainText('preserva margem e reduz risco de pico');
  await expect(page.getByTestId('commercial-sessions-section')).toBeVisible();
  await expect(page.getByTestId('commercial-sessions-table')).toBeVisible();
  await expect(page.getByTestId('recommendations-panel')).toBeVisible();
});
