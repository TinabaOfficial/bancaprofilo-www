import { siteConfig } from '../config/site';

export const wishopeSlug = 'chi-siamo/wishope';
export const wishopePath = `/${wishopeSlug}/`;

const links = siteConfig.destinations;

export const christmas2026 = {
  start: '2026-11-26',
  end: '2027-01-10',
  allProjects: links.wishopeChristmasAll,
  gifts: [
    {
      title: 'Una box alimentare per una famiglia',
      partner: 'Pane Quotidiano',
      text: 'I volontari di Pane Quotidiano distribuiscono alimenti di prima necessità a persone e famiglie in difficoltà.',
      image: '/assets/community/wishope-natale-2026/pane-quotidiano.webp',
      logo: '/assets/community/wishope-natale-2026/logo-pane-quotidiano.png',
      alt: 'Una persona riceve una borsa da un volontario di Pane Quotidiano',
      href: links.wishopeChristmasPane,
      cta: 'Scegli la box alimentare',
    },
    {
      title: 'Prodotti essenziali per i più piccoli',
      partner: 'Croce Rossa Italiana – Comitato di Milano',
      text: 'I volontari di CRI4Kids portano pannolini, prodotti per l’igiene e alimenti alle famiglie con bambini piccoli.',
      image: '/assets/community/wishope-natale-2026/croce-rossa.webp',
      logo: '/assets/community/wishope-natale-2026/logo-croce-rossa.png',
      alt: 'Una volontaria della Croce Rossa si china verso una bambina',
      href: links.wishopeChristmasCri,
      cta: 'Scegli la box per l’infanzia',
    },
    {
      title: 'Un kit scuola per uno studente',
      partner: 'Portofranco',
      text: 'Il kit scuola è per chi frequenta le medie o le superiori e riceve da Portofranco un aiuto nello studio.',
      image: '/assets/community/wishope-natale-2026/portofranco.webp',
      logo: '/assets/community/wishope-natale-2026/logo-portofranco.png',
      alt: 'Ragazzi e tutor studiano insieme in un’aula di Portofranco',
      href: links.wishopeChristmasPortofranco,
      cta: 'Scegli il kit scuola',
    },
    {
      title: 'Indumenti caldi per chi non ha una casa',
      partner: 'City Angels',
      text: 'I City Angels distribuiscono indumenti invernali alle persone senza dimora, per strada e nei centri di accoglienza.',
      image: '/assets/community/wishope-natale-2026/city-angels.webp',
      logo: '/assets/community/wishope-natale-2026/logo-city-angels.png',
      alt: 'Una persona con una giacca invernale stringe le mani per scaldarsi',
      href: links.wishopeChristmasCityAngels,
      cta: 'Scegli gli indumenti caldi',
    },
  ],
};

export const wishopeSteps = [
  {
    icon: '/assets/community/wishope-racconto.svg',
    title: 'Scegli un regalo',
    text: 'Nello shop del progetto trovi i prodotti richiesti dalle associazioni. Possono acquistare sia i privati sia le aziende.',
  },
  {
    icon: '/assets/community/wishope-esperienza.svg',
    title: 'Aggiungi una dedica',
    text: 'Puoi scrivere un messaggio e scegliere la sede a cui destinare il tuo regalo.',
  },
  {
    icon: '/assets/community/wishope-ricordo.svg',
    title: 'Ricevi il tuo certificato',
    text: 'Dopo l’acquisto ricevi un’email di ringraziamento con un certificato. I volontari consegnano il regalo insieme alla dedica.',
  },
];

export const wishopeResults = [
  {
    year: 2025, end: '2026-01-07', endLabel: '7 gennaio 2026',
    gifts: '16.925 €', donors: '510', people: '677',
    href: links.wishope2025, video: links.wishopeVideo2025,
    image: '/assets/community/wishope-natale-2025.png',
    alt: 'Natale 2025 con i volontari di Croce Rossa Italiana – Comitato di Milano, City Angels, Pane Quotidiano e Portofranco. Con il supporto della Fondazione Bambino Gesù',
  },
  {
    year: 2024, end: '2025-01-09', endLabel: '9 gennaio 2025',
    gifts: '19.875 €', donors: '576', people: '795',
    href: links.wishope2024, video: links.wishopeVideo2024,
    image: '/assets/community/wishope-natale-2024.png',
    alt: 'Natale 2024 con i volontari di Croce Rossa Italiana – Comitato di Milano, City Angels, Pane Quotidiano e Portofranco',
  },
  {
    year: 2023, end: '2024-01-09', endLabel: '9 gennaio 2024',
    gifts: '46.825 €', donors: '1.429', people: '1.873',
    href: links.wishope2023, video: links.wishopeVideo2023,
    image: '/assets/community/wishope-natale-2023.png',
    alt: 'Natale 2023 con i volontari di Croce Rossa Italiana – Comitato di Milano, City Angels, Pane Quotidiano e Portofranco',
  },
];
