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

test('planta teste não exibe atalho comercial funcional', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('plant-row-test').getByText('ChargeGrid')).toHaveCount(0);
});
