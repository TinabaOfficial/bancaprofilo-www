import { test, expect } from '@playwright/test';
import { allFooterPages, footerPages } from '../../src/data/footer-pages';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

for (const width of [320, 390, 768, 1440]) {
  for (const entry of (width === 320 ? footerPages : allFooterPages)) {
    test(`${entry.slug} a ${width}px: contenuti, layout, metadati e privacy`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const external: string[] = [], errors: string[] = [];
      page.on('request', r => { if (!['127.0.0.1','localhost'].includes(new URL(r.url()).hostname)) external.push(r.url()); });
      page.on('pageerror', e => errors.push(e.message));
      expect((await page.goto(`/${entry.slug}/`))?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('h1')).toHaveText(entry.heading);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it/${entry.slug}/`);
      await expect(page.locator('meta[name=description]')).toHaveAttribute('content', entry.description);
      await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, follow');
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /homepage-social-cover\.png$/);
      await page.locator('main details').evaluateAll(ds => ds.forEach(d => { (d as HTMLDetailsElement).open = true; }));
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
      for (const anchor of await page.locator('main a[href^="#"]').evaluateAll(es => es.map(e => e.getAttribute('href')!))) {
        expect(await page.evaluate(id => document.getElementById(decodeURIComponent(id.slice(1))) !== null, anchor), anchor).toBeTruthy();
      }
      for (const image of await page.locator('img').all()) await image.scrollIntoViewIfNeeded();
      await expect.poll(() => page.locator('main img').evaluateAll(imgs => imgs.filter(i => !(i as HTMLImageElement).complete || !(i as HTMLImageElement).naturalWidth).length)).toBe(0);
      for (const script of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(() => JSON.parse(script)).not.toThrow();
      expect(errors).toEqual([]); expect(external).toEqual([]); expect(await page.context().cookies()).toEqual([]);
      if ([390,1440].includes(width) && (!entry.parent || ['promozioni-e-regolamenti/cashback','assistenza/manuale-d-uso/pos'].includes(entry.slug))) {
        await page.locator('main details').evaluateAll(ds => ds.forEach(d => { (d as HTMLDetailsElement).open = false; }));
        await page.evaluate(() => scrollTo(0,0));
        await page.screenshot({path:`outputs/footer-originals-20261214/screenshots/${entry.slug.replaceAll('/','-')}-${width}.png`,fullPage:true});
      }
    });
  }
}

test('Testi originali: corrispondenza integrale e nessun collegamento a WordPress', async ({ page }) => {
  test.setTimeout(90_000);
  const evidence = JSON.parse(readFileSync('tests/fixtures/footer-originals-20261214.json','utf8')).pages as {slug:string;contentSha256:string;paragraphHashes?:string[]}[];
  for (const entry of evidence) {
    await page.goto(`/${entry.slug}/`, { waitUntil: 'domcontentloaded' });
    const text = await page.locator('.ft-original').evaluate(el => { const copy=el.cloneNode(true) as HTMLElement; copy.querySelectorAll('[data-footer-ui-heading]').forEach(h=>h.remove()); return copy.textContent!.replace(/\s+/g,''); });
    if (entry.paragraphHashes) {
      const paragraphs=await page.locator('.ft-original p').allTextContents();
      expect(paragraphs.map(p=>createHash('sha256').update(p.replace(/\s+/g,'')).digest('hex')).sort(),entry.slug).toEqual([...entry.paragraphHashes].sort());
    } else expect(createHash('sha256').update(text).digest('hex'),entry.slug).toBe(entry.contentSha256);
    const links=await page.locator('.ft-original a').evaluateAll(es=>es.map(e=>e.getAttribute('href')));
    expect(links.filter(h=>h && /(?:www\.)?(?:tinaba\.bancaprofilo|bancaprofilo\.tinaba)\.it/i.test(h)),entry.slug).toEqual([]);
  }
});

test('PDF locali: file originali invariati e tutti raggiungibili', async ({ request }) => {
  const entries = JSON.parse(readFileSync('tests/fixtures/footer-originals-20261214.json','utf8')).pdfs as {local:string;sha256:string}[];
  for (const entry of entries) {
    const response=await request.get(entry.local);
    expect(response.status(),entry.local).toBe(200);
    const bytes=await response.body();
    expect(bytes.subarray(0,5).toString()).toBe('%PDF-');
    expect(createHash('sha256').update(bytes).digest('hex'),entry.local).toBe(entry.sha256);
  }
});

test('Footer: destinazioni, cookie e FAQ/Contattaci conservati', async ({ page }) => {
  await page.goto('/');
  for (const entry of footerPages) await expect(page.locator('footer').getByRole('link',{name:entry.label,exact:true})).toHaveAttribute('href',`/${entry.slug}/`);
  await expect(page.locator('footer').getByRole('link',{name:'FAQ',exact:true})).toHaveAttribute('href','/assistenza/faq/');
  await expect(page.locator('footer').getByRole('link',{name:'Contattaci',exact:true})).toHaveAttribute('href','/assistenza/contattaci/');
  await page.locator('footer').getByRole('link',{name:'Impostazioni cookie'}).click();
  await expect(page.locator('#preferenze')).toBeInViewport();
});

test('Indici statici e soli regolamenti espandibili, con tastiera e frammenti', async ({ page }) => {
  test.setTimeout(90_000);
  for (const entry of allFooterPages) {
    await page.goto(`/${entry.slug}/`, {waitUntil:'domcontentloaded'});
    await expect(page.locator('.ft-contents details, .ft-contents summary')).toHaveCount(0);
    if (entry.kind === 'regulation') {
      await expect(page.locator('main details')).toHaveCount((entry.html.match(/<details/g) || []).length);
      await expect(page.locator('main details[open]')).toHaveCount(0);
    } else await expect(page.locator('main details, main summary')).toHaveCount(0);
  }
  await page.goto('/promozioni-e-regolamenti/codici-invito/');
  await page.keyboard.press('Tab'); await expect(page.locator('.skip-link')).toBeFocused();
  const link=page.locator('.ft-contents a[href="#voce2"]');
  await expect(link).toHaveText('Regolamento “Promo Scuola”');
  await expect(page.locator('.ft-contents a[href="#voce3"]')).toHaveText('Promo Casa');
  await link.focus(); expect(await link.evaluate(el=>getComputedStyle(el).outlineStyle)).not.toBe('none');
  await page.keyboard.press('Enter');
  await expect(page.locator('#voce2')).toHaveAttribute('open','');
  await expect(page.locator('#voce2')).toBeInViewport();
  await page.locator('#voce2 > summary').click();
  await expect(page.locator('#voce2')).not.toHaveAttribute('open','');
  await link.click();
  await expect(page.locator('#voce2')).toHaveAttribute('open','');
  await page.goto('/promozioni-e-regolamenti/codici-invito/#voce3');
  await expect(page.locator('#voce3')).toHaveAttribute('open','');
});

test('Senza JavaScript: testi completi e documenti disponibili', async ({ browser, baseURL }) => {
  test.setTimeout(90_000);
  const context=await browser.newContext({javaScriptEnabled:false,baseURL}); const page=await context.newPage();
  for (const entry of allFooterPages) {
    expect((await page.goto(`/${entry.slug}/`))?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText(entry.heading);
    if (entry.kind === 'regulation') {
      const first=page.locator('main details').first();
      if(await first.count()) { await first.locator('summary').click(); await expect(first.locator('.ft-original-detail')).toBeVisible(); }
    } else await expect(page.locator('main details, main summary')).toHaveCount(0);
    for (const section of await page.locator('.ft-original-section').all()) await expect(section).toBeVisible();
  }
  await context.close();
});

