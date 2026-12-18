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

export const accountProfilePhotos: Partial<Record<string, { image: string; alt: string }>> = {
  start: {
    image: '/assets/conto-carta/conto/profilo-start-donna-con-smartphone.webp',
    alt: 'Una donna con un maglione arancione tiene uno smartphone, seduta a un tavolo',
  },
  premium: {
    image: '/assets/conto-carta/conto/profilo-premium-uomo-con-smartphone.webp',
    alt: 'Un uomo con un maglione arancione tiene uno smartphone vicino a una finestra',
  },
  minorenni: {
    image: '/assets/conto-carta/conto/profilo-minorenni-ragazzo-con-smartphone.webp',
    alt: 'Un ragazzo con lo zaino sorride tenendo uno smartphone all’aperto',
  },
};

export interface AccountCardFeature {
  title: string;
  text: string;
  icon: string;
  iconImage?: string;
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
      iconImage: '/assets/conto-carta/conto/B1.svg',
      text: 'Invia e ricevi bonifici con il tuo IBAN italiano, direttamente dall’App.',
      detail: 'Le operazioni sono protette da sistemi di sicurezza, tra cui crittografia, riconoscimento biometrico, monitoraggio in tempo reale e protezione dei dati.\nCon Premium puoi inviare bonifici illimitati e senza costi aggiuntivi.',
      href: `${paymentPaths.payments}#bonifici`,
      action: 'Esplora i bonifici',
    },
    {
      title: 'Trasferimenti istantanei',
      icon: 'trasferimenti',
      iconImage: '/assets/conto-carta/conto/B2.svg',
      text: 'Invia e richiedi denaro in tempo reale ai tuoi contatti, senza commissioni.',
      detail: 'Con la funzione “Invia e Richiedi Denaro” scegli il contatto e l’importo. Segui le operazioni dall’App e ricevi notifiche in tempo reale.',
      href: `${paymentPaths.payments}#trasferimenti`,
      action: 'Esplora i trasferimenti',
    },
    {
      title: 'Pagamenti',
      icon: 'pagamenti',
      iconImage: '/assets/conto-carta/conto/B3.svg',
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
      iconImage: '/assets/conto-carta/conto/B4.svg',
      text: 'Paga bollettini, PagoPA, MAV, RAV e bollo auto dall’App, senza andare allo sportello.',
      detail: 'Con Premium hai 5 operazioni gratuite all’anno. Per valutare un risparmio sulle utenze, puoi anche accedere a Switcho dalla tua App Tinaba.',
      href: '/privati/profili/premium/',
      action: 'Esplora Premium',
    },
    {
      title: 'Domiciliazioni',
      icon: 'domiciliazioni',
      iconImage: '/assets/conto-carta/conto/B5.svg',
      text: 'Attiva sul conto gli addebiti di utenze, servizi e abbonamenti senza preoccuparti delle scadenze.',
      detail: 'Attiva gli addebiti diretti di servizi o abbonamenti e tieni traccia dei pagamenti consultando i movimenti nell’App.',
    },
    {
      title: 'Ricariche telefoniche',
      icon: 'ricariche-telefoniche',
      iconImage: '/assets/conto-carta/conto/B6.svg',
      text: 'Ricarica il tuo telefono o quello di un contatto direttamente dall’App.',
      detail: 'Scegli numero, operatore e importo. Sono disponibili Fastweb, TIM, Vodafone, WINDTRE, Tiscali, PosteMobile, Digi Mobil, CoopVoce e ho.',
    },
    {
      title: 'Gift Card',
      icon: 'promozioni',
      iconImage: '/assets/conto-carta/conto/B7.svg',
      text: 'Regala una somma in euro ai tuoi contatti, accompagnata da un messaggio personale.',
      detail: 'Scegli importo e destinatario, personalizza la Gift Card e indica la data in cui potrà essere aperta. Per un compleanno, una ricorrenza o una sorpresa.',
      href: `${paymentPaths.payments}#gift-card`,
      action: 'Esplora le Gift Card',
    },
    {
      title: 'Risparmi',
      icon: 'risparmi',
      iconImage: '/assets/conto-carta/conto/B8.svg',
      text: 'Metti da parte per i tuoi obiettivi con i Salvadanai e ottieni interessi con il Conto Deposito.',
      detail: 'Crea gratuitamente uno o più Salvadanai e metti da parte nel tempo. Con il Conto Deposito puoi invece vincolare una somma, scegliendo tra le durate disponibili e i relativi tassi.',
      href: '/privati/risparmi/',
      action: 'Esplora le soluzioni di risparmio',
    },
    {
      title: 'Investimenti',
      icon: 'investimenti',
      iconImage: '/assets/conto-carta/conto/B9.svg',
      text: 'Accedi al RoboAdvisor, al Conto Titoli e a Cripto.',
      detail: 'Con il RoboAdvisor investi con una strategia adatta al tuo profilo. Con il Conto Titoli costruisci in autonomia il tuo portafoglio. Con Cripto scopri il mondo degli asset digitali grazie al servizio offerto da CheckSig.',
      href: '/privati/investimenti/',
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
  intro: 'Ottieni una carta prepagata Mastercard emessa da Nexi per i tuoi acquisti online e nei negozi di tutto il mondo. La ricarichi e controlli spese e movimenti direttamente dall’App Tinaba.',
  features: [
    {
      title: 'Acquisti e prelievi',
      icon: 'conto-carta',
      iconImage: '/assets/conto-carta/carta-prepagata/b1-acquisti-e-prelievi.svg',
      text: 'Effettua pagamenti online e nei negozi senza commissioni. Con la carta fisica puoi anche prelevare da qualsiasi ATM. Richiedila durante l’apertura del conto oppure dalla sezione “La mia carta” nella Home Page al costo di 7,99€.',
    },
    {
      title: 'Gestione dall’App',
      icon: 'pagamenti',
      iconImage: '/assets/conto-carta/carta-prepagata/b2-gestione-app.svg',
      text: 'La carta è sempre disponibile nella Home dell’App Tinaba. Consulta disponibilità, numero, PIN e movimenti e ricaricala dal conto corrente, da un Salvadanaio o da uno dei tuoi Gruppi.',
    },
    {
      title: 'Sicurezza dei pagamenti',
      icon: 'controllo',
      iconImage: '/assets/conto-carta/carta-prepagata/b3-sicurezza-pagamenti.svg',
      text: 'Le transazioni sono sottoposte a controlli di sicurezza e in App trovi il riepilogo dei movimenti per verificare le tue spese. Conferma tutte le operazioni con codice o con riconoscimento facciale e verifica che sia attivo il 3D secure code che ti consente di effettuare operazioni online.',
    },
    {
      title: 'Pagamenti contactless',
      icon: 'contactless',
      iconImage: '/assets/conto-carta/carta-prepagata/b4-pagamenti-contactless.svg',
      text: 'Paga avvicinando la carta, lo smartphone o lo smartwatch al terminale. Collega la carta ad Apple Pay, Google Pay, Samsung Pay, Swatch Pay o Garmin Pay.',
    },
  ] satisfies AccountCardFeature[],
  mobile: {
    title: 'Paga da smartphone con la tua carta virtuale',
    text: 'Lascia il portafoglio a casa! Richiedi gratuitamente la carta virtuale durante l’attivazione del conto. Puoi usarla sin da subito e collegarla ad Apple Pay, Google Pay, Samsung Pay, Swatch Pay o Garmin Pay per pagare sia online che in negozio in assoluta sicurezza.',
    physical: 'Contestualmente alla carta virtuale, puoi richiedere anche la carta fisica oppure farlo più avanti in App nella sezione “La mia Carta”.',
  },
  world: {
    title: 'Paga ovunque nel mondo',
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
  intro: 'Comodità, sicurezza e vantaggi legati al mondo lifestyle. Scopri le Carte American Express e accedi a offerte e servizi dedicati.',
  partnership: 'Presente in Italia dal 1901, American Express è una società globale di servizi di pagamento integrato che permette ai clienti di accedere a prodotti, benefici ed esperienze. Principale emittente di carte di credito per volume di acquisti, gestisce una vasta rete capace di elaborare milioni di transazioni commerciali in tutto il mondo ogni giorno.',
  request: 'Richiedi la tua Carta American Express in App nella sezione “I tuoi soldi” per accedere ai vantaggi esclusivi. Scegli tra le Carte disponibili e approfitta delle promozioni in corso.',
  features: [
    {
      title: 'Assistenza',
      icon: 'supporto',
      iconImage: '/assets/conto-carta/american-express/c1-assistenza-american-express.svg',
      text: 'Servizio Clienti disponibile ogni giorno 24H sia dall’Italia che dall’Estero.',
    },
    {
      title: 'Sicurezza',
      icon: 'controllo',
      iconImage: '/assets/conto-carta/american-express/c2-sicurezza-american-express.svg',
      text: 'Protezione contro le frodi e aggiornamenti in tempo reale sulle transazioni effettuate grazie alle notifiche push.',
    },
    {
      title: 'Lifestyle',
      icon: 'sconti',
      iconImage: '/assets/conto-carta/american-express/c3-lifestyle-american-express.svg',
      text: 'Nuove offerte e vantaggi dedicati, grazie alla rete di partner commerciali American Express.',
    },
  ] satisfies AccountCardFeature[],
  cards: [
    { name: 'Blu American Express®', short: 'Blu', image: '/assets/conto-carta/amex-blu.png', benefit: '1% di Cashback sugli acquisti con Carta!' },
    { name: 'Carta di Credito Oro American Express', short: 'Oro', image: '/assets/conto-carta/amex-oro.png', benefit: 'Ricevi fino a 64€ di sconto con i tuoi acquisti. Offerta valida fino al 18/01/2027' },
    { name: 'Carta Platino American Express', short: 'Platino', image: '/assets/conto-carta/amex-platino.png', benefit: 'Ricevi fino a 400€ di sconto con i tuoi acquisti. Offerta valida fino al 18/01/2027' },
  ],
};
