import { expect, test } from '@playwright/test';

test('não existe experiência de motorista/PWA no protótipo', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('page-driver')).toHaveCount(0);
  await expect(page.getByTestId('page-motorista')).toHaveCount(0);
  await expect(page.getByTestId('driver-flow')).toHaveCount(0);
  await expect(page.getByTestId('qr-code-flow')).toHaveCount(0);
  await expect(page.getByText(/QR Code funcional/i)).toHaveCount(0);
  await expect(page.getByText(/Iniciar recarga como motorista/i)).toHaveCount(0);
});

test('rotas de motorista não existem', async ({ page }) => {
  await page.goto('/#/driver');
  await expect(page.getByTestId('page-plants')).toBeVisible();
  await expect(page.getByTestId('page-driver')).toHaveCount(0);

  await page.goto('/#/motorista');
  await expect(page.getByTestId('page-plants')).toBeVisible();
  await expect(page.getByTestId('page-motorista')).toHaveCount(0);
});
