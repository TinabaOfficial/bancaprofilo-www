/** Testi ufficiali letti il 27/11/2026, sitemap righe 11–12.
 * Fonti, accorpamenti ed eccezioni: docs/pagamenti-alipay-20261127.md.
 */
export const paymentPaths = {
  payments: '/privati/pagamenti/pagare-e-trasferire-denaro/',
  alipay: '/privati/pagamenti/alipay-plus/',
};

export const transfers = [
  {
    title: 'Invia e richiedi denaro in un tap', icon: 'trasferimenti',
    text: 'La funzione “Invia e Richiedi Denaro” permette trasferimenti istantanei senza costi aggiuntivi. Invia o richiedi denaro dal tuo smartphone in un tap, monitora le transazioni e ricevi notifiche in tempo reale.',
    detail: 'Transazioni istantanee: invia e ricevi denaro in tempo reale\nZero commissioni: nessun costo aggiuntivo per i trasferimenti\nFacilità d’uso: interfaccia intuitiva e semplice da usare\nSicurezza: protezione avanzata per tutte le tue transazioni',
  },
  {
    title: 'Bonifici veloci e sicuri', icon: 'banca',
    text: 'Effettua bonifici protetti da avanzati sistemi di sicurezza.',
    detail: 'Crittografia avanzata: protezione di ultima generazione per tutte le transazioni\nRiconoscimento biometrico: doppia verifica per autorizzare i bonifici\nMonitoraggio in tempo reale: rilevazione e prevenzione di attività sospette\nProtezione dei dati: massima riservatezza e conformità alle normative sulla privacy',
  },
];

export const sharing = [
  {
    title: 'Paghetta Smart per minori', icon: 'controllo',
    text: 'Gestisci le paghette dei tuoi figli in modo digitale e sicuro con il Conto gratuito under 18. Trasferisci denaro direttamente sul Conto dei tuoi figli proprio come faresti con la paghetta.',
    detail: 'Parental control: traccia le spese in tempo reale\nMonitoraggio delle spese: imposta i limiti di spesa\nEducazione finanziaria: insegna la gestione responsabile del denaro\nSicurezza: protezione avanzata per tutte le transazioni',
    href: '/privati/profili/minorenni/', action: 'Esplora Minorenni',
  },
  {
    title: 'Trasferimenti ricorrenti con Gruppi', icon: 'condivisione',
    text: 'Rivoluziona i trasferimenti ricorrenti di denaro tra amici, familiari e colleghi con i Gruppi. Crea Gruppi per condividere facilmente denaro e gestire spese comuni.',
    detail: 'Gestione centralizzata: tutte le transazioni del gruppo in un unico posto\nTrasferimenti istantanei: invia e ricevi denaro in tempo reale\nSicurezza e trasparenza: ogni movimento è tracciato e visibile a tutti i membri\nFacilità d’uso: crea gruppi e invita contatti in pochi tap tramite l’App Tinaba',
    href: '/condivisione/', action: 'Esplora Gruppi e raccolte',
  },
];

