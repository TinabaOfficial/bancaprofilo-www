import { productsPages } from './editorial/products';
import { institutionalPages } from './editorial/institutional';
import { supportPages } from './editorial/support';

export type { EditorialAsset, EditorialLink, EditorialPage, EditorialSection } from './editorial/types';

export const editorialPages = [
  ...productsPages.filter(page => !['piani', 'piani/start', 'piani/premium', 'piani/under18'].includes(page.slug)),
  ...institutionalPages,
  ...supportPages,
];

export function getEditorialPage(slug: string): (typeof editorialPages)[number] | undefined {
  return editorialPages.find((page) => page.slug === slug);
}
