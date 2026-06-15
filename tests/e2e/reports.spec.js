import { expect, test } from '@playwright/test';

test('relatório comercial exibe totais consolidados', async ({ page }) => {
  await page.goto('/#/chargegrid/reports');

  await expect(page.getByTestId('report-sessions-card')).toBeVisible();
  await expect(page.getByTestId('report-energy-card')).toBeVisible();
  await expect(page.getByTestId('report-tariff-card')).toBeVisible();
  await expect(page.getByTestId('report-queue-card')).toBeVisible();
  await expect(page.getByTestId('report-recommendations-card')).toBeVisible();
  await expect(page.getByTestId('commercial-report-section').getByText('Disponível para análise')).toHaveCount(5);
  await expect(page.getByTestId('commercial-report-section').getByText('Visualizar relatório')).toHaveCount(5);
  await expect(page.getByTestId('commercial-report-section').getByText('Exportar relatório')).toHaveCount(5);
  await expect(page.getByTestId('report-total-sessions')).toBeVisible();
  await expect(page.getByTestId('report-total-energy')).toContainText('kWh');
  await expect(page.getByTestId('report-total-revenue')).toContainText('R$');
  await expect(page.getByTestId('report-average-tariff')).toContainText('R$');
  await expect(page.getByTestId('report-dominant-origin')).toContainText('estimada');
});
