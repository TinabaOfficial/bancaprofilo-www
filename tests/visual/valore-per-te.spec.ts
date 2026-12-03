import { expect, test } from '@playwright/test';

const route = '/privati/promozioni/';
const canonical = 'https://tinaba.bancaprofilo.it' + route;

test('Valore per te explains the positioning and opens the two initiative pages', async ({ page }) => {
  const external: string[] = [];
  page.on('request', request => {
    if (new URL(request.url()).hostname !== '127.0.0.1') external.push(request.url());
  });
  await page.goto(route);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText('Il conto che dà più valore alle spese di ogni giorno.');
  await expect(page.locator('.value-manifesto')).toContainText('Dalla scuola alle utenze di casa: il vantaggio parte dai pagamenti che sostieni già.');
  await expect(page.locator('.value-hero')).toContainText('il conto di Banca Profilo in App Tinaba');
  await expect(page.locator('.value-hero .button')).toHaveText('Apri il conto ↗');
  await expect(page.locator('.value-hero .button')).toHaveAttribute('href', /^https:\/\/onboarding\.bancaprofilo\.it\/?$/);
  await expect(page.locator('.value-lead')).toHaveText('Dalla scuola alle bollette, ci sono spese che fanno parte della tua vita. Con il conto di Banca Profilo in App Tinaba il valore parte da quello che spendi già.');
  await expect(page.locator('.value-hero-promise')).toHaveCount(0);
  await expect(page.locator('.value-manifesto .eyebrow, .value-outlook, .value-conditions, .value-promo-claim, .value-section-heading > p')).toHaveCount(0);
  await expect(page.locator('#value-manifesto-title')).toHaveText('Il valore di un conto si riconosce anche da quello che può restituirti.');
  await expect(page.locator('.value-principles article')).toHaveCount(3);
  await expect(page.locator('.value-principles .profile-service-icon svg')).toHaveCount(3);
  await expect(page.locator('.value-promo-card')).toHaveCount(2);
  await expect(page.locator('.value-principles h3')).toHaveText(['Il Conto', 'Le spese', 'Il valore']);
  await expect(page.locator('.value-promo-card h3')).toHaveText(['Un aiuto oggi, pensando al loro domani.', 'Ogni mese può darti di più']);
  await expect(page.locator('.value-promo-action')).toHaveText([/^Scopri di più\s*↗$/, /^Scopri di più\s*↗$/]);
  await expect(page.locator('.value-promo-card').nth(0)).toHaveAttribute('href', '/privati/promozioni/valore-scuola/');
  await expect(page.locator('.value-promo-card').nth(1)).toHaveAttribute('href', '/privati/promozioni/valore-mese/');
  expect(await page.locator('main').innerText()).not.toMatch(/30€|20€|4%|5%/);
  await page.locator('.value-promo-card').first().focus();
  await expect(page.locator('.value-promo-card').first()).toBeFocused();
  await expect(page.locator('.value-promo-card').first()).toHaveCSS('transition-duration', '0s');
  expect(external).toEqual([]);
});

test('Valore per te follows the approved route and metadata', async ({ page }) => {
  await page.goto('/promozioni/');
  await expect(page).toHaveURL(new RegExp(route + '$'));
  await expect(page).toHaveTitle('Valore per te: iniziative e vantaggi | Tinaba di Banca Profilo');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /il conto di Banca Profilo in App Tinaba/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('link[hreflang]')).toHaveCount(0);
  const graphs = await page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.flatMap(x => {
    const graph = JSON.parse(x.textContent!); return graph['@graph'] ?? [graph];
  }));
  expect(graphs.find(x => x['@type'] === 'WebPage').url).toBe(canonical);
  expect(graphs.find(x => x['@type'] === 'BreadcrumbList').itemListElement.at(-1)).toMatchObject({name: 'Valore per te', item: canonical});
  expect(graphs.find(x => x['@type'] === 'ItemList').itemListElement).toEqual([
    { '@type': 'ListItem', position: 1, name: 'Valore Scuola', url: 'https://tinaba.bancaprofilo.it/privati/promozioni/valore-scuola/' },
    { '@type': 'ListItem', position: 2, name: 'Valore Mese', url: 'https://tinaba.bancaprofilo.it/privati/promozioni/valore-mese/' },
  ]);
  expect(graphs.map(x => x['@type'])).not.toEqual(expect.arrayContaining(['Offer']));
  const sitemap = await (await page.request.get('/sitemap.xml')).text();
  expect(sitemap).toContain(`<loc>${canonical}</loc><lastmod>2026-11-13</lastmod>`);
  expect(sitemap).not.toContain('<loc>https://tinaba.bancaprofilo.it/promozioni/</loc>');
  for (const child of ['/privati/promozioni/valore-mese/', '/privati/promozioni/valore-scuola/']) {
    await page.goto(child);
    await expect(page.locator('main .breadcrumbs a[href="' + route + '"]')).toHaveText('Valore per te');
  }
});

test('Valore per te reflows and keeps the two cards aligned', async ({ page }) => {
  for (const width of [320, 390, 744, 810, 1024, 1440, 1920]) {
    await page.setViewportSize({width, height: 900});
    await page.goto(route);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator('main img').evaluateAll(images => Promise.all(images.map(image => {
      image.loading = 'eager'; return image.decode();
    })));
    expect(await page.locator('main img').evaluateAll(images => images.every(image => image.naturalWidth > 0 && !!image.alt))).toBe(true);
    if (width > 800) {
      const cards = await page.locator('.value-promo-card').evaluateAll(cards => cards.map(card => ({
        height: card.getBoundingClientRect().height,
        title: card.querySelector('h3')!.getBoundingClientRect().top,
        action: card.querySelector('.value-promo-action')!.getBoundingClientRect().top,
      })));
      for (const key of ['height', 'title', 'action'] as const) expect(Math.abs(cards[0][key] - cards[1][key])).toBeLessThan(1);
    }
    await page.locator('.value-hero a[href="#iniziative"]').click();
    await expect.poll(() => page.locator('#iniziative').evaluate(el => el.getBoundingClientRect().top >= document.querySelector('header')!.getBoundingClientRect().bottom - 1)).toBe(true);
  }
});
