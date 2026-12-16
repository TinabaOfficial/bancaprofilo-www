import { siteConfig } from '../config/site';

export const charityCampaigns = [
  {
    organization: 'Fondazione Il Fatto Quotidiano', title: 'Gaza, due anni all’inferno',
    image: 'gaza.png', alt: 'Un bambino assistito da un operatore sanitario',
    href: siteConfig.destinations.charityGaza, closed: true,
  },
  {
    organization: 'Fondazione Roberta Mucera', title: 'Un gesto che diventa cura',
    image: 'mucera.png', alt: 'Un gruppo di donne unisce le mani in un gesto di partecipazione',
    href: siteConfig.destinations.charityMucera, closed: false,
  },
  {
    organization: 'Fondazione Il Fatto Quotidiano', title: 'Un mezzo in più, per essere ovunque ci sia bisogno',
    image: 'fatto-city-angels.png', alt: 'Un mezzo di trasporto destinato alle attività dei City Angels',
    href: siteConfig.destinations.charityFattoCityAngels, closed: true,
  },
  {
    organization: 'Portofranco Milano', title: '25 anni di aiuto allo studio',
    image: 'portofranco.png', alt: 'Studenti e volontari riuniti intorno a un tavolo di studio',
    href: siteConfig.destinations.charityPortofranco, closed: true,
  },
  {
    organization: 'City Angels Milano', title: 'Vicini a chi ha bisogno',
    image: 'city-angels.png', alt: 'Volontari dei City Angels offrono assistenza a una persona in strada',
    href: siteConfig.destinations.charityCityAngels, closed: false,
  },
  {
    organization: 'Fondazione Il Fatto Quotidiano', title: 'Kore de Alcatraz: un futuro di speranza e accoglienza',
    image: 'kore.png', alt: 'Le donne ritratte nella presentazione del progetto Kore de Alcatraz',
    href: siteConfig.destinations.charityKore, closed: true,
  },
  {
    organization: 'Pane Quotidiano', title: 'Un giorno per un barile',
    image: 'pane-quotidiano.jpg', alt: 'Aldo, Giovanni e Giacomo nella presentazione dell’iniziativa per Pane Quotidiano',
    href: siteConfig.destinations.charityPane, closed: true,
  },
  {
    organization: '1 Caffè Onlus', title: 'Un caffè per le piccole onlus italiane',
    image: 'un-caffe.png', alt: 'Una persona consulta sul tablet il progetto di 1 Caffè Onlus',
    href: siteConfig.destinations.charityCaffe, closed: true,
  },
];
