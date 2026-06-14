import { expect, test } from '@playwright/test';

test('screenshot da Lista de plantas para comparação visual', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('page-plants')).toBeVisible();
  await expect(page).toHaveScreenshot('lista-plantas-generated.png', { fullPage: true, maxDiffPixelRatio: 0.08 });
});
