/** Business V1 locale, fonti e decisioni: docs/business-community-20261209.md. */
export const businessPaths = {
  overview: '/business/',
  account: '/business/conto-business/',
  community: '/business/community/',
};

export const businessPages = {
  overview: {
    title: 'Tutto per il tuo business | Tinaba di Banca Profilo',
    description: 'Esplora Business e Community di Tinaba di Banca Profilo: conto e incassi per la tua attività, carta e App brandizzate, contenuti e progetti condivisi.',
    help: 'Domande sulle soluzioni Business?',
    social: '/social/business.jpg',
    socialAlt: 'Un pagamento con smartphone al banco di un’attività commerciale',
  },
  account: {
    title: 'Conto Business e pagamenti online | Tinaba di Banca Profilo',
    description: 'Scopri il conto Business di Banca Profilo: incassi in negozio, Link to Pay e soluzioni e-commerce Tinaba Pay. Consulta servizi e condizioni.',
    help: 'Domande sul Business?',
    social: '/social/business.jpg',
    socialAlt: 'Un pagamento con smartphone al banco di un’attività commerciale',
  },
  community: {
    title: 'Servizi per Community | Tinaba di Banca Profilo',
    description: 'Porta la tua community nell’App Tinaba: carta e App personalizzate, contenuti riservati, visibilità e raccolte per i progetti condivisi.',
    help: 'Domande sui servizi per Community?',
    social: '/social/community.jpg',
    socialAlt: 'Due persone consultano insieme uno smartphone al tavolo di un locale',
  },
};

export const commerceSolutions = [
  {
    name: 'Tinaba Pay', label: 'Vendite senza verifica del magazzino',
    text: 'Il cliente sceglie un prodotto e paga con l’App Tinaba. È la modalità per gli acquisti che non richiedono una conferma delle giacenze prima del pagamento.',
    steps: [
      'Il cliente seleziona il prodotto da acquistare sul tuo sito.',
      'Da smartphone tocca il pulsante di pagamento e prosegue nell’App Tinaba; da computer inquadra il QR Code con l’App Tinaba.',
      'Completa il pagamento e sullo schermo compare la conferma.',
    ],
  },
  {
    name: 'Tinaba Pay and Check', label: 'Prima controlli, poi confermi',
    text: 'Verifica la disponibilità in magazzino prima di autorizzare il pagamento. Ricevi una richiesta di conferma prima che l’acquisto venga autorizzato.',
    steps: [
      'Il cliente seleziona il prodotto sul tuo sito.',
      'Avvia il pagamento nell’App Tinaba: da smartphone tramite il pulsante sul sito, da computer inquadrando il QR Code.',
      'Ricevi una richiesta di conferma e verifichi la disponibilità in magazzino prima di autorizzare l’acquisto.',
      'Confermi l’operazione; se necessario, puoi ridurre l’importo rispetto a quello preautorizzato.',
    ],
  },
  {
    name: 'Tinaba Pay for Media', label: 'Articoli, video e contenuti digitali',
    text: 'Una modalità dedicata a editori e distributori per ricevere pagamenti, anche di piccolo importo, sui singoli contenuti online.',
    steps: [
      'Il cliente seleziona l’articolo, il video o il contenuto digitale che vuole acquistare.',
      'Da smartphone prosegue nell’App Tinaba; da computer inquadra il QR Code con l’App Tinaba.',
      'Completa il pagamento e accede al contenuto acquistato.',
      'Può tornare al contenuto in un secondo momento senza effettuare nuovamente la transazione.',
    ],
  },
];

export const businessServices = [
  { title: 'Incentiva gli acquisti', text: 'Crea una <strong>vetrina per la tua attività nell’App Tinaba</strong> e proponi <strong>promozioni, sconti e cashback</strong>.',
    how: ['Configura la tua vetrina dalla sezione <strong>Punti Vendita</strong> della dashboard Business e aggiornala in autonomia.', 'Scegli una <strong>foto profilo</strong>, aggiungi una <strong>copertina</strong> e inserisci le <strong>informazioni utili</strong> per presentare la tua attività ai clienti.'],
    image: '/assets/business/vetrina-punti-vendita.png', imageAlt: 'Dashboard Business, sezione Punti Vendita per configurare e aggiornare la vetrina della propria attività' },
  { title: 'Fidelizza i clienti', text: 'Offri ai tuoi clienti <strong>e-commerce, delivery, take away o servizi al tavolo</strong>: scegli le opzioni adatte alla tua attività.',
    how: ['Configura i servizi aggiuntivi che hai scelto e crea il <strong>listino dei tuoi prodotti</strong>. Aggiornalo quando serve.', 'Consenti ai tuoi clienti di <strong>ordinare e pagare dall’App Tinaba o sul web</strong>.'],
    image: '/assets/business/fidelizzazione-servizi.png', imageAlt: 'Schermata ufficiale dei servizi di ordinazione Tinaba, con prodotti e consegna a domicilio' },
  { title: 'Crea il tuo store online', text: 'Crea il tuo <strong>store online</strong> per vendere i tuoi prodotti a distanza e in negozio.',
    how: ['Imposta il <strong>catalogo dei prodotti</strong>, aggiungi le immagini e definisci l’<strong>area di consegna</strong>.', 'Organizza lo store con i servizi di <strong>e-commerce, delivery o take away</strong> previsti dalla tua offerta.'],
    image: '/assets/business/store-online.png', imageAlt: 'Store Tinaba con catalogo prodotti e dettaglio di un articolo da ordinare online' },
];

/** Voci e importi della pagina ufficiale Business, ricontrollati il 10 dicembre 2026.
 * La distinzione dei bonifici per forma giuridica è esplicita accanto ai documenti.
 * Confronto puntuale: docs/business-struttura-20261210.md.
 */
export const businessCostGroups = [
  {
    id: 'business', name: 'Business', rows: [
      { label: 'Set-up: prima configurazione, Welcome Kit, dashboard Business e assistenza dedicata', value: '129 € una tantum per punto vendita' },
      { label: 'Apertura conto corrente Banca Profilo', value: 'Gratuita, senza spese di gestione' },
      { label: 'Bonifici', value: 'Gratuiti fino a 10 operazioni al mese' },
      { label: 'Documentazione digitale', value: 'Gratuita' },
      { label: 'Link to Pay per incassi a distanza', value: 'Gratuito' },
      { label: 'Incasso da clienti Tinaba', value: 'Gratuito' },
      { label: 'Incasso da clienti Alipay', value: '2% sugli incassi in negozio (invece del 2,2% di listino); 2,6% sugli incassi online e Link to Pay (invece del 2,8% di listino)' },
      { label: 'Incassi PayPal e carte di credito', value: 'Prezzi contrattualizzati con PayPal + 0,30 € a transazione per costi di integrazione' },
    ],
  },
  {
    id: 'business-plus', name: 'Business Plus', rows: [
      { label: 'Attivazione', value: '99 € una tantum (anziché 199 €)' },
      { label: 'Easy Delivery', value: '8% di commissioni sul venduto tramite piattaforma' },
      { label: 'Easy Take Away', value: '8% di commissioni sul venduto tramite piattaforma' },
      { label: 'Easy E-Commerce', value: '8% di commissioni sul venduto tramite piattaforma' },
      { label: 'Servizi al tavolo', value: '10 € di canone mensile, con canoni trimestrali anticipati' },
    ],
  },
];
