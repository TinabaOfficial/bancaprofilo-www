import { siteConfig } from '../config/site';

export interface AboutPartner {
  name: string;
  description: string;
  logo: { src?: string; viewBox?: string; dark?: boolean };
  href?: string;
  label?: string;
}
export const partnerCategories: {
  id: string;
  title: string;
  intro: string;
  partners: AboutPartner[];
}[] = [
  {
    id: 'partner-tecnologici', title: 'Partner tecnologici',
    intro: 'Competenze e tecnologie che contribuiscono ai servizi di pagamento, investimento e gestione digitale.',
    partners: [
      {
        name: 'Alipay+', logo: { viewBox: '540 155 295 95' },
        description: 'Pagamenti in euro dall’App Tinaba presso gli esercenti della rete Alipay+, anche in viaggio.',
        href: '/privati/pagamenti/alipay-plus/', label: 'Scopri Alipay+',
      },
      {
        name: 'CheckSig', logo: { viewBox: '850 155 300 95' },
        description: 'Tecnologia per acquistare, vendere e custodire cripto tramite il servizio disponibile nell’App Tinaba.',
        href: '/privati/investimenti/cripto/', label: 'Scopri il servizio Cripto',
      },
      {
        name: 'MDOTM', logo: { viewBox: '225 310 295 100' },
        description: 'L’intelligenza artificiale di Sphere affianca il processo di investimento del RoboAdvisor di Banca Profilo.',
        href: '/privati/investimenti/roboadvisor/', label: 'Scopri il RoboAdvisor',
      },
      {
        name: 'Nexi', logo: { src: '/assets/partners/nexi.svg' },
        description: 'La carta prepagata Mastercard, emessa da Nexi in partnership con Banca Profilo, per i tuoi acquisti online e in negozio.',
        href: '/privati/carta-prepagata/', label: 'Scopri la carta prepagata',
      },
      {
        name: 'Onfido', logo: { viewBox: '540 310 295 100' },
        description: 'Soluzioni di verifica dell’identità per accompagnarti nei percorsi di riconoscimento digitale.',
      },
      {
        name: 'Engineering', logo: { src: '/assets/partners/engineering.png', dark: true },
        description: 'Competenze e soluzioni tecnologiche per lo sviluppo dei servizi bancari digitali.',
      },
    ],
  },
  {
    id: 'partner-commerciali-e-di-servizio', title: 'Partner commerciali e di servizio',
    intro: 'Collaborazioni che collegano la tua quotidianità a servizi, community, formazione e nuove esperienze.',
    partners: [
      {
        name: 'American Express', logo: { src: '/assets/partners/american-express.svg' },
        description: 'Una scelta di carte American Express richiedibili dall’App Tinaba, con servizi e vantaggi dedicati.',
        href: '/privati/american-express/', label: 'Scopri American Express',
      },
      {
        name: 'Switcho', logo: { viewBox: '845 295 300 125' },
        description: 'Un’analisi delle tue bollette per valutare le offerte sulle utenze e le opportunità di risparmio.',
      },
      {
        name: 'Milano 3 Basket', logo: { src: '/assets/partners/mi3b.png' },
        description: 'Sport, merchandising e servizi digitali per vivere la community del Milano 3 Basket.',
      },
      {
        name: 'Il Fatto Quotidiano', logo: { src: '/assets/partners/il-fatto.svg' },
        description: 'Servizi e iniziative digitali per la community dei lettori del Fatto Quotidiano.',
      },
      {
        name: 'ICE-SDA Bocconi', logo: { viewBox: '225 155 295 95' },
        description: 'Il corso “Finanza Digitale: Neobank e Tecnologie FinTech” per approfondire l’evoluzione dei servizi finanziari.',
        href: siteConfig.destinations.course, label: 'Scopri il corso',
      },
      {
        name: 'Università IULM', logo: { src: '/assets/partners/iulm.png' },
        description: 'Formazione e ricerca: un punto d’incontro tra università, impresa e innovazione digitale.',
      },
      {
        name: 'SiVola', logo: { src: '/assets/partners/sivola.svg', dark: true },
        description: 'Viaggi di gruppo e strumenti per condividere spese e pagamenti con i tuoi compagni di viaggio.',
      },
      {
        name: 'Websim by Intermonte', logo: { src: '/assets/partners/websim.png' },
        description: 'Competenze sui mercati finanziari nel percorso del Conto Titoli di Banca Profilo, accessibile dall’App Tinaba.',
        href: '/privati/investimenti/conto-titoli/', label: 'Scopri il Conto Titoli',
      },
    ],
  },
];
