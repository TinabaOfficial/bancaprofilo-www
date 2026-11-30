import { expect, test } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';

const base = '/privati/pagamenti/';
const routes = ['pagare-e-trasferire-denaro', 'alipay-plus'];
const evidence = 'outputs/pagamenti-alipay-20261127';
mkdirSync(evidence, { recursive: true });

for (const route of routes) {
  test(`${route}: responsive, keyboard, metadata and local requests`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const external: string[] = [];
    const errors: string[] = [];
    page.on('request', req => {
      if (!['127.0.0.1', 'localhost'].includes(new URL(req.url()).hostname)) external.push(req.url());
    });
    page.on('pageerror', error => errors.push(error.message));
    for (const width of [320, 390, 600, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${base}${route}/`);
      await page.evaluate(() => document.fonts.ready);
      for (const section of await page.locator('main section').all()) await section.scrollIntoViewIfNeeded();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
      const overflow = await page.locator('main *').evaluateAll(els => els.filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
      }).map(el => el.tagName + '.' + el.className));
      expect(overflow).toEqual([]);
      await expect.poll(() => page.locator('main img').evaluateAll(imgs => imgs.filter(img =>
        !(img as HTMLImageElement).complete || !(img as HTMLImageElement).naturalWidth).length)).toBe(0);
      const fonts = await page.locator('.cc-lead, .cc-features article > p, .pay-how-steps p, .pay-countries li')
        .evaluateAll(els => els.map(el => parseFloat(getComputedStyle(el).fontSize)));
      expect(fonts.every(size => size >= 16)).toBe(true);
      if ([390, 768, 1440].includes(width)) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: `${evidence}/${route}-${width}.png`, fullPage: true,
          style: 'astro-dev-toolbar { display: none !important; }' });
      }
      if (width >= 768) {
        for (const group of await page.locator('.cc-features').all()) {
          const positions = await group.locator('article').evaluateAll(cards => cards.map(card => ({
            top: card.getBoundingClientRect().top,
            heading: card.querySelector('h3')!.getBoundingClientRect().top,
            details: card.querySelector('summary')?.getBoundingClientRect().top,
            action: card.querySelector('a')?.getBoundingClientRect().top,
          })));
          for (const first of positions) for (const other of positions.filter(pos => Math.abs(pos.top - first.top) < 1)) {
            expect(Math.abs(first.heading - other.heading)).toBeLessThan(1);
            if (first.details && other.details) expect(Math.abs(first.details - other.details)).toBeLessThan(1);
            if (first.action && other.action) expect(Math.abs(first.action - other.action)).toBeLessThan(1);
          }
        }
      }
      for (const summary of await page.locator('main summary').all()) {
        await summary.focus();
        await page.keyboard.press('Enter');
        await expect(summary.locator('..')).toHaveAttribute('open', '');
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
        const focus = await summary.evaluate(el => getComputedStyle(el).outlineStyle);
        expect(focus).not.toBe('none');
        await page.keyboard.press('Enter');
      }
    }
    expect(await page.evaluate(() => document.querySelectorAll('h1').length)).toBe(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it${base}${route}/`);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/social\/(pagamenti|alipay-plus)\.png$/);
    const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
      scripts.flatMap(script => { const data = JSON.parse(script.textContent!); return data['@graph'] ?? [data]; }));
    expect(graph.some(item => item['@type'] === 'BreadcrumbList')).toBe(true);
    expect(graph.some(item => item['@type'] === 'BankOrCreditUnion' && item.name === 'Banca Profilo S.p.A.')).toBe(true);
    const hrefs = await page.locator('main a[href]').evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href')!))]);
    for (const href of hrefs) {
      if (href.startsWith('#')) expect(await page.locator(href).count(), href).toBe(1);
      else if (href.startsWith('/')) {
        const response = await request.get(href, { maxRedirects: 0 });
        expect(response.status(), href).toBe(200);
      }
    }
    await page.goto(`${base}${route}/`);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
}

test('merged content is available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(`${base}${routes[0]}/`);
  for (const heading of ['Invia e richiedi denaro in un tap', 'Bonifici veloci e sicuri', 'Apple Pay', 'Google Pay', 'Dillo con una Gift']) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toHaveCount(1);
  }
  const apple = page.locator('article').filter({ has: page.getByRole('heading', { name: 'Apple Pay', exact: true }) });
  await apple.locator('summary').click();
  await expect(apple).toContainText('Wallet e Apple Pay');
  await page.goto(`${base}${routes[1]}/`);
  await expect(page.locator('#cina')).toContainText('80 milioni');
  await expect(page.locator('#paesi')).toContainText('PayPay');
  await expect(page.locator('.pay-countries li')).toHaveCount(37);
  await context.close();
});

test('redirects are direct and sitemap lists only definitive payment pages', async ({ request }) => {
  const redirects: { source: string; destination: string }[] = JSON.parse(readFileSync('docs/legacy-url-redirects.json', 'utf8'));
  for (const item of redirects.filter(item => item.destination.startsWith(base))) {
    const response = await request.get(item.source, { maxRedirects: 0 });
    expect(response.status(), item.source).toBe(301);
    expect(response.headers().location).toBe(item.destination);
  }
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const route of routes) expect(xml).toContain(`https://tinaba.bancaprofilo.it${base}${route}/`);
  expect(xml).not.toContain('https://tinaba.bancaprofilo.it/pagamenti/');
});
