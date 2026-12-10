import { expect, test } from '@playwright/test';

const pages = [
  ['/privati/pagamenti/pagare-e-trasferire-denaro/', 'transfer'],
  ['/privati/pagamenti/alipay-plus/', 'world'],
  ['/privati/profili/confronta-i-profili/', 'profile'],
  ['/privati/risparmi/salvadanaio/', 'saving'],
  ['/privati/risparmi/conto-deposito/', 'safe'],
  ['/privati/carta-prepagata/', 'card'],
] as const;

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

test('Gruppi e raccolte remains without the new animations', async ({ page }) => {
  await page.goto('/privati/spese-condivise/gruppi-e-raccolte/');
  await expect(page.locator('[data-product-motion]')).toHaveCount(0);
});
