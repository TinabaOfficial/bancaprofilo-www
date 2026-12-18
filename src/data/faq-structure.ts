/** PPTX Aiuto-FAQ: gerarchia dalle slide 3, 5 e 7. Nessuna risposta in questa fase. */
export interface FaqGroup {
  id: string;
  title: string;
  topics: string[];
  slots: number;
  provisional?: boolean;
}
export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  groups: FaqGroup[];
}
const pending = (id: string): FaqGroup[] => [{
  id: `${id}-domande`, title: 'Anteprima delle domande', topics: [],
  slots: 3, provisional: true,
}];
const privateCategories: FaqCategory[] = [
  {
    id: 'aprire-un-conto', title: 'Aprire un conto',
    description: 'Registrazione, documenti e conto minorenni', icon: 'condivisione',
    groups: [
      { id: 'come-aprire-un-conto', title: 'Come aprire un conto', topics: ['Come registrarsi', 'Documenti necessari', 'Costi e commissioni'], slots: 9 },
      { id: 'informazioni-sul-conto', title: 'Informazioni sul conto', topics: ['Chi siamo', 'Funzionalità del conto', 'Caratteristiche della carta'], slots: 3 },
      { id: 'conto-minorenni', title: 'Conto minorenni', topics: ['Caratteristiche del conto', 'Parental control', 'Costi e commissioni'], slots: 3 },
    ],
  },
  {
    id: 'conto-e-carte', title: 'Conto e carte', description: 'Gestione del conto, carta, limiti e chiusura',
    icon: 'conto-carta', groups: pending('conto-e-carte'),
  },
  {
    id: 'pagamenti-e-trasferimenti', title: 'Pagamenti e trasferimenti', description: 'Bonifici, ricariche, pagamenti e addebiti',
    icon: 'trasferimenti', groups: pending('pagamenti-e-trasferimenti'),
  },
  {
    id: 'risparmio-e-investimenti', title: 'Risparmio e investimenti',
    description: 'Conto Deposito, RoboAdvisor, Titoli, Cripto', icon: 'risparmi',
    groups: [
      { id: 'conto-deposito', title: 'Conto Deposito', topics: ['Come funziona', 'Costi, tassi e condizioni', 'Tutela', 'Documenti'], slots: 3 },
      { id: 'roboadvisor', title: 'RoboAdvisor', topics: ['Come funziona', 'Profilo', 'Costi', 'Rischi', 'Disinvestimento'], slots: 3 },
      { id: 'conto-titoli', title: 'Conto Titoli', topics: ['Attivazione', 'Ordini', 'Costi', 'Titoli', 'Documenti'], slots: 3 },
      { id: 'criptovalute', title: 'Criptovalute', topics: ['Acquisto e vendita', 'Costi', 'Rischi', 'Sicurezza'], slots: 3 },
      { id: 'salvadanai', title: 'Salvadanai', topics: ['Creazione', 'Versamenti', 'Gestione'], slots: 3 },
    ],
  },
  {
    id: 'promozioni-e-vantaggi', title: 'Promozioni e vantaggi', description: 'Promozioni e iniziative dedicate',
    icon: 'promozioni', groups: pending('promozioni-e-vantaggi'),
  },
  {
    id: 'membership-premium', title: 'Membership Premium', description: 'Attivazione, costi, vantaggi e assistenza',
    icon: 'sconti', groups: pending('membership-premium'),
  },
  {
    id: 'accesso-e-sicurezza', title: 'Accesso e sicurezza', description: 'Accesso App, credenziali, frodi e tutela',
    icon: 'controllo', groups: pending('accesso-e-sicurezza'),
  },
  {
    id: 'documenti-e-trasparenza', title: 'Documenti e trasparenza', description: 'Fogli informativi, contratti, estratti conto e ISEE',
    icon: 'banca', groups: pending('documenti-e-trasparenza'),
  },
];

// Categorie Business del centro assistenza ufficiale /aiuto, senza risposte.
const businessCategories: FaqCategory[] = [
  { id: 'business-app-conto-incassi', title: 'App, conto e incassi', description: 'App Tinaba, conto e incassi', icon: 'conto-carta', groups: pending('business-app-conto-incassi') },
  { id: 'business-costi-commissioni', title: 'Costi e commissioni', description: 'Costi e commissioni Business', icon: 'sconti', groups: pending('business-costi-commissioni') },
  { id: 'business-funzionalita', title: 'Funzionalità', description: 'Servizi e funzionalità Business', icon: 'trasferimenti', groups: pending('business-funzionalita') },
  { id: 'business-registrazione', title: 'Registrazione', description: 'Registrazione Business', icon: 'condivisione', groups: pending('business-registrazione') },
  { id: 'business-sicurezza', title: 'Sicurezza', description: 'Accesso e sicurezza', icon: 'controllo', groups: pending('business-sicurezza') },
];
export const faqAudiences = [
  { id: 'privati', title: 'Privati' },
  { id: 'business', title: 'Business' },
] as const;
export const faqCategories = [
  ...privateCategories.map(category => ({ ...category, audience: 'privati' as const })),
  ...businessCategories.map(category => ({ ...category, audience: 'business' as const })),
];
