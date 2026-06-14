import { expect, test } from '@playwright/test';

test('recomendações determinísticas aparecem no painel', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('recommendations-panel')).toBeVisible();
  await expect(page.getByTestId('recommendation-card').first()).toBeVisible();
  await expect(page.getByTestId('recommendations-panel')).not.toContainText(/demand_control|\bqueue\b|\btariff\b|\bpayment\b|\bidle\b|\bcapacity\b/i);
});
