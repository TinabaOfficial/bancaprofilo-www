/** Fonti e matrice editoriale: docs/risparmi-v1-20261203.md. */
export const savingsPaths = {
  overview: '/privati/risparmi/',
  deposit: '/privati/risparmi/conto-deposito/',
  goals: '/privati/risparmi/salvadanaio/',
};

export const savingsPages = {
  overview: {
    title: 'Soluzioni di risparmio | Tinaba di Banca Profilo',
    description: 'Organizza i tuoi risparmi con il Salvadanaio o ottieni interessi con il Conto Deposito. Scopri le soluzioni con il conto di Banca Profilo e l’App Tinaba.',
    eyebrow: 'Soluzioni di risparmio',
    heading: 'Dai valore',
    accent: 'ai tuoi risparmi.',
    intro: 'Che tu voglia mettere da parte denaro per il futuro o ottenere un rendimento sui risparmi che hai già, scopri le soluzioni disponibili con il conto di Banca Profilo e l’App Tinaba.',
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
    need: 'Uno strumento per accantonare',
    text: 'Organizza le somme per spese, imprevisti e obiettivi personali. Con le ricariche manuali o automatiche decidi quanto mettere da parte e puoi usare gli importi quando ti servono.',
    facts: [
      'Creazione gratuita',
      'Ricariche manuali o automatiche',
      'Un obiettivo per ogni Salvadanaio',
    ],
    href: savingsPaths.goals, action: 'Esplora il Salvadanaio',
  },
  {
    name: 'Conto Deposito', icon: '/assets/savings/overview/B1.svg',
    need: 'Un prodotto di risparmio con interessi',
    text: 'Con il Conto Deposito di Banca Profilo vincoli una somma già disponibile per la durata che scegli e ottieni gli interessi al tasso previsto alla sottoscrizione.',
    facts: [
      'A partire da 1.000 €',
      'Durate da 3 a 24 mesi',
      'Apertura e gestione senza costi',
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
