# Footer — staging del 14 dicembre 2026

## Perimetro e autorizzazione

Pubblicazione in staging richiesta esplicitamente dall’utente il 14 dicembre 2026.
Preparata su `codex/footer-staging-20261214` dalla versione staging
`d19e6047b98b3da805252b6b5259eef237ceb9c2`. Trasferimento selettivo del solo gruppo
Footer dalla copia di lavoro: nessun trasferimento delle revisioni locali di Privati,
Home o Business. Produzione e WordPress esclusi. La pubblicazione in anteprima non
costituisce approvazione legale o autorizzazione al rilascio in produzione.

## Contenuti

Dieci pagine principali, due manuali e diciassette pagine di regolamenti/archivio.
Ottantadue PDF originali conservati localmente, sedici immagini ufficiali utilizzate.
Fonti e impronte: `docs/footer-originals-manifest-20261214.json`.
Testi ufficiali conservati; applicate soltanto le modifiche editoriali esplicitamente
richieste (tu, naming, indici, rimozioni e spostamenti). Nessun adeguamento autonomo
delle informative legali. FAQ e Contattaci conservati.

Titoli e navigazione coerenti: Manuali d’uso e Trasparenza Bancaria. Tre macrosezioni
per Reclami e Disconoscimenti; contenuti Sicurezza/Trasparenza ricollocati dalle
duplicazioni in Documenti legali. Regolamenti con dettagli nativi espandibili,
indici statici, accesso tramite frammenti anche da tastiera. PDF disponibili sul nuovo
percorso locale. Nessun tracking o caricamento iniziale di servizi esterni aggiunto.

## Punti aperti da validare dopo lo staging

- Informativa Privacy Sito, PDF V0926, pagina 2: segnaposto originale `[•]` nel
  riferimento all’informativa cookie. Da completare nella versione ufficiale.
- Dichiarazione di accessibilità Web del 13/05/2025: cita WordPress a pagina 3;
  confermare una dichiarazione applicabile al nuovo sito Astro.
- Informative privacy/cookie: verificare con i referenti competenti, eventualmente
  DPO e Legal, la coerenza con il funzionamento definitivo del nuovo sito.
  Nessuna riscrittura automatica è stata effettuata.
- Impostazioni cookie: attualmente rimanda all’informativa, senza pannello di
  consenso; definire il comportamento previsto in produzione.
- Sicurezza, Account e App Tinaba: verificare nell’App corrente codice a cinque
  cifre, PIN per operazioni oltre 25 euro e percorsi dei menu. Il passaggio al tu
  richiesto non modifica le istruzioni della fonte.
- Categorie regolamenti Conto Deposito, Cripto e Community prive di voci già
  nella fonte ufficiale: confermare l’elenco atteso.

## Collegamenti esterni: esito dell’ultimo controllo locale

- `https://www.c-way.it/portale-tinaba/`: 404, regolamento storico cashback 2022,
  voce24. Errore ereditato, nessuna destinazione sostitutiva inventata.
- `https://mediazione.giustizia.it/ROM/ALBOORGANISMIMEDIAZIONE.ASPX`:
  accesso negato/URL invalida nel browser; errore 500. Da verificare/sostituire
  con destinazione ufficiale confermata.
- ACF, homepage e brochure 2023: protezione anti-bot nel browser; la brochure
  risponde invece 200/PDF nella richiesta diretta. Non classificati come rimossi.
- X/Twitter TinabaOfficial: risposta 403, esistenza del profilo non smentita.
- Huawei AppGallery C102692785: connessione interrotta/timeout; da riprovare.

Questi rilievi sono distinti dai controlli tecnici sul nuovo sito e non bloccano
l’anteprima autorizzata. Prima della produzione resta anche il promemoria già
approvato sul modulo Community: invio attualmente disattivato per scelta dell’utente.

## Verifiche e pubblicazione

Gli esiti finali di build, controlli browser, confronto con staging e workflow
sono riportati nella consegna in chat. Evidenze locali in
`outputs/footer-staging-20261214/` della copia di lavoro; file di lavoro esclusi
dall’artifact pubblico. Pubblicato soltanto `dist/` dal workflow Pages esistente.

Controlli pre-pubblicazione: check Astro 117 file senza errori/warning/hint; build 73 pagine, validazione output 161 HTML e struttura A11Y 73 pagine più 88 redirect. Suite browser completa 201 casi: 198 al primo passaggio; corretti due riferimenti alle vecchie destinazioni e verificato il timeout cumulativo del caso senza JavaScript, quindi tutti gli 8 controlli interessati superati. Confronto delle 43 pagine precedenti: testi, immagini e metadati conservati; aggiornate soltanto le destinazioni dei link del Footer, incluse le schede condivise con FAQ. Sei SVG identici salvo fine riga Windows/Linux. Audit: 108 asset, nessun duplicato; 14 candidati inutilizzati preesistenti, nessuna cancellazione automatica.


## Aggiornamento del 15 dicembre 2026

Su richiesta dell'utente corretto il controllo del collegamento a Trasparenza: l'aspettativa del test usa ora /trasparenza/, come il sito già pubblicato. Nessun contenuto o testo legale modificato. L'utente conferma che il collegamento all'Albo organismi di mediazione si apre correttamente: escluso dall'elenco dei link non funzionanti; il precedente errore era limitato all'ambiente di verifica. ACF e brochure disponibili da un secondo canale, benché il browser automatico incontri una protezione anti-bot. C-Way resta un collegamento 404 di un regolamento storico 2022.
