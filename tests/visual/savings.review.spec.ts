import { expect, test } from '@playwright/test';

const routes = [
  '/privati/risparmi/',
  '/privati/risparmi/conto-deposito/',
  '/privati/risparmi/salvadanaio/',
];

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`risparmi: layout e risorse a ${width}px`, async ({ page, baseURL }) => {
    const origin = baseURL!;
    await page.setViewportSize({ width, height: 900 });
    const external: string[] = [];
    const errors: string[] = [];
    page.on('request', request => {
      if (!request.url().startsWith(origin) && /^https?:/.test(request.url())) {
        external.push(request.url());
      }
    });
    page.on('pageerror', error => errors.push(error.message));
    for (const [index, route] of routes.entries()) {
      const response = await page.goto(`${origin}${route}`);
      expect(response?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('main h1')).toHaveCount(1);
      for (const image of await page.locator('img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect(image).toHaveJSProperty('complete', true);
        expect(await image.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth
        - document.documentElement.clientWidth), route).toBeLessThanOrEqual(1);
      const clipped = await page.locator('main :is(h1,h2,h3,p,a,figure,table)').evaluateAll(elements =>
        elements.filter(element => {
          const box = element.getBoundingClientRect();
          return box.width > 0 && (box.left < -1 || box.right > document.documentElement.clientWidth + 1);
        }).map(element => element.textContent?.slice(0, 70)));
      expect(clipped, `${route}: contenuti tagliati`).toEqual([]);
      await page.evaluate(() => window.scrollTo(0, 0));
      if ([390, 768, 1440].includes(width)) {
        await page.screenshot({ path: `test-results/savings-review/${index}-${width}.png`, fullPage: true });
      }
      if (width >= 768 && index === 0) {
        const actions = await page.locator('.save-choices article > .cc-link').evaluateAll(elements =>
          elements.map(element => element.getBoundingClientRect().top));
        expect(Math.abs(actions[0] - actions[1])).toBeLessThanOrEqual(1);
        const titles = await page.locator('.save-choices article > h3').evaluateAll(elements =>
          elements.map(element => element.getBoundingClientRect().top));
        expect(Math.abs(titles[0] - titles[1])).toBeLessThanOrEqual(1);
        const facts = await page.locator('.save-choices article dl').evaluateAll(lists =>
          lists.map(list => Array.from(list.children).map(item => item.getBoundingClientRect().top)));
        for (let row = 0; row < 3; row++) {
          expect(Math.abs(facts[0][row] - facts[1][row]), `Riga ${row + 1} delle schede`).toBeLessThanOrEqual(1);
        }
      }
      if (width >= 768 && index === 1) {
        const rows = await page.locator('.deposit-rate-table tbody').evaluateAll(tables =>
          tables.map(table => Array.from(table.children).map(row => row.getBoundingClientRect().top)));
        for (let row = 0; row < 5; row++) {
          expect(Math.abs(rows[0][row] - rows[1][row]), `Riga tassi ${row + 1}`).toBeLessThanOrEqual(1);
        }
      }
    }
    expect(external).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('risparmi: tastiera, focus, ancore e movimento ridotto', async ({ page, baseURL }) => {
  const origin = baseURL!;
  for (const route of routes) {
    await page.goto(`${origin}${route}`);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await expect(page.locator('.skip-link')).toBeVisible();
    await page.keyboard.press('Enter');
    await page.locator('.cc-hero .button').focus();
    await expect(page.locator('.cc-hero .button')).toBeFocused();
    expect(await page.locator('.cc-hero .button').evaluate(element =>
      getComputedStyle(element).outlineStyle)).not.toBe('none');
    await page.keyboard.press('Enter');
    const anchor = await page.evaluate(() => {
      const element = document.querySelector(location.hash);
      return element?.getBoundingClientRect().top;
    });
    expect(anchor).toBeGreaterThanOrEqual(80);
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  }
});

test('risparmi: contenuti, metadati e link senza JavaScript', async ({ browser, request, baseURL }) => {
  const origin = baseURL!;
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(`${origin}${route}`);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it${route}`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    expect((await page.locator('meta[name="description"]').getAttribute('content'))?.length).toBeGreaterThan(50);
    const socialImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(socialImage).toBeTruthy();
    const coverUrl = new URL(socialImage!);
    expect((await request.get(`${origin}${coverUrl.pathname}${coverUrl.search}`)).ok()).toBe(true);
    const data = await page.locator('script[type="application/ld+json"]').allTextContents();
    for (const entry of data) expect(() => JSON.parse(entry)).not.toThrow();
    expect(data.join(' ')).toContain('BreadcrumbList');
    expect(data.join(' ')).not.toMatch(/AggregateRating|Review|FAQPage/);
    const paths = await page.locator('main a[href]').evaluateAll(anchors => [...new Set(anchors
      .map(anchor => (anchor as HTMLAnchorElement).href)
      .filter(href => href.startsWith(location.origin)))]);
    for (const path of paths) expect((await request.get(path)).status(), path).toBe(200);
  }
  await context.close();
});
