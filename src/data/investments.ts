import roboB1 from '../assets/media/investments/roboadvisor/B1.svg';
import roboB2 from '../assets/media/investments/roboadvisor/B2.svg';
import roboB3 from '../assets/media/investments/roboadvisor/B3.svg';
import roboB4 from '../assets/media/investments/roboadvisor/B4.svg';
import roboB5 from '../assets/media/investments/roboadvisor/B5.svg';
import roboB6 from '../assets/media/investments/roboadvisor/B6.svg';
import { productsPages } from './editorial/products';
import { siteConfig } from '../config/site';

export const investmentPaths = {
  overview: '/privati/investimenti/',
  roboadvisor: '/privati/investimenti/roboadvisor/',
  titles: '/privati/investimenti/conto-titoli/',
  crypto: '/privati/investimenti/cripto/',
};

// Testi del progetto conservati; fonti e integrazioni nella scheda interna del gruppo.
function approved(slug: string) {
  const page = productsPages.find(page => page.slug === slug);
  if (!page) throw new Error(`Contenuto investimenti assente: ${slug}`);
  return page;
}
export const robo = approved('investimenti/roboadvisor');
export const titles = approved('investimenti/conto-titoli');
export const crypto = approved('investimenti/cripto');

export const roboHero = {
  image: '/assets/investments/roboadvisor/roboadvisor-uomo-con-smartphone.webp',
  alt: 'Un uomo con gli occhiali consulta lo smartphone seduto in poltrona',
};

export const investmentPages = {
  roboadvisor: {
    name: 'RoboAdvisor', path: investmentPaths.roboadvisor,
    title: 'RoboAdvisor: gestione in ETF | Tinaba di Banca Profilo',
    description: 'Scopri il RoboAdvisor di Banca Profilo: portafogli in ETF, PAC e supporto della tecnologia Sphere. Consulta funzionamento, costi e rischi.',
    heading: 'Tecnologia e competenza,', accent: 'insieme.',
    intro: 'Il RoboAdvisor porta nell’App Tinaba portafogli dinamici, gestione digitale e un percorso graduale per investire.',
    image: '/assets/editorial/app-roboadvisor.png',
    alt: 'Schermata ufficiale del RoboAdvisor nell’App Tinaba, con portafoglio e report Sphere',
    faq: siteConfig.destinations.roboadvisorFaq,
    risk: 'Il capitale investito può diminuire. I rendimenti non sono garantiti, anche con una gestione professionale e il supporto dell’AI.',
  },
  titles: {
    name: 'Conto Titoli', path: investmentPaths.titles,
    title: 'Conto Titoli: investi in autonomia | Tinaba di Banca Profilo',
    description: 'Investi in autonomia con il Conto Titoli di Banca Profilo nell’App Tinaba. Scopri selezione degli strumenti, attivazione, commissioni e rischi.',
    heading: 'I tuoi investimenti.', accent: 'Le tue scelte.',
    intro: 'Il Conto Titoli è la soluzione per chi desidera investire con autonomia e semplicità, supportato dalla competenza di un team di specialisti.',
    image: '/assets/investments/conto-titoli-mercati.png',
    alt: 'Schermate ufficiali del Conto Titoli nell’App Tinaba, con portafoglio e sezione Mercati',
    faq: siteConfig.destinations.titlesFaq,
    risk: 'Gli strumenti finanziari possono perdere valore. La selezione di Banca Profilo e il filtro per profilo di rischio non garantiscono il capitale o il rendimento.',
  },
  crypto: {
    name: 'Cripto', path: investmentPaths.crypto,
    title: 'Cripto con CheckSig nell’App Tinaba | Tinaba di Banca Profilo',
    description: 'Acquista, vendi e custodisci cripto tramite CheckSig nell’App Tinaba. Scopri acquisti ricorrenti, alert, commissioni, limiti e rischi.',
    heading: 'Acquista, vendi', accent: 'e custodisci cripto.',
    intro: 'Compra e vendi criptovalute con CheckSig direttamente dall’App Tinaba in modo semplice e sicuro.',
    image: '/assets/editorial/app-crypto.png',
    alt: 'Schermata ufficiale della sezione Cripto nell’App Tinaba con le criptovalute disponibili',
    faq: siteConfig.destinations.cryptoFaq,
    risk: 'Le cripto-attività sono ad alto rischio: il loro valore può variare rapidamente e puoi perdere anche tutto il capitale. Non sono depositi bancari.',
  },
} as const;
export type InvestmentKind = keyof typeof investmentPages;

