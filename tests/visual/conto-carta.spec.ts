import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
interface Row { label: string; cells: { value: string; notes: string[]; links: string[] }[] }
const prepaidComparison: Row[] = JSON.parse(readFileSync('src/data/conto-carta/prepagata-comparison.json', 'utf8'));
const amexComparison: Row[] = JSON.parse(readFileSync('src/data/conto-carta/amex-comparison.json', 'utf8'));

const routes = ['conto', 'carta-prepagata', 'american-express'];
const evidence = process.env.TINABA_QA_OUTPUT ?? 'outputs/conto-carta-20261127';
mkdirSync(evidence, { recursive: true });

async function openComparisonGroups(page: Page) {
  for (const group of await page.locator('.cc-amex-comparison-disclosure').all()) {
    if (await group.getAttribute('open') === null) {
      await group.locator(':scope > summary').press('Enter');
      await expect(group).toHaveAttribute('open', '');
    }
  }
}

for (const route of routes) {
  test(`${route}: responsive, keyboard, metadata, links and local requests`, async ({ page, request }) => {
    test.setTimeout(120_000);
    const external: string[] = [];
    const errors: string[] = [];
    page.on('request', req => {
      if (!new URL(req.url()).hostname.match(/^(127\.0\.0\.1|localhost)$/)) external.push(req.url());
    });
    page.on('pageerror', error => errors.push(error.message));
    const widths = route === 'conto'
      ? [320, 390, 563, 600, 768, 1024, 1440]
      : [320, 390, 600, 768, 1024, 1440];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/privati/${route}/`);
      if (route === 'conto') {
        await expect(page.locator('[data-account-services]')).toHaveAttribute('data-services-enhanced', 'true');
      }
      await page.locator('.cc-hero-photo img').first().waitFor();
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
      const sizes = await page.locator('.cc-lead, .cc-features article > p, .cc-service-intro, .cc-comparison-row dd > span')
        .evaluateAll(elements => elements.map(el => parseFloat(getComputedStyle(el).fontSize)));
      expect(sizes.every(size => size >= 16)).toBe(true);
      if (route === 'american-express') await openComparisonGroups(page);
      for (const summary of await page.locator('main details:not(.cc-amex-comparison-disclosure) > summary:visible').all()) {
        const disclosure = summary.locator('..');
        const initiallyOpen = await disclosure.evaluate(element => (element as HTMLDetailsElement).open);
        await summary.focus();
        await page.keyboard.press('Enter');
        await expect(disclosure).toHaveJSProperty('open', !initiallyOpen);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
        await page.keyboard.press('Enter');
        await expect(disclosure).toHaveJSProperty('open', initiallyOpen);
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

test('account service panels span both mobile columns and support keyboard controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/privati/conto/');
  const grid = page.locator('[data-account-services]');
  const buttons = grid.locator('.cc-service-mobile-trigger');
  const panels = grid.locator('[data-service-panel]:visible');
  await expect(buttons).toHaveCount(9);
  await expect(panels).toHaveCount(0);
  const first = await buttons.nth(0).boundingBox();
  const second = await buttons.nth(1).boundingBox();
  expect(first!.y).toBe(second!.y);
  expect(second!.x).toBeGreaterThan(first!.x + first!.width);
  for (const button of await buttons.all()) {
    await button.focus();
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(panels).toHaveCount(1);
    const bounds = await panels.boundingBox();
    const gridBounds = await grid.boundingBox();
    expect(bounds!.width).toBeCloseTo(gridBounds!.width, 0);
    expect(bounds!.x).toBeCloseTo(gridBounds!.x, 0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  }
  const paymentsButton = grid.getByRole('button', { name: 'Pagamenti', exact: true });
  await paymentsButton.click();
  await expect(panels).toContainText('Alipay+');
  await expect(panels.getByRole('link')).toHaveCount(2);
  await panels.getByRole('link').first().focus();
  await page.keyboard.press('Escape');
  await expect(panels).toHaveCount(0);
  await expect(paymentsButton).toBeFocused();
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(buttons.first()).toBeHidden();
  await expect(grid.locator('summary:visible')).toHaveCount(9);
  const cards = await grid.locator('article').evaluateAll(elements => elements.map(el => {
    const box = el.getBoundingClientRect(); return { x: box.x, y: box.y };
  }));
  expect(new Set(cards.map(card => card.x)).size).toBe(3);
  expect(new Set(cards.map(card => card.y)).size).toBe(3);
});

test('account services remain readable with native details without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto('/privati/conto/');
  const grid = page.locator('[data-account-services]');
  await expect(grid.locator('.cc-service-intro:visible')).toHaveCount(9);
  await expect(grid.locator('summary:visible')).toHaveCount(9);
  await grid.locator('summary').filter({ hasText: 'Pagamenti' }).click();
  await expect(grid.getByRole('link', { name: 'Esplora Alipay+' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  await context.close();
});

test('American Express condition controls align across each desktop row', async ({ page }) => {
  for (const width of [768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/privati/american-express/');
    await page.evaluate(() => document.fonts.ready);
    await openComparisonGroups(page);
    const rows = page.locator('.cc-comparison-row').filter({ has: page.locator('summary') });
    let checked = 0;
    for (const row of await rows.all()) {
      const controls = row.locator('summary');
      if (await controls.count() < 2) continue;
      const assertAlignment = async () => {
        const tops = await controls.evaluateAll(elements => elements.map(el => el.getBoundingClientRect().top));
        expect(Math.max(...tops) - Math.min(...tops), `row alignment at ${width}px`).toBeLessThan(1);
      };
      await assertAlignment();
      await controls.first().click();
      await expect(controls.first().locator('..')).toHaveAttribute('open', '');
      await assertAlignment();
      await controls.first().click();
      checked++;
    }
    expect(checked).toBeGreaterThan(3);
  }
});

test('American Express keeps general information visible and opens other groups with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/privati/american-express/');
  await expect(page.locator('#confronto > .cc-wrap > section .cc-comparison-row:visible')).toHaveCount(3);
  const groups = page.locator('.cc-amex-comparison-disclosure');
  await expect(groups).toHaveCount(3);
  await expect(groups.locator('.cc-comparison-row:visible')).toHaveCount(0);
  for (const group of await groups.all()) {
    const control = group.locator(':scope > summary');
    await control.press('Enter');
    await expect(group).toHaveAttribute('open', '');
    expect(await group.locator('.cc-comparison-row:visible').count()).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
    await control.press('Enter');
    await expect(group).not.toHaveAttribute('open');
  }
});

test('financial comparisons and all disclosures survive without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const [route, rows] of [['carta-prepagata', prepaidComparison], ['american-express', amexComparison]] as const) {
    await page.goto(`/privati/${route}/`);
    if (route === 'american-express') await openComparisonGroups(page);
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
