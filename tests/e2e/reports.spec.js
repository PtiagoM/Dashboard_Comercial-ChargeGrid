import { expect, test } from '@playwright/test';

test('relatório comercial exibe totais consolidados', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('report-total-sessions')).toBeVisible();
  await expect(page.getByTestId('report-total-energy')).toContainText('kWh');
  await expect(page.getByTestId('report-total-revenue')).toContainText('R$');
  await expect(page.getByTestId('report-average-tariff')).toContainText('R$');
  await expect(page.getByTestId('report-dominant-origin')).toContainText('estimada');
});
