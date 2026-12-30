import { expect, test } from '@playwright/test';
import { depositRateOptions, estimateDeposit } from '../../src/data/deposit-offer';

test('Conto Deposito: profili separati, condizioni stipendio e Premium', async ({ page }) => {
  await page.goto('/privati/risparmi/conto-deposito/');
  await expect(page.locator('[data-rate-profile="premium"] [data-rate-case="base"]')).toHaveText([
    '3,00%', '3,00%', '3,50%', '2,55%', '2,55%',
  ]);
  await expect(page.locator('[data-rate-profile="premium"] [data-rate-case="salary"]')).toHaveText([
    '3,00%', '3,50%', '4,00%', '2,55%', '2,55%',
  ]);
  await expect(page.locator('[data-rate-profile="start"] [data-rate-case="base"]')).toHaveText([
    '3,00%', '2,50%', '3,00%', '2,00%', '2,00%',
  ]);
  await expect(page.locator('[data-rate-profile="start"] [data-rate-case="salary"]')).toHaveText([
    '3,00%', '3,00%', '3,50%', '2,00%', '2,00%',
  ]);
  await expect(page.locator('.deposit-rate-featured')).toContainText('4,00%');
  await expect(page.locator('.deposit-rate-table')).toHaveCount(2);
  await page.locator('#requisiti-stipendio summary').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#requisiti-stipendio')).toHaveAttribute('open', '');
  await expect(page.locator('#requisiti-stipendio')).toContainText('12 marzo 2027');
  await expect(page.locator('#requisiti-stipendio')).toContainText(/almeno quattro/i);
  await expect(page.locator('#tassi a').filter({ hasText: 'Scopri vantaggi e costi di Premium' }))
    .toHaveAttribute('href', '/privati/profili/premium/');
  await expect(page.locator('.deposit-calculator-notes details')).toHaveCount(0);
  await expect(page.locator('.deposit-calculator-notes a')).toHaveAttribute('href', '/trasparenza/');
  await expect(page.locator('.deposit-value-grid article')).toHaveCount(2);
});

test('Conto Deposito: interessi netti come nel simulatore ufficiale, bollo separato', () => {
  expect(estimateDeposit(10000, 12, 'premium', true)).toEqual({
    annualRate: 4, gross: 400, tax: 104, stamp: 20, net: 296, bonus: 0.5,
  });
  expect(estimateDeposit(10000, 6, 'premium', true)).toEqual({
    annualRate: 3.5, gross: 175, tax: 45.5, stamp: 10, net: 129.5, bonus: 0.5,
  });
  expect(estimateDeposit(10000, 3, 'start', false)).toEqual({
    annualRate: 3, gross: 75, tax: 19.5, stamp: 5, net: 55.5, bonus: 0,
  });
  expect(estimateDeposit(10000, 3, 'start', true)).toEqual(estimateDeposit(10000, 3, 'start', false));
  for (const value of [0, -1000, 999.99, NaN, Infinity, 10000000.01]) {
    expect(estimateDeposit(value, 12, 'start', true)).toBeNull();
  }
  expect(estimateDeposit(5000000.01, 12, 'premium', false)).toBeNull();
  expect(estimateDeposit(1000, 5, 'start', false)).toBeNull();
});

test('Conto Deposito: simulatore, combinazioni e validazione', async ({ page }) => {
  await page.goto('/privati/risparmi/conto-deposito/');
  await page.getByLabel('Quanto vuoi destinare al Conto Deposito?').fill('10000');
  const expected = {
    3: { start: ['3,00%', '3,00%'], premium: ['3,00%', '3,00%'] },
    6: { start: ['2,50%', '3,00%'], premium: ['3,00%', '3,50%'] },
    12: { start: ['3,00%', '3,50%'], premium: ['3,50%', '4,00%'] },
    18: { start: ['2,00%', '2,00%'], premium: ['2,55%', '2,55%'] },
    24: { start: ['2,00%', '2,00%'], premium: ['2,55%', '2,55%'] },
  };
  const salary = page.getByLabel('Includi la maggiorazione con accredito dello stipendio');
  await expect(page.locator('#deposit-profile')).toHaveCount(0);
  for (const option of depositRateOptions) {
    await page.getByLabel('Per quanto tempo?').selectOption(String(option.months));
    if (await salary.isEnabled()) await salary.uncheck();
    await expect(page.locator('[data-rate]')).toHaveText(expected[option.months].premium[0]);
    await expect(page.locator('[data-start-rate]')).toHaveText(expected[option.months].start[0]);
    if (option.salaryBonus) {
      await salary.check();
      await expect(page.locator('[data-rate]')).toContainText(expected[option.months].premium[1]);
      await expect(page.locator('[data-start-rate]')).toHaveText(expected[option.months].start[1]);
    } else {
      await expect(salary).toBeDisabled();
    }
  }
  await page.getByLabel('Per quanto tempo?').selectOption('12');
  await salary.check();
  await expect(page.locator('[data-net]')).toHaveText(/296,00/);
  await expect(page.locator('[data-start-net]')).toHaveText(/259,00/);
  await expect(page.locator('[data-result] output')).toHaveCount(1);
  await expect(page.locator('#deposit-result-note')).toContainText('ritenuta del 26%');
  await page.getByLabel('Quanto vuoi destinare al Conto Deposito?').fill('999');
  await expect(page.locator('#deposit-error')).toContainText('Inserisci un importo');
  await expect(page.locator('[data-result]')).toBeHidden();
  await page.getByLabel('Quanto vuoi destinare al Conto Deposito?').fill('5000001');
  await expect(page.locator('[data-result]')).toBeHidden();
  await page.getByLabel('Quanto vuoi destinare al Conto Deposito?').fill('');
  await expect(page.locator('[data-result]')).toBeHidden();
  await page.getByLabel('Quanto vuoi destinare al Conto Deposito?').fill('1000');
  await expect(page.locator('[data-net]')).toHaveText(/29,60/);
});
