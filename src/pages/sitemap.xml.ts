import type { APIRoute } from 'astro';
import { editorialPages } from '../data/pages';
import { siteUrl } from '../config/site';
import { navigationPages } from '../data/navigation';
import { homeLastModified } from '../data/home';
import { privateLastModified } from '../data/privati';
import { profiles, profileBase, comparePath, profileLastModified } from '../data/profiles';
import { accountCardPaths } from '../data/conto-carta';
import { paymentPaths } from '../data/payments';
import { sharingPath } from '../data/sharing';
import { savingsPaths } from '../data/savings';
import { investmentPaths } from '../data/investments';
import { businessPaths } from '../data/business';
import { allFooterPages as footerPages } from '../data/footer-pages';
import { wishopePath } from '../data/wishope';
import { pressLastModified, pressPath } from '../data/press';

export const GET: APIRoute = () => {
  const paths = ['/', '/soluzioni/', '/brand-guidelines/', '/privati/promozioni/', '/privati/promozioni/valore-scuola/', '/privati/promozioni/valore-mese/',
    '/chi-siamo/educazione-finanziaria/', wishopePath, pressPath, '/power/', '/assistenza/contattaci/', '/assistenza/faq/', comparePath,
    ...profiles.map(profile => `${profileBase}${profile.id}/`),
    ...Object.values(accountCardPaths),
    ...Object.values(paymentPaths),
    sharingPath,
    ...Object.values(investmentPaths),
    ...Object.values(savingsPaths),
    ...Object.values(businessPaths),
    ...footerPages.map(page => `/${page.slug}/`),
    ...editorialPages.filter((page) => !['chi-siamo/valori', 'promozioni'].includes(page.slug)).map((page) => `/${page.slug}/`)];
  paths.push(...navigationPages.map((page) => `/${page.slug}/`));
  // FAQ draft remains noindex until its real questions and answers are approved.
  const urls = [...new Set(paths)].filter(path => path !== '/assistenza/faq/').map((path) => {
    const modified = ['/chi-siamo/', '/chi-siamo/partnership/', '/chi-siamo/charity-e-iniziative-solidali/'].includes(path)
      ? '2026-12-16' : footerPages.some(page => path === `/${page.slug}/`) ? '2026-12-14' : path === '/'
      ? homeLastModified
      : path === pressPath ? pressLastModified
      : path === wishopePath ? '2026-12-16'
      : path === accountCardPaths.conto ? '2026-12-01'
      : Object.values(accountCardPaths).includes(path) ? '2026-11-27'
      : Object.values(paymentPaths).includes(path) ? '2026-11-27'
      : Object.values(businessPaths).includes(path) ? '2026-12-11'
      : path === sharingPath ? '2026-12-03'
      : Object.values(investmentPaths).includes(path) ? '2026-12-04'
      : Object.values(savingsPaths).includes(path) ? '2026-12-04'
      : path === '/privati/' ? privateLastModified
      : path.startsWith(profileBase) ? profileLastModified
      : ['/privati/promozioni/valore-scuola/', '/privati/promozioni/valore-mese/'].includes(path) ? '2026-12-03'
      : ['/privati/promozioni/', '/privati/promozioni/valore-scuola/', '/privati/promozioni/valore-mese/'].includes(path) ? '2026-11-13' : undefined;
    const lastModified = modified ? `<lastmod>${modified}</lastmod>` : '';
    return `  <url><loc>${siteUrl(path)}</loc>${lastModified}</url>`;
  }).join('\n');
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
