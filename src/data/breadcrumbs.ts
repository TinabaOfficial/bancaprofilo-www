import { footerDetailPages } from './footer-pages';

interface BreadcrumbNode {
  label: string;
  parent?: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

// La gerarchia segue il menu approvato, anche quando differisce dal percorso URL.
const breadcrumbNodes: Record<string, BreadcrumbNode> = {
  ...Object.fromEntries(footerDetailPages.map(page => [page.slug, { label: page.heading, parent: page.parent ?? undefined }])),
  privati: { label: 'Privati' },
  'privati/risparmi': { label: 'Soluzioni di risparmio', parent: 'privati' },
  'privati/risparmi/conto-deposito': { label: 'Conto Deposito', parent: 'privati/risparmi' },
  'privati/risparmi/salvadanaio': { label: 'Salvadanaio', parent: 'privati/risparmi' },
  'privati/investimenti': { label: 'Soluzioni di investimento', parent: 'privati' },
  'privati/investimenti/roboadvisor': { label: 'RoboAdvisor', parent: 'privati/investimenti' },
  'privati/investimenti/conto-titoli': { label: 'Conto Titoli', parent: 'privati/investimenti' },
  'privati/investimenti/cripto': { label: 'Cripto', parent: 'privati/investimenti' },
  'privati/conto': { label: 'Conto', parent: 'privati' },
  'privati/carta-prepagata': { label: 'Carta prepagata', parent: 'privati' },
  'privati/american-express': { label: 'American Express', parent: 'privati' },
  'privati/pagamenti/pagare-e-trasferire-denaro': { label: 'Pagare e trasferire denaro', parent: 'privati' },
  'privati/pagamenti/alipay-plus': { label: 'Alipay+', parent: 'privati' },
  'privati/spese-condivise/gruppi-e-raccolte': { label: 'Gruppi e raccolte', parent: 'privati' },
  power: { label: 'Power', parent: 'privati' },
  'privati/profili/start': { label: 'Start', parent: 'privati' },
  'privati/profili/premium': { label: 'Premium', parent: 'privati' },
  'privati/profili/minorenni': { label: 'Minorenni', parent: 'privati' },
  'privati/profili/confronta-i-profili': { label: 'Confronta i profili', parent: 'privati' },
  soluzioni: { label: 'Soluzioni' },
  piani: { label: 'Confronta i profili', parent: 'privati' },
  'piani/start': { label: 'Start', parent: 'privati' },
  'piani/premium': { label: 'Premium', parent: 'privati' },
  'piani/under18': { label: 'Minorenni', parent: 'privati' },
  wallet: { label: 'Conto e carta', parent: 'privati' },
  carta: { label: 'Carta prepagata', parent: 'wallet' },
  pagamenti: { label: 'Pagamenti', parent: 'privati' },
  'pagamenti/trasferimenti': { label: 'Pagare e trasferire denaro', parent: 'pagamenti' },
  'pagamenti/alipay-plus': { label: 'Alipay+', parent: 'pagamenti' },
  'pagamenti/apple-pay': { label: 'Apple Pay', parent: 'pagamenti' },
  'pagamenti/google-pay': { label: 'Google Pay', parent: 'pagamenti' },
  'pagamenti/gift-card': { label: 'Gift Card', parent: 'pagamenti' },
  'pagamenti/american-express': { label: 'American Express', parent: 'wallet' },
  'pagamenti/mondiali': { label: 'Viaggi', parent: 'privati' },
  condivisione: { label: 'Spese condivise', parent: 'privati' },
  'condivisione/gruppi': { label: 'Gruppi', parent: 'condivisione' },
  'condivisione/raccolte': { label: 'Raccolte', parent: 'condivisione' },
  risparmio: { label: 'Risparmi', parent: 'privati' },
  'risparmio/conto-deposito': { label: 'Conto Deposito', parent: 'risparmio' },
  'risparmio/salvadanaio': { label: 'Salvadanaio', parent: 'risparmio' },
  investimenti: { label: 'Investimenti', parent: 'privati' },
  'investimenti/roboadvisor': { label: 'RoboAdvisor', parent: 'investimenti' },
  'investimenti/conto-titoli': { label: 'Conto Titoli', parent: 'investimenti' },
  'investimenti/cripto': { label: 'Cripto', parent: 'investimenti' },
  promozioni: { label: 'Tutte le promozioni', parent: 'privati' },
  'privati/promozioni': { label: 'Valore per te', parent: 'privati' },
  'privati/promozioni/valore-scuola': { label: 'Valore Scuola', parent: 'privati/promozioni' },
  'privati/promozioni/valore-mese': { label: 'Valore Mese', parent: 'privati/promozioni' },
  'business/panoramica': { label: 'Tutto per il tuo business' },
  business: { label: 'Business' },
  'business/conto-business': { label: 'Conto Business', parent: 'business' },
  'business/community': { label: 'Community', parent: 'business' },
  'business/e-commerce': { label: 'E-commerce', parent: 'business' },
  community: { label: 'Servizi per Community', parent: 'business/panoramica' },
  'community/ambassador': { label: 'Ambassador', parent: 'privati' },
  'chi-siamo': { label: 'Chi Siamo' },
  'chi-siamo/valori': { label: 'Identità e valori', parent: 'chi-siamo' },
  'chi-siamo/storia': { label: 'La storia', parent: 'chi-siamo' },
  'chi-siamo/impegno': { label: 'Il nostro impegno', parent: 'chi-siamo' },
  'chi-siamo/educazione-finanziaria': {
    label: 'Educazione finanziaria', parent: 'chi-siamo/impegno',
  },
  'chi-siamo/partnership': { label: 'Partnership', parent: 'chi-siamo' },
  'chi-siamo/partnership/partner-tecnologici': {
    label: 'Partner tecnologici', parent: 'chi-siamo/partnership',
  },
  'chi-siamo/partnership/partner-commerciali-e-di-servizio': {
    label: 'Partner commerciali e di servizio', parent: 'chi-siamo/partnership',
  },
  'banca-profilo': { label: 'Banca Profilo', parent: 'chi-siamo' },
  'chi-siamo/area-stampa': { label: 'Area stampa', parent: 'chi-siamo' },
  'chi-siamo/charity-e-iniziative-solidali': {
    label: 'Charity e iniziative solidali', parent: 'chi-siamo/impegno',
  },
  'community/charity': { label: 'Charity e iniziative solidali', parent: 'chi-siamo/impegno' },
  'chi-siamo/wishope': { label: 'WISHOPe', parent: 'chi-siamo/impegno' },
  assistenza: { label: 'Assistenza' },
  'assistenza/contattaci': { label: 'Contattaci', parent: 'assistenza' },
  'assistenza/faq': { label: 'FAQ', parent: 'assistenza' },
  'assistenza/sicurezza': { label: 'Sicurezza', parent: 'assistenza' },
  accessibilita: { label: 'Accessibilità', parent: 'assistenza' },
  'assistenza/manuale-d-uso': { label: 'Manuali d’uso', parent: 'assistenza' },
  'assistenza/reclami-e-disconoscimenti': { label: 'Reclami e disconoscimenti', parent: 'assistenza' },
  sicurezza: { label: 'Sicurezza' },
  trasparenza: { label: 'Trasparenza Bancaria' },
  'documenti-legali': { label: 'Documenti legali', parent: 'trasparenza' },
  'promozioni-e-regolamenti': { label: 'Promozioni e regolamenti', parent: 'trasparenza' },
  'informativa-sulla-privacy': { label: 'Informativa Privacy' },
  'informativa-privacy-sito': { label: 'Informativa Privacy Sito' },
  'informativa-sui-cookie': { label: 'Informativa sui Cookie' },
  documenti: { label: 'Documenti legali' },
  'documenti/reclami': { label: 'Reclami e disconoscimenti', parent: 'assistenza' },
  privacy: { label: 'Informativa Privacy' },
  cookie: { label: 'Informativa sui Cookie' },
  'brand-guidelines': { label: 'Linee guida del brand' },
  '404': { label: 'Pagina non trovata' },
};

export function getBreadcrumbs(slug: string): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [];
  const visited = new Set<string>();
  let current: string | undefined = slug;

  while (current) {
    const node: BreadcrumbNode | undefined = breadcrumbNodes[current];
    if (!node || visited.has(current)) {
      throw new Error(`Gerarchia breadcrumb non valida: ${current}`);
    }
    visited.add(current);
    items.unshift({
      label: node.label,
      href: current === '404' ? '/404.html' : `/${current}/`,
    });
    current = node.parent;
  }

  if (slug === 'chi-siamo') {
    items.push({ label: 'Tinaba di Banca Profilo', href: '/chi-siamo/' });
  }

  return [{ label: 'Home', href: '/' }, ...items];
}
