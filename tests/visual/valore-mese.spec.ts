import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

const original: string[] = JSON.parse(readFileSync(new URL('../fixtures/valore-mese-source.json', import.meta.url), 'utf8'));

// Approved title punctuation; the remaining source copy stays verbatim.
const approvedTitles: Record<string, string> = {
  "Le tue abitudini valgono. E da oggi, ancora di più.": "Le tue abitudini valgono E da oggi, ancora di più",
  "Hai già stipendio e domiciliazioni? La promozione è anche per te.": "Hai già stipendio e domiciliazioni? La promozione è anche per te",
  "Casa è anche tutto quello che costruiamo, un giorno alla volta.": "Casa è anche tutto quello che costruiamo, un giorno alla volta",
  "Più valore alle tue spese. E anche ai tuoi risparmi.": "Più valore alle tue spese E anche ai tuoi risparmi"
};

test('Valore Mese retains the source copy, local media and official actions', async ({ page }) => {
  const external: string[] = [];
  page.on('request', request => {
    if (new URL(request.url()).hostname !== '127.0.0.1') external.push(request.url());
  });
  await page.goto('/privati/promozioni/valore-mese/');
  const copy = (await page.locator('main').innerText()).replace(/\s+/g, ' ').trim();
  for (const block of original) {
    const approved = (approvedTitles[block] ?? block).replace('Dai più valore alle spese di casa', 'Attiva una domiciliazione')
      .replace('domiciliazione, anche quelle già attive contano.', 'domiciliazione (anche quelle già attive contano).');
    expect(copy).toContain(approved);
  }
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('.school-step')).toHaveCount(3);
  await expect(page.locator('.school-step').nth(0).locator('strong')).toHaveText(['Accredita lo stipendio sul tuo Conto']);
  await expect(page.locator('.school-step').nth(1).locator('strong')).toContainText(['stipendio', 'almeno una domiciliazione valida', '20€ di Cashback']);
  await expect(page.locator('.school-step').nth(2).locator('strong')).toHaveText(['Conto Deposito a 12 mesi', '5% di Cashback', 'successive domiciliazioni']);
  expect(await page.locator('#aderisci').evaluate(element => !!(element.compareDocumentPosition(document.querySelector('#mese-deposit-title')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  await expect(page.locator('.school-story a.school-link')).toHaveCount(1);
  await expect(page.locator('.school-story a.school-link')).toHaveText('Scopri di più sull’iniziativa ↗');
  await expect(page.locator('.school-story a.school-link')).toHaveAttribute('href', 'https://promo.bancaprofilo.it/promo-casa');
  await expect(page.locator('.school-step > .profile-service-icon svg')).toHaveCount(3);
  await expect(page.locator('.school-step .school-texture')).toHaveCount(0);
  await expect(page.locator('.mese-existing .school-texture[aria-hidden="true"]')).toHaveCount(1);
  await expect(page.locator('.mese-existing .button')).toHaveAttribute('href', 'https://deeplink.tinaba.it/?section=home');
  await expect(page.locator('.mese-deposit-copy .button')).toHaveAttribute('href', 'https://tinaba.bancaprofilo.it/conto-deposito');
  await page.locator('.mese-existing .button').focus();
  await expect(page.locator('.mese-existing .button')).toBeFocused();
  await expect(page.locator('.school-step').first()).toHaveCSS('transition-duration', '0s');
  expect(external).toEqual([]);
});

test('Valore Mese reflows and loads its images on phones and desktops', async ({ page }) => {
  for (const width of [320, 390, 744, 810, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/privati/promozioni/valore-mese/');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator('main img').evaluateAll(images => Promise.all(images.map(image => {
      image.loading = 'eager';
      return image.decode();
    })));
    expect(await page.locator('main img').evaluateAll(images => images.every(image => image.naturalWidth > 0 && !!image.alt))).toBe(true);
    if (width > 800) {
      const rows = await page.locator('.school-step').evaluateAll(cards => cards.map(card => ({
        height: card.getBoundingClientRect().height,
        title: card.querySelector('h3')!.getBoundingClientRect().top,
        text: card.querySelector('p')!.getBoundingClientRect().top,
        gap: card.querySelector('p')!.getBoundingClientRect().top - card.querySelector('h3')!.getBoundingClientRect().bottom,
      })));
      for (const key of ['height', 'title', 'text'] as const) expect(Math.max(...rows.map(x => x[key])) - Math.min(...rows.map(x => x[key]))).toBeLessThan(1);
      expect(Math.min(...rows.map(x => x.gap))).toBeGreaterThanOrEqual(19);
    }
    expect(await page.locator('.school-step, .mese-existing-copy').evaluateAll(elements => elements.every(element =>
      [...element.querySelectorAll('h3, p, a')].every(child => child.scrollWidth <= child.clientWidth + 1)
    ))).toBe(true);
  }
});

test('Valore Mese anchors stay below the sticky header', async ({ page }) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({width, height: 900});
    for (const anchor of ['aderisci', 'mese-existing-title', 'mese-deposit-title', 'mese-story-title']) {
      await page.goto('/privati/promozioni/valore-mese/#' + anchor);
      await expect.poll(() => page.locator('#' + anchor).evaluate(element => element.getBoundingClientRect().top >= document.querySelector('header')!.getBoundingClientRect().bottom - 1)).toBe(true);
    }
  }
});

test('Valore Mese uses the approved Valore Mese route and consistent metadata and navigation', async ({ page }) => {
  await page.goto('/privati/promozioni/valore-mese/');
  const canonical = 'https://tinaba.bancaprofilo.it/privati/promozioni/valore-mese/';
  await expect(page).toHaveTitle('Valore Mese: Cashback | Tinaba di Banca Profilo');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.locator('link[hreflang]')).toHaveCount(0);
  const graphs = await page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.map(x => JSON.parse(x.textContent!)));
  const entities = graphs.flatMap(x => x['@graph'] ?? [x]);
  expect(entities.map(x => x['@type'])).toEqual(expect.arrayContaining(['WebSite', 'WebPage', 'Organization', 'BankOrCreditUnion', 'BreadcrumbList']));
  expect(entities.find(x => x['@type'] === 'WebPage').url).toBe(canonical);
  expect(entities.find(x => x['@type'] === 'BreadcrumbList').itemListElement.at(-1)).toMatchObject({ name: 'Valore Mese', item: canonical });
  expect(await (await page.request.get('/sitemap.xml')).text()).toContain(`<loc>${canonical}</loc><lastmod>2026-12-03</lastmod>`);
  for (const entry of ['/privati/', '/promozioni/']) {
    await page.goto(entry);
    expect(await page.locator('main a[href="/privati/promozioni/valore-mese/"]').count()).toBeGreaterThan(0);
  }
});
