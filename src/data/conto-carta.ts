/** Testi delle pagine ufficiali letti il 27 novembre 2026.
 * Conto: feedback dell’utente del 1 dicembre 2026 applicato ai testi e ai blocchi.
 * Matrice, incongruenze e provenienza: docs/conto-carta-20261127.md.
 * Le intestazioni di navigazione e le CTA sono adattate al nuovo sito.
 */
import { paymentPaths } from './payments';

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
  links?: { label: string; href: string }[];
}

export const account = {
  title: 'Conto con IBAN italiano | Tinaba di Banca Profilo',
  description: 'Un conto corrente con IBAN italiano per gestire le tue finanze in modo semplice e sicuro. Esplora le funzionalità e i profili in App Tinaba.',
  heading: 'Tutto ciò che ti serve',
  accent: 'in un unico posto',
  intro: 'Un conto corrente con IBAN italiano per gestire le tue finanze in modo semplice e sicuro',
  servicesIntro: 'Dai trasferimenti ai pagamenti, dagli investimenti ai risparmi: gestisci il tuo conto dall’App Tinaba e tieni sotto controllo entrate e uscite.',
  features: [
    {
      title: 'Bonifici',
      icon: 'banca',
      text: 'Invia e ricevi bonifici con il tuo IBAN italiano, direttamente dall’App.',
      detail: 'Le operazioni sono protette da sistemi di sicurezza, tra cui crittografia, riconoscimento biometrico, monitoraggio in tempo reale e protezione dei dati.\nCon Premium puoi inviare bonifici illimitati e senza costi aggiuntivi.',
      href: `${paymentPaths.payments}#trasferimenti`,
      action: 'Esplora i bonifici',
    },
    {
      title: 'Trasferimenti istantanei',
      icon: 'trasferimenti',
      text: 'Invia e richiedi denaro in tempo reale ai tuoi contatti, senza commissioni.',
      detail: 'Con la funzione “Invia e Richiedi Denaro” scegli il contatto e l’importo. Segui le operazioni dall’App e ricevi notifiche in tempo reale.',
      href: `${paymentPaths.payments}#trasferimenti`,
      action: 'Esplora i trasferimenti',
    },
    {
      title: 'Pagamenti',
      icon: 'pagamenti',
      text: 'Paga in negozio, online e in viaggio con la carta o dall’App.',
      detail: 'Usa la carta prepagata per i tuoi acquisti online e nei negozi. Con Alipay+ puoi pagare tramite QR Code direttamente dall’App Tinaba presso gli esercenti aderenti, in Italia e all’estero, inclusa la Cina continentale.',
      links: [
        { label: 'Esplora i pagamenti', href: paymentPaths.payments },
        { label: 'Esplora Alipay+', href: paymentPaths.alipay },
      ],
    },
    {
      title: 'Bollettini, PagoPA e bollo auto',
      icon: 'bollettini',
      text: 'Paga bollettini, PagoPA, MAV, RAV e bollo auto dall’App, senza andare allo sportello.',
      detail: 'Con Premium hai 5 operazioni gratuite all’anno. Per valutare un risparmio sulle utenze, puoi anche accedere a Switcho dalla tua App Tinaba.',
      href: '/privati/profili/premium/',
      action: 'Esplora Premium',
    },
    {
      title: 'Domiciliazioni',
      icon: 'domiciliazioni',
      text: 'Attiva sul conto gli addebiti di utenze, servizi e abbonamenti senza preoccuparti delle scadenze.',
      detail: 'Attiva gli addebiti diretti di servizi o abbonamenti e tieni traccia dei pagamenti consultando i movimenti nell’App.',
    },
    {
      title: 'Ricariche telefoniche',
      icon: 'ricariche-telefoniche',
      text: 'Ricarica il tuo telefono o quello di un contatto direttamente dall’App.',
      detail: 'Scegli numero, operatore e importo. Sono disponibili Fastweb, TIM, Vodafone, WINDTRE, Tiscali, PosteMobile, Digi Mobil, CoopVoce e ho.',
    },
    {
      title: 'Gift Card',
      icon: 'promozioni',
      text: 'Regala una somma in euro ai tuoi contatti, accompagnata da un messaggio personale.',
      detail: 'Scegli importo e destinatario, personalizza la Gift Card e indica la data in cui potrà essere aperta. Per un compleanno, una ricorrenza o una sorpresa.',
      href: `${paymentPaths.payments}#gift-card`,
      action: 'Esplora le Gift Card',
    },
    {
      title: 'Risparmi',
      icon: 'risparmi',
      text: 'Metti da parte per i tuoi obiettivi con i Salvadanai e ottieni interessi con il Conto Deposito.',
      detail: 'Crea gratuitamente uno o più Salvadanai e metti da parte nel tempo. Con il Conto Deposito puoi invece vincolare una somma, scegliendo tra le durate disponibili e i relativi tassi.',
      href: '/risparmio/',
      action: 'Esplora le soluzioni di risparmio',
    },
    {
      title: 'Investimenti',
      icon: 'investimenti',
      text: 'Accedi al RoboAdvisor, al Conto Titoli e a Cripto.',
      detail: 'Con il RoboAdvisor investi con una strategia adatta al tuo profilo. Con il Conto Titoli costruisci in autonomia il tuo portafoglio. Con Cripto scopri il mondo degli asset digitali grazie al servizio offerto da CheckSig.',
      href: '/investimenti/',
      action: 'Esplora le soluzioni di investimento',
    },
  ] satisfies AccountCardFeature[],
  opening: [
    ['Scarica l’App Tinaba', 'Scarica l’App Tinaba da App Store o Google Play Store.'],
    ['Apri il conto', 'Inserisci i tuoi dati, registra un breve video e leggi con attenzione i documenti'],
    [
      'Attendi l’apertura del conto',
      'Una volta caricati i documenti e verificata l’identità, attendi la conferma di attivazione. Il conto è attivo in poche ore.',
    ],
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
