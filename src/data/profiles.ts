import { siteConfig } from '../config/site';
export const profileBase = '/privati/profili/';
export const comparePath = `${profileBase}confronta-i-profili/`;
export const powerPath = '/power/';
export const profileLastModified = '2026-11-13';
export interface ProfileSection {
    id: string;
    title: string;
    text: string;
    items?: string[];
    detail?: string;
    icon?: string;
    iconImage?: string;
    link?: {
        label: string;
        href: string;
    };
}
export interface ProfileCostGroup {
    title: string;
    rows: [
        string,
        string
    ][];
}
export interface Profile {
    id: string;
    name: string;
    title: string;
    description: string;
    eyebrow: string;
    heading: string;
    headingAccent?: string;
    headingPrefix?: string;
    intro: string;
    summary: string[];
    image: string;
    alt: string;
    sections: ProfileSection[];
    power?: {
        title: string;
        text: string;
        items: string[];
    };
    opening: {
        title: string;
        text: string;
        steps: string[];
        stepTitles?: string[];
    };
    costs: ProfileCostGroup[];
    costIntro: string;
    documents: {
        label: string;
        href: string;
    }[];
}
const consumer = {
    label: 'Foglio informativo e FID — Clienti Consumer (PDF)', href: siteConfig.destinations.consumerInformation
};
const card = {
    label: 'Foglio informativo carta per maggiorenni (PDF)', href: siteConfig.destinations.adultCardInformation
};
export const profiles: Profile[] = [
    {
        id: 'start', name: 'Start', eyebrow: 'Il profilo base',
        title: 'Profilo Start: conto e carta | Tinaba di Banca Profilo',
        description: 'Scopri Start: conto di Banca Profilo, carta Mastercard e servizi in App Tinaba. Pagamenti, spese condivise, Power, costi e limiti.',
        heading: 'Start. Il tuo punto di partenza.',
        headingAccent: 'Il tuo punto di partenza.',
        intro: 'Conto e carta per gestire il tuo denaro nell’App Tinaba.',
        summary: ['Conto con IBAN italiano', 'Carta prepagata Mastercard, virtuale e fisica'],
        image: '/assets/home/hero-persone-brooke-cagle.jpg',
        alt: 'Due amiche guardano insieme lo smartphone al tavolo di un caffè',
        sections: [
          {
                    "id": "conto",
                    "icon": "pagamenti",
                    "iconImage": "/assets/profiles/start/B1.svg",
                    "title": "Conto",
                    "text": "Gestisci il tuo denaro con un conto corrente con IBAN italiano, direttamente dall’App Tinaba.",
                    "detail": "Accredita lo stipendio, effettua bonifici e consulta saldo e movimenti direttamente dall’App. Ricarica il tuo conto come preferisci: con bonifico bancario, carta di credito, debito e prepagata, ricevendo denaro dai tuoi contatti o in un tap con Apple Pay e Google Pay",
                    "link": {
                              "label": "Esplora il conto",
                              "href": "/privati/conto/"
                    }
          },
          {
                    "id": "carta",
                    "icon": "conto-carta",
                    "iconImage": "/assets/profiles/start/B2-carta.svg",
                    "title": "Carta",
                    "text": "Paga online e nei negozi con la tua carta prepagata Mastercard, anche dal tuo smartphone.",
                    "detail": "La carta prepagata è emessa da Nexi e opera sul circuito Mastercard. La ricarichi dall’App e la utilizzi per i tuoi acquisti in Italia e all’estero. Puoi collegarla ad Apple Pay, Google Pay e agli altri wallet compatibili per pagare anche con smartphone e dispositivi indossabili.",
                    "link": {
                              "label": "Esplora la carta",
                              "href": "/privati/carta-prepagata/"
                    }
          },
          {
                    "id": "pagamenti",
                    "icon": "trasferimenti",
                    "iconImage": "/assets/profiles/start/B3.svg",
                    "title": "Pagamenti e trasferimenti",
                    "text": "Invia bonifici, scambia denaro con i tuoi contatti e gestisci bollettini, domiciliazioni e ricariche dall’App.",
                    "detail": "Paga bollettini, PagoPA, MAV, RAV e bollo auto. Attiva la domiciliazione di utenze e abbonamenti, ricarica il telefono e acquista buoni regalo.\nPuoi inoltre inviare bonifici oppure trasferire e richiedere denaro in tempo reale ai tuoi contatti Tinaba, senza commissioni. Presso gli esercenti convenzionati puoi pagare direttamente dall’App; all’estero puoi farlo presso gli esercenti della rete Alipay+.",
                    "link": {
                              "label": "Esplora pagamenti e trasferimenti",
                              "href": "/privati/pagamenti/pagare-e-trasferire-denaro/"
                    }
          },
          {
                    "id": "risparmi",
                    "iconImage": "/assets/profiles/start/B4.svg",
                    "title": "Risparmio e investimenti",
                    "text": "Metti da parte i tuoi risparmi con il Conto Deposito e i Salvadanai. Investi con il RoboAdvisor e il Conto Titoli oppure acquista e vendi criptovalute.",
                    "detail": "Con i Salvadanai puoi separare le somme da destinare ai tuoi progetti, impostare un obiettivo e mettere da parte nel tempo. Con il Conto Deposito scegli tra le durate disponibili e vincoli i tuoi risparmi per ottenere interessi.\nPer investire puoi scegliere il RoboAdvisor e affiancare all’investimento un Piano di Accumulo del Capitale (PAC) con versamenti periodici. Se preferisci scegliere in autonomia, con il Conto Titoli accedi a una selezione curata di strumenti finanziari. Nella sezione Cripto puoi invece acquistare, vendere e custodire criptovalute attraverso il servizio fornito da CheckSig.",
                    "link": {
                              "label": "Esplora le soluzioni di risparmio",
                              "href": "/privati/risparmi/"
                    }
          },
          {
                    "id": "condivisione",
                    "iconImage": "/assets/profiles/start/B5.svg",
                    "title": "Spese condivise",
                    "text": "Gestisci le spese condivise con amici e familiari, da un conto da dividere al volo alle spese di tutti i giorni.",
                    "detail": "Per una cena, un regalo o una singola spesa condivisa, avvia una Raccolta Flash e invita i partecipanti a versare la propria quota.\nSe condividi le spese con familiari, amici o coinquilini, crea un Gruppo. Puoi tenere traccia dei contributi e delle uscite e usare la chat per organizzarti con gli altri partecipanti e aggiornarli sulle spese comuni.",
                    "link": {
                              "label": "Esplora Gruppi e raccolte",
                              "href": "/privati/spese-condivise/gruppi-e-raccolte/"
                    }
          },
          {
                    "id": "progetti-comuni",
                    "iconImage": "/assets/profiles/start/B6.svg",
                    "title": "Raccolte fondi e donazioni",
                    "text": "Crea una Raccolta Fondi per i tuoi progetti e invita amici e familiari a contribuire. Oppure sostieni una causa che ti sta a cuore.",
                    "detail": "Avvia una Raccolta Fondi per un progetto personale o un obiettivo comune e condividi il link sui social o su WhatsApp. Chi desidera partecipare può contribuire tramite Tinaba, PayPal o carta di pagamento.\nSe vuoi sostenere un’iniziativa benefica, nella sezione Donazioni dell’App trovi le raccolte delle organizzazioni presenti e puoi scegliere a quale destinare il tuo contributo.",
                    "link": {
                              "label": "Esplora le raccolte fondi",
                              "href": "/privati/spese-condivise/gruppi-e-raccolte/#raccolte"
                    }
          }
],
        power: {
            title: 'Dai più Power al tuo conto',
            text: 'Con Power risparmi sulle commissioni delle operazioni che fai in App: dai bonifici alle ricariche, fino ai servizi di investimento e Cripto.',
            items: ['Consulta in App le operazioni coperte e le condizioni della ricarica.', 'Il credito viene utilizzato sulle commissioni previste dal servizio.', 'Controlla credito residuo, validità e limiti nella sezione Power.'],
        },
        opening: {
            title: 'Aprire il conto è semplice',
            text: '',
            stepTitles: ['Apri il Conto di Banca Profilo', 'Attendi l’apertura del conto', 'Inizia subito'],
            steps: [
                'Scarica l’App Tinaba e inserisci i tuoi dati. Non dimenticare il codice promozionale se ne hai uno.',
                'Una volta caricati i documenti e verificata l’identità, il conto sarà attivo in poche ore.',
                'Paga, risparmia e investi direttamente dall’App, quando e dove vuoi'
            ]
        },
        costIntro: 'Qui trovi una sintesi dei costi del profilo Start',
        costs: [
            {
                title: 'App e conto', rows: [['Attivazione e canone del profilo', '0 €'], ['Trasferimenti tra utenti Tinaba', '0 €'], ['Bonifici SEPA ordinari e istantanei', 'Primi 4 del mese gratuiti, poi 0,49 €'], ['Ricarica Wallet da carta esterna', 'Prima ricarica dopo l’attivazione gratuita; poi 1,49 € sotto 150 €, gratuita da 150 €'], ['Addebiti diretti SEPA', '0 €'], ['CBILL, PagoPA, MAV e RAV', '2,50 € per operazione'], ['Bonifico singolo', '5.000 €'], ['Bonifici: limite cumulativo giornaliero', '10.000 €']]
            },
            {
                title: 'Carta Mastercard', rows: [['Rilascio carta virtuale Base', '0 €'], ['Rilascio carta fisica Base', '7,99 €'], ['Ricarica carta', 'Prime 2 del mese gratuite se di almeno 20 €; altrimenti 0,99 €'], ['Prelievi area euro e paesi equiparati dal foglio informativo', 'Primi 12 dell’anno solare gratuiti, poi 2 €'], ['Prelievi area extra euro', '4 €; possibili ulteriori costi dell’ATM']]
            },
        ], documents: [consumer, card],
    },
    {
        id: 'premium', name: 'Premium', eyebrow: 'Il profilo con più servizi e vantaggi',
        title: 'Profilo Premium: servizi e costi | Tinaba di Banca Profilo',
        description: 'Scopri Premium: vantaggi aggiuntivi al profilo Start, Power, sconti, assistenza dedicata e commissioni agevolate. Consulta costi e condizioni.',
        heading: 'Premium. Più valore al tuo profilo.',
        headingAccent: 'Più valore al tuo profilo.',
        intro: 'Tutte le funzionalità di Start, con servizi riservati e vantaggi aggiuntivi. Premium è una membership in abbonamento, da attivare nell’App Tinaba.',
        summary: ['Servizi aggiuntivi a Start', 'Commissioni agevolate sulle operazioni', 'Sconti presso i brand convenzionati'],
        image: '/assets/home/premium-servizi-riservati.jpg',
        alt: 'Una donna consulta lo smartphone in un ambiente luminoso',
        sections: [
            {
                "id": "operazioni",
                "icon": "pagamenti",
                "iconImage": "/assets/profiles/premium/B1.svg",
                "title": "Operazioni e pagamenti",
                "text": "Risparmia sulle operazioni quotidiane, con bonifici inclusi, prelievi gratuiti in UE e agevolazioni sui pagamenti.",
                "detail": "Invia bonifici senza commissioni, con limiti fino a 20.000€ per singola operazione e 40.000€ al giorno. Preleva gratuitamente agli ATM in UE e ricarica la tua carta senza commissioni per importi superiori a 20€.\nHai inoltre 5 operazioni gratuite all’anno tra pagamento di bollettini, PagoPA, MAV, RAV e bollo auto e moto.",
                "link": {
                    "label": "Esplora i costi",
                    "href": "#costi"
                }
            },
            {
                "id": "power-servizio",
                "icon": "power",
                "iconImage": "/assets/profiles/premium/B2.svg",
                "title": "Risparmia con Power",
                "text": "Ricevi una ricarica Power inclusa con Premium, con fino a 100€ di credito per le commissioni in App.",
                "detail": "Usa il credito Power per coprire le commissioni delle operazioni previste dal servizio. Lo trovi nelle sezioni “I tuoi soldi” e “Operazioni” dell’App, dove puoi consultare il credito disponibile e ricaricarlo quando sta per esaurirsi.\nCon Premium puoi effettuare ricariche Power fino a 200€ complessivi nell’anno, rispetto ai 100€ previsti con Start.",
                "link": {
                    "label": "Esplora Power",
                    "href": "/power/"
                }
            },
            {
                "id": "deposito",
                "icon": "risparmi",
                "iconImage": "/assets/profiles/premium/B3.svg",
                "title": "Risparmio",
                "text": "Accedi a tassi più alti sul Conto Deposito, con le condizioni dedicate a Premium.",
                "detail": "Con Premium puoi beneficiare di tassi dedicati sul Conto Deposito, in base alla durata scelta e alle condizioni dell’offerta disponibile.",
                "link": {
                    "label": "Esplora il Conto Deposito",
                    "href": "/privati/risparmi/conto-deposito/"
                }
            },
            {
                "id": "investimenti",
                "icon": "investimenti",
                "iconImage": "/assets/profiles/premium/B4.svg",
                "title": "Investimenti",
                "text": "Risparmia sulle commissioni del Conto Titoli e sulle operazioni in criptovalute.",
                "detail": "Per investire con il Conto Titoli hai commissioni a partire dallo 0,17%, con un minimo di 5,90€ e un massimo di 14,99€ per operazione. Per acquistare e vendere criptovalute tramite CheckSig, la commissione è dell’1,99% del controvalore e comprende tutti i costi dell’operazione.",
                "link": {
                    "label": "Esplora le soluzioni di investimento",
                    "href": "/privati/investimenti/"
                }
            },
            {
                "id": "sconti",
                "icon": "sconti",
                "iconImage": "/assets/profiles/premium/B5.svg",
                "title": "Sconti sui tuoi acquisti",
                "text": "Accedi a offerte e sconti riservati su oltre 500 brand di prodotti e servizi.",
                "detail": "Nel portale dedicato agli utenti Premium trovi sconti per le tue spese e i tuoi acquisti: dall’abbigliamento alla tecnologia, dai viaggi al tempo libero.\nLe offerte si aggiornano nel tempo. Esplora i brand e le categorie disponibili e consulta le modalità di utilizzo di ciascuna offerta."
            },
            {
                "id": "assistenza",
                "icon": "supporto",
                "iconImage": "/assets/profiles/premium/B6.svg",
                "title": "Assistenza telefonica dedicata",
                "text": "Prenota un appuntamento dall’App e parla al telefono con un operatore.",
                "detail": "Quando hai bisogno di supporto, prenota un appuntamento direttamente dall’App, scegliendo tra le disponibilità proposte. Hai così un momento dedicato per parlare con un operatore e ricevere assistenza, senza attendere al centralino.",
                "link": {
                    "label": "Esplora l’assistenza",
                    "href": "/assistenza/"
                }
            },
            {
                "id": "iniziative",
                "icon": "promozioni",
                "iconImage": "/assets/profiles/premium/B7.svg",
                "title": "Più vantaggi con le promozioni",
                "text": "Accedi a promozioni, cashback e bonus riservati agli utenti Premium.",
                "detail": "Con Premium puoi beneficiare di promozioni, cashback e bonus riservati.\nLe promozioni si rinnovano nel tempo: nell’App trovi quelle attive, con gli importi dei bonus, i requisiti di partecipazione e le attività necessarie per ottenerli.",
                "link": {
                    "label": "Esplora le promozioni",
                    "href": "/privati/promozioni/"
                }
            },
            {
                id: 'invita-un-amico',
                icon: 'condivisione',
                iconImage: '/assets/profiles/premium/B8.svg',
                title: 'Invita un amico',
                text: 'Condividi Tinaba con amici e familiari e accedi ai bonus aggiuntivi previsti per Premium.',
                detail: 'Invita amici e familiari attraverso la funzione dedicata nell’App. Quando è attiva una promozione “Invita un amico”, con Premium puoi ricevere un bonus aggiuntivo secondo le condizioni dell’iniziativa.\nNell’App trovi il codice da condividere, gli importi e i passaggi necessari per ottenere il bonus.',
                link: {
                    label: 'Scopri Invita un amico',
                    href: siteConfig.destinations.inviteRegulations,
                },
            },
            {
                "id": "raccolte",
                "icon": "progetti-comuni",
                "iconImage": "/assets/profiles/premium/B9.svg",
                "title": "Raccolte Fondi senza limiti",
                "text": "Avvia più raccolte per i tuoi progetti e invita amici e familiari a contribuire.",
                "detail": "Con Premium puoi creare tutte le Raccolte Fondi che vuoi e gestire più iniziative contemporaneamente, senza limiti al numero di raccolte aperte.\nCondividi il link sui social o su WhatsApp per invitare altri a partecipare. Chi desidera contribuire può farlo tramite Tinaba oppure con PayPal o carta di pagamento, anche senza utilizzare l’App.",
                "link": {
                    "label": "Esplora le raccolte fondi",
                    "href": "/privati/spese-condivise/gruppi-e-raccolte/#raccolte"
                }
            }
        ],
        power: {
            title: 'Ottieni Power: più usi l’App, più risparmi',
            text: 'Con la membership Premium ricevi anche un super regalo: una ricarica Power fino a 100€ da spendere in App per le commissioni.',
            items: ['Una ricarica inclusa secondo le condizioni applicabili.', 'Utilizzo per le commissioni coperte da Power.', 'Credito residuo e scadenza consultabili in App.']
        },
        opening: {
            title: 'Hai già Start? Scopri come passare a Premium.', text: 'Premium aggiunge servizi al tuo rapporto esistente: non è un secondo conto corrente.', steps: ['Apri l’App Tinaba e accedi alla sezione dedicata a Premium.', 'Confronta pagamento mensile e annuale e leggi le condizioni.', 'Conferma l’adesione in App. Se non hai ancora il conto, avvia prima l’apertura.']
        },
        costIntro: 'Qui trovi una sintesi dei costi del profilo Premium',
        costs: [
            {
                title: 'Membership', rows: [['Pagamento annuale', '49,99 € all’anno'], ['Pagamento mensile', '5,99 € al mese'], ['Attivazione della membership', '0 €'], ['Cashback e promozioni', 'Solo se previsti dal regolamento vigente e se rispetti i requisiti']]
            },
            {
                title: 'Operazioni e carta', rows: [['Bonifici SEPA ordinari e istantanei', '0 €'], ['Ricarica Wallet da carta esterna', '0 €'], ['Rilascio carta virtuale Base / fisica Base', '0 € / 7,99 €'], ['Ricarica carta', '0 € da 20 €; 0,99 € sotto 20 €'], ['CBILL, PagoPA, MAV e RAV', 'Primi 5 dell’anno di membership gratuiti, poi 2,50 €'], ['Prelievi area euro e paesi equiparati dal foglio informativo', '0 €'], ['Prelievi area extra euro', '4 €; possibili ulteriori costi dell’ATM'], ['Bonifico singolo', '20.000 €'], ['Bonifici: limite cumulativo giornaliero', '40.000 €']]
            },
        ], documents: [
            consumer, card, {
                label: 'Regolamenti delle iniziative Premium', href: siteConfig.destinations.premiumRegulations
            }
        ],
    },
    {
        id: 'minorenni', name: 'Minorenni', eyebrow: 'Il profilo per i più giovani',
        title: 'Minorenni: conto e carta Under 18 | Tinaba di Banca Profilo',
        description: 'Conto e carta dai 12 ai 17 anni con App Tinaba e parental control. Scopri il profilo Minorenni di Banca Profilo: servizi, autorizzazione del genitore e costi.',
        heading: 'Under 18. La loro autonomia comincia qui.',
        headingPrefix: 'Under 18',
        headingAccent: 'La loro autonomia comincia qui.',
        intro: 'Accompagna i tuoi figli nella gestione del denaro, dalla paghetta alle prime spese. Con conto, carta e App Tinaba, la loro autonomia cresce con il tuo supporto.',
        summary: ['Dai 12 ai 17 anni', 'Conto con IBAN italiano e carta prepagata Mastercard', 'Parental control e autorizzazione del genitore o tutore'],
        image: '/assets/home/profilo-start.jpg',
        alt: 'Un gruppo di giovani amici seduti insieme sul lungomare',
        sections: [
            {
                id: 'conto', icon: 'pagamenti', title: 'Conto e App',
                iconImage: '/assets/profiles/minorenni/B1.svg',
                text: 'Un conto con IBAN italiano per la paghetta e le prime spese, da gestire nell’App Tinaba.',
                detail: 'Il conto è dedicato a chi ha dai 12 ai 17 anni, per iniziare a gestire il denaro consultando saldo e movimenti nell’App.\nPuoi inviare la paghetta con un bonifico o con un trasferimento tra contatti in tempo reale. Il conto può essere ricaricato anche con carta di credito, debito o prepagata.',
                link: { label: 'Esplora il conto', href: '/privati/conto/' }
            },
            {
                id: 'carta', icon: 'conto-carta', title: 'Carta prepagata Mastercard',
                iconImage: '/assets/profiles/minorenni/B2.svg',
                text: 'Accompagna i primi acquisti online e nei negozi con una carta prepagata che puoi ricaricare comodamente dall’App, impostando i limiti di spesa che desideri.',
                detail: 'La carta prepagata opera sul circuito Mastercard ed è gestita da Nexi. Si ricarica dal conto o dai Gruppi.\nCome genitore o tutore puoi impostare limiti di spesa e accompagnare i tuoi figli verso acquisti più consapevoli.',
                link: { label: 'Esplora la carta', href: '/privati/carta-prepagata/' }
            },
            {
                id: 'gruppi', icon: 'condivisione', title: 'Spese condivise',
                iconImage: '/assets/profiles/minorenni/B3.svg',
                text: 'Aiuta nell’organizzazione delle spese con amici e familiari: con i Gruppi è possibile tenere sotto controllo contributi e pagamenti.',
                detail: 'Per una pizza con gli amici o una spesa in famiglia, la sezione Community dell’App permette di creare un Gruppo, scegliere chi invitare e indicarne la durata.\nPuoi partecipare anche tu, per contribuire e accompagnare i tuoi figli nella gestione delle spese comuni.',
                link: { label: 'Esplora i Gruppi', href: '/privati/spese-condivise/gruppi-e-raccolte/#gruppi' }
            },
            {
                id: 'controllo', icon: 'controllo', title: 'Parental control',
                iconImage: '/assets/profiles/minorenni/B4.svg',
                text: 'Più autonomia per loro, uno sguardo sulle spese per te. Controlla i movimenti e imposta limiti e notifiche.',
                detail: 'In quanto genitore o tutore, sei tu ad autorizzare l’apertura del conto per ciascuno dei tuoi figli. Puoi impostare limiti giornalieri e mensili, consultare i movimenti e ricevere notifiche quando vengono superate le soglie previste.\nSe utilizzi già Tinaba, puoi confermare l’autorizzazione direttamente dall’App. Altrimenti ricevi un SMS con il link per registrarti e completare la procedura.',
            },
        ],
        opening: {
            title: 'Come aprire il conto per un minore.', text: 'La richiesta deve essere autorizzata da un tutore maggiorenne. Le verifiche e la documentazione richieste sono quelle del percorso ufficiale.', steps: ['Avvia la registrazione del minore e segui le istruzioni ricevute.', 'Se il tutore usa già Tinaba, può autorizzare dall’App; altrimenti riceve un SMS con il percorso di registrazione.', 'Completa la procedura con il tutore e imposta limiti e notifiche.']
        },
        costIntro: 'Qui trovi una sintesi dei costi del profilo Minorenni',
        costs: [
            {
                title: 'App e conto', rows: [['Attivazione e canone del profilo', '0 €'], ['Ricarica Wallet da carta', '0 €'], ['Trasferimenti tra utenti Tinaba', '0 €'], ['Bonifici SEPA', '0 €'], ['Bonifico singolo', '1.500 €'], ['Bonifici: limite cumulativo giornaliero', '1.500 €']]
            },
            {
                title: 'Carta Mastercard', rows: [['Rilascio carta Base', '0 €'], ['Canone carta', '0 €'], ['Ricarica carta da App/Wallet Tinaba', '0 €'], ['Prelievi area euro e paesi equiparati dal foglio informativo', 'Primi 24 dell’anno solare gratuiti, poi 2 €'], ['Prelievi area extra euro', '4 €; possibili ulteriori costi dell’ATM'], ['Disponibilità massima della carta', '2.500 €'], ['Limiti impostati dal tutore', 'Possono essere inferiori ai massimali del servizio']]
            },
        ], documents: [
            {
                label: 'Foglio informativo e FID — Clienti Minorenni (PDF)', href: siteConfig.destinations.minorInformation
            },
            {
                label: 'Foglio informativo carta per minorenni (PDF)', href: siteConfig.destinations.minorCardInformation
            },
        ],
    },
];
export const compareSeo = {
    title: 'Confronta Start, Premium e Minorenni | Tinaba di Banca Profilo',
    description: 'Confronta Start, Premium e Minorenni: conto, carta, servizi, costi e assistenza. Trova il profilo adatto e approfondisci le condizioni.',
};
export const comparisonRows = [
    {
        group: 'In breve', label: 'App e conto', values: ['Profilo base', 'Servizi aggiuntivi a Start', 'Conto Under 18 con tutore']
    },
    {
        group: 'In breve', label: 'App personalizzata', values: ['—', 'Da confermare*', '—']
    },
    {
        group: 'Banking', label: 'Operatività bancaria', values: ['Con limiti Start', 'Limiti più alti sui bonifici', 'Con limiti dedicati e del tutore']
    },
    {
        group: 'Banking', label: 'Bonifici SEPA', values: ['4 gratuiti al mese, poi 0,49 €', '0 €', '0 €']
    },
    {
        group: 'Carta e pagamenti', label: 'Carta Mastercard', values: ['Virtuale Base 0 €; fisica Base 7,99 €', 'Virtuale Base 0 €; fisica Base 7,99 €', 'Carta Base 0 €']
    },
    {
        group: 'Carta e pagamenti', label: 'Pagamenti e ricariche', values: ['Tariffe Start', 'Agevolazioni sulle operazioni previste', 'Condizioni per minori']
    },
    {
        group: 'Risparmio e investimenti', label: 'Conto Deposito', values: ['Condizioni dell’iniziativa vigente', 'Eventuali condizioni dedicate', 'Non incluso nell’offerta per minori']
    },
    {
        group: 'Risparmio e investimenti', label: 'Conto Titoli', values: ['Commissioni del servizio', 'Commissioni agevolate del servizio', 'Non incluso']
    },
    {
        group: 'Risparmio e investimenti', label: 'Cripto', values: ['Commissioni del servizio CheckSig', 'Commissioni agevolate del servizio', 'Non incluso']
    },
    {
        group: 'Vantaggi e supporto', label: 'Power', values: ['Attivazione facoltativa', 'Ricarica inclusa secondo regolamento', 'Riservato ai maggiorenni']
    },
    {
        group: 'Vantaggi e supporto', label: 'Invita un amico', values: ['Secondo promozione vigente', 'Eventuali vantaggi dedicati', 'Verifica requisiti di età nel regolamento']
    },
    {
        group: 'Vantaggi e supporto', label: 'Assistenza', values: ['Assistenza Tinaba', 'Appuntamento telefonico dedicato', 'Assistenza e supporto del tutore']
    },
];
