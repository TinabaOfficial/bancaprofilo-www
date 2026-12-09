import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
const sourceText: string[] = JSON.parse(readFileSync(new URL('../fixtures/valore-scuola-source.json', import.meta.url), 'utf8'));

// Approved title punctuation; the remaining source copy stays verbatim.
const approvedTitles: Record<string, string> = {
  "Paga come hai sempre fatto. Ottieni qualcosa in più.": "Paga come hai sempre fatto Ottieni qualcosa in più",
  "Le spese scolastiche sono inevitabili. Farle rendere, invece, è una scelta.": "Le spese scolastiche sono inevitabili Farle rendere, invece, è una scelta"
};

test('Valore Scuola preserves all source copy and real action destinations', async ({ page }) => {
  const externalRequests: string[] = [];
  page.on('request', request => {
    if (new URL(request.url()).hostname !== '127.0.0.1') externalRequests.push(request.url());
  });
  await page.goto('/privati/promozioni/valore-scuola/');
  const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ').trim();
  for (const block of sourceText) expect(text).toContain(approvedTitles[block] ?? block);
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('.school-step')).toHaveCount(6);
  await expect(page.locator('.school-step > .profile-service-icon svg')).toHaveCount(6);
  await expect(page.locator('.school-texture[aria-hidden="true"]')).toHaveCount(2);
  await expect(page.locator('.school-step .school-texture')).toHaveCount(0);
  await expect(page.locator('.school-path-existing .school-texture')).toHaveCount(1);
  const headingLayout = await page.locator('.school-heading').evaluate(element => {
    const title = element.querySelector('h2')!.getBoundingClientRect();
    const description = element.querySelector('p')!.getBoundingClientRect();
    return { stacked: description.top >= title.bottom, aligned: Math.abs(title.left - description.left) < 1 };
  });
  expect(headingLayout).toEqual({ stacked: true, aligned: true });
  await expect(page.locator('.school-extra .school-deposit')).toHaveCount(1);
  await expect(page.locator('.school-deposit')).toHaveCount(1);
  await expect(page.locator('.school-path')).toHaveCount(2);
  await expect(page.locator('.school-path .button').first()).toHaveAttribute('href', 'https://tinaba.onelink.me/3GRn/mcqzfh4n?af_force_deeplink=true');
  await expect(page.locator('.school-path .button').last()).toHaveAttribute('href', 'https://promo.bancaprofilo.it/tinabascuola/form');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://tinaba.bancaprofilo.it/privati/promozioni/valore-scuola/');
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
  await page.locator('.school-path .button').first().focus();
  await expect(page.locator('.school-path .button').first()).toBeFocused();
  await expect(page.locator('.school-step').first()).toHaveCSS('transition-duration', '0s');
  expect(externalRequests).toEqual([]);
});

test('Valore Scuola reflows without horizontal scrolling or clipped content', async ({ page }) => {
  for (const width of [320, 390, 714, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/privati/promozioni/valore-scuola/');
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator('main img').evaluateAll(images => Promise.all(images.map(image => {
      image.loading = 'eager';
      return image.decode();
    })));
    expect(await page.locator('main img').evaluateAll(images => images.every(image => image.naturalWidth > 0))).toBe(true);
    // The decorative pattern deliberately extends past the rounded card edges.
    // Check the readable content independently from those clipped background icons.
    expect(await page.locator('.school-step, .school-path').evaluateAll(elements => elements.every(element => {
      const card = element.getBoundingClientRect();
      return [...element.querySelectorAll(':scope > h3, :scope > p, :scope > a')].every(child => {
        const content = child.getBoundingClientRect();
        return content.left >= card.left && content.right <= card.right + 1
          && content.bottom <= card.bottom + 1 && child.scrollWidth <= child.clientWidth + 1;
      });
    }))).toBe(true);
  }
});

test('Scuola follows the approved route, metadata and structured-data mapping', async ({ page }) => {
  const route = '/privati/promozioni/valore-scuola/';
  const canonical = 'https://tinaba.bancaprofilo.it' + route;
  for (const legacy of ['/promozioni/scuola/', '/promo-scuola/']) {
    await page.goto(legacy);
    await expect(page).toHaveURL(new RegExp(`${route}$`));
  }
  await expect(page).toHaveTitle('Valore Scuola: Cashback | Tinaba di Banca Profilo');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /Valore Scuola: scopri la promozione/);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  const graphs = await page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.map(x => JSON.parse(x.textContent!)));
  const entities = graphs.flatMap(x => x['@graph'] ?? [x]);
  expect(entities.find(x => x['@type'] === 'WebPage').url).toBe(canonical);
  expect(entities.map(x => x['@type'])).toEqual(expect.arrayContaining(['WebSite', 'WebPage', 'Organization', 'BankOrCreditUnion', 'BreadcrumbList']));
  const breadcrumb = entities.find(x => x['@type'] === 'BreadcrumbList');
  expect(breadcrumb.itemListElement.at(-1)).toMatchObject({ name: 'Valore Scuola', item: canonical });
  const sitemap = await (await page.request.get('/sitemap.xml')).text();
  expect(sitemap).toContain(`<loc>${canonical}</loc><lastmod>2026-12-03</lastmod>`);
  expect(sitemap).not.toContain('<loc>https://tinaba.bancaprofilo.it/promozioni/scuola/</loc>');
  await expect(page.locator('#extra-title .school-highlight')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.locator('#deposit-title')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(page.locator('#deposit-title .school-highlight')).toHaveCount(0);
  await expect(page.locator('.school-deposit strong')).toContainText(['Conto Deposito di Banca Profilo', 'rendimento fino al 4%*', 'vincolo a 12 mesi.', 'se hai aderito alla Promo Scuola', 'Cashback aggiuntivo del 5%']);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(route + '#extra-title');
    await expect.poll(() => page.locator('#extra-title').evaluate(element => element.getBoundingClientRect().top >= document.querySelector('header')!.getBoundingClientRect().bottom - 1)).toBe(true);
  }
});
