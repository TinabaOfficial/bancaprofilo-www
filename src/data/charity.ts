import { siteConfig } from '../config/site';

export const charityCampaigns = [
  {
    organization: 'Fondazione Il Fatto Quotidiano', title: 'Gaza, due anni all’inferno',
    image: 'gaza.webp', alt: 'Un bambino assistito da un operatore sanitario',
    href: siteConfig.destinations.charityGaza, closed: true,
  },
  {
    organization: 'Fondazione Roberta Mucera', title: 'Un gesto che diventa cura',
    image: 'mucera.webp', alt: 'Un gruppo di donne unisce le mani in un gesto di partecipazione',
    href: siteConfig.destinations.charityMucera, closed: false,
  },
  {
    organization: 'Fondazione Il Fatto Quotidiano', title: 'Un mezzo in più, per essere ovunque ci sia bisogno',
    image: 'fatto-city-angels.webp', alt: 'Un volontario dei City Angels davanti al furgone donato dalla Fondazione Il Fatto Quotidiano',
    href: siteConfig.destinations.charityFattoCityAngels, closed: true,
  },
  {
    organization: 'Portofranco Milano', title: '25 anni di aiuto allo studio',
    image: 'portofranco.webp', alt: 'Studenti e volontari riuniti intorno a un tavolo di studio',
    href: siteConfig.destinations.charityPortofranco, closed: true,
  },
  {
    organization: 'City Angels Milano', title: 'Vicini a chi ha bisogno',
    image: 'city-angels.webp', alt: 'Volontari dei City Angels offrono assistenza a una persona in strada',
    href: siteConfig.destinations.charityCityAngels, closed: false,
  },
  {
    organization: 'Fondazione Il Fatto Quotidiano', title: 'Kore de Alcatraz: un futuro di speranza e accoglienza',
    image: 'kore.webp', alt: 'Le donne ritratte nella presentazione del progetto Kore de Alcatraz',
    href: siteConfig.destinations.charityKore, closed: true,
  },
  {
    organization: 'Pane Quotidiano', title: 'Un giorno per un barile',
    image: 'pane-quotidiano.webp', alt: 'Aldo, Giovanni e Giacomo nella presentazione dell’iniziativa per Pane Quotidiano',
    href: siteConfig.destinations.charityPane, closed: true,
  },
  {
    organization: '1 Caffè Onlus', title: 'Un caffè per le piccole onlus italiane',
    image: 'un-caffe.webp', alt: 'Una persona consulta sul tablet il progetto di 1 Caffè Onlus',
    href: siteConfig.destinations.charityCaffe, closed: true,
  },
];
