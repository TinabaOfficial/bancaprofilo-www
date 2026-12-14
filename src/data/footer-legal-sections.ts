import originals from './footer-originals.json' with { type: 'json' };
import { siteConfig } from '../config/site';
import accountCopy from './security-account-copy.json' with { type: 'json' };

const legal = originals.find(page => page.kind === 'legal')!;
export function originalLegalSection(id: string): string {
  const section = legal.html.match(new RegExp(`<details id="${id}">[\\s\\S]*?<\\/details>`))?.[0];
  if (!section) throw new Error(`Sezione legale originale mancante: ${id}`);
  return section;
}

/** User-requested second-person adaptation, retaining the original instructions and values. */
let securityBody = originalLegalSection('voce3')
  .replace(/^<details[^>]*><summary>[\s\S]*?<\/summary>/, '')
  .replace(/<\/details>$/, '');
for (const { before, after } of accountCopy) {
  if (!securityBody.includes(before)) throw new Error(`Testo Sicurezza da adattare non trovato: ${before}`);
  securityBody = securityBody.replaceAll(before, after);
}
securityBody = securityBody.replaceAll('bancaprofilo.tinaba.it', siteConfig.productionHostname);

export const securityAccountSection = `<section class="ft-topic-section" id="account-app"><h2 data-footer-ui-heading>Account e App Tinaba</h2>${securityBody}</section>`;

export function regulationLabel(label: string): string {
  return label.replace(/ – (TINABASCUOLA|VALOREMESE)$/, '');
}
