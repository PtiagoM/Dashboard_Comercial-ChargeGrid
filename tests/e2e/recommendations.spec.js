import { expect, test } from '@playwright/test';

test('recomendações determinísticas aparecem no painel', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('recommendations-panel')).toBeVisible();
  await expect(page.getByTestId('recommendation-card').first()).toBeVisible();
});
