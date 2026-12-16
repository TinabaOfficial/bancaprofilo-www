import { siteConfig } from '../config/site';

export const homeSeo = {
  title: 'Tinaba di Banca Profilo | Privati, Business e servizi digitali',
  description: 'Il Conto per ciò che conta. Scopri Tinaba di Banca Profilo: soluzioni per privati e business, la nostra identità, le news e l’assistenza.',
};
export const homeLastModified = '2026-12-11';

/** Testi della Home ufficiale, conservati integralmente su richiesta. */
export const homeTrust = {
  pillars: [
    { title: 'Banca italiana', text: 'I servizi digitali di Banca Profilo', icon: 'banca' },
    { title: 'Esperienza digitale', text: 'Un’App semplice completa per il tuo denaro', icon: 'pagamenti' },
    { title: 'Sicurezza', text: 'Soluzioni affidabili, regolamentate e sempre sotto controllo', icon: 'controllo' },
  ],
  title: 'La tecnologia evolve. La fiducia resta.',
  text: 'Sin dal 2015 costruiamo un nuovo modo di fare banca che unisce semplicità digitale, innovazione e responsabilità. Con Tinaba di Banca Profilo hai a disposizione soluzioni per gestire, risparmiare e investire, con l’esperienza e le competenze di una banca italiana.',
  link: 'La tua sicurezza, le nostre risposte',
};

export const profiles = [
  {
    label: 'Il profilo base', title: 'Start',
    text: 'Conto e carta per gestire il tuo denaro nella tua App Tinaba.',
    image: '/assets/home/hero-persone-brooke-cagle.jpg',
    alt: 'Due amiche al tavolo di un caffè guardano insieme uno smartphone',
    href: '/privati/profili/start/', link: 'Scopri il profilo Start', featured: false,
  },
  {
    label: 'Più servizi, più vantaggi', title: 'Premium',
    text: 'Servizi riservati e vantaggi dedicati per le tue operazioni in App, oltre alle funzioni del profilo base.',
    image: '/assets/home/premium-servizi-riservati.jpg',
    alt: 'Una donna in abiti chiari consulta lo smartphone in un ambiente luminoso e raccolto',
    href: '/privati/profili/premium/', link: 'Scopri il profilo Premium', featured: true,
  },
  {
    label: 'Per i più giovani', title: 'Minorenni',
    text: 'Conto e carta dedicati e il supporto di un genitore.',
    image: '/assets/home/profilo-start.jpg',
    alt: 'Un gruppo di amici seduti insieme sul lungomare',
    href: '/privati/profili/minorenni/', link: 'Scopri il profilo Minorenni', featured: false,
  },
];

/** Mix promozionale, innovazione e servizio dalla Home ufficiale, senza importi non approvati. */
export const homeNews = [
  {
    category: 'WISHOPe',
    title: 'A Natale regala ciò che serve davvero',
    text: 'Su WISHOPe puoi acquistare box con alimenti, prodotti per l’infanzia, kit scuola o indumenti caldi. I volontari delle associazioni le porteranno a destinazione, insieme ai tuoi auguri.',
    image: '/assets/home/wishope-natale-2026.png',
    alt: 'Un piccolo pacco regalo con il simbolo WISHOPe passa tra due mani',
    visual: 'banner', href: '/chi-siamo/wishope/#natale-2026', link: 'Scopri WISHOPe',
  },
  {
    category: 'Conto Deposito',
    title: 'Fino al 4% di interessi',
    text: '4% annuo lordo a 12 mesi con Premium e accredito dello stipendio. Oppure 3% annuo lordo a 3 mesi. Scopri il Conto Deposito di Banca Profilo.',
    image: '/assets/home/deposito-novembre.png',
    alt: 'Promozione Conto Deposito: fino al 4% a 12 mesi e 3% a 3 mesi; requisiti nel testo della scheda',
    visual: 'rates', href: '/privati/risparmi/conto-deposito/', link: 'Scopri il Conto Deposito',
    note: 'Minimo 1.000 €. Vincoli entro il 9 dicembre 2026, salvo esaurimento del plafond. Il 4% richiede Premium e gli accrediti di stipendio previsti. Imposta di bollo a carico del cliente.',
    documentHref: siteConfig.destinations.depositoNovembre,
  },
  {
    category: 'Innovazione',
    title: 'Il RoboAdvisor incontra l’AI di Sphere.',
    text: 'Banca Profilo ha integrato Sphere, la piattaforma AI di MDOTM per l’Investment Management, nel processo di investimento del RoboAdvisor.',
    image: '/assets/editorial/app-roboadvisor.png',
    alt: 'Schermata dimostrativa del RoboAdvisor nell’App Tinaba con il report Sphere',
    visual: 'app', href: '/privati/investimenti/roboadvisor/', link: 'Scopri il RoboAdvisor',
  },

];
