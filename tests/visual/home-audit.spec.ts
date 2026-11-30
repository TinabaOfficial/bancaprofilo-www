import { expect, test } from '@playwright/test';

test('Home links resolve locally and retain valid anchor targets', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('header a[href], main a[href], footer a[href], .skip-link')
    .evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href')!))]
      .filter(href => href.startsWith('/') || href.startsWith('#')));
  for (const href of hrefs) {
    const response = await request.get(href.startsWith('#') ? `/${href}` : href);
    expect(response.ok(), href).toBe(true);
    const hash = new URL(href, page.url()).hash;
    if (hash) {
      expect(await page.evaluate(({ html, id }) =>
        Boolean(new DOMParser().parseFromString(html, 'text/html').getElementById(id)),
      { html: await response.text(), id: decodeURIComponent(hash.slice(1)) }), href).toBe(true);
    }
  }
});

test('Home metadata identifies the bank, the platform and the canonical page', async ({ page }) => {
  await page.goto('/');
  expect(await page.evaluate(() => document.querySelectorAll('h1').length)).toBe(1);
  await expect(page.locator('html')).toHaveAttribute('lang', 'it');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://tinaba.bancaprofilo.it/');
  await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /Il Conto per ciò che conta/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\//);
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /genitori/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
    scripts.flatMap(script => JSON.parse(script.textContent!)['@graph'] ?? []));
  expect(graph).toEqual(expect.arrayContaining([
    expect.objectContaining({ '@type': 'WebSite' }),
    expect.objectContaining({ '@type': 'WebPage', url: 'https://tinaba.bancaprofilo.it/' }),
    expect.objectContaining({ '@type': 'BankOrCreditUnion', name: 'Banca Profilo S.p.A.' }),
    expect.objectContaining({ '@type': 'Organization', name: 'Tinaba S.p.A.' }),
  ]));
});

test('Home is readable and proportionate on phones, with keyboard access', async ({ page }) => {
  for (const width of [320, 360, 390, 430, 600, 744]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    const bodySizes = await page.locator('.hero-copy .lead, .profile-copy > p:not(.eyebrow), .news-copy > p:not(.eyebrow)')
      .evaluateAll(elements => elements.map(el => parseFloat(getComputedStyle(el).fontSize)));
    expect(bodySizes.every(size => size >= 16)).toBe(true);
    expect((await page.locator('.hero-people img').boundingBox())!.height).toBeLessThanOrEqual(361);
    for (const selector of ['.home-actions .button', '.profile-copy .home-link', '.news-copy .home-link']) {
      for (const link of await page.locator(selector).all()) {
        expect((await link.boundingBox())!.height, selector).toBeGreaterThanOrEqual(44);
      }
    }
  }
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
});
