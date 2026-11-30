import { expect, test } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
interface Row { label: string; cells: { value: string; notes: string[]; links: string[] }[] }
const prepaidComparison: Row[] = JSON.parse(readFileSync('src/data/conto-carta/prepagata-comparison.json', 'utf8'));
const amexComparison: Row[] = JSON.parse(readFileSync('src/data/conto-carta/amex-comparison.json', 'utf8'));

const routes = ['conto', 'carta-prepagata', 'american-express'];
const evidence = 'outputs/conto-carta-20261127';
mkdirSync(evidence, { recursive: true });

for (const route of routes) {
  test(`${route}: responsive, keyboard, metadata, links and local requests`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const external: string[] = [];
    const errors: string[] = [];
    page.on('request', req => {
      if (!new URL(req.url()).hostname.match(/^(127\.0\.0\.1|localhost)$/)) external.push(req.url());
    });
    page.on('pageerror', error => errors.push(error.message));
    for (const width of [320, 390, 600, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/privati/${route}/`);
      await page.locator('.cc-hero-photo > img').waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
      if ([390, 768, 1440].includes(width)) {
        for (const section of await page.locator('main section').all()) await section.scrollIntoViewIfNeeded();
        await expect.poll(() => page.locator('main img').evaluateAll(images => images.filter(image =>
          !(image as HTMLImageElement).complete || !(image as HTMLImageElement).naturalWidth).length)).toBe(0);
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({
          path: `${evidence}/${route}-${width}.png`, fullPage: true,
          style: 'astro-dev-toolbar { display: none !important; }',
        });
      }
      const sizes = await page.locator('.cc-lead, .cc-features article > p, .cc-comparison-row dd > span')
        .evaluateAll(elements => elements.map(el => parseFloat(getComputedStyle(el).fontSize)));
      expect(sizes.every(size => size >= 16)).toBe(true);
      for (const summary of await page.locator('main details summary').all()) {
        await summary.focus();
        await page.keyboard.press('Enter');
        await expect(summary.locator('..')).toHaveAttribute('open', '');
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
        await page.keyboard.press('Enter');
      }
    }
    expect(await page.evaluate(() => document.querySelectorAll('h1').length)).toBe(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it/privati/${route}/`);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', new RegExp(`/social/${route}.png$`));
    const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
      scripts.flatMap(script => { const data = JSON.parse(script.textContent!); return data['@graph'] ?? [data]; }));
    expect(graph.some(item => item['@type'] === 'BreadcrumbList')).toBe(true);
    const hrefs = await page.locator('main a[href]').evaluateAll(links => [...new Set(links.map(link => link.getAttribute('href')!))]);
    for (const href of hrefs) {
      if (href.startsWith('#')) expect(await page.locator(href).count(), href).toBe(1);
      else if (href.startsWith('/')) {
        expect(href).not.toMatch(/^\/(wallet|carta|pagamenti\/american-express)\//);
        expect((await request.get(href)).ok(), href).toBe(true);
      }
    }
    await page.goto(`/privati/${route}/`);
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
}

test('financial comparisons and all disclosures survive without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const [route, rows] of [['carta-prepagata', prepaidComparison], ['american-express', amexComparison]] as const) {
    await page.goto(`/privati/${route}/`);
    for (const row of rows) {
      const article = page.locator('.cc-comparison-row').filter({ has: page.getByRole('heading', { name: row.label, exact: true }) });
      await expect(article).toHaveCount(1);
      for (const cell of row.cells) {
        if (cell.value && !cell.links.length) await expect(article).toContainText(cell.value);
        for (const note of cell.notes) expect(await article.textContent()).toContain(note);
      }
    }
    const summary = page.locator('main details summary').first();
    await summary.click();
    await expect(summary.locator('..')).toHaveAttribute('open', '');
  }
  await expect(page.locator('#condizioni-oro + p')).toContainText('2.000€');
  await expect(page.locator('#condizioni-platino + p')).toContainText('10.000€');
  await context.close();
});

test('legacy routes go directly to definitive pages and sitemap excludes them', async ({ request }) => {
  for (const [source, destination] of [['wallet', 'conto'], ['carta', 'carta-prepagata'], ['american-express', 'american-express'], ['pagamenti/american-express', 'american-express']]) {
    const response = await request.get(`/${source}/`, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers().location).toBe(`/privati/${destination}/`);
  }
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const route of routes) expect(sitemap).toContain(`https://tinaba.bancaprofilo.it/privati/${route}/`);
  for (const old of ['/wallet/', '/carta/', '/pagamenti/american-express/']) expect(sitemap).not.toContain(`https://tinaba.bancaprofilo.it${old}`);
});
