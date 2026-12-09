import { siteConfig } from '../config/site';

export interface NavigationLink {
  label: string;
  href?: string;
  external?: boolean;
  pending?: string;
}

export interface NavigationGroup {
  label: string;
  href?: string;
  links: NavigationLink[];
}

export interface NavigationSection {
  id: string;
  label: string;
  overview?: NavigationLink;
  activePaths: string[];
  groups: NavigationGroup[];
  featured?: NavigationFeature;
}

export interface NavigationFeature {
  label: string;
  title: string;
  links: NavigationLink[];
}

export const initiativesGroup: NavigationGroup = {
  label: 'Più valore per te',
  links: [
    { label: 'Valore per te', href: '/privati/promozioni/' },
    { label: 'Valore Scuola', href: '/privati/promozioni/valore-scuola/' },
    { label: 'Valore Mese', href: '/privati/promozioni/valore-mese/' },
    { label: 'Altri vantaggi', href: '/privati/vantaggi/' },
  ],
};

export const privateGroups: NavigationGroup[] = [
  {
    label: 'Profili',
    links: [
      { label: 'Start', href: '/privati/profili/start/' },
      { label: 'Premium', href: '/privati/profili/premium/' },
      { label: 'Minorenni', href: '/privati/profili/minorenni/' },
      { label: 'Confronta i profili', href: '/privati/profili/confronta-i-profili/' },
    ],
  },
  {
    label: 'Conto e carta',
    links: [
      { label: 'Conto', href: '/privati/conto/' },
      { label: 'Carta prepagata', href: '/privati/carta-prepagata/' },
      { label: 'American Express', href: '/privati/american-express/' },
    ],
  },
  {
    label: 'Pagamenti e Trasferimenti',
    links: [
      { label: 'Pagare e trasferire denaro', href: '/privati/pagamenti/pagare-e-trasferire-denaro/' },
      { label: 'Alipay+', href: '/privati/pagamenti/alipay-plus/' },
    ],
  },
  {
    label: 'Risparmi',
    links: [
      { label: 'Soluzioni di risparmio', href: '/privati/risparmi/' },
      { label: 'Conto Deposito', href: '/privati/risparmi/conto-deposito/' },
      { label: 'Salvadanaio', href: '/privati/risparmi/salvadanaio/' },
    ],
  },
  {
    label: 'Investimenti',
    links: [
      { label: 'Soluzioni di investimento', href: '/privati/investimenti/' },
      { label: 'RoboAdvisor', href: '/privati/investimenti/roboadvisor/' },
      { label: 'Conto Titoli', href: '/privati/investimenti/conto-titoli/' },
      { label: 'Cripto', href: '/privati/investimenti/cripto/' },
    ],
  },
  {
    label: 'Spese Condivise',
    links: [{ label: 'Gruppi e raccolte', href: '/privati/spese-condivise/gruppi-e-raccolte/' }],
  },
  initiativesGroup,
];

export const commitmentLinks: NavigationLink[] = [
  { label: 'Educazione finanziaria', href: '/chi-siamo/educazione-finanziaria/' },
  { label: 'Charity e iniziative solidali', href: '/community/charity/' },
  { label: 'WISHOPe', href: '/community/wishope/' },
];

export const partnershipLinks: NavigationLink[] = [
  { label: 'Partner tecnologici', href: '/chi-siamo/partnership/partner-tecnologici/' },
  {
    label: 'Partner commerciali e di servizio',
    href: '/chi-siamo/partnership/partner-commerciali-e-di-servizio/',
  },
];

export const businessGroups: NavigationGroup[] = [
  {
    label: 'Business',
    links: [{ label: 'Business', href: '/business/' }],
  },
  {
    label: 'Servizi per Community',
    links: [{ label: 'Servizi per Community', href: '/community/' }],
  },
];

