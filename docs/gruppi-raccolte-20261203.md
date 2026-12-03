# Gruppi e raccolte — V1 locale, 3 dicembre 2026

## Desktop centrato e approfondimenti in sequenza

Applicato il successivo feedback: su desktop Raccolte Fondi usa una colonna
centrata di larghezza massima 800 px, con titolo centrato, testo e video in
sequenza nella superficie blu. Eliminato l’affiancamento delle due colonne.
I blocchi Charity e trasferimenti sono ora uno dopo l’altro anche su desktop,
con la stessa larghezza e azioni subito dopo il testo, senza spazi vuoti forzati.
Le regole per telefono restano quelle approvate. Solo locale.

Verifiche: controllo responsive superato a sette larghezze con misure di
centratura e ordine verticale dei due box; screenshot mirati desktop esaminati
per Raccolte Fondi e approfondimenti. Build finale, validazione di 91 HTML e
accessibilità strutturale superate. Nessuna pubblicazione.

## Riequilibrio desktop del blocco Raccolte Fondi

Verificato il reflow alle sette larghezze e l’allineamento delle due colonne,
compresa la larghezza effettiva del player. Il primo passaggio non manteneva
pari altezza su tablet; il successivo controllo visivo ha rilevato un player
ristretto dal flex layout. Entrambi corretti prima della consegna. Screenshot
mirato finale: outputs/gruppi-raccolte-20261203/fondi-desktop-corretto.png.

Corretto il problema compositivo segnalato nello screenshot: il titolo ora
occupa una riga sopra ai due contenuti. Nella riga seguente video a sinistra
e pannello di testo a destra hanno la stessa altezza e lo stesso allineamento
superiore. Il testo è centrato verticalmente nel pannello, senza il grande
vuoto arancione che prima rimaneva sotto. Su mobile conservati titolo, testo
e video nella precedente sequenza e superficie blu. Solo locale.

## Quattro rifiniture dei video e del titolo trasferimenti

Verifiche finali: check su 87 file senza diagnostiche; quattro test del gruppo
superati e controllo responsive aggiuntivo con misure di altezza del player
rispetto ai box e posizione del video Fondi sopra/sotto la soglia mobile.
Screenshot desktop e telefono esaminati. Build, validazione di 91 HTML e
accessibilità strutturale superate; pagina locale verificata HTTP 200.

1. Rimosso il video generale «Come funzionano i Gruppi»: restano i quattro
   video specifici per tipologia, più Flash e Fondi nelle rispettive sezioni.
2. Su desktop player e colonna dei quattro box condividono la stessa riga
   della griglia, con altezza e bordi superiore/inferiore allineati; Chiudi
   rimane sotto al player, senza alterare l’altezza dei box.
3. Video Fondi spostato nella colonna sinistra sotto al titolo su desktop.
   Su mobile resta dopo il testo, nella stessa superficie blu continua.
4. Titolo aggiornato in «Devi restituire una somma di denaro?».

Modifiche solo locali. Nessun aggiornamento dello staging o di WordPress.

## Video nelle rispettive sezioni e rimozione dell’elenco duplicato

Su richiesta successiva, eliminato il blocco unico dei tre video e distribuiti
i filmati nelle sezioni corrispondenti: Gruppi sotto i tre dettagli, Raccolta
Flash accanto al percorso in tre passaggi, Raccolta Fondi nel pannello blu.
Il video Flash sostituisce la foto per evitare di allungare la sezione con
due elementi multimediali. Conservato il player con i quattro video di contesto
dei Gruppi. I tre video singoli non mostrano menu di scelta ridondanti e hanno
ID, titoli e comandi di chiusura indipendenti, con stesso caricamento su richiesta.

Rimosso l’elenco App Tinaba/Carta/Google Pay/Apple Pay, mantenendo la spiegazione
nei paragrafi delle Raccolte Fondi. Rimossi dati e CSS non più usati da quell’elenco.
Solo locale. Questa decisione supera il secondo player collettivo descritto sotto.

