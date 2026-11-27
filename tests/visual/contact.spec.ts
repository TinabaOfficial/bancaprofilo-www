import { expect, test } from '@playwright/test';

test('assistance separates FAQs and contact channels without loading chat automatically', async ({ page }) => {
  const externalRequests: string[] = [];
  page.on('request', request => {
    if (new URL(request.url()).hostname !== '127.0.0.1') {
      externalRequests.push(request.url());
    }
  });

  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/assistenza/');
    await page.getByRole('link', { name: 'Leggi le FAQ' }).click();
    await expect(page).toHaveURL(/\/assistenza\/faq\/$/);
    await expect(page.locator('main h1')).toBeVisible();

    await page.goto('/assistenza/#contatti');
    await expect(page).toHaveURL(/\/assistenza\/contattaci\/$/);
    await expect(page.locator('main a[href="mailto:tinaba@bancaprofilo.it"]').first()).toBeVisible();
    await expect(page.locator('main a[href="tel:800694950"]').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth))
      .toBeLessThanOrEqual(1);

    await page.locator('[data-open-chat]').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Avvia chat' })).toBeVisible();
    await expect(dialog.locator('iframe')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(page.locator('[data-open-chat]')).toBeFocused();
  }

  expect(externalRequests).toEqual([]);
});
