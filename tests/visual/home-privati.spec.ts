import { expect, test } from '@playwright/test';

test('Home introduces the offer and keeps product detail in Privati', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('main h1')).toHaveText('Il Conto per ciò che conta');
  await expect(page.locator('.hero-copy .lead')).toHaveText('Paga, condividi le spese, risparmia e investi. Con il conto di Banca Profilo e l’App Tinaba.');
  await expect(page.locator('.hero-copy .lead br')).toHaveCount(1);
  await expect(page.locator('.hero-phone, #quotidiano, #risparmi, .value-card')).toHaveCount(0);
  await expect(page.locator('.hero-people img')).toBeVisible();
  await expect(page.locator('.profile-card')).toHaveCount(3);
  await expect(page.locator('.profile-image img')).toHaveCount(3);
  await expect(page.locator('.profile-card .home-link')).toHaveText([
    'Scopri il profilo Start ↗', 'Scopri il profilo Premium ↗', 'Scopri il profilo Minorenni ↗',
  ]);
  const profileRows = await page.locator('.profile-card').evaluateAll(cards =>
    cards.map(card => Math.round(card.getBoundingClientRect().top)));
  expect(new Set(profileRows).size).toBe(1);
  await expect(page.locator('.profile-featured')).toContainText('Più servizi, più vantaggi');
  await expect(page.locator('#profili')).not.toContainText(/membership/i);
  await expect(page.locator('.profile-card').first()).toContainText('Il profilo base');
  await expect(page.locator('.profile-card').first()).not.toContainText('prepagata');
  await expect(page.locator('.value-contexts')).toHaveCount(0);
  await expect(page.locator('#value-title')).toHaveText('Più valore alle tue spese');
  await expect(page.locator('.value-story .home-link')).toHaveText('Scopri le iniziative ↗');
  await expect(page.locator('#news-title')).toHaveText('Cosa c’è di nuovo?');
  await expect(page.locator('#news .home-heading a')).toHaveCount(0);
  await expect(page.locator('.news-card').nth(1)).toContainText('4% annuo lordo');
  await expect(page.locator('.news-card').nth(1).locator('h3')).toHaveText('Fino al 4% di interessi');
  await expect(page.locator('.news-card').first()).toContainText('A Natale regala ciò che serve davvero');
  await expect(page.locator('.news-disclosure, .news-note, .business-photo figcaption')).toHaveCount(0);
  await expect(page.locator('.profile-card').first()).toContainText('Conto e carta per gestire il tuo denaro nella tua App Tinaba.');
  await expect(page.locator('.profile-card').last()).toContainText('Conto e carta dedicati e il supporto di un genitore.');
  await expect(page.locator('#help-title')).toHaveText('Domande? Siamo qui per te');
  await expect(page.locator('.news-card')).toHaveCount(3);
  await expect(page.locator('.news-image img')).toHaveCount(3);
  await expect(page.locator('.value-story a')).toHaveAttribute('href', /\/privati\/promozioni\/$/);
  await expect(page.locator('.value-statement')).toContainText('ciò che conta davvero.');
  await expect(page.locator('.hero-people figcaption, #about-title')).toHaveCount(0);
  await expect(page.locator('#business a')).toHaveCount(1);
  await expect(page.locator('#business a.button')).toHaveAttribute('href', /\/business\/$/);
  await expect(page.locator('.home-information article')).toHaveCount(1);
  await expect(page.locator('.next-step h2')).toHaveText('Parti da ciò che conta');
  await page.locator('#conto-carta-app a[href$="/privati/"]').click();
  await expect(page.locator('.hero-phone')).toBeVisible();
  await expect(page.locator('.solution-card')).toHaveCount(5);
  await expect(page.locator('.value-card')).toHaveCount(2);
  await expect(page.locator('#quotidiano, #risparmi')).toHaveCount(2);
  await expect(page.locator('main h1')).toHaveText('Il Conto per ciò che conta');
  await expect(page.locator('.breadcrumbs')).toContainText('Privati');
});

test('Home hover motion respects reduced-motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const card = page.locator('.profile-card').first();
  await card.hover();
  await expect.poll(() => card.evaluate(el => getComputedStyle(el).transform)).not.toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(card).toHaveCSS('transform', 'none');
  const durations = await card.evaluate(el => getComputedStyle(el).transitionDuration
    .split(',').map(value => parseFloat(value)));
  expect(durations.every(duration => duration <= .001)).toBe(true);
});

test('Privati icons remain available without motion or JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/privati/');
  const states = await page.locator('.card-object').evaluateAll(icons => icons.map(icon => ({
    opacity: getComputedStyle(icon).opacity,
    animation: getComputedStyle(icon).animationName,
    symbol: document.querySelector(icon.querySelector('use')!.getAttribute('href')!) !== null,
  })));
  expect(states).toHaveLength(5);
  expect(states.every(icon => icon.opacity === '1' && icon.animation === 'none' && icon.symbol)).toBe(true);
  await context.close();
});
