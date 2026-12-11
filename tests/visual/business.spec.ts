import { expect, test } from '@playwright/test';

const pages = ['/business/', '/business/conto-business/', '/business/community/'];
const evidence = 'outputs/business-community-20261209';

for (const path of pages) {
  test(`${path}: responsive, accessi, privacy e metadati`, async ({ page, request }) => {
    const errors: string[] = []; const external: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (!['localhost', '127.0.0.1'].includes(new URL(request.url()).hostname)) external.push(request.url()); });
    for (const width of [320, 390, 600, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect((await page.goto(path))?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      for (const section of await page.locator('main section').all()) await section.scrollIntoViewIfNeeded();
      if (path.includes('conto-business')) {
        await expect(page.locator('#incassi figure').first()).not.toBeVisible();
        for (const summary of await page.locator('#incassi summary, .biz-commerce-options summary, .biz-service-list summary').all()) await summary.click();
        if (width > 760) {
          const tops=await page.locator('#incassi figure').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().top));
          expect(Math.max(...tops)-Math.min(...tops)).toBeLessThan(2);
          const commerceTops=await page.locator('.biz-commerce-options ol').evaluateAll(items=>items.map(el=>el.getBoundingClientRect().top));
          expect(Math.max(...commerceTops)-Math.min(...commerceTops)).toBeLessThan(2);
        }
      }
      await page.locator('main img').evaluateAll(images => Promise.all(images.map(image => (image as HTMLImageElement).decode())));
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
      expect(await page.locator('main *').evaluateAll(elements => elements.filter(element => {
        const r = element.getBoundingClientRect();return r.width > 0 && (r.left < -1 || r.right > innerWidth + 1);
      }).map(element => `${element.tagName}.${element.className}`))).toEqual([]);
      if (path.includes('conto-business')) {
        for (const summary of await page.locator('#incassi summary, .biz-commerce-options summary, .biz-service-list summary').all()) await summary.click();
        const columns = await page.locator('.biz-tariff').evaluateAll(items => items.map(el => ({x: el.getBoundingClientRect().x, y: el.getBoundingClientRect().y})));
        if (width > 760) { expect(Math.abs(columns[0].y - columns[1].y)).toBeLessThan(2); expect(columns[1].x).toBeGreaterThan(columns[0].x); }
        else { expect(columns[1].y).toBeGreaterThan(columns[0].y); }
      }
      if ([390, 768, 1440].includes(width)) {
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({path: `${evidence}/${path.split('/').filter(Boolean).join('-')}-${width}.png`, fullPage: true, style: 'astro-dev-toolbar{display:none!important}'});
      }
    }
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it${path}`);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{90,160}/);
    const social = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect((await request.get(new URL(social!).pathname)).status()).toBe(200);
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(text => JSON.parse(text));
    expect(schemas.some(data => data['@type'] === 'BreadcrumbList')).toBe(true);
    expect(schemas.some(data => data['@graph']?.some((item: Record<string, string>) => item['@type'] === 'WebPage'))).toBe(true);
    await expect(page.locator('.biz-help a').first()).toHaveAttribute('href', 'https://tinaba.bancaprofilo.it/categorie-aiuto/business');
    for (const href of await page.locator('main a[href]').evaluateAll(links => [...new Set(links.map(a => a.getAttribute('href')!))])) {
      if (href.startsWith('#')) {
        await expect(page.locator(href)).toHaveCount(1);
        await page.locator(`a[href="${href}"]`).first().evaluate(el => { const detail=el.closest('details'); if(detail) detail.open=true; });
        await page.locator(`a[href="${href}"]`).first().click();
        expect(await page.locator(href).evaluate(el => el.getBoundingClientRect().top >= document.querySelector('header')!.getBoundingClientRect().bottom - 1)).toBe(true);
      } else if (href.startsWith('/')) {
        expect((await request.get(href.split('#')[0], { maxRedirects: 0 })).status(), href).toBe(200);
      }
    }
    await page.goto(path);await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();await page.keyboard.press('Enter');
    const link = page.locator('main a').first();await link.focus();
    expect(await link.evaluate(el => getComputedStyle(el).outlineStyle)).not.toBe('none');
    expect(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
    expect(external).toEqual([]);expect(errors).toEqual([]);
  });

  test(`${path}: contenuti e interazioni senza JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({javaScriptEnabled: false, viewport: {width: 390, height: 844}});
    const page = await context.newPage();await page.goto(path);
    await expect(page.locator('main h1')).toBeVisible();await expect(page.locator('.biz-help')).toBeVisible();
    if (path.includes('conto-business')) {
      await expect(page.locator('.biz-commerce-options h3')).toHaveText(['Tinaba Pay', 'Tinaba Pay and Check', 'Tinaba Pay for Media']);
      const summary=page.locator('.biz-commerce-options summary').nth(1);
      await summary.focus();await summary.press('Enter');
      await expect(page.locator('.biz-commerce-options details').nth(1)).toHaveAttribute('open', '');
      await expect(page.locator('.biz-commerce-options details').nth(1)).toContainText('ridurre l’importo');
      await expect(page.locator('.biz-commerce-options details ol')).toHaveCount(3);
      await expect(page.locator('.biz-commerce-options details > p, .biz-commerce-options img')).toHaveCount(0);
      await expect(page.locator('.biz-commerce-how')).toHaveCount(0);
      await expect(page.locator('#incassi article').last()).toContainText('Come funziona Link to Pay');
      await expect(page.locator('#incassi details')).toHaveCount(3);
      await expect(page.locator('#incassi details img')).toHaveCount(3);
      await expect(page.locator('#incassi details').nth(1)).toContainText('Tinaba Pay for Media');
      await expect(page.locator('#servizi h3')).toHaveText(['Incentiva gli acquisti', 'Fidelizza i clienti', 'Crea il tuo store online']);
      for (const summary of await page.locator('#servizi summary, #incassi summary').all()) { await summary.focus(); await summary.press('Enter'); }
      await expect(page.locator('#servizi details')).toHaveCount(0);
      await expect(page.locator('#servizi img')).toHaveCount(3);
      for (const image of await page.locator('#servizi img').all()) await expect(image).toBeVisible();
      await expect(page.locator('#servizi')).toContainText('copertina');
      await expect(page.locator('#servizi .eyebrow')).toHaveText('Servizi aggiuntivi');
      await expect(page.locator('#servizi strong')).not.toHaveCount(0);
      await expect(page.locator('main')).not.toContainText('Il team ti accompagna');
      await expect(page.locator('.biz-integration summary')).toContainText('Tinaba Pay');
      await expect(page.locator('.biz-document-links a').first()).toContainText('clienti non persone giuridiche');
      await expect(page.locator('#pagamento-universale')).toContainText('PayPal');
      await expect(page.locator('#agevolazioni a')).toHaveAttribute('href', /def.finanze.it/);
      await expect(page.locator('.biz-tariff dl > div')).toHaveCount(13);
      await expect(page.locator('#costi')).toContainText('Condizioni dei bonifici');
      await expect(page.locator('#attivazione a.button')).toHaveAttribute('href', 'https://business.tinaba.it/');
      await expect(page.locator('main form, main iframe')).toHaveCount(0);
    } else if (path.includes('community')) {
      await expect(page.locator('.biz-hero a.button')).toHaveText('Crea la tua Community ↓');
      await expect(page.locator('.biz-hero a.button')).toHaveAttribute('href', '#progetto');
      await expect(page.locator('.biz-hero a.cc-link')).toHaveCount(0);
      await expect(page.locator('#identity-title')).toHaveText('Un ecosistema di servizi personalizzati');
      await expect(page.locator('#servizi-community .biz-section-heading > p:not(.eyebrow)')).toHaveCount(0);
      await expect(page.locator('main a[href="/community/charity/"]')).toHaveCount(0);
      await expect(page.locator('a[href="/privati/"]', {hasText: 'Esplora Tutto per i privati'})).toHaveCount(1);
      const form=page.getByRole('form', {name:'Crea la tua Community'});
      await expect(form.locator('input')).toHaveCount(7);
      await form.getByLabel('Nome *', {exact:true}).fill('Prova');
      await form.getByLabel('Tipologia *').selectOption({label:'Azienda'});
      await expect(form.getByRole('button', {name:'Invia richiesta'})).toBeDisabled();
      await expect(page.locator('#community-preview-note')).toHaveCount(0);
      await expect(page.locator('.biz-community-account a')).toHaveCount(1);
      await expect(page.locator('main form, main iframe')).toHaveCount(0);
      await expect(page.locator('main')).not.toContainText('Ambassador');
    } else {
      await expect(page.locator('.biz-overview-solution h2')).toHaveText(['Business', 'Community']);
      await expect(page.locator('#soluzioni-business')).toContainText('Link to Pay');
      await expect(page.locator('#soluzioni-community')).toContainText('Carta e App brandizzate');
      await expect(page.locator('#soluzioni-community')).toContainText('Visibilità in App');
      await expect(page.locator('#soluzioni-community')).not.toContainText('store');
      await expect(page.locator('.biz-overview-solution .eyebrow, .biz-paths')).toHaveCount(0);
      await expect(page.locator('#online-title')).toHaveCount(0);
      expect(await page.locator('.biz-overview-copy > a.cc-link').evaluateAll(links => links.map(a => a.getAttribute('href'))))
        .toEqual(['/business/conto-business/', '/business/community/']);
    }
    await context.close();
  });
}

