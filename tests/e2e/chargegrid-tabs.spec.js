import { expect, test } from '@playwright/test';

test('sidebar usa assets reais e alterna entre colapsada e expandida', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('goodwe-logo')).toHaveAttribute('src', /goodwe_logo/);
  await expect(page.getByTestId('sidebar-plants-asset')).toHaveAttribute('src', /icon_station_over/);
  await expect(page.getByTestId('filter-asset')).toHaveAttribute('src', /icon_filters/);
  await expect(page.getByTestId('assistant-asset')).toHaveAttribute('src', /ai_icon_no_eye/);

  const collapsedWidth = await page.getByTestId('sidebar').evaluate((element) => element.getBoundingClientRect().width);
  await page.getByTestId('sidebar-toggle').click();
  const expandedWidth = await page.getByTestId('sidebar').evaluate((element) => element.getBoundingClientRect().width);
  expect(expandedWidth).toBeGreaterThan(collapsedWidth);
});

test('ChargeGrid possui guias internas e seis carregadores', async ({ page }) => {
  await page.goto('/#/chargegrid/overview');
  await expect(page.getByTestId('chargegrid-tabs')).toBeVisible();
  await expect(page.getByTestId('chargegrid-view-overview')).toBeVisible();
  await expect(page.getByTestId('chart-energy-by-charger')).toBeVisible();
  await expect(page.getByTestId('chart-charger-occupancy')).toBeVisible();

  await page.getByTestId('chargegrid-tab-chargers').click();
  await expect(page.getByTestId('chargers-section')).toBeVisible();
  await expect(page.locator('[data-testid^="charger-card-CG-EV-"]')).toHaveCount(6);
});

test('guias comerciais completas são navegáveis', async ({ page }) => {
  await page.goto('/#/chargegrid/sessions');
  await expect(page.getByTestId('commercial-sessions-table')).toBeVisible();

  await page.getByTestId('chargegrid-tab-queue').click();
  await expect(page.getByTestId('commercial-queue-section')).toBeVisible();

  await page.getByTestId('chargegrid-tab-energy').click();
  await expect(page.getByTestId('energy-origin-estimated')).toContainText('estimada');

  await page.getByTestId('chargegrid-tab-reports').click();
  await expect(page.getByTestId('report-total-revenue')).toContainText('R$');

  await page.getByTestId('chargegrid-tab-recommendations').click();
  await expect(page.getByTestId('recommendation-card').first()).toBeVisible();
});
