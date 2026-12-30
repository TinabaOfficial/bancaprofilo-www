import { expect, test } from '@playwright/test';

const pages = [
  ['/privati/pagamenti/pagare-e-trasferire-denaro/', 'transfer'],
  ['/privati/pagamenti/alipay-plus/', 'world'],
  ['/privati/profili/confronta-i-profili/', 'profile'],
  ['/privati/risparmi/conto-deposito/', 'safe'],
] as const;

test('Salvadanaio: tre smartphone statici senza Pausa o Riprendi', async ({ page }) => {
  await page.goto('/privati/risparmi/salvadanaio/');
  await expect(page.locator('.goals-phones img')).toHaveCount(3);
  await expect(page.getByRole('button', { name: /pausa|riprendi/i })).toHaveCount(0);
  for (const motion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion: motion });
    expect(await page.locator('.goals-phones img').evaluateAll(images =>
      images.every(image => getComputedStyle(image).animationName === 'none'))).toBe(true);
  }
});

for (const [route, kind] of pages) {
  test(`${kind}: automatic motion, reduced motion and responsive containment`, async ({ page }) => {
    test.setTimeout(90_000);
    const external: string[] = [];
    const errors: string[] = [];
    page.on('request', r => { if (!['localhost', '127.0.0.1'].includes(new URL(r.url()).hostname)) external.push(r.url()); });
    page.on('pageerror', e => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(route);
    const scene = page.locator(`[data-product-motion="${kind}"]`);
    await expect(scene).toHaveCount(1);
    await scene.scrollIntoViewIfNeeded();
    await expect(scene).toHaveAttribute('data-playing', 'true');
    await expect(scene.getByRole('button')).toHaveCount(0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(scene).toHaveAttribute('data-playing', 'false');
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await scene.scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const bounds = await scene.boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
    }
    if (kind === 'world') expect(await scene.locator('.motion-land path').count()).toBeGreaterThan(170);
    expect(external).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('Carta prepagata reuses the Conto card visual and respects reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/privati/conto/');
  const accountVisual = page.locator('.account-card-visual');
  const sources = await accountVisual.locator('img').evaluateAll(images =>
    images.map(image => image.getAttribute('src')));
  expect(sources).toHaveLength(2);

  await page.goto('/privati/carta-prepagata/');
  const band = page.locator('.cc-account-card[aria-labelledby="mobile-title"]');
  const visual = band.locator('.account-card-visual');
  const card = visual.locator('.account-card-visual-front');
  expect(await visual.locator('img').evaluateAll(images =>
    images.map(image => image.getAttribute('src')))).toEqual(sources);
  await expect(card).toHaveCSS('animation-name', 'none');
  await band.getByRole('heading').hover();
  await expect(card).toHaveCSS('animation-name', /account-card-replay/);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(card).toHaveCSS('animation-name', 'none');
  await expect(card).toHaveCSS('transform', 'none');

  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await visual.scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(visual.locator('.account-card-visual-phone')).toBeVisible();
  }
});

test('Gruppi e raccolte remains without the new animations', async ({ page }) => {
  await page.goto('/privati/spese-condivise/gruppi-e-raccolte/');
  await expect(page.locator('[data-product-motion]')).toHaveCount(0);
});