test('migrazione: sitemap, compatibilità e assenza di catene', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of pages) expect(sitemap).toContain(`https://tinaba.bancaprofilo.it${path}</loc>`);
  const aliases = ['/business/panoramica/', '/business/e-commerce/', '/community/', '/e-commerce/', '/e-commerce/tinaba-pay/', '/e-commerce/tinaba-pay-and-check/', '/e-commerce/tinaba-pay-for-media/'];
  for (const source of aliases) {
    expect(sitemap).not.toContain(`https://tinaba.bancaprofilo.it${source}</loc>`);
    const response=await request.get(source, {maxRedirects: 0});expect(response.status()).toBe(301);
    const target=response.headers().location;expect(pages).toContain(target);
    expect((await request.get(target, {maxRedirects: 0})).status()).toBe(200);
  }
});

test('panoramica: sezioni autonome, alternanza desktop e sequenza mobile', async ({ page }) => {
  await page.setViewportSize({width: 1440,height: 1000});await page.goto('/business/');await page.evaluate(() => document.fonts.ready);
  for (const width of [390,962,1440]) {
    await page.setViewportSize({width,height:900});
    const positions=await page.locator('.biz-overview-solution').evaluateAll(items=>items.map(el=>{
      const copy=el.querySelector('.biz-overview-copy')!.getBoundingClientRect();const image=el.querySelector('figure')!.getBoundingClientRect();
      return {textX:copy.x,textY:copy.y,textBottom:copy.bottom,imageX:image.x,imageY:image.y};
    }));
    expect(positions).toHaveLength(2);
    if(width>760) {expect(positions[0].imageX).toBeGreaterThan(positions[0].textX);expect(positions[1].imageX).toBeLessThan(positions[1].textX);}
    else for(const item of positions)expect(item.imageY).toBeGreaterThanOrEqual(item.textBottom);
  }
});

