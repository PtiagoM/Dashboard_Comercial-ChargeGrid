import { expect, test } from '@playwright/test';

test('navega para ChargeGrid pelo menu lateral', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('sidebar-chargegrid').click();

  await expect(page.getByTestId('page-chargegrid-dashboard')).toBeVisible();
  await expect(page.getByTestId('chargegrid-title')).toContainText('ChargeGrid');
  await expect(page.getByTestId('chargegrid-plant-name')).toContainText('LAB FIAP Eco Smart Home');
});

test('navega para ChargeGrid pelo atalho da planta comercial', async ({ page }) => {
  await page.goto('/');
  await page.getByTestId('plant-chargegrid-shortcut').click();

  await expect(page.getByTestId('page-chargegrid-dashboard')).toBeVisible();
  await expect(page.getByTestId('chargegrid-plant-name')).toContainText('LAB FIAP Eco Smart Home');
});

test('planta teste não existe mais', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('plant-row-test')).toHaveCount(0);
  await expect(page.getByText('teste', { exact: true })).toHaveCount(0);
});
