import { expect, test } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';

const base = '/privati/investimenti/';
const routes = ['', 'roboadvisor/', 'conto-titoli/', 'cripto/'];
const evidence = 'outputs/investimenti-20261204';
mkdirSync(evidence, { recursive: true });

for (const suffix of routes) {
  test(`investments ${suffix || 'recap'}: responsive, SEO, links and no tracking`, async ({ page, request }) => {
    test.setTimeout(180_000);
    const errors: string[] = [];
    const external: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (!['localhost', '127.0.0.1'].includes(new URL(request.url()).hostname)) external.push(request.url());
    });
    for (const width of [320, 390, 600, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + suffix);
      await page.evaluate(() => document.fonts.ready);
      for (const section of await page.locator('main section').all()) await section.scrollIntoViewIfNeeded();
      await page.locator('main img').evaluateAll(images => Promise.all(images.map(image => (image as HTMLImageElement).decode())));
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
      const clipped = await page.locator('main *').evaluateAll(elements => elements.filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && (rect.left < -1 || rect.right > innerWidth + 1);
      }).map(element => `${element.tagName}.${element.className}`));
      expect(clipped).toEqual([]);
      if ([390, 768, 1440].includes(width)) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `${evidence}/${suffix.replaceAll('/', '') || 'recap'}-${width}.png`, fullPage: true,
          style: 'astro-dev-toolbar{display:none!important}' });
      }
    }
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it${base}${suffix}`);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{90,170}/);
    const social = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(social).toContain('/social/investimenti-');
    expect((await request.get(new URL(social!).pathname)).status()).toBe(200);
    const data = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(data.some(value => JSON.parse(value)['@type'] === 'BreadcrumbList')).toBe(true);
    for (const href of await page.locator('main a[href]').evaluateAll(elements => [...new Set(elements.map(element => element.getAttribute('href')!))])) {
      if (href.startsWith('#')) {
        await expect(page.locator(href)).toHaveCount(1);
        await page.locator(`a[href="${href}"]`).first().click();
        expect(await page.locator(href).evaluate(element => element.getBoundingClientRect().top >= document.querySelector('header')!.getBoundingClientRect().bottom - 1)).toBe(true);
      } else if (href.startsWith('/')) {
        expect((await request.get(href.split('#')[0], { maxRedirects: 0 })).status(), href).toBe(200);
      }
    }
    await page.goto(base + suffix);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    const action = page.locator('main a').first();
    await action.focus();
    expect(await action.evaluate(element => getComputedStyle(element).outlineStyle)).not.toBe('none');
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });

  test(`investments ${suffix || 'recap'}: complete without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(base + suffix, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main h1')).toBeVisible();
    if (suffix) {
      await expect(page.locator('#come-iniziare')).toBeVisible();
      await expect(page.locator('#costi')).toBeVisible();
    } else {
      await expect(page.locator('.io-product')).toHaveCount(3);
      await expect(page.locator('.io-jump-nav')).toHaveCount(0);
      await expect(page.locator('.io-orient a')).toHaveCount(1);
      await expect(page.locator('.io-orient a')).toHaveAttribute('href', '/chi-siamo/educazione-finanziaria/');
      await expect(page.locator('main h1')).toHaveText('Tre soluzioni per investire.Una sola App.');
    }
    if (suffix === 'cripto/') {
      await expect(page.locator('.inv-fiscal a')).toHaveAttribute('href', 'https://investiamo.bancaprofilo.it/guida-cripto');
      await expect(page.locator('.inv-fiscal details, .inv-fiscal article')).toHaveCount(0);
      await expect(page.locator('#costi')).toContainText('Mantenimento delle criptovalute');
      await expect(page.locator('#costi')).toContainText('puoi comunque venderlo interamente');
      await expect(page.locator('main')).toContainText('Non puoi trasferire cripto verso altri account o wallet esterni');
      await expect(page.locator('#cosa-puoi-fare article')).toHaveCount(4);
      await expect(page.locator('#cosa-puoi-fare .profile-service-icon')).toHaveCount(4);
      await expect(page.locator('#cosa-puoi-fare img, main figcaption')).toHaveCount(0);
      await expect(page.locator('.inv-fiscal')).toContainText('Report Fiscale Evoluto');
      await expect(page.locator('.inv-fiscal')).toContainText('2025');
      await expect(page.locator('#cosa-puoi-fare figcaption, .inv-risk, .inv-hero-risk')).toHaveCount(0);
      await expect(page.locator('.inv-hero .cc-actions a')).toHaveCount(1);
      await expect(page.locator('.inv-crypto-partner .cc-heading .inv-partner-logo')).toHaveCount(0);
      await expect(page.locator('#costi tbody tr')).toHaveCount(8);
      await expect(page.locator('#costi .inv-documents a')).toHaveCount(2);
    }
    if (suffix === 'conto-titoli/') {
      await expect(page.locator('.inv-hero .cc-actions a')).toHaveCount(1);
      await expect(page.locator('.inv-hero-risk, .inv-risk, main figcaption')).toHaveCount(0);
      await expect(page.locator('#vantaggi article')).toHaveCount(4);
      await expect(page.locator('#temi img')).toHaveCount(8);
      await expect(page.locator('#temi h2')).toHaveText('Scopri la selezione per temi di investimento');
      await expect(page.locator('#come-iniziare')).toContainText('Se sei un nuovo utente, scarica l’App Tinaba');
      await expect(page.locator('#come-iniziare h3').last()).toHaveText('Esplora e investi');
      await expect(page.locator('#costi .inv-documents a')).toHaveCount(2);
      await expect(page.locator('.inv-explore a')).toHaveCount(2);
    }
    if (suffix === 'roboadvisor/') {
      await expect(page.locator('#sphere')).toContainText('Sphere, la piattaforma AI di MDOTM');
      await expect(page.locator('#sphere .inv-process li')).toHaveCount(3);
      await expect(page.locator('#sphere')).toContainText('valutate e validate');
      await expect(page.locator('.inv-parking, .inv-facts')).toHaveCount(0);
      await expect(page.locator('#caratteristiche article')).toHaveCount(6);
      await expect(page.locator('#come-iniziare')).toContainText('simulare l’investimento');
      await expect(page.locator('#costi .profile-cost-grid article')).toHaveCount(2);
      await expect(page.locator('#costi .inv-documents a')).toHaveCount(2);
      await expect(page.locator('.inv-risk')).toHaveCount(0);
      await expect(page.locator('#costi')).toContainText('Apertura e chiusura del servizio');
      await expect(page.locator('#costi')).toContainText('Commissione media degli ETF utilizzati');
      await expect(page.locator('#investiamo a.button')).toHaveAttribute('href', 'https://investiamo.bancaprofilo.it/');
      await expect(page.locator('#caratteristiche .cc-link')).toHaveAttribute('href', 'https://investiamo.bancaprofilo.it/guida-roboadvisor-banca-profilo');
      await expect(page.locator('#investiamo .cc-link')).toHaveCount(0);
      await expect(page.locator('.inv-hero .cc-actions a')).toHaveCount(1);
      await expect(page.locator('.inv-hero-risk')).toHaveCount(0);
      await expect(page.locator('.inv-explore a')).toHaveCount(2);
      await expect(page.locator('#sphere')).toContainText('AI generativa');
      await expect(page.locator('#caratteristiche')).toContainText('Parti da 2.000 €');
      await expect(page.locator('#caratteristiche')).toContainText('Metti in pausa il tuo investimento e riattivalo quando vuoi.');
      await expect(page.locator('#vantaggi article')).toHaveCount(3);
      await expect(page.locator('.inv-hero figcaption, .inv-sphere-app figcaption, .inv-robo-profiles')).toHaveCount(0);
      const sectionOrder = await page.locator('main > section').evaluateAll(sections => sections.map(section => section.id).filter(Boolean));
      expect(sectionOrder).toEqual(['caratteristiche', 'sphere', 'vantaggi', 'come-iniziare', 'costi', 'investiamo']);
      await expect(page.locator('.inv-sphere-detail, .inv-risk article')).toHaveCount(0);
      await expect(page.locator('#come-iniziare')).toContainText('ricarica il conto');
      await expect(page.locator('#come-iniziare h3')).toHaveText([
        'Compila il questionario MiFID', 'Simula e valuta', 'Attiva il RoboAdvisor',
      ]);
    }
    await context.close();
  });
}

test('investments: direct legacy aliases and only definitive URLs in sitemap', async ({ request }) => {
  const redirects = JSON.parse(readFileSync('docs/legacy-url-redirects.json', 'utf8')) as { source: string; destination: string }[];
  const group = redirects.filter(item => item.destination.startsWith(base));
  expect(group).toHaveLength(6);
  for (const item of group) {
    const response = await request.get(item.source, { maxRedirects: 0 });
    expect(response.status(), item.source).toBe(301);
    expect(response.headers().location).toBe(item.destination);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const suffix of routes) expect(sitemap).toContain(`https://tinaba.bancaprofilo.it${base}${suffix}</loc>`);
  expect(sitemap).not.toContain('https://tinaba.bancaprofilo.it/investimenti/');
  expect(sitemap).toContain('<lastmod>2026-12-07</lastmod>');
});
