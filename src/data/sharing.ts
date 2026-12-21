/** Fonti ufficiali: denaro-collaborativo, gruppi, raccogli-soldi. Letta il 03/12/2026.
 * Accorpamento: sitemap Nuova struttura, riga 20. Matrice in docs/gruppi-raccolte-20261203.md.
 */
export const sharingPath = '/privati/spese-condivise/gruppi-e-raccolte/';
export const sharing = {
  hero: {
    heading: 'Dividi le spese.', accent: 'Raccogli le quote.',
    intro: 'La cena con gli amici, un regalo di gruppo o un progetto da realizzare insieme: con l’App Tinaba gestisci le spese comuni e crei raccolte a cui invitare chi vuoi.',
  },
  tools: [
    { id: 'gruppi', title: 'Gruppi', icon: 'condivisione', iconImage: '/assets/sharing/B1.svg', text: 'Per le spese che condividi con familiari, amici, coinquilini e colleghi.', action: 'Esplora i Gruppi' },
    { id: 'raccolta-flash', title: 'Raccolte Flash', icon: 'bollettini', iconImage: '/assets/sharing/B2.svg', text: 'Per dividere uno scontrino e raccogliere la quota di ciascuno.', action: 'Esplora le Raccolte Flash' },
    { id: 'raccolta-fondi', title: 'Raccolte Fondi', icon: 'progetti-comuni', iconImage: '/assets/sharing/B3.svg', text: 'Per riunire i contributi destinati a un regalo o a un progetto comune.', action: 'Esplora le Raccolte Fondi' },
  ],
  groups: {
    heading: 'Spese comuni. Conti separati.',
    intro: 'Con i Gruppi puoi suddividere e condividere facilmente le spese, dalla bolletta del Wi-Fi all’abbonamento a Netflix, mantenendo i tuoi conti personali separati. Crea il tuo Gruppo nell’App Tinaba e condividi solo le spese concordate. I Gruppi non hanno limiti di partecipanti.',
    transactionsLead: 'Le transazioni sono effettuate direttamente dalla Carta o dal Conto associato',
    transactionsDetail: 'senza la necessità di utilizzare diverse App o attendere tempi di ricarica.',
    occasions: [
      { title: 'Con i coinquilini', text: 'Affitto, bollette e spese della casa.' },
      { title: 'Con gli amici', text: 'Hotel, auto a noleggio ed escursioni.' },
      { title: 'Con i colleghi', text: 'Spese ricorrenti dell’ufficio e regali.' },
      { title: 'Con i compagni di sport', text: 'Le spese delle attività sportive che fate insieme.' },
    ],
    features: [
      { title: 'Movimenti, statistiche e tag', text: 'Ogni transazione è tracciata. Consulta le statistiche del Gruppo e i tag sulle transazioni effettuate.' },
      { title: 'Messaggi e scontrini', text: 'Scambia messaggi e carica le foto degli scontrini nel sistema di messaggistica del Gruppo.' },
      { title: 'Chiusura dei Gruppi', text: 'Quando chiudi un Gruppo, il denaro rimasto viene distribuito tra i partecipanti in proporzione ai contributi versati.' },
    ],
  },
  videos: [
    { title: 'Per coinquilini', destination: 'groupsVideoHousemates' },
    { title: 'Per famiglie', destination: 'groupsVideoFamily' },
    { title: 'Per compagni di viaggio', destination: 'groupsVideoTravel' },
    { title: 'Per sportivi', destination: 'groupsVideoSport' },
  ],
  tutorials: [
    { title: 'Gruppi', destination: 'sharingVideoGroups' },
    { title: 'Raccolte Flash', destination: 'sharingVideoFlash' },
    { title: 'Raccolte Fondi', destination: 'sharingVideoFunds' },
  ],
  flash: {
    heading: 'Dividi il conto, raccogli le quote.',
    intro: 'La Raccolta Flash ti aiuta a dividere una spesa senza fare i conti a mano. Indica il totale e il numero di persone: l’App Tinaba calcola la quota per ciascuno.',
    steps: [
      { title: 'Crea la Raccolta Flash', text: 'Inserisci l’importo dello scontrino e quante persone partecipano.' },
      { title: 'Invita a contribuire', text: 'Condividi il QR Code o il link, oppure invita i contatti dalla Rubrica.' },
      { title: 'Salda la spesa', text: 'Raggiunto l’importo, puoi pagare con una sola transazione.' },
    ],
  },
  funds: {
    heading: 'Un regalo o un progetto, ognuno può contribuire.',
    text: 'Per un regalo o un progetto che ti sta a cuore, raccogli i contributi senza dover anticipare per tutti. Crea una Raccolta Fondi dalla tua App Tinaba, condividi il link generato, anche tramite WhatsApp, e invita le persone a contribuire.',
    methodsIntro: 'Può contribuire anche chi non usa l’App Tinaba, tramite carta di pagamento, Google Pay o Apple Pay.',
  },
  charity: {
    heading: 'Raccogliere, anche per fare del bene.',
    text: 'Un ente o un’azienda può avviare un’iniziativa Charity per raccogliere donazioni.',
    details: 'Basta definire i dettagli della raccolta e verrà creata una pagina in maniera responsive: ottimizzata per desktop, tablet e smartphone.',
    donations: 'Si possono ricevere donazioni da tutti i metodi di pagamento: App Tinaba, carta o bonifico.',
    costs: 'Non ci sono commissioni o costi di gestione: ogni euro donato arriva a destinazione.',
  },
  transfers: {
    heading: 'Devi restituire una somma di denaro?',
    text: 'Con “Invia e Richiedi Denaro” puoi saldare un debito ai tuoi contatti in tempo reale, senza commissioni.',
  },
};
