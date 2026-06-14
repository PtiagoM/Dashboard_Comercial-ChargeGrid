import { expect, test } from '@playwright/test';

test('sessões comerciais exibem energia, valor, pagamento e origem estimada', async ({ page }) => {
  await page.goto('/#/chargegrid');

  await expect(page.getByTestId('session-row-CG-1001')).toBeVisible();
  await expect(page.getByTestId('session-energy-CG-1001')).toContainText('kWh');
  await expect(page.getByTestId('session-value-CG-1001')).toContainText('R$');
  await expect(page.getByTestId('session-payment-CG-1001')).toMatchText(/Aprovado|Pendente|Recusado/);
  await expect(page.getByTestId('session-origin-CG-1001')).toContainText('estimada');
});
