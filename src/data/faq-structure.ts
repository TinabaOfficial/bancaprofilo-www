export interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface FaqGroup {
  id: string;
  title: string;
  questions: FaqQuestion[];
}

export interface FaqCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  audience: 'privati' | 'business';
  groups: FaqGroup[];
  searchTerms?: string[];
}

interface FaqSourceRow {
  scope: string;
  l1: string;
  l2: string;
  q: string;
  a: string;
}

// Trascrizione della tab “FAQ proposte”; le ripetizioni presenti nel file sono mantenute.
const faqSourceRows: FaqSourceRow[] = [
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "Come posso aprire il conto di Banca Profilo?",
    "a": "Con Banca Profilo e l'App Tinaba, hai tutto a portata di smartphone: scarica l'App Tinaba e apri il tuo conto seguendo gli step: inserisci i dati richiesti, completa il processo di riconoscimento e prendi visione dei documenti contrattuali. Una volta completato il processo di richiesta di apertura conto, riceverai una conferma via e-mail quando sarà attivo. Normalmente ci vogliono da pochi minuti a un massimo di 2 giorni lavorativi."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "Chi può aprire il conto di Banca Profilo?",
    "a": "Il conto è disponibile per chi risiede in Italia e ha almeno 12 anni. Per i clienti tra 12 e 17 anni è necessaria l’autorizzazione di un genitore o tutore. È possibile essere titolari di un solo conto personale; per le attività con partita IVA è prevista l’offerta Business."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "Quali documenti servono per aprire il conto?",
    "a": "Tieni a portata di mano un documento d’identità italiano in corso di validità (carta d’identità, passaporto o patente) e il codice fiscale oppure la tessera sanitaria. Durante l’apertura ti saranno indicati gli eventuali documenti aggiuntivi necessari."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "Non ho ricevuto l’email o l’SMS di conferma. Cosa posso fare?",
    "a": "Attendi qualche minuto, verifica che i recapiti inseriti siano corretti e controlla anche la cartella spam della posta. Puoi richiedere un nuovo invio tramite l’opzione disponibile nella procedura. Se il problema persiste, contatta il Servizio Clienti."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "Quanto tempo occorre per aprire il conto?",
    "a": "Puoi completare la procedura digitale in pochi minuti, se hai già i documenti a disposizione. L’attivazione avviene dopo il completamento delle verifiche di Banca Profilo: riceverai una comunicazione quando il conto sarà operativo. Normalmente ci vogliono da pochi minuti a un massimo di 2 giorni lavorativi."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "Posso riprendere una richiesta di apertura del conto non completata?",
    "a": "Se hai interrotto la procedura, entra in App e riprendi la registrazione da dove avevi lasciato."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Come aprire un conto",
    "q": "L’apertura del conto ha un costo?",
    "a": "L’apertura del conto di Banca Profilo è gratuita e non prevede alcun costo di apertura e mantenimento, se scegli il piano Start. La carta prepagata virtuale Nexi è inclusa; eventuali commissioni su singole operazioni o servizi aggiuntivi dipendono dal piano scelto. Consulta il Foglio Informativo e il confronto tra i piani."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Informazioni sul conto",
    "q": "Che cos’è Tinaba di Banca Profilo?",
    "a": "L’App Tinaba è la tecnologia che ti permette di gestire il conto Banca Profilo e accedere ai servizi disponibili."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Informazioni sul conto",
    "q": "Cosa posso fare con Tinaba di Banca Profilo?",
    "a": "Puoi gestire il conto di Banca Profilo e la carta prepagata Nexi, effettuare bonifici e pagamenti, condividere spese, mettere da parte risparmi e accedere ai prodotti di investimento di Banca Profilo e ai servizi dei partner, direttamente dall’App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Informazioni sul conto",
    "q": "Quale carta posso ottenere quando apro il conto?",
    "a": "All’apertura del conto di Banca Profilo ottieni la carta prepagata Mastercard emessa da Nexi, in formato virtuale. Puoi richiedere anche quella fisica sostenendo il costo di spedizione, puoi richiederla direttamente in App."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Conto minorenni",
    "q": "Come si apre il Conto Under 18 di Banca Profilo?",
    "a": "Il conto è dedicato ai clienti tra 12 e 17 anni. Il genitore o tutore maggiorenne deve autorizzare l’apertura; se non è ancora cliente, deve prima aprire il proprio conto di Banca Profilo tramite l’App Tinaba o il sito e poi completare l’autorizzazione."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Conto minorenni",
    "q": "Cosa può fare un minorenne con il conto?",
    "a": "Può ricevere e inviare denaro, utilizzare i Gruppi, creare Salvadanai e utilizzare la carta prepagata Nexi nel rispetto dei limiti del conto e del tutore. I servizi di investimento e il servizio Cripto non sono disponibili per i minorenni."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Conto minorenni",
    "q": "Come funziona il parental control?",
    "a": "Il genitore o tutore può impostare limiti giornalieri e mensili di utilizzo della carta e attivare notifiche sui movimenti secondo le soglie impostate, direttamente dall’App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Conto minorenni",
    "q": "Quali sono i costi e i limiti del Conto Under 18?",
    "a": "Il Conto Under 18 è gratuito, non prevede alcun costo."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Conto minorenni",
    "q": "Cosa succede al conto quando compio 18 anni?",
    "a": "Il passaggio al conto per maggiorenni prevede l’aggiornamento delle informazioni e delle condizioni applicabili. Segui le indicazioni ricevute da Banca Profilo o contatta il Servizio Clienti."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Gestione del conto",
    "q": "Come posso chiudere il conto di Banca Profilo?",
    "a": "Dall’App Tinaba accedi alle Impostazioni e segui le istruzioni per richiedere la chiusura. Ti saranno richiesti un documento d’identità e un IBAN a te intestato per l’eventuale saldo residuo. Il Servizio Clienti potrà contattarti per completare la richiesta."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Gestione del conto",
    "q": "Dove trovo l’IBAN del mio conto?",
    "a": "Apri l’App Tinaba, seleziona \"I tuoi soldi\" - \"conto\": visualizzerai il tuo IBAN, potrai copiarlo e condividerlo direttamente dall'App."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Gestione del conto",
    "q": "Dove posso consultare i limiti operativi del conto?",
    "a": "Dall'App Tinaba, accedi alle Impostazione e seleziona \"Limiti di spesa giornalieri\". Da qui potrai anche modificarli secondo le tue preferenze."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Qual è la differenza tra carta prepagata virtuale e fisica?",
    "a": "La carta virtuale è disponibile nell’App Tinaba e può essere utilizzata per pagamenti online e, tramite i portafogli digitali compatibili, nei negozi. Se richiedi anche quella fisica, i dati della carta sono gli stessi e puoi effettuare prelievi presso ATM compatibili."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Come posso richiedere la carta prepagata fisica o virtuale?",
    "a": "Puoi scegliere la carta durante l’apertura del conto o richiedere quella fisica in un secondo momento dall’App Tinaba, nella sezione \"Carta Prepagata\""
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Dove posso pagare con la carta prepagata Nexi?",
    "a": "La carta Mastercard è utilizzabile online e nei negozi fisici: ovunque venga accettato il circuito Mastercard."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Dove trovo il PIN della mia carta?",
    "a": "Accedi alla sezione dedicata alla carta nell’App Tinaba: visualizzerai i dati della carta e il PIN oscurati per motivi di sicurezza. Per visualizzarli ti basta fare toap su \"mostra\"."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Cosa devo fare se perdo la carta o mi viene rubata?",
    "a": "Contatta immediatamente Nexi per bloccare la carta e impedire ulteriori utilizzi. Dopo il blocco puoi richiedere una nuova carta."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Cosa posso fare se la carta non funziona o è smagnetizzata?",
    "a": "Verifica nell’App Tinaba che la carta sia attiva, che la disponibilità sia sufficiente e che non siano stati superati i limiti. Se il problema persiste o la carta è danneggiata, contatta l’assistenza Nexi."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Come posso ricaricare la carta prepagata Nexi e quanto costa?",
    "a": "Dalla Home dell’App Tinaba accedi ai dettagli della carta e seleziona la ricarica. Con Start le prime due ricariche mensili sono gratuite; le successive costano 0,99 €. Con Premium le ricariche della carta sono sempre gratuite."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Dove e quanto posso prelevare con la carta prepagata?",
    "a": "Il prelievo è possibile con la carta fisica Nexi presso gli ATM compatibili. Il limite giornaliero indicato è compreso fra 25 € e 250 €. La carta solo virtuale non consente il prelievo."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Quanto costa prelevare con la carta prepagata Nexi?",
    "a": "Hai a disposizione 12 prelievi annui gratuiti in UE. I successivi avranno un costo di 2,00€ per operazione. Per prelievi extra- UE è previsto un costo di 4,00€."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta prepagata Nexi",
    "q": "Come collego la carta allo smartphone o allo smartwatch?",
    "a": "Puoi associare la carta prepagata Nexi ai portafogli digitali compatibili, come Apple Pay o Google Pay, seguendo le istruzioni di configurazione del tuo dispositivo. Una volta associata, puoi pagare presso gli esercenti abilitati al contactless."
  },
  {
    "scope": "Privati",
    "l1": "Conto e carte",
    "l2": "Carta di credito American Express",
    "q": "Come posso richiedere una carta American Express?",
    "a": "Dall’App Tinaba accedi al servizio dedicato e consulta l’offerta disponibile. American Express valuta la richiesta, inclusi i requisiti reddituali previsti dalla carta scelta, e si occupa dell’emissione. Gli addebiti sono collegati all’IBAN del conto di Banca Profilo secondo le condizioni applicabili."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Bonifici",
    "q": "Come posso inviare e ricevere bonifici?",
    "a": "Dal tuo conto di Banca Profilo puoi inviare e ricevere bonifici nell’area SEPA. Nell’App Tinaba accedi alla sezione Operazioni, seleziona Bonifici e inserisci i dati del beneficiario; per ricevere denaro comunica il tuo IBAN."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Bonifici",
    "q": "Qual è la differenza tra un bonifico ordinario e uno istantaneo?",
    "a": "I bonifici ordinari seguono i tempi di esecuzione previsti per le giornate operative. Quelli istantanei, se disponibili, consentono il trasferimento in pochi secondi anche fuori dagli orari bancari. Per il boifico istantaneo non è prevista una commissione aggiuntiva rispetto all’ordinario."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Bonifici",
    "q": "Posso annullare un bonifico già disposto?",
    "a": "Controlla lo stato del bonifico nello storico delle operazioni dell’App Tinaba. Se non è ancora stato eseguito e compare l’opzione \"Annulla bonifico\", puoi annullarlo. Un bonifico già eseguito non può essere annullato."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Bonifici",
    "q": "Quanto costa fare un bonifico e quali sono i limiti?",
    "a": "Con il piano Start hai a disposizione quattro bonifici gratuiti al mese, sui successivi pagherai una commissione di 0,49 € per operazione. Con il piano Premium i bonifici sono sempre gratuiti."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Ricariche e stipendio",
    "q": "Come posso ricaricare il conto di Banca Profilo?",
    "a": "Puoi ricaricare il conto ricevendo un bonifico, accreditando lo stipendio o utilizzando una carta esterna compatibile tramite l’App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Ricariche e stipendio",
    "q": "Quanto costa ricaricare il conto con una carta esterna?",
    "a": "Con il piano Start le ricariche con carta esterna di importo inferiore a 150 € prevedono una commissione di 1,49€. Per importi pari o superiori a 150 € la ricarica è gratuita. Con il piano Premium, la ricarica del conto con cartra esterna è sempre gratuita, senza limiti di importo."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Ricariche e stipendio",
    "q": "Come posso accreditare lo stipendio sul conto di Banca Profilo?",
    "a": "Comunica al tuo datore di lavoro l’IBAN del conto di Banca Profilo e chiedi di utilizzarlo per i prossimi accrediti dello stipendio. Puoi consultare l’IBAN direttamente nell’App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Invio e richiesta di denaro",
    "q": "Come posso inviare o richiedere denaro a un contatto?",
    "a": "Nell’App Tinaba utilizza la funzione Invia e Richiedi denaro per selezionare un contatto e indicare l’importo. Il trasferimento è immediato e non prevede commissioni."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Gruppi e raccolte",
    "q": "Come funzionano i Gruppi per condividere le spese?",
    "a": "Puoi creare un Gruppo dall’area Community dell’App Tinaba, invitare i partecipanti e raccogliere le rispettive quote per gestire spese comuni. I partecipanti devono avere un conto attivo."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Gruppi e raccolte",
    "q": "Come posso creare e condividere una raccolta fondi?",
    "a": "Direttamente dall'App Tinaba vai nella sezione Community e potrai creare la tua raccolta in pochi semplici step."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Domiciliazioni e addebiti diretti",
    "q": "Che cos’è un addebito diretto SEPA (SDD)?",
    "a": "È un pagamento disposto dal creditore sulla base di un mandato con cui lo autorizzi ad addebitare il tuo conto, ad esempio per le utenze domestiche"
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Domiciliazioni e addebiti diretti",
    "q": "Come posso domiciliare una bolletta sul conto?",
    "a": "Comunica il tuo IBAN al fornitore e autorizza il mandato di addebito secondo le modalità da lui previste. Una volta attivato, potrai consultare la domiciliazione nell’App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Domiciliazioni e addebiti diretti",
    "q": "Come posso controllare, modificare o revocare un addebito diretto?",
    "a": "Dalla sezione Operazioni dell’App Tinaba accedi ad Addebiti Diretti per consultare lo stato delle domiciliazioni e le opzioni disponibili. Puoi modificare la fonte di addebito tra conto, Gruppo o Salvadanaio, oppure revocare il mandato."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Domiciliazioni e addebiti diretti",
    "q": "Da dove vengono addebitate le domiciliazioni e quanto costano?",
    "a": "L’addebito utilizza la disponibilità del conto di Banca Profilo o del Gruppo eventualmente selezionato, non il saldo della carta prepagata. L’attivazione e la gestione delle domiciliazioni non prevedono commissioni aggiuntive."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Domiciliazioni e addebiti diretti",
    "q": "Cosa succede se non ho fondi sufficienti per un addebito diretto?",
    "a": "Riceverai un avviso nell’App Tinaba o via email. Se è stato selezionato un Gruppo, può essere tentato l’addebito sul conto dell’intestatario del contratto con il creditore. Assicurati di ripristinare la disponibilità e verifica l’esito dell’operazione."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Pagamenti in App",
    "q": "Dove posso pagare direttamente con l’App Tinaba?",
    "a": "Puoi utilizzare i pagamenti in App presso gli esercenti convenzionati e, nei Paesi abilitati, presso la rete Alipay+. Consulta la sezione Negozi e la disponibilità del servizio nella tua App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Pagamenti in App",
    "q": "Come funzionano i pagamenti con Alipay+?",
    "a": "Presso i negozi abilitati al circuito Alipay+, puoi pagare inquadrando il QR Code dell'eserente, oppure facendo inquadrare in cassa il tuo QR Code generato in App Tinaba. Al momento del pagamento ti verrà chiesto di confermare l’importo direttamente in App."
  },
  {
    "scope": "Privati",
    "l1": "Pagamenti e trasferimenti",
    "l2": "Pagamenti in App",
    "q": "Come posso pagare il carburante dall’App Tinaba?",
    "a": "Presso le stazioni IP MATIC aderenti, apri la funzione dedicata nell’App Tinaba, scegli la pompa e l’importo e segui le indicazioni per effettuare il rifornimento."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Che cos’è il Conto Deposito di Banca Profilo?",
    "a": "È un prodotto bancario che permette di vincolare una somma per una durata stabilita e maturare interessi alle condizioni sottoscritte. Puoi scegliere tra le offerte disponibili nell’App Tinaba e consultare il relativo Foglio Informativo."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Come posso aprire un Conto Deposito?",
    "a": "Se hai già un conto di Banca Profilo attivo, accedi a I tuoi soldi, Conti Deposito nell’App Tinaba. Fai una simulazione scegliendo importo e durata, leggi i documenti e conferma l’apertura. L’importo minimo è pari a 1.000 €."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Quanti Conti Deposito posso aprire e quali sono i limiti?",
    "a": "Puoi aprire quanti Conti Deposito desideri senza alcun limite."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Posso modificare la durata o aggiungere somme a un Conto Deposito attivo?",
    "a": "Dopo l’attivazione non puoi modificare la durata del vincolo né aumentare la somma di quel deposito. Se desideri vincolare altri risparmi, puoi aprire un nuovo Conto Deposito alle condizioni disponibili."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Cosa succede alla scadenza del Conto Deposito?",
    "a": "Alla scadenza, il capitale residuo e gli interessi maturati, al netto delle imposte applicabili, vengono riaccreditati sul conto entro un limite massimo di 2 giorni lavorativi. Puoi valutare di attivare un nuovo vincolo scegliendo tra le offerte disponibili."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Come funziona il rinnovo del Conto Deposito?",
    "a": "Alla scadenza del conto deposito il capitale sarà riaccreditato sul tuo wallet entro 2 giorni lavorativi. Potrai aprirne uno nuovo direttamente in App scegliendo importo e durata secondo le tue preferenze."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Posso svincolare il Conto Deposito prima della scadenza?",
    "a": "Si, puoi richiedere lo svincolo totale o parziale delle somme. In caso di svincolo parziale, gli interessi a scadenza maturano sulla somma che rimane vincolata; in caso di svincolo totale anticipato non riceverai alcun tasso di interesse."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Quali sono i costi, le imposte e la differenza tra tasso lordo e netto?",
    "a": "Il Conto Deposito non prevede spese di apertura o gestione. Il tasso lordo esprime gli interessi prima della ritenuta fiscale; il netto tiene conto della ritenuta."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Dove posso consultare i tassi e le durate disponibili?",
    "a": "Nell’App Tinaba, dalla sezione Conto Deposito, consulta le soluzioni disponibili e simula il rendimento. Tasso, durata e condizioni vengono indicati prima dell’apertura. Per le offerte promozionali leggi il Foglio Informativo e le condizioni dell’iniziativa."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Deposito",
    "q": "Come posso accedere ai tassi dedicati ai clienti Premium?",
    "a": "Puoi attivare la Membership Premium dall’App Tinaba. Per beneficiare dei tassi dedicati dovrai avere la membership attiva prima dell'apertura del conto deposito e mantenerlo attivo per tutta la durata del vincolo. In caso di mancato rinnovo o disattivazione della membership prima della scadenza, ti sarà corrisposto il tasso riservato ai clienti Start."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Che cos’è il RoboAdvisor di Banca Profilo?",
    "a": "È il servizio di gestione patrimoniale di Banca Profilo accessibile dall’App Tinaba. Il team di Wealth Management gestisce i portafogli, avvalendosi della tecnologia AI di Sphere (MDOTM) per analisi, ottimizzazione e ribilanciamento, con validazione da parte del team di Banca Profilo."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Come posso attivare il RoboAdvisor e qual è l’importo minimo?",
    "a": "Per attivare il RoboAdvisor, entra in App, neòlla sezione dedicata e fai una simulazione impostando l’importo investito (a partire da 2.000 euro) e il Piano di Accumulo: cmpila il questionario MiFID, scegli la linea di gestione e il Profilo fra gli 8 disponibili. Potrai finalizzare l'apertura del servizio firmando tramite OTP via SMS."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Come funziona un Piano di Accumulo del Capitale (PAC)?",
    "a": "Con il PAC puoi impostare versamenti mensili automatici a partire da 50 €. Puoi attivarlo e modificare l’importo dall’App Tinaba, secondo le condizioni del servizio. I versamenti incrementano il capitale investito."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Come posso modificare il profilo di investimento?",
    "a": "Nell’App Tinaba puoi consultare i profili disponibili e richiedere una modifica, nel rispetto delle valutazioni di adeguatezza. Le prime cinque variazioni annuali sono gratuite, secondo le condizioni del servizio."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Posso modificare l’importo investito o disinvestire?",
    "a": "Sì, puoi richiedere versamenti aggiuntivi, una riduzione del capitale o il disinvestimento direttamente dall’App Tinaba nella sezione RoboAdvisor."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Il mio investimento può perdere valore?",
    "a": "Sì, trattandosi di un investimento è necessario che tu sia consapevole che questo può accadere e che dipenderà dall’andamento dei mercati. Puoi visualizzare in ogni momento la posizione aggiornata del tuo investimento quando vuoi, comodamente dall’App. Inoltre, riceverai il Rendiconto di Gestione su base trimestrale dove potrai vedere la posizione investita e la sua valorizzazione."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "RoboAdvisor",
    "q": "Quali sono le commissioni del RoboAdvisor?",
    "a": "è prevista una commissione di gestione, calcolata su base annua (IVA esclusa), in base all’importo investito:\n – Fino a 19.999€: 1,00%\n – Da 20.000€ a 199.999€: 0,70%\n – Da 200.000€ a 999.999€: 0,50%\n – Oltre 1.000.000€: 0,40%\nNon sono previste commissioni di negoziazione, performance, sottoscrizione o rimborso. Il cambio profilo è gratuito fino a 5 volte all’anno, ulteriori cambi prevedono un costo di 10€ l’uno. Gli ETF utilizzati hanno una commissione media dello 0,25%."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Che cos’è il Conto Titoli di Banca Profilo e come funziona?",
    "a": "Il Conto Titoli è uno strumento avanzato che ti consente di acquistare, vendere e detenere titoli, tra cui azioni, obbligazioni, ETF e fondi comuni, in modo semplice e completamente digitale, a differenza di un conto corrente tradizionale, progettato per le operazioni quotidiane che non riguardano strumenti finanziari."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Chi può aprire il Conto Titoli e come si attiva?",
    "a": "Tutti gli utenti maggiorenni che sono registrati a Tinaba. Il Conto Titoli offerto da Banca Profilo non è disponibile per utenti minorenni. Accedi all’App e vai alla sezione “I tuoi soldi”. Da qui, seleziona “Conto Titoli” e segui i semplici passaggi per completare l’apertura. Durante il processo verrà aperto anche un conto corrente dedicato alla gestione della liquidità. L’apertura del Conto Titoli offerto da Banca Profilo è gratuita, e pagherai solo le commissioni sulle operazioni che deciderai di effettuare."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Quali strumenti finanziari posso acquistare e dove li trovo?",
    "a": "Con il Conto Titoli offerto da Banca Profilo, puoi detenere una vasta gamma di strumenti finanziari, tra cui ETF e altri prodotti strategici. L’universo investibile è selezionato di volta in volta dai nostri esperti. Il mercato di riferimento è Borsa Italiana. Al momento, sono esclusi, come tipologie di strumenti finanziari, i fondi comuni e i prodotti assicurativi. L’offerta è in continua evoluzione!"
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Come posso trasferire denaro sul Conto Titoli?",
    "a": "Per poter procedere con gli acquisti sul Conto Titoli offerto da Banca Profilo è necessario che il tuo Conto Titoli abbia un saldo: ti basta accedere alla sezione Conto Titoli e aggiungere fondi direttamente in quella sezione. La ricarica sarà in tempo reale e vedrai subito l’operazione tra i movimenti del tuo Wallet."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Come vengono eseguiti gli ordini?",
    "a": "Gli ordini vengono eseguiti “al meglio”. Gli ordini al meglio vengono eseguiti con maggiore probabilità e rapidità; tuttavia, a differenza degli ordini con limite di prezzo, non forniscono alcuna sicurezza in relazione al prezzo e potrebbero essere eseguiti a un prezzo decisamente superiore o inferiore a quello denaro o lettera consultato al momento dell’invio."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Posso inserire un ordine quando il mercato è chiuso?",
    "a": "Sì è possibile, in tal caso l’ordine risulterà in status “parking”. Riceverai una notifica informativa in App e sarai aggiornato non appena l’operazione di acquisto/vendita verrà conclusa."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Cosa significano gli stati di un ordine?",
    "a": "Qui di seguito i possibili stati associati a un ordine:\n\n- In corso: quando l’operazione è in corso ed il mercato aperto\n\n- Parcheggiato: stato presente in caso di esecuzione di ordini a mercato chiuso\n\n- Parzialmente eseguito: stato che indica che l’operazione è stata eseguita, ma è stata comprata/venduta solo una parte della quantità richiesta. La quantità residua non verrà mai eseguita.\n\n- Eseguito: operazioni correttamente eseguite sul mercato ma non ancora contabilizzate\n\n- Contabilizzato: Operazioni eseguite, contabilizzate quindi finalizzate correttamente\n\n- Fallito: Operazioni che non sono andare a buon fine\n\n- Annullato: stato possibile solo per gli ordini inseriti a mercato chiuso”"
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Quando viene resa disponibile la liquidità dopo una vendita?",
    "a": "I proventi della vendita diventano disponibili dopo il regolamento dell’operazione, secondo i tempi previsti per il mercato e lo strumento. Consulta lo stato dell’ordine e i movimenti del conto dedicato."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Perché una parte della mia liquidità risulta accantonata?",
    "a": "In fase di inserimento di un ordine di acquisto o di vendita Banca Profilo riserverà della liquidità per garantire il regolamento dell’operazione o il pagamento delle eventuali imposte. A regolamento avvenuto la liquidità rimanente nel dossier sarà totalmente libera per essere da te impiegata in altri investimenti."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Posso trasferire titoli da un altro intermediario al Conto Titoli di Banca Profilo?",
    "a": "Sì, è possibile richiedere il trasferimento dei tuoi titoli detenuti presso altri intermediari bancari e/o finanziari sul Conto Titoli offerto da Banca Profilo purché quest’ultimi rientrino nell’offerta prevista, al momento della richiesta."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Quali costi e commissioni prevede il Conto Titoli?",
    "a": "Non sono previsti costi di apertura né di gestione per il Conto Titoli offerto da Banca Profilo, questo lo rende un’opzione accessibile per tutti. Sono previsti solo costi relativi alle commissioni di negoziazione e all’esecuzione di singole operazioni."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "È prevista l’imposta di bollo sul Conto Titoli?",
    "a": "Sì, è previsto il pagamento dell’imposta di bollo del dossier titoli e del conto corrente trimestralmente che verrà addebitata trimestralmente sul conto corrente accessorio al Conto Titoli offferto da Banca Profilo, come previsto per “D.P.R. 26 ottobre 1972, n. 642” e calcolata secondo i dettami del “D.L. 98/2011”"
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Quali regimi fiscali sono disponibili per il Conto Titoli?",
    "a": "Con il Conto Titoli offerto da Banca Profilo tramite l’App Tinaba hai accesso ad una fiscalità semplificata, ovvero se scegli il regime fiscale Amministrato, Banca Profilo si occupa di calcolare e versare in automatico per te le imposte generate dalla tua attività di investimento. Qualora volessi optare per l’applicazione del Regime Dichiarativo dovrai fornire al Servizio Clienti, che è a tua disposizione dal lunedì al venerdì 9-19 al numero 800694950 e all’indirizzo e-mail tinaba@bancaprofilo.ituna richiesta scritta (con data e firma autografa) in cui dichiari tale volontà per il tuo Deposito; in caso di applicazione del Regime Dichiarativo, come richiesto dalla normativa vigente, sarai tu stesso in fase di Dichiarazione dei Redditi a dichiarare i guadagni ottenuti dall’attività di investimento, pagando le relative imposte. A supporto della tua dichiarazione, la Banca produrrà una certificazione delle operazioni relative a redditi diversi di natura finanziaria (di cui all’art. 67, comma 1, del T.U.I.R.) per le quali il contribuente non ha esercitato l’opzione di cui agli artt. 6 e 7 del D.Lgs. n. 461/97."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Posso trasferire le minusvalenze maturate presso un altro intermediario?",
    "a": "Sì, puoi inviare l’originale della certificazioni di minusvalenza al seguente indirizzo di posta fisico Via Cerva 28, 20122 Milano accompagnandola con la tua richiesta firmata di caricare le minusvalenze sulla tua app Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Quali sono i rischi e le tutele del Conto Titoli?",
    "a": "il Conto Titoli disponibile tramite l’App Tinaba è aperto presso Banca Profilo che è consorziata al “Fondo Interbancario di Tutela dei Depositi (FITD)”; di conseguenza, il deposito è soggetto alle tutele previste dalla normativa vigente ed in caso di insolvenza della banca le stesse vengono attivate a protezione degli investitori. Invece per i Titoli da te detenuti non esiste un rischio banca."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Quali documenti di rendicontazione sono disponibili?",
    "a": "La rendicontazione è distinta a seconda dei prodotti offerti da Banca Profilo ovvero tra conto corrente accessorio al Conto Titoli e il Conto Titoli; per il conto corrente forniremo l’estratto conto, il Documento di Sintesi e il Riepilogo delle Spese, mentre per il Conto Titoli è disponibile l’estratto conto e il rendiconto consulenze."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Conto Titoli",
    "q": "Come posso chiudere il Conto Titoli e in quanto tempo?",
    "a": "Puoi richiedere la chiusura del tuo Conto Titoli direttamente in App, ti ricordiamo che prima di procedere con la richiesta di chiusura dovrai aver venduto tutti i titoli presenti nel tuo Portafoglio. Ricorda che il mantenimento del tuo Conto Titoli è gratuito e puoi aspettare il momento giusto per riprendere ad investire​. Per qualsiasi necessità ed informazione puoi contattare il nostro Servizio Clienti che ti seguirà attentamente."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come posso attivare il servizio Cripto?",
    "a": "Per attivare il servizio Cripto prestato da CheckSig tramite la App Tinaba, accedi alla sezione Cripto della App Tinaba e segui la procedura, accettando i Termini e le Condizioni di CheckSig."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Quali misure di sicurezza sono adottate per il servizio Cripto?",
    "a": "Il servizio Cripto prestato da CheckSig tramite la App Tinaba è fornito da un prestatore di servizi per le Cripto-attività (CASP) autorizzato da Consob ai sensi del regolamento europeo MiCAR. CheckSig adotta misure di protezione e custodia, dispone di coperture assicurative e di attestazioni SOC. Questi presidi non eliminano i rischi legati alle Cripto-attività, il cui valore può variare anche fino alla perdita integrale del capitale."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Un utente minorenne può accedere al servizio Cripto?",
    "a": "No, il servizio Cripto prestato da CheckSig tramite la App Tinaba è riservato agli utenti maggiorenni."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Quali sono le commissioni di acquisto e vendita del servizio Cripto?",
    "a": "Le commissioni applicate al servizio Cripto prestato da CheckSig tramite la App Tinaba sono pari al 2,49% del controvalore dell’operazione per i clienti Start e all’1,99% per i clienti Premium, IVA inclusa. Comprendono tutti i costi della transazione, incluso quello del broker, e sono mostrate prima della conferma dell’operazione."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Sono previsti costi di attivazione del servizio Cripto?",
    "a": "No, l’attivazione del servizio Cripto prestato da CheckSig tramite la App Tinaba non prevede costi."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Sono previsti costi di custodia per le Cripto-attività acquistate con il servizio Cripto?",
    "a": "No, il servizio Cripto prestato da CheckSig tramite la App Tinaba non prevede costi per la custodia delle Cripto acquistate."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Quali sono i limiti operativi del servizio Cripto?",
    "a": "Al servizio Cripto prestato da CheckSig tramite la App Tinaba si applicano limiti per le operazioni di acquisto e vendita. Puoi consultare i limiti aggiornati direttamente nella App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come posso acquistare Cripto-attività con il servizio Cripto?",
    "a": "Per acquistare Cripto-attività con il servizio Cripto prestato da CheckSig tramite la App Tinaba, accedi alla sezione Cripto della App Tinaba, seleziona la Cripto-attività che desideri acquistare e segui le indicazioni. Prima di confermare l’ordine puoi visualizzare il riepilogo dell’acquisto e le relative commissioni."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Posso trasferire Cripto-attività da o verso altri exchange o wallet esterni con il servizio Cripto?",
    "a": "No, il servizio Cripto prestato da CheckSig tramite la App Tinaba non consente di inviare o ricevere Cripto-attività da altri account, exchange o wallet esterni."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Posso annullare un ordine già confermato nel servizio Cripto?",
    "a": "No, gli ordini di acquisto o vendita effettuati nell’ambito del servizio Cripto prestato da CheckSig tramite la App Tinaba non possono essere annullati."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Dove posso consultare lo storico delle operazioni del servizio Cripto?",
    "a": "Puoi consultare lo storico delle operazioni del servizio Cripto prestato da CheckSig tramite la App Tinaba accedendo alla sezione Cripto dalla Home della App Tinaba. Trovi i dettagli relativi allo stato, alla data e all’ora di ciascuna operazione."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Dove posso visualizzare le Cripto-attività acquistate con il servizio Cripto?",
    "a": "Una volta eseguito l’ordine nell’ambito del servizio Cripto prestato da CheckSig tramite la App Tinaba, le Cripto-attività acquistate sono disponibili e visualizzabili nella sezione Cripto della App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come posso attivare un acquisto ricorrente con il servizio Cripto?",
    "a": "Per attivare un acquisto ricorrente del servizio Cripto prestato da CheckSig tramite la App Tinaba, accedi alla sezione Cripto dalla Home o dalla sezione “I tuoi soldi” della App Tinaba. Seleziona la Cripto desiderata, premi “Attiva un acquisto ricorrente” e imposta l’importo, la frequenza e la data di inizio. Gli importi consentiti sono indicati nella App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Dove posso consultare gli acquisti ricorrenti attivati con il servizio Cripto?",
    "a": "Per consultare gli acquisti ricorrenti del servizio Cripto prestato da CheckSig tramite la App Tinaba, accedi alla sezione Cripto della App Tinaba e seleziona “Gestisci i tuoi acquisti ricorrenti”. Potrai visualizzare gli acquisti attivi e consultarne i dettagli."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Posso modificare o interrompere un acquisto ricorrente del servizio Cripto?",
    "a": "Sì. Per gestire un acquisto ricorrente del servizio Cripto prestato da CheckSig tramite la App Tinaba, accedi alla sezione Cripto della App Tinaba, seleziona l’acquisto e modifica l’importo, la frequenza o la data di inizio. Per interromperlo, seleziona “Elimina questo acquisto”."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Perché un acquisto ricorrente del servizio Cripto non è andato a buon fine?",
    "a": "Nell’ambito del servizio Cripto prestato da CheckSig tramite la App Tinaba, l’acquisto ricorrente può non essere eseguito se il saldo disponibile è insufficiente o se si verifica un problema tecnico. Riceverai una comunicazione via e-mail con le informazioni sull’esito dell’operazione. Se i fondi non sono sufficienti, puoi ricaricare il conto ed effettuare un nuovo acquisto manuale."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Cosa posso fare in caso di un problema tecnico durante un acquisto ricorrente del servizio Cripto?",
    "a": "Se riscontri un problema tecnico con un acquisto ricorrente del servizio Cripto prestato da CheckSig tramite la App Tinaba, verifica lo stato dell’operazione nella sezione Cripto della App Tinaba. Se hai bisogno di supporto, contatta il Servizio Clienti."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come viene gestita l’imposta di bollo nel servizio Cripto?",
    "a": "Per le Cripto-attività custodite nell’ambito del servizio Cripto prestato da CheckSig tramite la App Tinaba, l’imposta di bollo è calcolata e versata automaticamente da CheckSig, indipendentemente dal regime fiscale scelto. La frequenza è stabilita da CheckSig e attualmente è trimestrale."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Promozioni e cashback",
    "q": "Dove posso consultare le promozioni in corso?",
    "a": "All'interno ell'App Tinaba, nella sezione Valore per Te (accessibile dal tuo profilo, dai preferiti in Homepage oppure da Community), trovi tutte le iniziative e i vantaggi a te riservati. Per maggiori dettagli, nella pagina Promozioni e regolamenti del sito, trovi i relativi regolamenti completi."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Promozioni e cashback",
    "q": "Come posso aderire a una promozione o inserire un codice promozionale?",
    "a": "Segui le istruzioni nel regolamento della promozione. In base all’iniziativa, può essere necessario inserire un codice durante l’apertura del conto o all’attivazione del prodotto, oppure aderire tramite un percorso dedicato."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Promozioni e cashback",
    "q": "Non ho ricevuto il bonus o il cashback. Cosa posso fare?",
    "a": "Controlla i requisiti, le scadenze e le tempistiche di accredito nel regolamento dell’iniziativa. Se il termine previsto è trascorso, contatta il Servizio Clienti indicando la promozione a cui hai aderito."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Invita un amico",
    "q": "Come funziona Invita un amico?",
    "a": "Dalla sezione Community, Invita un amico, dell’App Tinaba trovi il tuo codice da condividere. Chi inviti deve utilizzare il codice e rispettare le condizioni di apertura e operatività previste dal regolamento vigente. Benefici e requisiti possono variare a seconda del piano e dell’iniziativa."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Invita un amico",
    "q": "Quando ricevo il bonus per un invito?",
    "a": "Il riconoscimento avviene quando sono soddisfatte le condizioni del regolamento applicabile, entro i termini indicati. Verifica che il codice sia stato utilizzato secondo le modalità previste."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Power",
    "q": "Che cos’è Power e quanto costa?",
    "a": "Power è un credito commissionale che puoi utilizzare per risparmiare sulle commissioni in App Tinaba. Ogni ricarica attribuisce un credito pari al doppio dell’importo pagato. Puoi acquistare Power dalla sezione dedicata in App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Power",
    "q": "Per quali operazioni posso usare il credito Power?",
    "a": "Il credito Power può coprire le commissioni di ricariche, bonifici, carta fisica Nexi e commissioni del RoboAdvisor di Banca Profilo."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Power",
    "q": "Quanto credito Power posso acquistare?",
    "a": "Con il piano Start puoi acquistare fino a 50 € di ricariche annue, corrispondenti a 100 € di credito; con Premium fino a 100 € di ricariche, corrispondenti a 200 € di credito, inclusa la prima ricarica prevista in omaggio."
  },
  {
    "scope": "Privati",
    "l1": "Promozioni e vantaggi",
    "l2": "Power",
    "q": "Dove vedo il credito Power residuo e quando scade?",
    "a": "Dalla sezione Power in I tuoi soldi puoi consultare il credito residuo."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Attivazione e costi",
    "q": "Quanto costa la Membership Premium?",
    "a": "Puoi scegliere la Membership Premium con pagamento mensile di 5,99 € o annuale di 49,99 €."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Attivazione e costi",
    "q": "Come posso attivare la Membership Premium?",
    "a": "Puoi scegliere la Membership Premium durante la procedura di apertura del conto oppure attivarla successivamente dall’App Tinaba. Seleziona la periodicità di pagamento e prendi visione delle condizioni prima di confermare."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Vantaggi e servizi",
    "q": "Quali sono i vantaggi della Membership Premium?",
    "a": "Con la Membership Premium ottieni numerosi vantaggi, cashback e sconti. Ecco un riepilogo di cosa riceverai:\n\n-Ricariche del wallet tramite carta illimitate gratuite (invece che al costo di 1,49€ con Tinaba Start per importi sotto i 150€)\n\n-Ricariche della carta illimitate e gratuite sopra i 20€ (con Tinaba Start sono disponibili 2 ricariche gratuite al mese)\n\n-5 bollettini, MAV, bollo, PagoPA e RAV senza alcuna commissione (anziché 2,50€ ognuno)\n\n-Bonifici gratuiti e illimitati (con Tinaba Start hai 4 bonifici gratis al mese)\n\n-Prelievi da qualsiasi ATM illimitati e gratuiti (con Tinaba Start hai 12 prelievi ATM gratuiti all’anno)\n\n-Accesso a un portale dedicato di sconti su più di 500 grandi brand che si aggiornano quotidianamente. Li trovi tutti alla voce “Sconti” della sezione “Negozi”\n\n-1€ di cashback al mese per l’accredito dello stipendio e 1€ per l’attivazione di due addebiti diretti, fino a un totale di 2€ di cashback al mese\n\n-10€ di credito Power regalo da spendere per le commissioni in App\n\n-Raccolte fondi aperte a tutte le modalità di pagamento senza limiti (con Tinaba Start puoi crearne al massimo 3 aperte a tutti)​\n\n-Promozioni dedicate che si aggiornano continuamente"
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Vantaggi e servizi",
    "q": "Come posso ottenere il cashback mensile con Premium?",
    "a": "Puoi ottenere 1 € di cashback al mese per l’accredito dello stipendio e 1 € per due addebiti diretti nel mese, fino a 2 € complessivi ogni mese."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Vantaggi e servizi",
    "q": "Dove trovo gli sconti riservati ai clienti Premium?",
    "a": "Nell’App Tinaba accedi alla sezione dedicata agli sconti e consulta le offerte disponibili dei partner, con le rispettive condizioni e scadenze."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Gestione della Membership",
    "q": "Come posso gestire il rinnovo della Membership Premium?",
    "a": "Entra in App e fi tap sulla tua foto Profilo: visualizzerai Tinaba Premium - Gestisci. Da qui potrai modificare la frequenza di addebito, le modalità di rinnovo e eventualmente disattivare la membership."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Gestione della Membership",
    "q": "Perché la mia Membership Premium risulta sospesa?",
    "a": "La sospensione può derivare dal mancato pagamento del canone. Verifica la disponibilità sul conto di Banca Profilo e le indicazioni riportate nell’App Tinaba."
  },
  {
    "scope": "Privati",
    "l1": "Membership Premium",
    "l2": "Gestione della Membership",
    "q": "Come posso disattivare la Membership Premium?",
    "a": "Entra in App e fi tap sulla tua foto Profilo: visualizzerai Tinaba Premium - Gestisci. Da qui potrai richiedere il recessoai sensi del contratto da te sottoscritto."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Sicurezza e tutela",
    "q": "Come viene tutelata la sicurezza del mio conto?",
    "a": "Banca Profilo presidia la sicurezza dei servizi attraverso sistemi tecnologici, team specializzati e procedure di controllo. Un impegno quotidiano che comprende la protezione dei dati, la prevenzione del riciclaggio e il rispetto della normativa, accompagnando l’evoluzione dei servizi che utilizzi."
  },
  {
    "scope": "Privati",
    "l1": "Accesso e sicurezza",
    "l2": "Sicurezza e tutela",
    "q": "La sicurezza del mio conto è gestita solo da sistemi automatici?",
    "a": "No. In Banca Profilo, la tecnologia lavora insieme alle persone. Ai sistemi automatizzati di monitoraggio si affiancano professionisti specializzati, che analizzano le segnalazioni e intervengono nelle situazioni che richiedono ulteriori verifiche. Perché la tecnologia è fondamentale, ma il valore delle competenze umane resta centrale."
  },
  {
    "scope": "Privati",
    "l1": "Accesso e sicurezza",
    "l2": "Sicurezza e tutela",
    "q": "Il conto che utilizzo tramite l’App Tinaba è un conto di una banca italiana?",
    "a": "Sì. Il conto che gestisci attraverso l’App Tinaba è un conto di Banca Profilo, banca italiana soggetta alla vigilanza della Banca d’Italia e alla normativa bancaria italiana ed europea.\n\nQuesto significa poter contare sulla semplicità di un’esperienza completamente digitale, con alle spalle le competenze, i professionisti e i controlli di un istituto bancario che opera nel rispetto delle disposizioni delle Autorità di Vigilanza."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Sicurezza e tutela",
    "q": "I soldi depositati sul mio conto sono tutelati?",
    "a": "Il conto Tinaba è un conto corrente di Banca Profilo. I depositi ammissibili sono tutelati dal Fondo Interbancario di Tutela dei Depositi (FITD), secondo quanto previsto dalla normativa vigente, fino a 100.000 euro per depositante e per banca."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Accesso all’App e credenziali",
    "q": "Come vengono protetti l’accesso e i pagamenti nell’App Tinaba?",
    "a": "L’App Tinaba prevede credenziali e strumenti di autenticazione per verificare l’identità e autorizzare le operazioni. Imposta i dispositivi e i codici di sicurezza secondo le istruzioni in App e non condividerli con nessuno."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Accesso all’App e credenziali",
    "q": "Come posso recuperare il codice di accesso o il PIN dispositivo?",
    "a": "Se hai dimenticato il tuo codice di accesso o il pin dispositivo, apri l’App Tinaba alla pagina di login e clicca su: “Hai dimenticato il tuo codice d’accesso?”. Quindi segui le istruzioni in App Tinaba, ti invieremo dei codici di sicurezza provvisori via email e SMS (per la tua sicurezza utilizzeremo i recapiti che hai validato in fase di registrazione). Una volta inseriti, potrai procedere al reset del codice di accesso e del pin dispositivo."
  },
  {
    "scope": "Privati",
    "l1": "Accesso e sicurezza",
    "l2": "Accesso all’App e credenziali",
    "q": "Come posso accedere all’App Tinaba da un nuovo smartphone?",
    "a": "Scarica l’App Tinaba sul nuovo dispositivo, accedi con le tue credenziali e segui le verifiche di sicurezza richieste per associare il dispositivo al conto."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Frodi e operazioni non riconosciute",
    "q": "Cosa posso fare se perdo lo smartphone o sospetto un accesso non autorizzato?",
    "a": "Contatta tempestivamente il Servizio Clienti usando i recapiti ufficiali, per proteggere l’accesso al conto. Se temi che la carta sia compromessa, contatta anche Nexi per bloccarla. Non fornire codici o password a chi ti contatta."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Frodi e operazioni non riconosciute",
    "q": "Come posso riconoscere una comunicazione fraudolenta?",
    "a": "Diffida di messaggi inattesi che chiedono credenziali, codici di autorizzazione, dati della carta o bonifici urgenti. Non aprire link sospetti e non condividere i codici. Verifica sempre le richieste contattando il Servizio Clienti attraverso i recapiti ufficiali."
  },
  {
    "scope": "Privati e Business",
    "l1": "Accesso e sicurezza",
    "l2": "Frodi e operazioni non riconosciute",
    "q": "Cosa devo fare se non riconosco un’operazione sul mio conto?",
    "a": "Contatta subito il Servizio Clienti. Se l’operazione riguarda la carta, contatta il Servizio clienti Nexi."
  },
  {
    "scope": "Privati e Business",
    "l1": "Documenti e trasparenza",
    "l2": "Documenti contrattuali e informativi",
    "q": "Dove trovo i Fogli Informativi e le condizioni contrattuali?",
    "a": "Nella sezione Trasparenza Bancaria del sito di Tinaba di Banca Profilo trovi i documenti informativi dei servizi e dei prodotti bancari e finanziari offerti tramite l’App Tinaba."
  },
  {
    "scope": "Privati e Business",
    "l1": "Documenti e trasparenza",
    "l2": "Documenti contrattuali e informativi",
    "q": "Dove posso consultare le condizioni economiche dei prodotti?",
    "a": "Consulta il Foglio Informativo del prodotto nella sezione Trasparenza Bancaria e il confronto tra i piani per i servizi del conto."
  },
  {
    "scope": "Privati",
    "l1": "Documenti e trasparenza",
    "l2": "Estratti conto e rendicontazione",
    "q": "Dove posso trovare gli estratti conto e i documenti periodici?",
    "a": "Consulta la sezione Documenti dell’App Tinaba, scegliendo il rapporto e il periodo di riferimento."
  },
  {
    "scope": "Privati",
    "l1": "Documenti e trasparenza",
    "l2": "Estratti conto e rendicontazione",
    "q": "Come posso ottenere saldo e giacenza media per l’ISEE?",
    "a": "Per la documentazione relativa al conto e alla giacenza media dell’anno di riferimento, consulta la sezione Documenti dell’App Tinaba. Se si tratta di documentazione riguardante un conto non più attivo, contatta il Servizio Clienti."
  },
  {
    "scope": "Privati e Business",
    "l1": "Documenti e trasparenza",
    "l2": "Reclami e contatti",
    "q": "Come posso contattare il Servizio Clienti?",
    "a": "Puoi contattare il Servizio Clienti al numero 800 694 950 (dall’estero +39 02 9867 0060) oppure tramite i canali di assistenza WhatsApp o via chat (accessibile si a da App che da web). Siamo dispoibili dal lunedì al venerdì dalle 9.00 alle 17.00."
  },
  {
    "scope": "Privati e Business",
    "l1": "Documenti e trasparenza",
    "l2": "Reclami e contatti",
    "q": "Come posso presentare un reclamo a Banca Profilo?",
    "a": "Per un reclamo sui servizi bancari e finanziari accedi alla pagina Reclami e disconoscimenti. Sono disponibili le modalità ufficiali tramite PEC canalidigitali_bprofilo@legalmail.it oppure raccomandata A/R all’indirizzo della sede legale della banca."
  },
  {
    "scope": "Business",
    "l1": "Aprire un conto Business",
    "l2": "Informazioni sul conto",
    "q": "Il conto Business di Banca Profilo ha un IBAN italiano?",
    "a": "Sì, l’offerta Business include un conto corrente di Banca Profilo con IBAN italiano, accessibile attraverso il canale digitale."
  },
  {
    "scope": "Business",
    "l1": "Aprire un conto Business",
    "l2": "Apertura e requisiti",
    "q": "Chi può aprire il conto Business di Banca Profilo?",
    "a": "Possono aprire un conto business offerto da Banca Profilo attraverso l’App Tinaba tutte le tipologie di P.IVA, dai liberi professionisti alle società. Tinaba offre servizi innovativi sia ad attività commerciali (Incassi, promozioni, marketing, delivery…) che ad aziende che hanno bisogno di gestire le attività del proprio personale (gestione stipendi, casse aziendali, trasferte e rimborsi spese…)"
  },
  {
    "scope": "Business",
    "l1": "Aprire un conto Business",
    "l2": "Apertura e requisiti",
    "q": "Come posso aprire il conto Business e quando sarà attivo?",
    "a": "Dal sito di Tinaba di Banca Profilo seleziona l’apertura del conto Business, inserisci i dati e i documenti richiesti. Potrai riprendere la richiesta se la interrompi. L’attivazione avviene dopo il completamento delle verifiche di Banca Profilo."
  },
  {
    "scope": "Business",
    "l1": "Aprire un conto Business",
    "l2": "Apertura e requisiti",
    "q": "Quanto costa aprire e gestire il conto Business?",
    "a": "Consulta le condizioni economiche del conto Business di Banca Profilo nella sezione Trasparenza Bancaria e le condizioni dei servizi eventualmente abilitati."
  },
  {
    "scope": "Business",
    "l1": "Conto e gestione",
    "l2": "Gestione del conto",
    "q": "Posso avere un conto personale e uno Business?",
    "a": "Sì, il legale rappresentante o i titolari effettivi possono avere anche un conto personale, nel rispetto dei requisiti. Se sei già cliente privato puoi avviare la richiesta Business e gestire i profili abilitati attraverso le funzioni dedicate dell’App Tinaba."
  },
  {
    "scope": "Business",
    "l1": "Incassi e pagamenti",
    "l2": "Incassi e pagamenti",
    "q": "Quali pagamenti posso accettare con il servizio Business?",
    "a": "Puoi ricevere pagamenti dai clienti tramite l’App Tinaba. Se hai attivato i servizi collegati, puoi anche accettare i pagamenti del circuito Alipay+ e degli altri partner supportati, secondo le condizioni previste."
  },
  {
    "scope": "Business",
    "l1": "Incassi e pagamenti",
    "l2": "POS e QR code",
    "q": "Come funziona il POS Tinaba?",
    "a": "POS Tinaba è pensata per incassare in modo veloce e sicuro semplicemente mostrando ai tuoi clienti il QRCODE che viene generato una volta impostato l’importo dovuto. Puoi usare Pos Tinaba su smartphone, Tablet o pc in modalità web."
  },
  {
    "scope": "Business",
    "l1": "Incassi e pagamenti",
    "l2": "Incassi e pagamenti",
    "q": "Quali commissioni si applicano agli incassi?",
    "a": "Le commissioni dipendono dal mezzo di pagamento e dai servizi attivati. Consulta le condizioni Business, incluse quelle per accettare incassi tramite Alipay+ e altri circuiti."
  },
  {
    "scope": "Business",
    "l1": "Servizi per l’attività",
    "l2": "E-commerce e integrazioni",
    "q": "Come posso ricevere pagamenti sul mio sito di e-commerce?",
    "a": "Puoi integrare i metodi di pagamento supportati dal servizio Business nel tuo sito attraverso le soluzioni tecniche disponibili. Consulta le istruzioni di integrazione e le relative condizioni."
  },
  {
    "scope": "Business",
    "l1": "Servizi per l’attività",
    "l2": "Delivery e takeaway",
    "q": "Come funziona il servizio Delivery e Takeaway?",
    "a": "Se il servizio è abilitato, puoi configurare il catalogo dei prodotti e ricevere gli ordini effettuati dai clienti, con i dettagli e le notifiche previsti dal servizio."
  },
  {
    "scope": "Business",
    "l1": "Documenti e trasparenza",
    "l2": "Documenti e contatti",
    "q": "Dove trovo i documenti e le condizioni del conto Business?",
    "a": "Consulta la sezione Trasparenza Bancaria del sito e seleziona i documenti dedicati alla tua tipologia di attività. Per ulteriore supporto puoi rivolgerti al Servizio Clienti."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Cosa posso fare in caso di un problema tecnico durante un acquisto ricorrente del servizio Cripto?",
    "a": "Se riscontri un problema tecnico con un acquisto ricorrente del servizio Cripto prestato da CheckSig tramite la App Tinaba, verifica lo stato dell’operazione nella sezione Cripto della App Tinaba. Se hai bisogno di supporto, contatta il Servizio Clienti."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come viene gestita l’imposta di bollo nel servizio Cripto?",
    "a": "Per le Cripto-attività custodite nell’ambito del servizio Cripto prestato da CheckSig tramite la App Tinaba, l’imposta di bollo è calcolata e versata automaticamente da CheckSig, indipendentemente dal regime fiscale scelto. La frequenza è stabilita da CheckSig e attualmente è trimestrale."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Conto e carte",
    "q": "L’apertura del conto ha un costo?",
    "a": "L'apertura del conto Banca Profilo tramite l'App Tinaba è gratuita, non avrai nessun costo, anche l’imposta di bollo è a carico nosto."
  },
  {
    "scope": "Privati",
    "l1": "Aprire un conto",
    "l2": "Conto Minorenni",
    "q": "Quali sono i costi e i limiti del Conto Under 18?",
    "a": "Il Conto Under 18, riservato ai ragazzi dai 12 ai 17 anni con autorizzazione del genitore o tutore, non prevede canone né spese di apertura o imposta di bollo a carico del cliente. La carta prepagata Nexi Base, virtuale o fisica, e le ricariche sono gratuite.\n• Bonifici SEPA: gratuiti, fino a 1.500 € per operazione e al giorno.\n• Ricarica conto da carta esterna: gratuita, minimo 10 €; disponibilità massima e ricariche giornaliere del conto: 12.500 €.\n• Ricarica carta prepagata: fino a 1.000 € al giorno e 2.500 € al mese; saldo carta massimo 2.500 €.\n• Prelievi: 24 gratuiti per anno solare nell’UE, poi 2 €; fuori UE 4 €; massimo 250 € al giorno.\n• PagoPA/CBILL e MAV: 2 €; RAV: 2,50 € per operazione.\nIl tutore può impostare ulteriori limiti tramite il parental control."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Conto e carte",
    "q": "Come posso ricaricare la carta prepagata Nexi e quanto costa?",
    "a": "Dalla Home dell’App Tinaba, accedi a “La mia carta” , seleziona la ricarica e scegli l’importo.\n• Start: le prime 2 ricariche del mese sono gratuite sopra i 20  € ; le successive prevedono una commissione di 0,99 € ciascuna.\n• Premium: la ricarica della carta è gratuita\n• Under 18: la ricarica della carta è gratuita"
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Conto e carte",
    "q": "Quanto costa prelevare con la carta prepagata Nexi?",
    "a": "Puoi prelevare contante presso gli ATM con la carta prepagata fisica Nexi. In Italia e nell’UE:\n• Start: 12 prelievi gratuiti per anno solare, poi 2 € ciascuno.\n• Premium: prelievi gratuiti senza limiti di numero.\n• Under 18: 24 prelievi gratuiti per anno solare, poi 2 € ciascuno.\nFuori dall’UE il costo è di 4 € per prelievo per tutti i piani. Il limite complessivo giornaliero è di 250 €, con massimo 2 operazioni al giorno. L’ATM può applicare commissioni proprie; per le operazioni in valuta diversa dall’euro si applicano le condizioni di cambio previste dalla carta."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Conto e carte",
    "q": "Quali sono i costi del conto di Banca Profilo con il piano Start?",
    "a": "Non avrai nessun costo di canone per il mantenimento del conto, anche l’imposta di bollo è a carico nosto. Sono previste alcune commissioni per le operazioni in App oltre certi limiti. Le principali commissioni sono:\n• Carta fisica Nexi Base: 7,99 € una tantum.\n• Bonifici SEPA: 4 gratuiti al mese, poi 0,49 €.\n• Ricarica conto con carta esterna: prima gratuita; successivamente 1,49 € sotto 150 €, gratuita da 150 €.\n• Ricarica prepagata: 2 gratuite al mese da 20 €, poi 0,99 €; sotto 20 € sempre 0,99 €.\n• Prelievi ATM in UE: 12 gratuiti all’anno, poi 2 €; fuori UE 4 €.\n• PagoPA, bollettini, MAV, RAV e bollo auto: 2,50 € per operazione.\nPer il dettaglio consulta il Confronto tra Piano Premium e Start sul nostro sito."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Conto e carte",
    "q": "Quali sono i costi di emissione e sostituzione della carta prepagata Nexi?",
    "a": "La carta prepagata virtuale emessa da Nexi è totalmente gratuita e puoi usarla per pagare appena il tuo conto Banca Profilo è attivo. La carta fisica emessa da Nexi, invece, ha un costo di spedizione di 7,99€​."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Conto e carte",
    "q": "La chiusura del conto di Banca Profilo ha un costo?",
    "a": "No. La chiusura del conto di Banca Profilo aperto tramite l’App Tinaba è gratuita e non comporta penali."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Pagamenti e trasferimenti",
    "q": "Quanto costa fare un bonifico e quali sono i limiti?",
    "a": "I bonifici SEPA ordinari e istantanei hanno le seguenti condizioni:\n• Start: 4 bonifici gratuiti al mese, poi 0,49 € ciascuno. Massimo 5.000 € per singolo bonifico e 10.000 € al giorno.\n• Premium: bonifici gratuiti, fino a 20.000 € per singola operazione e 40.000 € al giorno.\n• Under 18: bonifici gratuiti, fino a 1.500 € per singola operazione e al giorno, nel rispetto dei limiti del tutore.\nI bonifici in entrata sono gratuiti secondo le condizioni dei servizi SEPA."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Pagamenti e trasferimenti",
    "q": "Quanto costa ricaricare il conto con una carta esterna?",
    "a": "Puoi ricaricare il conto tramite una carta di credito, debito o prepagata esterna, a partire da 10 €.\n• Start: prima ricarica gratuita; dalla successiva, nessuna commissione per importi pari o superiori a 150 €, mentre sotto 150 € il costo è di 1,49 €.\n• Premium e Under 18: ricarica gratuita per qualsiasi importo, entro i limiti operativi applicabili.\nPuoi anche alimentare il conto gratuitamente tramite bonifico bancario."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Pagamenti e trasferimenti",
    "q": "Quanto costa pagare PagoPA, bollettini, MAV, RAV e bollo auto?",
    "a": "Per pagare PagoPA/CBILL, bollettini, MAV, RAV e bollo auto tramite l’App Tinaba:\n• Start: 2,50 € per operazione.\n• Premium: le prime 5 operazioni complessive dell’anno di Membership sono gratuite; dalla sesta, 2,50 € ciascuna.\n• Under 18: 2 € per CBILL (compreso PagoPA) e MAV, 2,50 € per RAV. Per gli altri pagamenti, verifica disponibilità e commissione in App.\nLa commissione è mostrata prima della conferma del pagamento."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Pagamenti e trasferimenti",
    "q": "Sono previste commissioni per i pagamenti direttamente tramite l’App Tinaba?",
    "a": "No, i pagamenti effettuati direttamente tramite l’App Tinaba presso gli esercenti convenzionati con Banca Profilo non prevedono commissioni per il cliente. Anche i trasferimenti di denaro tra utenti sono gratuiti."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Risparmio e investimenti",
    "q": "Quali sono i costi e le commissioni del RoboAdvisor?",
    "a": "è prevista una commissione di gestione, calcolata su base annua (IVA esclusa), in base all’importo investito:\n – Fino a 19.999€: 1,00%\n – Da 20.000€ a 199.999€: 0,70%\n – Da 200.000€ a 999.999€: 0,50%\n – Oltre 1.000.000€: 0,40%\nNon sono previste commissioni di negoziazione, performance, sottoscrizione o rimborso. Il cambio profilo è gratuito fino a 5 volte all’anno, ulteriori cambi prevedono un costo di 10€ l’uno. Gli ETF utilizzati hanno una commissione media dello 0,25%."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Risparmio e investimenti",
    "q": "Quali sono i costi del Conto Deposito?",
    "a": "Non sono previste delle spese di gestione per il Conto Deposito."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Risparmio e investimenti",
    "q": "Quali sono i costi e le commissioni del Conto Titoli?",
    "a": "Non sono previsti costi di apertura né di gestione per il Conto Titoli offerto da Banca Profilo, questo lo rende un’opzione accessibile per tutti. Sono previsti solo costi relativi alle commissioni di negoziazione e all’esecuzione di singole operazioni."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Risparmio e investimenti",
    "q": "Quali sono costi e commissioni delle Criptovalute",
    "a": "Il servizio Cripto prestato da CheckSig tramite la App Tinaba non prevede costi per la custodia delle Cripto acquistate. Le commissioni applicate al servizio Cripto prestato da CheckSig tramite la App Tinaba sono pari al 2,49% del controvalore dell’operazione per i clienti Start e all’1,99% per i clienti Premium, IVA inclusa. Comprendono tutti i costi della transazione, incluso quello del broker, e sono mostrate prima della conferma dell’operazione."
  },
  {
    "scope": "Privati",
    "l1": "Costi e commessioni",
    "l2": "Membership Premium",
    "q": "Quanto costa la Membership Premium?",
    "a": "Puoi scegliere la Membership Premium con pagamento annuale di 49,99 € oppure mensile di 5,99 €. Con il pagamento mensile puoi ottenere fino a 2 € di cashback al mese: 1 € se accrediti lo stipendio e 1 € se effettui due addebiti diretti SEPA (SDD) nel mese, nel rispetto delle condizioni previste. Con entrambi i cashback, il costo effettivo mensile è di 3,99 €."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Qual è la differenza tra regime fiscale amministrato e regime fiscale dichiarativo?",
    "a": "La differenza riguarda chi si occupa degli adempimenti fiscali relativi alle Cripto-attività:\n•Regime fiscale amministrato: CheckSig agisce come sostituto d'imposta e gestisce, per conto del cliente, gli adempimenti fiscali previsti dalla normativa. Il servizio è gratuito.\n•Regime fiscale dichiarativo: il cliente è responsabile dei propri adempimenti fiscali e deve occuparsi autonomamente della dichiarazione delle Cripto-attività."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come funziona il regime fiscale amministrato?",
    "a": "Se aderisci al regime fiscale amministrato:\n•CheckSig calcola e versa per tuo conto l'imposta di bollo e le imposte sulle eventuali plusvalenze;\n•gestisce e tiene tracciate le eventuali minusvalenze secondo i limiti previsti dalla legge (attualmente fino a quattro anni);\n•se detieni tutte le tue Cripto-attività presso CheckSig, non è necessario indicarle nella dichiarazione dei redditi, nei limiti previsti dalla normativa.\nIl servizio di sostituto d'imposta è gratuito."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Come funziona il regime fiscale dichiarativo?",
    "a": "Se sei fiscalmente residente in Italia e operi in regime fiscale dichiarativo:\n•sei responsabile dei tuoi adempimenti fiscali;\n•devi compilare il quadro RW per il monitoraggio fiscale;\n•devi calcolare e dichiarare le eventuali plusvalenze;\n•puoi consultare e scaricare gli estratti conto mensili e annuali dalla sezione \"Documenti\", accessibile dal menu in alto a destra.\nL'imposta di bollo sulle cripto-attività detenute presso CheckSig è applicata e versata da CheckSig anche nel regime dichiarativo; il quadro RW va compilato ai soli fini del monitoraggio fiscale."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Il regime fiscale amministrato è obbligatorio? Quanto costa aderire?",
    "a": "No, il regime fiscale amministrato è facoltativo. Puoi scegliere liberamente se aderire al regime fiscale amministrato oppure mantenere il regime fiscale dichiarativo, secondo le modalità previste per il tuo rapporto.\nIl servizio di sostituto d'imposta offerto da CheckSig è gratuito e non comporta costi aggiuntivi."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Chi può aderire al regime fiscale amministrato e da quando è attivo?",
    "a": "Il regime fiscale amministrato è riservato alle persone fisiche fiscalmente residenti in Italia.\nLe modalità e le tempistiche di adesione al regime fiscale amministrato dipendono dalla tipologia di cliente:\n•Nuovi clienti: possono scegliere il regime fiscale amministrato in fase di apertura del dossier Cripto. In questo caso, il regime può essere applicato già dal 2026.\n•Clienti già attivi: possono aderire al regime fiscale amministrato entro il 31 dicembre 2026. Il regime sarà efficace dal 1° gennaio 2027."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Cosa succede nel 2026 se sono già cliente e voglio aderire al regime fiscale amministrato?",
    "a": "Se sei già cliente e aderisci al regime fiscale amministrato entro il 31 dicembre 2026, il nuovo regime sarà efficace dal 1° gennaio 2027.\nPer tutto il 2026 restano a tuo carico gli adempimenti fiscali previsti dal regime applicabile al tuo rapporto."
  },
  {
    "scope": "Privati",
    "l1": "Risparmio e investimenti",
    "l2": "Criptovalute",
    "q": "Quali Cripto-attività sono comprese nel regime fiscale amministrato?",
    "a": "Il regime fiscale amministrato riguarda esclusivamente le Cripto-attività detenute presso CheckSig tramite Tinaba.\nSono quindi escluse le Cripto-attività detenute presso altri exchange, altri intermediari o wallet esterni. Per queste posizioni restano a tuo carico gli eventuali obblighi fiscali previsti dalla normativa."
  }
];

