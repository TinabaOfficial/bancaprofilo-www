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
  title: string;
  links: NavigationLink[];
}

export const initiativesGroup: NavigationGroup = {
  label: 'Più valore per te',
  links: [
    { label: 'Valore per te', href: '/privati/promozioni/' },
    { label: 'Valore Scuola', href: '/privati/promozioni/valore-scuola/' },
    { label: 'Valore Mese', href: '/privati/promozioni/valore-mese/' },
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
    links: [{ label: 'Business', href: '/business/conto-business/' }],
  },
  {
    label: 'Servizi per Community',
    links: [{ label: 'Servizi per Community', href: '/business/community/' }],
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
      title: 'Valore per ciò che conta',
      links: initiativesGroup.links,
    },
  },
  {
    id: 'business',
    label: 'Business',
    overview: { label: 'Tutto per il tuo business', href: '/business/' },
    activePaths: ['/business/'],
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
    activePaths: ['/assistenza/', '/documenti/', '/accessibilita/', '/privacy/', '/cookie/', '/sicurezza/', '/trasparenza/', '/documenti-legali/', '/promozioni-e-regolamenti/', '/informativa-sulla-privacy/', '/informativa-privacy-sito/', '/informativa-sui-cookie/'],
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
      { label: 'Manuali d’uso', href: '/assistenza/manuale-d-uso/' },
      { label: 'Accessibilità', href: '/accessibilita/' },
      { label: 'Reclami e disconoscimenti', href: '/assistenza/reclami-e-disconoscimenti/' },
    ],
  },
  {
    label: 'Sicurezza',
    links: [{ label: 'Sicurezza', href: '/sicurezza/' }],
  },
  {
    label: 'Trasparenza',
    links: [
      { label: 'Trasparenza Bancaria', href: '/trasparenza/' },
      { label: 'Documenti legali', href: '/documenti-legali/' },
      { label: 'Promozioni e regolamenti', href: '/promozioni-e-regolamenti/' },
      { label: 'PSD2', href: siteConfig.destinations.psd2, external: true },
      { label: 'Whistleblowing', href: siteConfig.destinations.whistleblowing, external: true },
    ],
  },
  {
    label: 'Privacy e cookie',
    links: [
      { label: 'Informativa Privacy', href: '/informativa-sulla-privacy/' },
      { label: 'Informativa Privacy Sito', href: '/informativa-privacy-sito/' },
      { label: 'Informativa sui Cookie', href: '/informativa-sui-cookie/' },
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
] satisfies {
  slug: string;
  title: string;
  parent: NavigationLink;
  groups: NavigationGroup[];
}[];
