import { productsPages } from './editorial/products';
import { institutionalPages } from './editorial/institutional';
import { supportPages } from './editorial/support';

export type { EditorialAsset, EditorialLink, EditorialPage, EditorialSection } from './editorial/types';

export const editorialPages = [
  ...productsPages.filter(page => ![
    'risparmio', 'risparmio/conto-deposito', 'risparmio/salvadanaio',
    'piani', 'piani/start', 'piani/premium', 'piani/under18',
    'wallet', 'carta', 'pagamenti/american-express',
    'pagamenti', 'pagamenti/trasferimenti', 'pagamenti/alipay-plus',
    'pagamenti/apple-pay', 'pagamenti/google-pay', 'pagamenti/gift-card', 'pagamenti/mondiali',
    'condivisione', 'condivisione/gruppi', 'condivisione/raccolte',
    'investimenti', 'investimenti/roboadvisor', 'investimenti/conto-titoli', 'investimenti/cripto',
  ].includes(page.slug)),
  ...institutionalPages,
  ...supportPages,
];

export function getEditorialPage(slug: string): (typeof editorialPages)[number] | undefined {
  return editorialPages.find((page) => page.slug === slug);
}
