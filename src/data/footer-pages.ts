import originals from './footer-originals.json' with { type: 'json' };
import { complaintsCopyChanges } from './footer-presentation';

/** Official wording imported verbatim; source copies and parity evidence remain outside the runtime. */
export const allFooterPages = originals.map(page => {
  if (page.kind === 'complaints') return { ...page, description: complaintsCopyChanges.reduce((text, [before, after]) => text.replaceAll(before, after), page.description) };
  if (page.kind === 'manual') return { ...page, label: 'Manuali d’uso', heading: 'Manuali d’uso', eyebrow: 'Assistenza', html: page.html.replace('vendite!', 'vendite'), description: page.description.replace('vendite!', 'vendite') };
  if (page.kind === 'guide') return { ...page, eyebrow: 'Manuali d’uso' };
  if (page.kind === 'transparency') return { ...page, label: 'Trasparenza Bancaria', heading: 'Trasparenza Bancaria' };
  return page;
});
export const footerPages = allFooterPages.filter(page => !page.parent);
export const footerDetailPages = allFooterPages.filter(page => page.parent);
export type FooterPage = typeof originals[number];
export const footerPaths = Object.fromEntries(footerPages.map(page => [page.kind, `/${page.slug}/`]));