Verifiche finali: check su 87 file senza diagnostiche; quattro test browser
superati, compresa la collocazione di ciascun video e il funzionamento indipendente
dei quattro player. Screenshot mobile e desktop esaminati. Build, validazione
di 91 HTML e A11Y strutturale superati. Il primo controllo A11Y aveva rilevato
un salto h2–h4 nel video Flash: corretto l’ordine HTML preservando l’affiancamento
visivo. La prima prova senza JS era scaduta attendendo l’evento load durante
la build concorrente; ripetuta con successo dopo la correzione, attendendo il
DOM per verificare i contenuti statici. Nessun aggiornamento dello staging.

## Integrazioni dopo il confronto delle tre fonti

Su richiesta esplicita dell’utente:

- Raccolte Fondi: aggiunto il vantaggio «senza dover anticipare per tutti».
- Contributi: chiarito che chi non usa l’App Tinaba può contribuire con carta,
  Google Pay o Apple Pay; conservati i quattro metodi, incluso App Tinaba.
  Nome App Tinaba uniformato anche nei restanti riferimenti generici della pagina.
- Charity: inseriti i testi forniti dall’utente su pagina responsive, metodi
  di donazione, assenza di commissioni/costi di gestione e destinazione di ogni
  euro donato. Queste informazioni riguardano il solo blocco Charity e superano
  la precedente scelta di omettere il testo sui costi. Fonte: Raccogli soldi.
- Aggiunto un secondo blocco video, «Gruppi e raccolte in video», dopo i dettagli
  dei Gruppi e prima delle raccolte. Conservati i quattro video precedenti.

Tre nuovi video ricavati dai link di Denaro collaborativo e verificati tramite
oEmbed ufficiale YouTube, tutti autore Tinaba:

| Tema | ID | Titolo ufficiale |
| --- | --- | --- |
| Gruppi | -yThE3jbxKI | Spesa tra coinquilini |
| Raccolte Flash | IR_vsCHk-I4 | Raccolta Flash con i colleghi |
| Raccolte Fondi | zD9yvBqSP54 | TINABA - Raccolta Fondi |

Il componente video ora accetta dati, titoli e ID distinti e inizializza ogni
istanza separatamente. Stesse scelte approvate: Guarda il video sottolineato
nel riquadro, nessuna frase aggiuntiva, nessun link esterno sotto al player,
chiusura da tastiera, iframe creato solo su richiesta, niente autoplay.
Nessun download dei filmati o importazione di anteprime illustrate.
Solo locale: staging, produzione e WordPress invariati.

Verifiche di questa integrazione: check su 87 file senza diagnostiche; build,
validazione di 91 HTML e A11Y strutturale superati. Quattro test browser
superati, inclusi i sette video nei due player indipendenti, selezione e
chiusura da tastiera, assenza di richieste esterne prima della scelta e
contenuti senza JS. Esaminati i nuovi screenshot completi mobile e desktop;
reflow controllato a sette larghezze. La verifica del componente intercetta
i player esterni; non è una prova della riproduzione integrale dei tre filmati.

## Quarta occasione d’uso: sport

Aggiunto il quarto punto «Con i compagni di sport», con testo «Le spese delle
attività sportive che fate insieme.», coerente con il video ufficiale già
presente. Nessuna nuova funzionalità o condizione introdotta. Nell’introduzione
sostituiti i due punti dopo «spese concordate» con un punto; segue «I Gruppi
non hanno limiti di partecipanti.». Solo locale.

## Partecipanti e transazioni dei Gruppi

Ultima revisione su richiesta: «Con i Gruppi puoi suddividere e condividere
facilmente le spese, dalla bolletta del Wi-Fi all’abbonamento a Netflix,
mantenendo i tuoi conti personali separati. Crea il tuo Gruppo nell’App Tinaba
e condividi solo le spese concordate: i Gruppi non hanno limiti di partecipanti.».
Questa introduzione supera le formulazioni precedenti sotto riportate.

Precisazione finale: l’incipit è «I Gruppi non hanno limiti di partecipanti e
ti permettono di organizzare le spese condivise mantenendo separato il tuo Conto.».
Il limite è riferito esplicitamente ai Gruppi.

Correzione successiva dell’utente: «senza limiti di partecipanti» integrato
nella prima frase dell’introduzione, eliminando il richiamo separato; grassetto
rimosso dal testo delle transazioni. Questa versione supera la collocazione
e l’enfasi descritte sotto.