const categoryDefinitions = {
  "private": [
    {
      "id": "aprire-un-conto",
      "title": "Aprire un conto",
      "description": "Apertura del conto, documenti necessari e informazioni sul conto Under 18.",
      "icon": "condivisione",
      "source": [
        "Aprire un conto"
      ],
      "groups": [
        "Come aprire un conto",
        "Informazioni sul conto",
        "Conto minorenni"
      ]
    },
    {
      "id": "conto-e-carte",
      "title": "Conto e carte",
      "description": "IBAN, gestione del conto e carte Nexi e American Express.",
      "icon": "conto-carta",
      "source": [
        "Conto e carte"
      ],
      "groups": [
        "Gestione del conto",
        "Carta prepagata Nexi",
        "Carta di credito American Express"
      ]
    },
    {
      "id": "pagamenti-e-trasferimenti",
      "title": "Pagamenti e trasferimenti",
      "description": "Bonifici, ricariche, invio di denaro, bollette e pagamenti in App.",
      "icon": "trasferimenti",
      "searchTerms": [
        "bonifico"
      ],
      "source": [
        "Pagamenti e trasferimenti"
      ],
      "groups": [
        "Bonifici",
        "Ricariche e stipendio",
        "Invio e richiesta di denaro",
        "Gruppi e raccolte",
        "Domiciliazioni e addebiti diretti",
        "Pagamenti in App"
      ]
    },
    {
      "id": "risparmio-e-investimenti",
      "title": "Risparmio e investimenti",
      "description": "Conto Deposito, RoboAdvisor, Conto Titoli e Cripto.",
      "icon": "risparmi",
      "source": [
        "Risparmio e investimenti"
      ],
      "groups": [
        "Conto Deposito",
        "RoboAdvisor",
        "Conto Titoli",
        "Criptovalute"
      ]
    },
    {
      "id": "promozioni-e-vantaggi",
      "title": "Promozioni e vantaggi",
      "description": "Promozioni attive, cashback, Invita un amico e credito Power.",
      "icon": "promozioni",
      "source": [
        "Promozioni e vantaggi"
      ],
      "groups": [
        "Promozioni e cashback",
        "Invita un amico",
        "Power"
      ]
    },
    {
      "id": "membership-premium",
      "title": "Membership Premium",
      "description": "Attivazione, costi, vantaggi e gestione della Membership Premium.",
      "icon": "sconti",
      "source": [
        "Membership Premium"
      ],
      "groups": [
        "Attivazione e costi",
        "Vantaggi e servizi",
        "Gestione della Membership"
      ]
    },
    {
      "id": "accesso-e-sicurezza",
      "title": "Accesso e sicurezza",
      "description": "Accesso all'App, protezione del conto e gestione di operazioni sospette.",
      "icon": "controllo",
      "source": [
        "Accesso e sicurezza"
      ],
      "groups": [
        "Sicurezza e tutela",
        "Accesso all’App e credenziali",
        "Frodi e operazioni non riconosciute"
      ]
    },
    {
      "id": "documenti-e-trasparenza",
      "title": "Documenti e trasparenza",
      "description": "Documenti, rendiconti, reclami e contatti della banca.",
      "icon": "banca",
      "source": [
        "Documenti e trasparenza"
      ],
      "groups": [
        "Documenti contrattuali e informativi",
        "Estratti conto e rendicontazione",
        "Reclami e contatti"
      ]
    },
    {
      "id": "costi-e-commissioni",
      "title": "Costi e commissioni",
      "description": "Costi e commissioni per conto, carte, pagamenti, investimenti e Membership.",
      "icon": "banca",
      "source": [
        "Costi e commessioni",
        "Costi e commissioni"
      ],
      "groups": [
        "Conto e carte",
        "Pagamenti e trasferimenti",
        "Risparmio e investimenti",
        "Membership Premium"
      ]
    }
  ],
  "business": [
    {
      "id": "business-aprire-un-conto",
      "title": "Aprire un conto Business",
      "description": "Requisiti, apertura e costi del conto Business.",
      "icon": "condivisione",
      "source": [
        "Aprire un conto Business"
      ],
      "groups": [
        "Informazioni sul conto",
        "Apertura e requisiti"
      ]
    },
    {
      "id": "business-conto-e-gestione",
      "title": "Conto e gestione",
      "description": "Gestione del conto Business e collegamento con il conto personale.",
      "icon": "conto-carta",
      "source": [
        "Conto e gestione"
      ],
      "groups": [
        "Gestione del conto"
      ]
    },
    {
      "id": "business-incassi-e-pagamenti",
      "title": "Incassi e pagamenti",
      "description": "Pagamenti accettati, POS, QR code e commissioni.",
      "icon": "trasferimenti",
      "source": [
        "Incassi e pagamenti"
      ],
      "groups": [
        "Incassi e pagamenti",
        "POS e QR code"
      ]
    },
    {
      "id": "business-servizi-attivita",
      "title": "Servizi per l’attività",
      "description": "Pagamenti e-commerce, Delivery e Takeaway.",
      "icon": "promozioni",
      "source": [
        "Servizi per l’attività"
      ],
      "groups": [
        "E-commerce e integrazioni",
        "Delivery e takeaway"
      ]
    },
    {
      "id": "business-accesso-sicurezza",
      "title": "Accesso e sicurezza",
      "description": "Accesso all'App, protezione del conto e gestione di operazioni sospette.",
      "icon": "controllo",
      "source": [
        "Accesso e sicurezza"
      ],
      "groups": [
        "Sicurezza e tutela",
        "Accesso all’App e credenziali",
        "Frodi e operazioni non riconosciute"
      ]
    },
    {
      "id": "business-documenti-trasparenza",
      "title": "Documenti e trasparenza",
      "description": "Documenti, condizioni e contatti per il conto Business.",
      "icon": "banca",
      "source": [
        "Documenti e trasparenza"
      ],
      "groups": [
        "Documenti contrattuali e informativi",
        "Reclami e contatti",
        "Documenti e contatti"
      ]
    }
  ]
};

