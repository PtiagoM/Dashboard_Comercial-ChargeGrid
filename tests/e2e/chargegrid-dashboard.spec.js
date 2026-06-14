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
});

test('dashboard exibe sessões, fila, relatório e recomendações', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('commercial-sessions-section')).toBeVisible();
  await expect(page.getByTestId('commercial-sessions-table')).toBeVisible();
  await expect(page.getByTestId('commercial-queue-section')).toBeVisible();
  await expect(page.getByTestId('commercial-report-section')).toBeVisible();
  await expect(page.getByTestId('recommendations-panel')).toBeVisible();
});