Inserite le due informazioni fornite dall’utente, già presenti nella fonte
ufficiale Gruppi: «Senza limiti di partecipanti» sotto alle occasioni d’uso e
transazioni direttamente da Carta/Conto associato sotto all’introduzione, con
la prima frase in grassetto. Conservato il seguito su App e tempi di ricarica.
Le informazioni appartengono ai Gruppi, senza estensione alle raccolte.
Solo locale.

## Riquadro video essenziale e testo sui tag

Applicati i tre commenti: eliminata la frase su coinquilini/famiglia/viaggi/sport
nel placeholder; «Guarda il video» senza freccia, con sottolineatura permanente;
testo aggiornato in «Ogni transazione è tracciata. Consulta le statistiche del
Gruppo e i tag sulle transazioni effettuate.». Solo locale.

## Titolo Raccolte Fondi: regali e progetti

Sostituito «Raccogli i contributi, realizza la tua idea.» con «Un regalo o un
progetto, ognuno può contribuire.», per comprendere entrambi gli usi indicati
nel testo della sezione. Applicato solo in locale.

## Video ufficiali dei Gruppi

Ultimi due commenti browser: rimossi la frase introduttiva sopra al player e
il collegamento aggiuntivo «Guarda su YouTube» sotto al video. Tolti i relativi
riferimenti JavaScript e aria-describedby; intestazione ricompattata e comando
Chiudi allineato a destra. Restano i quattro collegamenti delle scelte, usati
come fallback senza JS, e i controlli propri di YouTube. Solo locale.

Successivo commento applicato: azioni tutte «Guarda il video», senza «Carica»;
nota «Scegli il video che vuoi guardare. I video sono ospitati su YouTube.».
Caricamento reale dell’iframe e anteprima ufficiale verificati nel browser;
il primo controllo aveva atteso selettori del vecchio player YouTube e non
riconosceva i nuovi controlli. Evidenza visiva: outputs/gruppi-raccolte-20261203/video-live.png.

Titolo aggiornato in «Spese comuni. Conti separati.». Su richiesta esplicita,
inseriti i quattro video collegati dalla pagina ufficiale Gruppi, in un unico
player con selezione laterale su desktop e sotto al player su mobile.

| Tema | Video YouTube | Verifica oEmbed |
| --- | --- | --- |
| Coinquilini | NZ6lgeEws2k | Tinaba per i coinquilini — autore Tinaba |
| Famiglie | x30WIZKeLXU | Tinaba per la famiglia — autore Tinaba |
| Viaggio | ZEQxpy9e770 | Viaggia con Tinaba — autore Tinaba |
| Sport | TcsxVGO5c2k | Gruppo Tinaba per lo sport — autore Tinaba |

URL e abbinamenti ricavati da https://tinaba.bancaprofilo.it/gruppi e metadati
verificati direttamente presso YouTube. Non scaricati né modificati i filmati.
Le anteprime illustrate originali non sono importate: la cornice usa elementi
tipografici e controlli del sistema corrente. I contenuti dei filmati restano
quelli ufficiali richiesti dall’utente.

Nessun iframe, immagine remota, preconnect o richiesta a YouTube all’apertura.
Il player youtube-nocookie.com viene creato soltanto scegliendo «Carica il video»;
nessun autoplay, cookie di preferenza o tracciamento aggiunto dal componente.
Una nota prima della scelta segnala il servizio esterno. Il comando Chiudi
rimuove l’iframe e riporta il focus alla scelta precedente. Il link YouTube
resta disponibile durante la visualizzazione e i quattro link funzionano anche
senza JavaScript. Integrata una nota nelle pagine Privacy e Cookie per descrivere
il nuovo contenuto esterno su richiesta. Nessuna modifica a WordPress o staging.

Verifiche: check su 87 file senza diagnostiche; build, output su 91 HTML e A11Y
strutturale superati. Quattro test browser superati: responsive a sette larghezze,
contenuti senza JS, redirect/sitemap e attivazione/sostituzione/chiusura dei video
da tastiera. Il test di controllo del componente intercetta il player esterno,
quindi non costituisce una prova della riproduzione integrale dei filmati.
Screenshot locali aggiornati ed esaminati su telefono e desktop.

## Successive rifiniture editoriali

