# Soluzioni di risparmio — staging, 30 dicembre 2026

Pubblicazione richiesta esplicitamente dell’ultima revisione approvata.
Ramo `codex/staging-vetrina-risparmi-20261230`, base remota `be3a730`:
conservati gli ultimi aggiornamenti Salvadanaio e Conto Deposito.

Apertura «Dai valore ai tuoi risparmi», Banca Profilo esplicita e distinzione
tra strumento di accantonamento e prodotto di risparmio con interessi.
Il tasso compare come richiamo compatto aggiornabile nella scheda Conto
Deposito, con condizioni separate. Educazione finanziaria dedicata alla
pianificazione di entrate, spese e risparmi. Valore, Investimenti e assistenza
conservati.

Trasferiti solo pagina vetrina, oggetto editoriale overview, schede di
scoperta, componenti/dati promozionali e test dedicato. Layout condivisi,
asset, tassi e pagine prodotto non sostituiti. Le nuove regole sono isolate
in `savings-overview-promotions.css`: il foglio già condiviso con la pagina
Criptovalute resta invariato. La prima verifica aveva rilevato le nuove
regole inline nel suo HTML: corretta la dipendenza prima della pubblicazione.

Le offerte sono separate dai testi permanenti, con date e supporto a più
iniziative. Il filtro opera alla build statica: aggiornamento o scadenza
online richiedono una nuova build e pubblicazione. Nessuna offerta nuova
liquidità anticipata senza condizioni approvate; nessun workflow cambiato.

## Verifiche prima della pubblicazione

- Check Astro: nessun errore, warning o hint.
- Build con prefisso `/bancaprofilo-www/` completata.
- Output: 169 HTML validati, noindex mantenuto.
- A11Y strutturale: 71 contenuti e 98 redirect.
- Nove test dedicati passati: cinque viewport da 320 a 1440 px, immagini,
  allineamenti, tastiera/focus, reduced motion, contenuti senza JavaScript,
  metadata e link, assenza di richieste esterne, validità della promozione.
- QA della build statica con prefisso preview: copy e terminologia approvati,
  tasso e note, immagini, allineamenti e destinazioni.

Confronto HTML in `outputs/overview-20261230-preservation.json`;
evidenze browser in `outputs/overview-staging-20261230-review/`.
I confronti normalizzano i soli nomi CSS generati e i nomi SVG dopo
verifica SHA-256 dei byte. Produzione e WordPress esclusi.

Confronto finale: gli altri 168 HTML sono equivalenti alla base, nessuna
pagina aggiunta o rimossa. Conto Deposito, Salvadanaio e Criptovalute
conservati. QA della build definitiva superata sui cinque formati.
Workflow Pages e controllo online da registrare dopo il completamento.