export const mainNavigation: NavigationSection[] = [
  {
    id: 'privati',
    label: 'Privati',
    overview: { label: 'Tutto per i privati', href: '/privati/' },
    activePaths: [
      '/soluzioni/', '/privati/', '/privati/profili/confronta-i-profili/', '/privati/conto/', '/privati/carta-prepagata/',
      '/privati/pagamenti/pagare-e-trasferire-denaro/', '/privati/risparmi/', '/privati/investimenti/', '/privati/spese-condivise/gruppi-e-raccolte/',
      '/privati/promozioni/',
    ],
    groups: privateGroups.filter((group) => group !== initiativesGroup),
    featured: {
      label: 'Più valore per te',
      title: 'Valore per ciò che conta.',
      links: initiativesGroup.links,
    },
  },
  {
    id: 'business',
    label: 'Business',
    overview: { label: 'Tutto per il tuo business', href: '/business/panoramica/' },
    activePaths: ['/business/', '/community/'],
    groups: businessGroups,
  },
  {
    id: 'chi-siamo',
    label: 'Chi Siamo',
    activePaths: [
      '/chi-siamo/', '/banca-profilo/', '/stampa/',
      '/community/charity/', '/community/wishope/',
    ],
    groups: [
      {
        label: 'Tinaba di Banca Profilo',
        links: [{ label: 'Tinaba di Banca Profilo', href: '/chi-siamo/' }],
      },
      {
        label: 'Il nostro impegno',
        links: commitmentLinks,
      },
      { label: 'Partnership', links: partnershipLinks },
      {
        label: 'Area stampa',
        links: [{ label: 'Area stampa', href: '/stampa/' }],
      },
    ],
  },
  {
    id: 'assistenza',
    label: 'Assistenza',
    activePaths: ['/assistenza/', '/documenti/', '/accessibilita/', '/privacy/', '/cookie/'],
    groups: [
      {
        label: 'FAQ',
        links: [{ label: 'FAQ', href: '/assistenza/faq/' }],
      },
      {
        label: 'Contattaci',
        links: [{ label: 'Contattaci', href: '/assistenza/contattaci/' }],
      },
    ],
  },
];

export const footerGroups: NavigationGroup[] = [
  {
    label: 'Assistenza',
    links: [
      { label: 'FAQ', href: '/assistenza/faq/' },
      { label: 'Contattaci', href: '/assistenza/contattaci/' },
      { label: 'Manuale d’uso', href: siteConfig.destinations.userManual, external: true },
      { label: 'Accessibilità', href: '/accessibilita/' },
      { label: 'Reclami e disconoscimenti', href: '/documenti/reclami/' },
    ],
  },
  {
    label: 'Sicurezza',
    links: [{ label: 'Sicurezza', href: '/assistenza/sicurezza/' }],
  },
  {
    label: 'Trasparenza',
    links: [
      { label: 'Trasparenza', href: '/documenti/#trasparenza' },
      { label: 'Documenti legali', href: '/documenti/' },
      { label: 'Promozioni e regolamenti', href: siteConfig.destinations.promotionRegulations, external: true },
      { label: 'PSD2', href: siteConfig.destinations.psd2, external: true },
      { label: 'Whistleblowing', href: siteConfig.destinations.whistleblowing, external: true },
    ],
  },
  {
    label: 'Privacy e cookie',
    links: [
      { label: 'Informativa Privacy', href: '/documents/Privacy-policy-Banca-Profilo-luglio-2026.pdf' },
      { label: 'Informativa Privacy Sito', href: '/documents/Privacy-policy_V0926.pdf' },
      { label: 'Informativa sui Cookie', href: '/cookie/' },
    ],
  },
];

export const navigationPages = [
  {
    slug: 'privati',
    title: 'Tutto per i privati',
    parent: { label: 'Home', href: '/' },
    groups: privateGroups,
  },
  {
    slug: 'business/panoramica',
    title: 'Tutto per il tuo business',
    parent: { label: 'Home', href: '/' },
    groups: businessGroups,
  },
  {
    slug: 'chi-siamo/impegno',
    title: 'Il nostro impegno',
    parent: { label: 'Chi Siamo', href: '/chi-siamo/' },
    groups: [{ label: 'Il nostro impegno', links: commitmentLinks }],
  },
  {
    slug: 'chi-siamo/partnership',
    title: 'Partnership',
    parent: { label: 'Chi Siamo', href: '/chi-siamo/' },
    groups: [
      { label: 'Partnership', links: partnershipLinks },
      {
        label: 'Approfondimenti',
        links: [
          { label: 'Alipay+', href: '/privati/pagamenti/alipay-plus/' },
          { label: 'American Express', href: '/privati/american-express/' },
          { label: 'Corso ICE SDA Bocconi', href: siteConfig.destinations.course, external: true },
        ],
      },
    ],
  },
  {
    slug: 'chi-siamo/partnership/partner-tecnologici',
    title: 'Partner tecnologici',
    parent: { label: 'Partnership', href: '/chi-siamo/partnership/' },
    groups: [],
  },
  {
    slug: 'chi-siamo/partnership/partner-commerciali-e-di-servizio',
    title: 'Partner commerciali e di servizio',
    parent: { label: 'Partnership', href: '/chi-siamo/partnership/' },
    groups: [],
  },
  {
    slug: 'privati/vantaggi',
    title: 'Altri vantaggi',
    parent: { label: 'Tutto per i privati', href: '/privati/' },
    groups: [
      {
        label: 'Altri vantaggi',
        links: [
          { label: 'Premium', href: '/privati/profili/premium/' },
          { label: 'Viaggi', href: '/privati/pagamenti/pagare-e-trasferire-denaro/' },
          { label: 'Ambassador', href: '/community/ambassador/' },
        ],
      },
    ],
  },
] satisfies {
  slug: string;
  title: string;
  parent: NavigationLink;
  groups: NavigationGroup[];
}[];