Applicati i tre commenti browser: «Chiusura dei Gruppi», «Quando chiudi un Gruppo»
e nuovo titolo Raccolte Fondi «Raccogli i contributi, realizza la tua idea.».
Conservata la spiegazione della ripartizione proporzionale del residuo.
Solo locale.

## Quattro commenti sui titoli e sul link solidale

1. «Chiusura del Gruppo» uniforma il terzo titolo ai sostantivi dei precedenti.
2. Raccolte Flash: «Dividi il conto, raccogli le quote.».
3. Raccolte Fondi: «Un progetto in comune.», eliminando la seconda frase sul link.
4. CTA: «Esplora le iniziative solidali», destinazione Charity conservata.

Modifiche solo locali, senza variazioni a condizioni o funzionalità.

## Tre funzioni con pari rilevanza

Applicato il commento browser: eliminata la composizione asimmetrica che dava
più peso a Movimenti, statistiche e tag. I tre contenuti usano ora lo stesso
trattamento editoriale numerato, senza fondo o dimensioni privilegiate: tre
colonne allineate su desktop e tre righe uniformi su telefono. Ispirazione dalla
fila di tre funzionalità del mockup Architecture Landing Page Wireframe.
Testi conservati; modifica solo locale. Questa decisione supera la precedente
asimmetria dei soli dettagli dei Gruppi.

## Revisione dell’apertura

Introduzione successivamente approvata dall’utente e applicata in locale:
«La cena con gli amici, un regalo di gruppo o un progetto da realizzare insieme:
con l’App Tinaba gestisci le spese comuni e crei raccolte a cui invitare chi vuoi.»
Questa versione supera l’introduzione con le bollette e la quota di ciascuno.

Su richiesta, titolo sostituito con «Dividi le spese. Raccogli le quote.».
Introduzione dedicata a cena tra amici, bollette con coinquilini e regalo di
gruppo, senza anticipare nuovamente tutti i nomi delle funzioni presenti sotto.
Occhiello Gruppi e raccolte e CTA conservati. Modifica solo locale.

## Seconda impostazione grafica — mix dei mockup

Su ulteriore richiesta, riesaminati i nove mockup e ingranditi in particolare
download (3).jpg, Minimal Corporate Website Wireframe Landing Page UI UX Layout.jpg
e Creating a User-Friendly Mental Health Website for Optimal Engagement (1).jpg.
Questa revisione supera la struttura centrata descritta nella prima V1 sotto.

- Apertura affiancata testo/foto con superficie arancione sfalsata, dal mockup
  viaggio; su telefono foto orizzontale sotto al testo.
- Tre ingressi numerati e aperti, con azioni allineate, al posto dei box azzurri.
- Gruppi in fascia blu: racconto a sinistra e tre occasioni a destra;
  dettagli in composizione asimmetrica sul bordo tra blu e fondo chiaro,
  riprendendo la sovrapposizione del wireframe corporate e i blocchi editoriali.
- Raccolte Flash con foto e passaggi, ispirate al percorso How it works;
  Raccolte Fondi con pannello blu su arancione e metodi in griglia.
- Approfondimenti finali differenziati e assistenza autonoma conservata.

Testi, fonti, destinazioni e asset invariati. Nessun aggiornamento dello staging.
Ripetuti check (zero errori/warning/hint), build, validazione dei 91 HTML,
controllo A11Y strutturale e tre test browser dedicati. Nuovi screenshot desktop,
tablet e mobile esaminati. I test coprono sette larghezze e assenza JavaScript.

## Perimetro

Nuova pagina `/privati/spese-condivise/gruppi-e-raccolte/`, sul ramo
`codex/gruppi-raccolte-2026-12-03`. Conservate le modifiche approvate già presenti
nel checkout. Nessun aggiornamento dello staging, della produzione o di WordPress.
Gift Card escluse espressamente dal contenuto della pagina.

## Riferimenti e struttura

Letti AGENTS.md e docs/Riferimenti/README.md; consultati i cinque originali:
architettura (raggruppamento Spese condivise), sitemap Nuova struttura riga 20
e redirect righe 23–25, linee guida creative e tono, piano di revisione
(Piano/Pagine/Metodo e prompt), linee guida SEO/GEO. Esaminati i nove mockup
in docs/Riferimenti/Mockup blocchi e le pagine approvate del progetto.