const slug = (value: string) => value.normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('it')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

function buildCategories(audience: 'privati' | 'business', definitions: typeof categoryDefinitions.private): FaqCategory[] {
  return definitions.map(definition => {
    const sourceRows = faqSourceRows.filter(row =>
      ((audience === 'privati' && row.scope === 'Privati')
        || (audience === 'business' && row.scope === 'Business')
        || row.scope === 'Privati e Business')
      && definition.source.includes(row.l1),
    );
    const groups = definition.groups.map(title => {
      const groupRows = sourceRows.filter(row => slug(row.l2) === slug(title));
      const id = `${definition.id}-${slug(title)}`;
      return {
        id,
        title,
        questions: groupRows.map((row, index) => ({
          id: `${id}-faq-${index + 1}`,
          question: row.q,
          answer: row.a,
        })),
      };
    });
    return {
      id: definition.id,
      title: definition.title,
      description: definition.description,
      icon: definition.icon,
      audience,
      groups,
      ...('searchTerms' in definition && definition.searchTerms ? { searchTerms: definition.searchTerms } : {}),
    };
  });
}

export const faqAudiences = [
  { id: 'privati', title: 'Privati' },
  { id: 'business', title: 'Business' },
] as const;

export const faqCategories: FaqCategory[] = [
  ...buildCategories('privati', categoryDefinitions.private),
  ...buildCategories('business', categoryDefinitions.business),
];

