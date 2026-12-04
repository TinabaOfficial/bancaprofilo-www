/** Fonti e matrice editoriale: docs/risparmi-v1-20261203.md. */
export const savingsPaths = {
  overview: '/privati/risparmi/',
  deposit: '/privati/risparmi/conto-deposito/',
  goals: '/privati/risparmi/salvadanaio/',
};

export const savingsPages = {
  overview: {
    title: 'Soluzioni di risparmio | Tinaba di Banca Profilo',
    description: 'Confronta Salvadanaio e Conto Deposito di Banca Profilo: obiettivi, modalità di risparmio e condizioni, con accesso dall’App Tinaba.',
    eyebrow: 'Soluzioni di risparmio',
    heading: 'I tuoi progetti.',
    accent: 'Il risparmio per realizzarli.',
    intro: 'Metti da parte un po’ alla volta con il Salvadanaio oppure scegli il Conto Deposito di Banca Profilo, a partire da 1.000 €. Nell’App Tinaba trovi soluzioni per obiettivi vicini e progetti più lontani.',
    image: '/assets/home/profilo-premium-viaggio.jpg',
    alt: 'Una coppia con una valigia passeggia insieme durante un viaggio',
    jump: '#soluzioni',
    jumpLabel: 'Confronta le soluzioni',
  },
  deposit: {
    title: 'Conto Deposito: tassi e simulatore | Tinaba di Banca Profilo',
    description: 'Confronta i tassi del Conto Deposito e simula gli interessi: da 1.000 €, durate da 3 mesi e nessun costo di apertura e gestione. Scopri i requisiti.',
    eyebrow: 'Conto Deposito di Banca Profilo',
    heading: 'Scegli una durata.',
    accent: 'Dai valore ai tuoi risparmi.',
    intro: 'Con il Conto Deposito vincoli una somma per un periodo definito, a un tasso stabilito alla sottoscrizione. Confronta le durate e le condizioni prima di scegliere, direttamente nell’App Tinaba.',
    image: '/assets/home/profilo-premium-tempo-libero.jpg',
    alt: 'Due persone si prendono una pausa insieme all’aperto',
    jump: '#tassi',
    jumpLabel: 'Consulta tassi e condizioni',
  },
  goals: {
    title: 'Salvadanaio e ricarica Smart | Tinaba di Banca Profilo',
    description: 'Crea il tuo Salvadanaio nell’App Tinaba, fissa un obiettivo e risparmia in automatico con la ricarica Smart. Dai spazio ai tuoi progetti.',
    eyebrow: 'Salvadanaio',
    heading: 'Un obiettivo in mente?',
    accent: 'Inizia a risparmiare.',
    intro: 'Crea il tuo Salvadanaio nell’App Tinaba e fissa la somma da raggiungere. Con la ricarica Smart metti da parte in automatico: scegli l’importo e la frequenza della ricarica.',
    image: '/assets/home/profilo-start.jpg',
    alt: 'Un gruppo di amici guarda il panorama durante un viaggio',
    jump: '#come-funziona',
    jumpLabel: 'Scopri la ricarica Smart',
  },
} as const;

export const savingsChoices = [
  {
    name: 'Salvadanaio', icon: 'risparmi',
    need: 'Per costruire i tuoi risparmi',
    text: 'Un viaggio, un corso, una spesa importante: tieni separati i risparmi per ogni progetto e scegli come accantonarli, anche in automatico.',
    facts: [
      [
        'Un obiettivo tutto tuo',
        'Scegli un nome, una copertina e una somma da raggiungere per ogni progetto che ti sta a cuore.',
      ],
      [
        'Ricarica Smart',
        'Scegli importo e frequenza della ricarica programmata: a ogni scadenza, la somma viene accantonata dal Wallet.',
      ],
      [
        'Creazione gratuita',
        'Apri il tuo Salvadanaio gratuitamente. Se preferisci, puoi alimentarlo con ricariche manuali quando vuoi.',
      ],
    ],
    href: savingsPaths.goals, action: 'Esplora il Salvadanaio',
  },
  {
    name: 'Conto Deposito', icon: 'banca',
    need: 'Per valorizzare i tuoi risparmi',
    text: 'Parti da 1.000 € e scegli la durata del vincolo. Con il Conto Deposito puoi dare valore ai tuoi risparmi anche per un progetto a breve termine.',
    facts: [
      [
        'A partire da 1.000 €',
        'Puoi iniziare con una somma contenuta, senza costi di apertura e gestione del Conto Deposito.',
      ],
      [
        'Da 3 a 24 mesi',
        'Scegli tra 3, 6, 12, 18 o 24 mesi: trovi durate diverse anche per i tuoi progetti a breve termine.',
      ],
      [
        'Fino al 4% annuo lordo',
        'Con Premium, vincolo a 12 mesi e accredito dello stipendio. Trovi qui sotto i requisiti dell’offerta.',
      ],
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
    name: 'Operazione valigia',
    text: 'Il weekend fuori o il viaggio che sogni da tempo: dedica un Salvadanaio alla tua prossima partenza.',
  },
  {
    category: 'Per qualcosa di importante',
    name: 'Una cosa grande',
    text: 'Un corso, una casa da arredare, un progetto che rimandi: inizia a fare spazio a ciò che conta per te.',
  },
  {
    category: 'Per uno sfizio tutto tuo',
    name: 'Prima fila, arrivo!',
    text: 'Il concerto del tuo artista preferito o un’esperienza da ricordare: anche i piccoli desideri meritano un obiettivo.',
  },
];
