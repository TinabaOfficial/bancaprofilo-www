import { expect, test } from '@playwright/test';

const root = '/privati/profili/';
test('comparison emphasizes costs and active offers without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(root + 'confronta-i-profili/');
  await expect(page.locator('main h1')).toHaveText('Ad ognuno il suo profilo');
  await expect(page.locator('main h1 em')).toHaveText('il suo profilo');
  await expect(page.locator('.profile-compare-hero .eyebrow')).toHaveText('Le differenze');
  await expect(page.locator('.comparison-scroll-hint, .plan-choice')).toHaveCount(0);
  const summary = page.locator('.comparison-table').first();
  await expect(summary.locator('.comparison-profile-name')).toHaveText(['Start', 'Premium', 'Minorenni']);
  await expect(summary.locator('.comparison-price strong')).toHaveText(['0 €', '49,99 €', '0 €']);
  await expect(summary).not.toContainText(/24,99|VALOREPREMIUM|Canone del profilo/);
  await expect(summary).toContainText('oppure 5,99 €/mese');
  await expect(summary).toContainText('Fino al 3% annuo lordo');
  await expect(summary).toContainText('Fino al 4% annuo lordo');
  await expect(summary).toContainText('20 € per chi invita');
  await expect(summary).toContainText('0,20% per operazione');
  await expect(summary).toContainText('0,17% per operazione');
  await expect(summary).toContainText('Fino a 100 €/anno');
  await expect(summary).toContainText('Fino a 200 €/anno · prima ricarica inclusa');
  await expect(page.locator('.comparison-category[open]')).toHaveCount(0);
  await expect(page.locator('.comparison-category')).toHaveCount(5);
  await expect(page.locator('#vantaggi-assistenza')).toHaveCount(0);
  await expect(page.locator('#condizioni-offerte, .compare-mobile-controls')).toHaveCount(0);
  await expect(summary.locator('.comparison-row-context')).toHaveCount(0);
  await expect(summary.locator('tbody tr').first().locator('td')).toHaveText(['Maggiorenni', 'Maggiorenni', '12–17 anni · con tutore']);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(summary.locator('.comparison-profile-name:visible')).toHaveText(['Start', 'Premium', 'Minorenni']);
  await page.locator('#carta-pagamenti > summary').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#carta-pagamenti')).toHaveAttribute('open', '');
  expect(await page.locator('.comparison-table-wrap').evaluateAll(elements => elements.every(element => element.scrollWidth <= element.clientWidth + 1))).toBe(true);
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(summary.locator('.comparison-profile-name:visible')).toHaveText(['Start', 'Premium', 'Minorenni']);
});

test('profile pages explain the offer, keep costs last and link verified documents', async ({ page }) => {
  for (const id of ['start', 'premium', 'minorenni']) {
    await page.goto(`${root}${id}/`);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('main > section').last()).toHaveAttribute('id', 'come-iniziare');
    await expect(page.locator('#costi dl')).toHaveCount(2);
    await expect(page.locator('#power')).toHaveCount(id === 'minorenni' ? 0 : 1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://tinaba.bancaprofilo.it${root}${id}/`);
    await expect(page.locator('.profile-documentation a').first()).toHaveAttribute('href',
      /\/trasparenza-bancaria-tinaba$/);
    await expect(page.locator('.profile-hero').getByRole('img', { name: /\S/ }).first()).toBeVisible();
    const headings = await page.locator('main h1,main h2,main h3').evaluateAll(elements => elements.map(element => Number(element.tagName.slice(1))));
    expect(headings.every((level, index) => !index || level <= headings[index - 1] + 1)).toBe(true);
  }
});