La struttura usa un hero con fotografia ampia, tre ingressi allineati, una fascia
blu dedicata ai Gruppi, un racconto in tre passaggi per le Raccolte Flash e una
fascia arancione per le Raccolte Fondi. Seguono approfondimenti Charity e
trasferimenti, collegamenti al conto e assistenza autonoma. Su mobile i blocchi
si impilano, le immagini restano contenute e i contenuti sono sempre leggibili.

## Matrice dei contenuti

Fonti ufficiali lette direttamente il 3 dicembre 2026, con confronto del mirror.
Copie di consultazione in outputs/gruppi-raccolte-20261203/fonti, fuori dal runtime.
I testi sono adattamenti delle fonti, da sottoporre alla revisione editoriale.

| Fonte | Destinazione e contenuti | Azione |
| --- | --- | --- |
| https://tinaba.bancaprofilo.it/denaro-collaborativo | Introduzione; Gruppi, raccolte e breve rimando a Invia/Richiedi Denaro | Esplora i trasferimenti di denaro |
| https://tinaba.bancaprofilo.it/gruppi | #gruppi: conti separati, occasioni d’uso, movimenti/statistiche/tag, messaggi/scontrini, ripartizione del residuo alla chiusura | Esplora i Gruppi dall’ingresso iniziale |
| https://tinaba.bancaprofilo.it/raccogli-soldi | #raccolta-flash e #raccolta-fondi: quote, inviti QR/link/Rubrica, pagamento unico, link e metodi di contribuzione; breve rimando Charity | Esplora le raccolte e le iniziative Charity |

Non importati video, script o personaggi illustrati del sito attuale. Non ripresi
i claim assoluti sulle commissioni delle iniziative Charity; il breve testo
rimanda alla pagina dedicata. L’invio in tempo reale senza commissioni è riferito
alla funzione Invia e Richiedi Denaro descritta dalla fonte, non a ogni trasferimento.

## Asset

Riusate due fotografie già nel progetto: profilo-start.jpg (gruppo di amici,
Unsplash photo-1529156069898-49953e39b3ac, provenienza registrata nei materiali Home)
e hero-persone-brooke-cagle.jpg (Brooke Cagle, Unsplash, provenienza già documentata).
Consultata la licenza generale https://unsplash.com/license, che ammette l’uso
commerciale. L’approvazione dello specifico uso bancario e delle liberatorie
resta nel controllo asset prima della pubblicazione. Nessuna nuova immagine
esterna caricata nel runtime. Immagine social derivata dal file hero esistente.

## Navigazione e SEO

Tre precedenti pagine editoriali sostituite dalla destinazione della sitemap;
collegamenti interni aggiornati direttamente, mantenendo i testi delle altre
pagine. Sei alias legacy configurati con redirect statici diretti; le regole 301
HTTP di produzione restano a carico del futuro hosting. Sitemap, breadcrumb,
canonical, title, description, immagine social e llms.txt aggiornati. FAQ ufficiali
Funzionalità collegate dalla sezione assistenza. Nessun markup finanziario o
recensioni inventati; dati strutturati breadcrumb e sito del layout condiviso.

## Verifiche

- Check Astro: 86 file, nessun errore, warning o hint.
- Build finale riuscita: 52 pagine di contenuto; validazione output su 91 HTML.
- Controllo strutturale accessibilità: 52 pagine e 39 redirect superati.
- Audit asset: 84 asset sorgente, nessun duplicato; catalogo aggiornato.
- Tre test browser dedicati superati: responsive, assenza JavaScript, redirect/sitemap.
- Sette test di regressione Pagamenti e breadcrumb superati.
- Reflow verificato a 320, 390, 503, 600, 768, 1024 e 1440 px; screenshot
  esaminati su telefono, tablet e desktop. Nessun overflow, immagine mancante,
  errore JavaScript o richiesta runtime esterna rilevata nei test della pagina.
- Verificati allineamento delle azioni, ancore con header fisso, link interni,
  focus da tastiera, skip link, reduced motion e contenuti senza JavaScript.
- Corretto durante la QA un disallineamento di 4 px tra le azioni delle card
  su tablet. La verifica del focus usa una reale sequenza di tastiera.
- Anteprima locale sulla porta 4327 verificata HTTP 200 al termine.

Restano da approvare la V1 grafica e i testi. Nessun rilascio implicito.
