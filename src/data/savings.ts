/** Fonti e matrice editoriale: docs/risparmi-v1-20261203.md. */
export const savingsPaths = {
  overview: '/privati/risparmi/',
  deposit: '/privati/risparmi/conto-deposito/',
  goals: '/privati/risparmi/salvadanaio/',
};

export const savingsPages = {
  overview: {
    title: 'Soluzioni di risparmio | Tinaba di Banca Profilo',
    description: 'Dai spazio ai tuoi progetti con Salvadanaio e Conto Deposito di Banca Profilo. Scopri il risparmio automatico e le soluzioni per valorizzare i tuoi risparmi.',
    eyebrow: 'Soluzioni di risparmio',
    heading: 'I tuoi progetti.',
    accent: 'Il risparmio per realizzarli.',
    intro: 'Dal prossimo viaggio a un progetto importante: trova il tuo modo di risparmiare, un po’ alla volta o partendo da una somma già disponibile.',
    image: '/assets/savings/overview/a1-coppia-sul-divano.webp',
    alt: 'Una coppia guarda insieme lo schermo dello smartphone sul divano',
    jump: '#soluzioni',
    jumpLabel: 'Scopri le soluzioni',
  },
  deposit: {
    title: 'Conto Deposito: tassi e simulatore | Tinaba di Banca Profilo',
    description: 'Confronta i tassi del Conto Deposito e simula gli interessi: da 1.000 €, durate da 3 mesi e nessun costo di apertura e gestione. Scopri i requisiti.',
    eyebrow: 'Conto Deposito di Banca Profilo',
    heading: 'Scegli una durata.',
    accent: 'Dai valore ai tuoi risparmi.',
    intro: 'Con il Conto Deposito vincoli una somma per un periodo definito, a un tasso stabilito alla sottoscrizione. Confronta le durate e le condizioni prima di scegliere, direttamente nell’App Tinaba.',
    image: '/assets/savings/conto-deposito/conto-deposito-donna-con-smartphone.webp',
    alt: 'Una donna in maglione arancione guarda lo smartphone al tavolo vicino alla finestra',
    jump: '#tassi',
    jumpLabel: 'Consulta tassi e condizioni',
  },
  goals: {
    title: 'Salvadanaio e ricarica Smart | Tinaba di Banca Profilo',
    description: 'Crea gratuitamente i tuoi Salvadanai, organizza i risparmi per obiettivi e programma gli accantonamenti con la ricarica Smart nell’App Tinaba.',
    eyebrow: 'Salvadanaio',
    heading: 'Organizza i tuoi risparmi.',
    accent: 'Anche in automatico.',
    intro: 'Crea gratuitamente i tuoi Salvadanai nell’App Tinaba e dedica a ciascuno una somma da raggiungere. Con la ricarica Smart scegli quanto accantonare e ogni quanto: le ricariche successive sono automatiche.',
    image: '/assets/savings/salvadanaio/salvadanaio-uomo-con-smartphone.webp',
    alt: 'Un uomo seduto sul divano organizza i propri risparmi dallo smartphone',
    jump: '#come-funziona',
    jumpLabel: 'Scopri la ricarica Smart',
  },
} as const;

export const savingsChoices = [
  {
    name: 'Salvadanaio', icon: '/assets/savings/overview/B2.svg',
    need: 'Per mettere da parte un po’ alla volta',
    text: 'Dai forma ai tuoi desideri. Con la ricarica Smart scegli una ricorrenza e metti da parte in automatico, un passo alla volta.',
    facts: [
      'Un obiettivo scelto da te',
      'Ricariche automatiche o manuali',
      'I tuoi progressi sempre visibili',
    ],
    href: savingsPaths.goals, action: 'Esplora il Salvadanaio',
  },
  {
    name: 'Conto Deposito', icon: '/assets/savings/overview/B1.svg',
    need: 'Per una somma già da parte',
    text: 'Hai già una somma da parte? Scegli una durata e valorizza i tuoi risparmi con gli interessi, anche per un progetto a breve termine.',
    facts: [
      'Fino al 4% annuo lordo',
      'A partire da 1.000 €',
      'Durate da 3 a 24 mesi',
    ],
    href: savingsPaths.deposit, action: 'Esplora il Conto Deposito',
  },
];

export const goalSteps = [
  { title: 'Dai un nome al progetto', text: 'Crea un Salvadanaio e scegli nome, copertina e somma da raggiungere.' },
  { title: 'Scegli come alimentarlo', text: 'Metti da parte manualmente oppure imposta importo e ricorrenza con la ricarica Smart.' },
  { title: 'Segui il tuo obiettivo', text: 'Controlla quanto hai accantonato e segui i progressi di ciascun progetto.' },
];

export const goalExamples = [
  {
    category: 'Spese da programmare',
    icon: 'casa',
    name: 'Le spese di casa',
    text: 'Un elettrodomestico da sostituire o una stanza da arredare: prepara le somme per le spese che hai in programma.',
  },
  {
    category: 'Progetti personali',
    icon: 'stipendio',
    name: 'La tua formazione',
    text: 'Un corso, un master o una nuova competenza: organizza un po’ alla volta le risorse da dedicare alla tua crescita.',
  },
  {
    category: 'Esigenze future',
    icon: 'controllo',
    name: 'Gli imprevisti',
    text: 'Una riparazione o una spesa inattesa: tieni separate dalle uscite quotidiane le somme che scegli di accantonare.',
  },
];