test('Start introduces Power visually and links its local detail page', async ({ page }) => {
  await page.goto(`${root}start/`);
  const power = page.locator('#power');
  await expect(power.locator('h2')).toHaveText('Dai più Power al tuo conto');
  await expect(power.locator('ul, .profile-small')).toHaveCount(0);
  await expect(power).not.toContainText(/facoltativa|Importi, durata|Leggi il regolamento/);
  await power.scrollIntoViewIfNeeded();
  await expect(power.locator('.power-teaser-layer')).toHaveCount(2);
  await expect(power.locator('.power-teaser-layer--back')).toHaveAttribute('alt', '');
  await expect(power.locator('.power-teaser-layer--front')).toHaveAttribute('alt', 'Schermata della sezione Power nell’App Tinaba');
  await expect.poll(() => power.locator('img').evaluateAll(images =>
    images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  const button = power.getByRole('link', { name: 'Scopri Power' });
  await expect(button).toHaveAttribute('href', '/power/');
  await button.click();
  await expect(page).toHaveURL(/\/power\/$/);
  await expect(page.locator('main h1')).toHaveText('Più valore alle tue operazioni');
  await expect(page.getByRole('link', { name: 'Consulta il regolamento Power' })).toHaveAttribute('href', /promozioni-e-regolamenti-power$/);
});

test('Start feedback keeps services compact, restores operations and simplifies the page', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${root}start/`);
  await expect(page.locator('#profile-title em')).toHaveText('Il tuo punto di partenza');
  await expect(page.locator('.profile-lead')).toHaveText('Conto e carta per gestire il tuo denaro nell’App Tinaba.');
  await expect(page.locator('.profile-summary li')).toHaveText([
    'Conto con IBAN italiano', 'Carta prepagata Mastercard, virtuale e fisica',
  ]);
  await expect(page.locator('.profile-jumps, .profile-related')).toHaveCount(0);
  await expect(page.locator('#services-title')).toHaveText('Cosa puoi fare con Start');
  const cards = page.locator('.profile-services--cards article');
  await expect(cards).toHaveCount(6);
  const serviceImages = cards.locator('.profile-service-icon img');
  await expect(serviceImages).toHaveCount(6);
  for (const image of await serviceImages.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute('alt', '');
    await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth > 0)).toBe(true);
  }
  await expect(cards.locator('h3')).toHaveText(['Conto', 'Carta', 'Pagamenti e trasferimenti', 'Risparmio e investimenti', 'Spese condivise', 'Raccolte fondi e donazioni']);
  const tops = await cards.evaluateAll(elements => elements.slice(0, 3).map(element => Math.round(element.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
  await expect(page.locator('#pagamenti')).toContainText('Paga bollettini, PagoPA, MAV, RAV e bollo auto.');
  await expect(page.locator('#conto .profile-link')).toHaveAttribute('href', '/privati/conto/');
  await expect(page.locator('#carta .profile-link')).toHaveAttribute('href', '/privati/carta-prepagata/');
  await expect(page.locator('#pagamenti .profile-link')).toHaveAttribute('href', '/privati/pagamenti/pagare-e-trasferire-denaro/');
  const disclosure = page.locator('#carta summary');
  await disclosure.focus();
  await disclosure.press('Enter');
  await expect(page.locator('#carta details')).toHaveAttribute('open', '');
  await expect(page.locator('#carta details')).toContainText('Nexi');
  await expect(page.locator('#come-iniziare .eyebrow')).toHaveText('Il prossimo passo è tuo');
  await expect(page.locator('#come-iniziare h2')).toHaveText('Parti da ciò che conta');
  await expect(page.locator('#come-iniziare .profile-steps')).toHaveCount(0);
  await expect(page.locator('main > section').nth(-2)).toHaveAttribute('id', 'costi');
  await expect(page.locator('#come-iniziare .button')).toHaveAttribute('href', /\S/);
  await expect(page.locator('#costi > .profile-small')).toHaveCount(0);
  await expect(page.locator('#costi .profile-cost-grid article').first()).toContainText('Bonifico singolo');
  await expect(page.locator('#costi .profile-cost-grid h3')).toHaveText(['App e conto', 'Carta Mastercard']);
  await expect(page.locator('#costi .profile-heading > p').last()).toHaveText('Qui trovi una sintesi dei costi del profilo Start');
  await expect(page.locator('.profile-documentation p')).toHaveText('Per le condizioni complete, i rischi e le imposte consulta i fogli informativi e il FID.');
  await expect(page.locator('.profile-documentation a')).toHaveCount(1);
  await expect(page.locator('.profile-documentation a')).toHaveText('Trasparenza Bancaria ↗');
});

test('old profile addresses resolve directly to approved canonical destinations', async ({ page }) => {
  for (const [source, destination] of [
    ['/piani/', 'confronta-i-profili'], ['/piani/start/', 'start'],
    ['/piani/premium/', 'premium'], ['/piani/under18/', 'minorenni'],
    ['/start/', 'start'], ['/conto-2/', 'start'], ['/premium/', 'premium'],
    ['/minorenni/', 'minorenni'], ['/confronta-i-piani/', 'confronta-i-profili'],
  ]) {
    await page.goto(source);
    await expect(page).toHaveURL(new RegExp(`${root}${destination}/$`));
    await expect(page.locator('main h1')).toBeVisible();
  }
});


test('Premium follows Start layout and separates referrals from promotions', async ({ page }) => {
  await page.goto(root + 'premium/');
  await expect(page.locator('#profile-title em')).toHaveText('Più valore al tuo profilo');
  await expect(page.locator('.profile-lead')).not.toContainText('sul tuo rapporto esistente');
  await expect(page.locator('.profile-summary li')).toHaveText([
    'Servizi aggiuntivi a Start', 'Commissioni agevolate sulle operazioni', 'Sconti presso i brand convenzionati',
  ]);
  await expect(page.locator('.profile-hero .button')).toHaveText('Apri il conto');
  await expect(page.locator('.profile-hero .button')).not.toHaveAttribute('href', '#come-iniziare');
  await expect(page.locator('.profile-jumps, .profile-related')).toHaveCount(0);
  await expect(page.locator('#servizi article')).toHaveCount(9);
  await expect(page.locator('#servizi .profile-service-icon img')).toHaveCount(9);
  await expect(page.locator('.premium-hero-visual img')).toHaveCount(7);
  await expect(page.locator('.profile-hero figcaption')).toHaveCount(0);
  await expect(page.locator('#servizi details')).toHaveCount(9);
  await expect(page.locator('#iniziative')).not.toContainText(/Invita un amico|inviti amici/);
  await expect(page.locator('#invita-un-amico > div > p')).toHaveText('Condividi Tinaba con amici e familiari e accedi ai bonus aggiuntivi previsti per Premium.');
  await expect(page.locator('#invita-un-amico details')).toContainText('Nell’App trovi il codice da condividere, gli importi e i passaggi necessari per ottenere il bonus.');
  await expect(page.locator('#invita-un-amico .profile-link')).toHaveText('Scopri Invita un amico ↗');
  await expect(page.locator('#invita-un-amico .profile-link')).toHaveAttribute('href', 'https://tinaba.bancaprofilo.it/promozioni-e-regolamenti-codici');
  await expect(page.locator('#power .power-teaser-layer')).toHaveCount(2);
  await expect(page.locator('#power .power-teaser-layer--front')).toHaveAttribute('alt', 'Schermata della sezione Power nell’App Tinaba');
  await expect(page.locator('#power .button')).toHaveAttribute('href', '/power/');
  await expect(page.locator('#power ul, #power .profile-small')).toHaveCount(0);
  await expect(page.locator('#power .power-teaser-copy > p')).toHaveText('Con la membership Premium ricevi anche un super regalo: una ricarica Power fino a 100€ da spendere in App per le commissioni.');
  await expect(page.locator('main>section').nth(-2)).toHaveAttribute('id', 'costi');
  await expect(page.locator('#come-iniziare h2')).toHaveText('Parti da ciò che conta');
  await expect(page.locator('#costi .profile-documentation a')).toHaveCount(1);
});

test('Minorenni follows the profile layout and preserves guardian authorization', async ({ page }) => {
  await page.goto(root + 'minorenni/');
  await expect(page.locator('.profile-hero .eyebrow')).toHaveText('Il profilo per i più giovani');
  await expect(page.locator('main h1')).toHaveText('Under 18 La loro autonomia comincia qui');
  await expect(page.locator('main h1 em')).toHaveText('La loro autonomia comincia qui');
  await expect(page.locator('.profile-summary')).toContainText('Dai 12 ai 17 anni');
  await expect(page.locator('.profile-jumps, .profile-related, #power')).toHaveCount(0);
  await expect(page.locator('#servizi article')).toHaveCount(4);
  const serviceImages = page.locator('#servizi .profile-service-icon img');
  await expect(serviceImages).toHaveCount(4);
  for (const image of await serviceImages.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute('alt', '');
    await expect.poll(() => image.evaluate(element => (element as HTMLImageElement).naturalWidth > 0)).toBe(true);
  }
  await expect(page.locator('#servizi details')).toHaveCount(4);
  await expect(page.locator('#services-title')).toHaveText('Cosa offre il profilo Minorenni');
  await expect(page.locator('#conto > div > p')).toHaveText('Un conto con IBAN italiano per la paghetta e le prime spese, da gestire nell’App Tinaba.');
  await expect(page.locator('#carta > div > p')).not.toContainText('dei tuoi figli');
  await expect(page.locator('#gruppi > div > p')).toHaveText('Aiuta nell’organizzazione delle spese con amici e familiari: con i Gruppi è possibile tenere sotto controllo contributi e pagamenti.');
  await expect(page.locator('#controllo details')).toContainText('sei tu ad autorizzare l’apertura del conto per ciascuno dei tuoi figli');
  await expect(page.locator('#servizi .profile-link')).toHaveText(['Esplora il conto ↗', 'Esplora la carta ↗', 'Esplora i Gruppi ↗']);
  await expect(page.locator('#conto .profile-link')).toHaveAttribute('href', '/privati/conto/');
  await expect(page.locator('#controllo a')).toHaveCount(0);
  await page.locator('#controllo summary').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#controllo details')).toHaveAttribute('open', '');
  await expect(page.locator('#controllo details')).toContainText('SMS');
  await expect(page.locator('#costi')).toContainText('Primi 24 dell’anno solare gratuiti, poi 2 €');
  await expect(page.locator('main > section').nth(-2)).toHaveAttribute('id', 'costi');
  await expect(page.locator('main > section').last()).toHaveAttribute('id', 'come-iniziare');
  const iconContent = async (selector: string) => {
    const src = await page.locator(selector).getAttribute('src');
    expect(src).toBeTruthy();
    const response = await page.request.get(src!);
    expect(response.ok()).toBe(true);
    return response.body();
  };
  const accountIcon = await iconContent('#conto .profile-service-icon img');
  const groupsIcon = await iconContent('#gruppi .profile-service-icon img');
  await page.goto(root + 'start/');
  expect(await iconContent('#conto .profile-service-icon img')).toEqual(accountIcon);
  expect(await iconContent('#condivisione .profile-service-icon img')).toEqual(groupsIcon);
});

test('all three profiles share structure, card behavior and visual tokens', async ({ page }) => {
  let sharedTokens: string | undefined;
  for (const id of ['start', 'premium', 'minorenni']) {
    await page.goto(root + id + '/');
    await expect(page.locator('#servizi > .profile-heading > .eyebrow')).toHaveText('Il profilo, nel concreto');
    await expect(page.locator('#profile-title em')).toBeVisible();
    await expect(page.locator('#come-iniziare .eyebrow')).toHaveText('Il prossimo passo è tuo');
    await expect(page.locator('#come-iniziare h2')).toHaveText('Parti da ciò che conta');
    await expect(page.locator('#come-iniziare .button')).toHaveAttribute('href', await page.locator('.profile-hero .button').getAttribute('href') ?? '');
    const sections = await page.locator('main > section').evaluateAll(elements => elements.map(x => x.id).filter(Boolean));
    expect(sections).toEqual(id === 'minorenni' ? ['servizi', 'costi', 'come-iniziare'] : ['servizi', 'power', 'costi', 'come-iniziare']);
    const tokens = await page.locator('main').evaluate(element => {
      const style = getComputedStyle(element);
      return JSON.stringify(['--ink', '--accent', '--accent-dark'].map(token => style.getPropertyValue(token)));
    });
    if (sharedTokens) expect(tokens).toBe(sharedTokens);
    else sharedTokens = tokens;
    const cards = page.locator('#servizi article');
    expect(await cards.locator('svg').evaluateAll(elements => elements.every(x => x.children.length > 0))).toBe(true);
    await expect(cards.locator('details[open]')).toHaveCount(0);
    for (const width of [320, 714, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await expect.poll(async () => new Set(await cards.evaluateAll(elements => elements.map(x => Math.round(x.getBoundingClientRect().height)))).size).toBe(1);
    }
    await cards.first().locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(cards.first().locator('details')).toHaveAttribute('open', '');
    await expect(cards.first().locator('details')).toHaveCSS('transition-duration', '0s');
    if (id === 'premium') await expect(page.locator('#costi h3').first()).toHaveText('Membership');
    if (id === 'minorenni') await expect(page.locator('main')).not.toContainText(/tuo figlio|aiutarlo|accompagnarlo/);
  }
});
