/** Testi delle pagine ufficiali letti il 27 novembre 2026.
 * Matrice, incongruenze e provenienza: docs/conto-carta-20261127.md.
 * Le intestazioni di navigazione e le CTA sono adattate al nuovo sito.
 */
export const accountCardPaths = {
  conto: '/privati/conto/',
  carta: '/privati/carta-prepagata/',
  amex: '/privati/american-express/',
};

export interface AccountCardFeature {
  title: string;
  text: string;
  icon: string;
  detail?: string;
  href?: string;
  action?: string;
}

export const account = {
  title: 'Conto con IBAN italiano | Tinaba di Banca Profilo',
  description: 'Gestisci spese, bonifici, carta e risparmi nell’App Tinaba. Esplora il conto di Banca Profilo, le funzionalità e i profili disponibili.',
  heading: 'Tecnologia evoluta,',
  accent: 'affidabilità bancaria',
  intro: 'Un conto corrente con IBAN italiano senza canone fisso e imposta di bollo per gestire le spese quotidiane, gli investimenti e i risparmi, tutto da una sola App.',
  servicesIntro: 'Con i prodotti di Banca Profilo messi a disposizione nell’app Tinaba gestisci le tue finanze in modo semplice e sicuro. Scopri la comodità di avere tutto a portata di App!',
  features: [
    {
      title: 'Trasferimenti istantanei', icon: 'trasferimenti',
      text: 'Invia e richiedi denaro a tutti i tuoi contatti in maniera istantanea e senza commissioni.',
      detail: 'La funzione “Invia e Richiedi Denaro” permette trasferimenti istantanei senza costi aggiuntivi. Invia o richiedi denaro dal tuo smartphone in un tap, monitora le transazioni e ricevi notifiche in tempo reale.\n– Transazioni istantanee: invia e ricevi denaro in tempo reale\n– Zero commissioni: nessun costo aggiuntivo per i trasferimenti\n– Facilità d’uso: interfaccia intuitiva e semplice da usare\n– Sicurezza: protezione avanzata per tutte le tue transazioni',
    },
    {
      title: 'Bonifici illimitati', icon: 'banca',
      text: 'Ottieni un IBAN italiano, ricevi e invia bonifici da App. Con Premium i bonifici gratuiti sono illimitati!',
      detail: 'Ottieni un IBAN italiano, ricevi e invia bonifici protetti da avanzati sistemi di sicurezza sfruttando crittografia avanzata, riconoscimento biometrico, monitoraggio in tempo reale e Protezione dei dati. Con Premium puoi inviare bonifici illimitati e senza costi aggiuntivi.',
    },
    {
      title: 'Bolli, bollettini, MAV/RAV e PagoPA', icon: 'pagamenti',
      text: 'Dimentica le file! Paga in App le utenze e, se vuoi risparmiare, scopri Switcho.',
    },
    {
      title: 'Ricariche telefoniche', icon: 'pagamenti',
      text: 'Fastweb, Tim, Vodafone, Windtre, Tiscali, Postemobile, Digimobil, Coopvoce e Ho: ricarica il credito in pochi tap.',
    },
    {
      title: 'Gift Card', icon: 'promozioni',
      text: 'Personalizza e invia una Gift Card in Euro per ogni ricorrenza',
      detail: 'Con l’App Tinaba puoi inviare a tutti i tuoi contatti gift card in euro. Una volta scelti importo e destinatario potrai indicare la data in cui potrà essere aperta e personalizzarla con un messaggio.',
    },
    {
      title: 'Addebiti diretti', icon: 'domiciliazioni',
      text: 'Attiva un addebito diretto dei tuoi servizi, Paypal o abbonamenti. Tieni traccia dei pagamenti, senza il pensiero delle scadenze.',
    },
    {
      title: 'Salvadanai e risparmi', icon: 'risparmi',
      text: 'Raggiungi i tuoi obiettivi di risparmio: apri gratuitamente uno o più Salvadanai e scopri le altre funzionalità in App.',
      href: '/risparmio/', action: 'Esplora le soluzioni di risparmio',
    },
    {
      title: 'Carta e pagamenti', icon: 'conto-carta',
      text: 'Ottieni una carta prepagata emessa da Nexi in partnership con Banca Profilo. Puoi richiedere anche una carta di credito American Express!',
      detail: 'Aprendo il conto con Banca Profilo da app Tinaba ottieni una carta prepagata virtuale gratuita emessa da Nexi in partnership con Banca Profilo e, se vuoi, richiedi anche la fisica direttamente in App.\nAccedendo alla sezione «i tuoi soldi» puoi richiedere anche una carta di credito American Express!',
      href: accountCardPaths.carta, action: 'Esplora la carta prepagata',
    },
  ] satisfies AccountCardFeature[],
  savings: {
    title: 'Dalla gestione quotidiana ai risparmi: tutto in una sola App',
    text: 'Un conto corrente senza canone, una carta prepagata Mastercard inclusa, un’App sicura e intuitiva. Non solo! Scopri tutte le potenzialità dell’integrazione tra le competenze tecnologiche di Tinaba e i prodotti bancari e finanziari di Banca Profilo per dare nuova vita al tuo denaro, partendo proprio dai risparmi.',
  },
  sharing: {
    title: 'Non più soli! Dai trasferimenti alla condivisione',
    text: 'Ottieni una suite di Funzionalità Social per condividere le spese con coinquilini, amici, parenti, colleghi e chi vuoi! Dalle uscite quotidiane agli appuntamenti, dimentica i debiti e salda con un tap!',
  },
  opening: [
    ['Scarica l’App', 'Tinaba è un’App gratuita e disponibile per dispositivi Android e IOS.'],
    ['Registrati', 'Inserisci i tuoi dati, registra un breve video e leggi con attenzione i documenti.'],
    ['Apri il conto', 'Concludi il processo di registrazione e attendi la conferma di attivazione del conto con Banca Profilo. Ci siamo!'],
  ],
};

