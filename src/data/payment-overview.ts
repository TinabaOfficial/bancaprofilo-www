/** Proposta testi approvata in chat il 2 dicembre 2026.
 * Assistenza adattata alla chiusura delle pagine Conto/Carta/Amex.
 */
export const paymentOverview = {
  hero: {
    heading: 'Paga e trasferisci denaro,',
    accent: 'comodamente dal tuo smartphone.',
    intro: 'Un acquisto, una spesa da saldare, una somma da inviare. Scegli come pagare e fai arrivare il denaro alle persone che contano, con l’App Tinaba.',
  },
  payments: {
    heading: 'Diversi modi di pagare, stessa semplicità',
    intro: 'Con la carta, dal tuo dispositivo o tramite bonifico: per ogni pagamento scegli la modalità che ti serve.',
    methods: [
      {
        id: 'carta', icon: 'conto-carta', image: '/assets/payments/B1.svg', title: 'Con la carta, online e in negozio',
        text: 'Usa la tua Mastercard per i tuoi acquisti nei negozi fisici oppure online. Per pagare in negozio puoi utilizzare la carta fisica oppure uno dei tuoi dispositivi compatibili.',
      },
      {
        id: 'bonifici', icon: 'banca', image: '/assets/payments/B2.svg', title: 'Con un bonifico',
        text: 'Effettua un bonifico dall’App Tinaba. Controlla i dati del destinatario e l’importo prima di confermare l’operazione.',
      },
      {
        id: 'bollettini', icon: 'bollettini', image: '/assets/payments/B3.svg', title: 'Con bollettini, PagoPA e bollo auto',
        text: 'Salda bollettini, MAV, RAV, avvisi PagoPA e bollo auto direttamente dall’App, anche quando sei lontano da casa.',
      },
    ],
    devices: {
      heading: 'Con smartphone e smartwatch',
      intro: 'Collega la carta al wallet del tuo dispositivo e paga avvicinandolo al POS contactless. Puoi usarlo anche per gli acquisti online e nelle app che supportano il servizio.',
      items: [
        {
          title: 'Apple Pay',
          text: 'Su iPhone, apri Wallet, tocca “+” e segui le istruzioni per aggiungere la carta. Per Apple Watch, parti dall’app Watch sul tuo iPhone e accedi a “Wallet e Apple Pay”. Al pagamento, segui la richiesta di autenticazione del dispositivo.',
        },
        {
          title: 'Google Pay',
          text: 'Aggiungi la carta come metodo di pagamento e usa il tuo smartphone Android compatibile nei negozi con POS contactless, online e nelle app abilitate. Durante gli acquisti, il numero della carta non viene condiviso con il negoziante.',
        },
        {
          title: 'Gli altri dispositivi',
          text: 'Puoi utilizzare anche Samsung Pay, Garmin Pay e SwatchPay!, secondo la compatibilità della carta e del dispositivo. Per attivarli, aggiungi la carta al servizio scelto e segui le istruzioni di configurazione.',
        },
      ],
    },
    travel: {
      heading: 'Il mondo a portata di App.',
      paragraphs: [
        'Paga in Italia e all’estero tramite QR Code in oltre 90 milioni di negozi nel mondo in real time, in Euro e in italiano.',
        'Con Alipay+ dalla tua App Tinaba puoi pagare anche nella Cina continentale, uno dei mercati digitali più avanzati al mondo.',
      ],
    },
  },
  transfers: {
    heading: 'Dal tuo conto a chi vuoi',
    intro: 'Restituisci una spesa, invia la paghetta o contribuisci alle uscite comuni direttamente dall’App.',
    items: [
      {
        icon: 'trasferimenti', image: '/assets/payments/D2.svg', title: 'Invia e richiedi denaro',
        paragraphs: [
          'Hai anticipato una spesa o devi restituire una somma? Con “Invia e Richiedi Denaro” scegli un contatto Tinaba e indica l’importo. Il trasferimento tra contatti avviene in tempo reale, senza commissioni.',
          'Puoi seguire le operazioni dall’App e ricevere le notifiche dei movimenti.',
        ],
      },
      {
        icon: 'controllo', image: '/assets/payments/D3.svg', title: 'Invia la paghetta',
        paragraphs: ['Invia denaro sul conto dei tuoi figli e accompagnali nella gestione delle prime spese. Con il parental control puoi seguirne i movimenti e impostare i limiti previsti.'],
        href: '/privati/profili/minorenni/', action: 'Esplora Minorenni',
      },
      {
        icon: 'condivisione', image: '/assets/payments/D4.svg', title: 'Trasferisci denaro nei Gruppi',
        paragraphs: ['Per le spese con amici, familiari o colleghi, crea un Gruppo e invita i tuoi contatti. Riunisci contributi e pagamenti in un unico spazio: ogni movimento è tracciato e visibile ai partecipanti.'],
        href: '/privati/spese-condivise/gruppi-e-raccolte/', action: 'Esplora Gruppi e raccolte',
      },
    ],
  },
  gift: {
    heading: 'Dillo con una Gift Card',
    intro: 'Esprimi ciò che provi e celebra ogni ricorrenza, anche a distanza, in pochi tap inviando una Gift Card a chi ami.',
    stepsTitle: 'Con la bustarella è impossibile sbagliare',
    instructions: 'Compleanno? Festa di laurea? Oppure un semplice pensiero, vai sul sicuro. Crea una Gift Card, tre semplici step:',
    steps: [
      'indica l’importo che desideri',
      'scegli una copertina e scrivi un messaggio per personalizzare la Gift Card',
      'imposta una data di scadenza',
    ],
    closing: 'Fatto! Il destinatario riceverà immediatamente il regalo, ma potrà aprirlo solo il giorno che hai indicato.',
    dedication: 'Personalizza la tua Gift Card con una dedica unica',
  },
  next: {
    heading: 'Tutto parte dal conto.',
    text: 'Esplora il conto e la carta prepagata per scegliere come gestire le tue spese e utilizzare i servizi nell’App Tinaba.',
  },
  help: {
    heading: 'Domande sui pagamenti?',
    text: 'Consulta le risposte alle domande frequenti sui pagamenti e sui trasferimenti.',
  },
};
