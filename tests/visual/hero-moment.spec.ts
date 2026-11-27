import { expect, test } from '@playwright/test';

test('hero family photograph remains available without JavaScript or video', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const videos: string[] = [];
  page.on('request', request => { if (/\.(webm|mp4)(\?|$)/.test(request.url())) videos.push(request.url()); });
  await page.goto('/');
  await expect(page.locator('.hero-people img')).toBeVisible();
  await expect(page.locator('.hero-people img')).toHaveAttribute('alt', 'Due genitori abbracciano la figlia nella luce calda del tramonto');
  await expect(page.locator('video, .hero-moment-control')).toHaveCount(0);
  expect(videos).toHaveLength(0);
  await context.close();
});