export const prepaid = {
  title: 'Carta prepagata Mastercard | Tinaba di Banca Profilo',
  description: 'La carta prepagata Mastercard emessa da Nexi: acquisti online e in negozio, gestione in App, pagamenti da smartphone, costi e limiti.',
  intro: 'La tua Carta Prepagata Mastercard, emessa da Nexi in partnership con Banca Profilo, viene accettata in tutti il mondo. Ricaricala in un istante dall’App Tinaba e fai acquisti in negozio e online, quando vuoi e senza commissioni',
  features: [
    {
      title: 'Universale e senza commissioni', icon: 'conto-carta',
      text: 'Ottieni la tua carta prepagata per pagare ovunque, online e in negozio',
      detail: 'Ottieni una carta prepagata Mastercard per effettuare tutti i pagamenti senza commissioni. Puoi anche richiedere la carta fisica in fase di registrazione o in un secondo momento alla voce “La mia carta” nella Home Page al costo di 7,99€. Ricaricala e usala in tutto il mondo senza limiti. Con la carta fisica puoi ritirare da qualsiasi ATM, i primi 12 prelievi in tutta UE sono gratuiti.',
    },
    {
      title: 'A portata di App', icon: 'pagamenti',
      text: 'Direttamente in App trovi numero, dettagli e Pin della carta. Ricaricala in pochi tap!',
      detail: 'Verifica la disponibilità della tua carta nella Home page dell’App Tinaba. Cliccando su “Sulla carta” trovi i dettagli di tutti i movimenti e puoi ricaricare in pochi tap la carta dal conto corrente, da un Salvadanaio o da uno dei tuoi Gruppi Tinaba. Ricorda di ricaricare più di 20€ per non pagare le commissioni.',
    },
    {
      title: 'Semplice e sicura', icon: 'controllo',
      text: 'Transazioni verificate e conferma di tutti i pagamenti con Pin o riconoscimento facciale.',
      detail: 'Ogni transazione viene sottoposta a controlli e trovi in App il riepilogo di tutti i movimenti per assicurarti il massimo della trasparenza. Conferma tutte le operazioni con codice o con riconoscimento facciale, registra la carta sul sito www.nexi.it e verificare che sia attivo il 3d secure code che ti consente di effettuare operazioni online.',
    },
    {
      title: 'Pagamenti smart', icon: 'pagamenti',
      text: 'Collega la carta ad Apple Pay, Google Pay, Samsung Pay, Swatch Pay, Fitbit Pay o Garmin Pay e paga in un istante.',
      detail: 'Pagamenti contactless con carta, smartphone o smartwatch. Collega la carta a Apple Pay, Google Pay, Samsung Pay, Swatch Pay, Fitbit Pay o Garmin Pay e usa tutti i tuoi dispositivi.',
    },
  ] satisfies AccountCardFeature[],
  mobile: {
    title: 'Paga da smartphone con la tua carta virtuale',
    text: 'Lascia il portafoglio a casa! Ottieni una carta virtuale che puoi usare sin da subito e che puoi collegare ad Apple Pay, Google Pay, Samsung Pay, Swatch Pay, Fitbit Pay o Garmin Pay per pagare sia online che in negozio in assoluta sicurezza.',
    physical: 'Vuoi anche la carta fisica? Richiedila in fase di registrazione o in un secondo momento dalla tua App nella sezione “La mia Carta”.',
  },
  world: {
    title: 'Dalla carta allo smartphone: paga ovunque nel mondo',
    text: 'La tua carta viene accettata in qualsiasi Paese e, grazie alla partnership con Alipay+, puoi pagare direttamente dall’App tramite QR Code in oltre 90 milioni di negozi nel mondo in real time, in euro e in italiano.',
  },
  safety: {
    title: 'Scegli velocità e sicurezza',
    text: 'Effettua tutte le tue operazioni, online e in negozio, in assoluta sicurezza grazie a protocolli di verifica, all’autenticazione a due fattori e al 3d secure code. Trovi in App il riepilogo di tutti i movimenti, assicurati il massimo della trasparenza!',
  },
};

