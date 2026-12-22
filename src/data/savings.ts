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
    title: 'Salvadanaio e ricarica Smart | App Tinaba di Banca Profilo',
    description: 'Crea il tuo Salvadanaio nell’App Tinaba, fissa un obiettivo e risparmia in automatico con la ricarica Smart. Dai spazio ai tuoi progetti.',
    eyebrow: 'Salvadanaio',
    heading: 'Dai forma ai tuoi desideri.',
    accent: 'un po’ alla volta.',
    intro: 'Crea il tuo Salvadanaio nell’App Tinaba e fissa la somma da raggiungere. Con la ricarica Smart metti da parte in automatico: tu scegli solo l’importo e la frequenza della ricarica.',
    image: '/assets/savings/salvadanaio/salvadanaio-uomo-con-smartphone.webp',
    alt: 'Un uomo seduto sul divano guarda lo smartphone',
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
    category: 'Per partire',
    icon: '/assets/savings/salvadanaio/C1.svg',
    name: 'Operazione valigia',
    text: 'Il weekend fuori o il viaggio che sogni da tempo: dedica un Salvadanaio alla tua prossima partenza.',
  },
  {
    category: 'Per qualcosa di importante',
    icon: '/assets/savings/salvadanaio/C2.svg',
    name: 'Il tuo prossimo traguardo',
    text: 'Una casa da arredare, un progetto, un nuovo inizio: fai spazio a ciò che conta per te.',
  },
  {
    category: 'Per uno sfizio tutto tuo',
    icon: '/assets/savings/salvadanaio/C3.svg',
    name: 'Prima fila, arrivo!',
    text: 'Il concerto del tuo artista preferito o un’esperienza da ricordare: anche i piccoli desideri meritano un obiettivo.',
  },
];