export const wallets = [
  {
    title: 'Apple Pay', icon: 'pagamenti',
    text: 'Sblocca lo schermo e avvicina il tuo smartphone al POS contactless e, alla visualizzazione della carta, conferma il pagamento con il Touch ID o Face ID.',
    detail: 'Abbinare le carte ad Apple Pay è semplicissimo. Su iPhone, aprire l’App Wallet e toccare il segno “+”. Poi seguire le istruzioni sul display. Per Apple Watch, aprire l’App Apple Watch sull’iPhone e selezionare “Wallet e Apple Pay”, poi toccare “Aggiungi carta di credito o debito” e seguire le istruzioni sul display. Se non l’hai ancora fatto, ricorda di registrare la tua carta su Nexi.it.\nNon solo biglietti e carte d’imbarco: nel Wallet oggi trova spazio anche la tua carta. Per aggiungerla a Wallet, basta toccare il simbolo “+”. Apple Pay può essere attivato e utilizzato anche tramite l’App Nexi Pay.',
  },
  {
    title: 'Google Pay', icon: 'pagamenti',
    text: 'Con Google Pay puoi pagare più velocemente in tutto il mondo con il tuo smartphone, senza nemmeno cercare la carta: online, nelle app e nei negozi. Collega la tua carta prepagata come metodo di pagamento e inizia a fare acquisti in totale sicurezza e nel rispetto della tua privacy.',
    detail: 'Con Google Pay le tue informazioni di pagamento sono sempre protette: il numero della tua carta non viene mai condiviso, così i tuoi dati restano al sicuro.\nLa carta resta sempre collegata al tuo smartphone, così puoi sfruttare tutti i vantaggi di Google Pay dove e quando vuoi. E puoi anche dimenticare a casa il portafoglio.',
  },
  {
    title: 'Samsung Pay', icon: 'pagamenti',
    text: 'Consente di effettuare pagamenti con il tuo smartphone Samsung. Apri Samsung Pay, registra la tua carta, segui le istruzioni e abilita i pagamenti in negozio su tutti i POS contactless.',
  },
  {
    title: 'Garmin Pay', icon: 'pagamenti',
    text: 'Garmin Pay è il servizio disponibile sugli smartwatch Garmin compatibili che abilita i pagamenti in negozio su tutti i POS contactless.',
  },
  {
    title: 'SwatchPay!', icon: 'pagamenti',
    text: 'Attiva il tuo SwatchPay! in negozio al momento dell’acquisto, o se hai un Android con NFC, fallo direttamente da App. Collega poi la tua carta e potrai pagare ovunque avvicinando il tuo orologio al terminale!',
  },
];

export const gift = {
  title: 'Dillo con una Gift',
  text: 'Esprimi ciò che provi e celebra ogni ricorrenza, anche a distanza, in pochi tap inviando una Gift Card a chi ami!',
  steps: ['Indica l’importo che desideri', 'Scegli una copertina e scrivi un messaggio per personalizzare la Gift Card', 'Imposta una data di scadenza'],
  closing: 'Fatto! Il destinatario riceverà immediatamente il regalo, ma potrà aprirlo solo il giorno che hai indicato.',
};

export const alipay = {
  intro: 'Grazie alla storica partnership tra Tinaba, Banca Profilo e la piattaforma di pagamenti globale Alipay+ puoi pagare direttamente dalla tua App in euro, in italiano e in real time nella rete di esercenti Alipay+ in giro per il mondo!',
  china: 'La Cina è oggi la più grande cashless economy al mondo, con pagamenti quotidiani basati quasi esclusivamente su QR code e wallet digitali locali; le carte di credito internazionali risultano spesso poco accettate.',
  chinaDetail: 'L’abilitazione dei pagamenti digitali in euro tramite wallet europeo rappresenta quindi un fattore abilitante chiave per la mobilità internazionale. Grazie all’integrazione tra Tinaba, Banca Profilo e Alipay+, i cittadini europei possono pagare con la propria App Tinaba in euro in oltre 80 milioni di esercizi distribuiti su tutta la Cina continentale, senza dover installare app locali o aprire conti bancari cinesi, e nel pieno rispetto della normativa europea GDPR.',
  world: 'Dimenticati dei contanti, del cambio valuta e delle preoccupazioni! Paga in giro per il mondo dall’app Tinaba in pochi istanti presso gli oltre 90 milioni di negozi che espongono il logo Alipay+ e, in Giappone, negli oltre 3 milioni di negozi che espongono il logo PayPay.',
  programs: 'La partnership con Alipay+ ha raggiunto un nuovo livello con il lancio dei Mini Program. Questi strumenti innovativi permettono ai nostri utenti di accedere a una vasta gamma di servizi direttamente in App, trasformando Tinaba in una vera e propria Super App.',
};
