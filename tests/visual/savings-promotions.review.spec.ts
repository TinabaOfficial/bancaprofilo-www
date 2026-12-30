import { expect, test } from '@playwright/test';
import { getActiveSavingsPromotions } from '../../src/data/savings-promotions';
import { depositOffer, formatDepositDate } from '../../src/data/deposit-offer';

test('offerta Risparmi: visibile solo nel periodo approvato', () => {
  expect(getActiveSavingsPromotions(new Date('2026-12-08T23:59:59Z'))).toHaveLength(0);
  expect(getActiveSavingsPromotions(new Date(`${depositOffer.validFrom}T00:00:00Z`))).toHaveLength(1);
  expect(getActiveSavingsPromotions(new Date(`${depositOffer.deadline}T23:59:59Z`))).toHaveLength(1);
  expect(getActiveSavingsPromotions(new Date('2027-01-13T00:00:00Z'))).toHaveLength(0);
});

test('offerta Risparmi: dato aggiornabile nella scheda e condizioni separate', async ({page}) => {
  await page.goto('/privati/risparmi/');
  await expect(page.locator('.save-choice-description').first()).not.toContainText('%');
  await expect(page.locator('.save-choice-description').last()).not.toContainText('%');
  const active = getActiveSavingsPromotions();
  await expect(page.locator('.so-promotion')).toHaveCount(active.length);
  for (const promotion of active) {
    const offer = page.locator(`[data-promotion="${promotion.id}"]`);
    await expect(offer).toContainText(`${promotion.rate.toLocaleString('it-IT')}%`);
    await expect(page.locator(`[id="${promotion.id}-note"]`)).toContainText(promotion.description);
    await expect(page.locator(`[id="${promotion.id}-note"]`)).toContainText(formatDepositDate(promotion.validUntil));
    await expect(offer).toHaveAttribute('href', promotion.href);
    await expect(page.locator('.save-choices article').filter({has: offer})).toContainText('Conto Deposito');
  }
  await expect(page.locator('#choice-title')).toHaveText('Le soluzioni per i tuoi risparmi');
  await expect(page.locator('#soluzioni')).toContainText('Puoi affiancare il Salvadanaio');
  await expect(page.locator('.save-choices')).toContainText('Un prodotto di risparmio con interessi');
  await expect(page.locator('.save-choices')).toContainText('Uno strumento per accantonare');
  await expect(page.locator('.so-education')).not.toContainText('investire');
});
