// Editorial proposal based on Campagna Valore, slides 2–3 and 10–11.
// Economic mechanics remain on the two dedicated initiative pages.
export const valuePage = {
  title: 'Valore per te: iniziative e vantaggi | Tinaba di Banca Profilo',
  description: 'Scopri come il conto di Banca Profilo in App Tinaba può restituirti valore sulle spese quotidiane, con le iniziative Valore Scuola e Valore Mese.',
  hero: {
    firstLine: 'Il conto che dà più valore',
    secondLine: 'alle spese di ogni giorno.',
    text: 'Dalla scuola alle bollette, ci sono spese che fanno parte della tua vita. Con il conto di Banca Profilo in App Tinaba il valore parte da quello che spendi già.',
    action: 'Apri il conto',
  },
  manifesto: {
    firstLine: 'Il valore di un conto si riconosce',
    secondLine: 'anche da quello che può restituirti.',
    text: 'Le spese per la scuola, le bollette, gli impegni di ogni mese. Con il conto di Banca Profilo in App Tinaba, alcuni di questi pagamenti possono diventare un’occasione per ricevere un cashback.',
    principles: [
      { title: 'Il Conto', text: 'Organizza i pagamenti e tieni sotto controllo le spese. Gestisci tutto direttamente dall’App Tinaba.', icon: 'pagamenti' },
      { title: 'Le spese', text: 'Dalla scuola alle utenze di casa: il vantaggio parte dai pagamenti che sostieni già.', icon: 'domiciliazioni' },
      { title: 'Il valore', text: 'Con il cashback il vantaggio diventa tangibile: una parte di quello che spendi può tornare a te.', icon: 'promozioni' },
    ],
  },
  initiatives: {
    firstLine: 'Il valore prende forma.',
    secondLine: 'Nella tua quotidianità.',
    cards: [
      {
        name: 'Valore Scuola', topic: 'Per le spese scolastiche',
        title: 'Un aiuto oggi, pensando al loro domani.',
        text: 'Dai primi giorni di scuola ai nuovi traguardi, le spese accompagnano la crescita dei tuoi figli. Premiare quelle che già sostieni è il nostro modo di dare un sostegno alla tua famiglia.',
        image: '/assets/home/famiglia-spese-scolastiche.png',
        alt: 'Scene di scuola e un genitore con un ragazzo davanti allo smartphone',
        href: '/privati/promozioni/valore-scuola/', action: 'Scopri di più',
      },
      {
        name: 'Valore Mese', topic: 'Per le spese di casa',
        title: 'Ogni mese può darti di più',
        text: 'Le bollette e le spese di casa scandiscono la tua quotidianità. Per ottenere di più non devi necessariamente fare di più: puoi partire dalle spese che sostieni già.',
        image: '/assets/home/coppia-spese-di-casa.png',
        alt: 'Una coppia condivide un momento al tavolo di casa',
        href: '/privati/promozioni/valore-mese/', action: 'Scopri di più',
      },
    ],
  },
} as const;