export const roboFees = [
  ['Fino a 19.999 €', '1,00%'],
  ['Da 20.000 € a 199.999 €', '0,70%'],
  ['Da 200.000 € a 999.999 €', '0,50%'],
  ['Oltre 1.000.000 €', '0,40%'],
];
export const roboOtherCosts = [
  ['Negoziazione e performance', 'Non previste'],
  ['Sottoscrizione e rimborso', 'Gratuiti'],
  ['Cambio profilo', 'Primi 5 cambi all’anno gratuiti; 10 € per ciascun cambio successivo'],
  ['Commissione media degli ETF utilizzati', '0,25%'],
];
export const roboCostGroups = [
  {
    title: 'Gestione e strumenti',
    rows: [
      ...roboFees.map(([label, value]) => [`Gestione annua — ${label.toLowerCase()}`, value]),
      ['Gestione in modalità Parking', '0 €'],
      ['Commissione media degli ETF utilizzati', '0,25%'],
    ],
  },
  {
    title: 'Attivazione e operazioni',
    rows: [
      ['Apertura e chiusura del servizio', '0 €'],
      ['Commissioni di negoziazione', 'Non previste'],
      ['Commissioni di performance', 'Non previste'],
      ['Sottoscrizione e rimborso', '0 €'],
      ['Cambio profilo', 'Primi 5 cambi all’anno gratuiti; 10 € per ciascun cambio successivo'],
      ['Attivazione del PAC', '0 €'],
    ],
  },
];
export const titlesCosts = [
  ['Apertura e gestione', 'Gratuite', 'Gratuite'],
  ['Commissione di negoziazione', '0,20%', '0,17%'],
  ['Minimo per operazione', '9,90 €', '5,90 €'],
  ['Massimo per operazione', '24,99 €', '14,99 €'],
];
export const cryptoCosts = [
  ['Attivazione del servizio', '0 €', '0 €'],
  ['Mantenimento delle criptovalute', '0 €', '0 €'],
  ['Commissione di acquisto e vendita (IVA inclusa)', '2,49%', '1,99%'],
  ['Minimo ordinario per singola operazione', '25 €', '25 €'],
  ['Massimo per singola operazione', '5.000 €', '5.000 €'],
  ['Importo massimo giornaliero', '10.000 €', '10.000 €'],
  ['Acquisti netti massimi nell’anno solare', '50.000 €', '50.000 €'],
  ['Report Fiscale Evoluto 2025', '29,99 €', '19,99 €'],
];
export const themes = [
  ['Geografia', 'Investimenti globali suddivisi per aree geografiche come Italia, Europa, Asia, Americhe e Mondo', '/assets/investments/tema-geografia.png'],
  ['Salute', 'Investimenti nel settore sanitario, inclusi biotecnologie, farmaceutica e dispositivi medici innovativi', '/assets/investments/tema-salute.png'],
  ['Infrastrutture', 'Investimenti in trasporti, energia, comunicazioni e progetti pubblici a livello globale', '/assets/investments/tema-infrastrutture.png'],
  ['ESG', 'Investimenti sostenibili basati su criteri ambientali, sociali e di governance (ESG)', '/assets/investments/tema-esg.png'],
  ['Tecnologia', 'Investimenti in innovazione tecnologica tra cui intelligenza artificiale, robotica, semiconduttori, biotecnologie e fintech', '/assets/investments/tema-tecnologia.png'],
  ['Difesa', 'Investimenti in sicurezza nazionale, cybersecurity e tecnologie militari avanzate', '/assets/investments/tema-difesa.png'],
  ['Banche', 'Investimenti focalizzati sul settore bancario', '/assets/investments/tema-banche.png'],
  ['Altro', 'Investimenti nelle categorie non individuate negli altri tematici, categoria residuale', '/assets/investments/tema-altro.png'],
];
export const titlesBenefits = [
  { icon: 'investimenti', title: 'Libertà di scelta', text: 'Scegli e acquista in autonomia tra gli strumenti selezionati dal team Wealth Management di Banca Profilo, direttamente dall’App Tinaba.' },
  { icon: 'banca', title: 'Selezione accurata degli ISIN', text: 'Accedi a una selezione di ETF, organizzati per temi e classi di attività. Gli strumenti disponibili cambiano nel tempo seguendo lo scenario economico e i trend di mercato.' },
  { icon: 'pagamenti', title: 'Semplicità e praticità', text: 'Dall’apertura del Conto Titoli agli acquisti, fai tutto nell’App Tinaba. Banca Profilo agisce anche come sostituto d’imposta.' },
  { icon: 'conto-carta', title: 'Trasparenza', text: 'Consulta in App costi, performance e caratteristiche dei titoli, per conoscere gli strumenti prima di investire.' },
];
export const coins = ['Bitcoin', 'Bitcoin Cash', 'Ethereum', 'Litecoin', 'Polygon (MATIC)', 'Ripple', 'Zcash', 'Solana', 'Cardano'];
export const roboFeatures = [
  { icon: roboB1, title: 'Parti da 2.000 €', text: 'Accedi al servizio con un investimento iniziale minimo di 2.000 €.' },
  { icon: roboB2, title: 'Scegli e cambia profilo', text: 'Scegli tra 8 portafogli in ETF con diversi livelli di rischio e modifica il profilo dall’App Tinaba.' },
  { icon: roboB3, title: 'Modifica l’importo', text: 'Aumenta o riduci la somma investita direttamente dall’App Tinaba.' },
  { icon: roboB4, title: 'Aggiungi un PAC', text: 'Imposta versamenti mensili automatici da 50 € e puoi modificare l’importo del piano.' },
  { icon: roboB5, title: 'Metti in pausa', text: 'Metti in pausa il tuo investimento e riattivalo quando vuoi.' },
  { icon: roboB6, title: 'Segui il tuo portafoglio', text: 'Controlla l’andamento del tuo portafoglio e consulta i report mensili disponibili in App.' },
];