export const amex = {
  title: 'Carte American Express | Tinaba di Banca Profilo',
  description: 'Esplora Blu, Oro e Platino American Express: vantaggi, quote, modalità di pagamento, offerte e documentazione per una scelta consapevole.',
  intro: 'Comodità, sicurezza e vantaggi legati al mondo lifestyle. Scopri i vantaggi delle Carte American Express e accedi a servizi dedicati.',
  partnership: 'Presente in Italia dal 1901, American Express è una società globale di servizi di pagamento integrato che permette ai clienti di accedere a prodotti, benefici ed esperienze. Principale emittente di carte di credito per volume di acquisti, gestisce una vasta rete capace di elaborare milioni di transazioni commerciali in tutto il mondo ogni giorno.',
  request: 'Richiedi la tua Carta American Express direttamente in App per accedere ai vantaggi esclusivi. Scegli tra le Carte disponibili e approfitta delle promozioni in corso.',
  features: [
    { title: 'Assistenza', icon: 'supporto', text: 'Servizio Clienti disponibile ogni giorno 24H sia dall’Italia che dall’Estero.' },
    { title: 'Sicurezza', icon: 'controllo', text: 'Protezione contro le frodi e grazie alle notifiche push sarai aggiornato in tempo reale sulle transazioni effettuate.' },
    { title: 'Lifestyle', icon: 'sconti', text: 'Grazie alla rete di partner commerciali troverai sempre nuove offerte.' },
  ] satisfies AccountCardFeature[],
  cards: [
    { name: 'Blu American Express®', short: 'Blu', image: '/assets/conto-carta/amex-blu.png', benefit: '1% di Cashback sugli acquisti con Carta!' },
    { name: 'Carta di Credito Oro American Express', short: 'Oro', image: '/assets/conto-carta/amex-oro.png', benefit: 'Ricevi fino a 64€ di sconto con i tuoi acquisti. Offerta valida fino al 18/01/2027' },
    { name: 'Carta Platino American Express', short: 'Platino', image: '/assets/conto-carta/amex-platino.png', benefit: 'Ricevi fino a 400€ di sconto con i tuoi acquisti. Offerta valida fino al 18/01/2027' },
  ],
};
