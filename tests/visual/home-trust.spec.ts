import { expect, test } from '@playwright/test';

test('Home preserves the new official trust copy and WISHOPe destination', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.home-trust-pillars h2')).toHaveText([
    'Banca italiana', 'Esperienza digitale', 'Sicurezza',
  ]);
  await expect(page.locator('.home-trust-pillars p')).toHaveText([
    'I servizi digitali di Banca Profilo',
    'Un’App semplice completa per il tuo denaro',
    'Soluzioni affidabili, regolamentate e sempre sotto controllo',
  ]);
  await expect(page.locator('#trust-title')).toHaveText('La tecnologia evolveLa fiducia resta');
  await expect(page.locator('.home-trust-copy > p')).toHaveText(
    'Sin dal 2015 costruiamo un nuovo modo di fare banca che unisce semplicità digitale, innovazione e responsabilità. Con Tinaba di Banca Profilo hai a disposizione soluzioni per gestire, risparmiare e investire, con l’esperienza e le competenze di una banca italiana.');
  await expect(page.getByRole('link', { name: 'La tua sicurezza, le nostre risposte' }))
    .toHaveAttribute('href', 'https://tinaba.bancaprofilo.it/categorie-aiuto/privati/sicurezza');
  const wishope = page.locator('.news-card').filter({ hasText: 'A Natale regala ciò che serve davvero' });
  await expect(wishope.locator('.news-copy > p:not(.eyebrow)')).toHaveText(
    'Su WISHOPe puoi acquistare box con alimenti, prodotti per l’infanzia, kit scuola o indumenti caldi. I volontari delle associazioni le porteranno a destinazione, insieme ai tuoi auguri.');
  await expect(wishope.locator('a')).toHaveAttribute('href', '/chi-siamo/wishope/#natale-2026');
  await expect(page.locator('.news-card').first()).toContainText('WISHOPe');
  expect(await page.locator('.home-trust-story').evaluate(section =>
    section.nextElementSibling?.classList.contains('home-trust-pillars'))).toBe(true);
  await expect(page.locator('.news-card')).toHaveCount(3);
  await wishope.locator('a').click();
  await expect(page).toHaveURL(/\/chi-siamo\/wishope\/#natale-2026$/);
  await expect(page.locator('#natale-2026')).toBeVisible();
});

test('New Home sections reflow with complete local images', async ({ page }) => {
  for (const width of [320, 390, 744, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    for (const icon of await page.locator('.home-trust-pillars svg').all()) {
      await expect(icon).toBeVisible();
      const size = await icon.boundingBox();
      expect(size?.width).toBeGreaterThanOrEqual(30);
      expect(size?.width).toBeLessThanOrEqual(36);
    }
    await page.locator('.home-trust-story').scrollIntoViewIfNeeded();
    await page.locator('#news').scrollIntoViewIfNeeded();
    await expect.poll(() => page.locator('.home-trust-story img, .news-card:first-child img')
      .evaluateAll(images => images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect(await page.locator('.home-trust-pillars h2').first().evaluate(title =>
      parseFloat(getComputedStyle(title).fontSize))).toBeLessThanOrEqual(16);
    if (width <= 760) {
      expect((await page.locator('.home-trust-story img').boundingBox())?.width).toBeLessThanOrEqual(300);
    }
    if (width > 1000) {
      const tops = await page.locator('.home-trust-pillars h2')
        .evaluateAll(items => items.map(item => Math.round(item.getBoundingClientRect().top)));
      expect(new Set(tops).size).toBe(1);
    }
  }
});
