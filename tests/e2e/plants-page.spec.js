import { expect, test } from '@playwright/test';

test('Lista de plantas SEMS+ carrega com estrutura visual e dados esperados', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('page-plants')).toBeVisible();
  await expect(page.getByTestId('plants-title')).toHaveText(/Lista de plantas/i);

  await expect(page.getByTestId('sidebar')).toBeVisible();
  await expect(page.getByTestId('topbar')).toBeVisible();
  await expect(page.getByTestId('filter-button')).toBeVisible();
  await expect(page.getByTestId('new-installation-button')).toBeVisible();
  await expect(page.getByTestId('plants-table')).toBeVisible();

  await expect(page.getByTestId('status-tab-all')).toContainText('Todos');
  await expect(page.getByTestId('status-tab-offline')).toContainText('Offline');
  await expect(page.getByTestId('status-tab-building')).toContainText('Construindo');

  await expect(page.getByTestId('plant-row-test')).toHaveCount(0);
  await expect(page.getByTestId('plant-row-lab-fiap')).toBeVisible();
  await expect(page.getByTestId('plant-row-lab-fiap').locator('.plant-info > img')).toHaveAttribute('src', /plants\/136287ad/);
  await expect(page.getByTestId('plant-name-lab-fiap')).toContainText('LAB FIAP');
  await expect(page.getByTestId('plant-status-lab-fiap')).toContainText('Offline');
  await expect(page.getByTestId('plant-shared-badge-lab-fiap')).toContainText('Partilhado');
  await expect(page.getByTestId('plant-chargegrid-shortcut')).toBeVisible();
  await expect(page.getByTestId('status-tab-all')).toContainText('(1)');
  await expect(page.getByTestId('status-tab-building')).toContainText('(0)');
});
