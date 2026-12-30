# Checklist pre-produzione

Questa è la checklist unica da chiudere prima della pubblicazione. Un elemento è
completato solo quando esiste un’evidenza verificabile o un’approvazione esplicita.

## Contenuti e approvazioni

- [ ] Headline, sottotitoli, CTA e tono della homepage sono approvati.
- [ ] Prezzi, tassi, rendimenti, bonus, cashback, soglie, limiti, paesi e date di
      validità sono verificati.
- [ ] Disclaimer, documenti regolamentari e condizioni economiche pubblicati sono
      approvati e aggiornati.
- [ ] Promozioni attive, archivio e regolamenti scaduti sono distinti correttamente.
- [ ] Ruoli di Tinaba e Banca Profilo, denominazione societaria e recapiti istituzionali
      sono confermati.
- [ ] Diritti, alt text e natura decorativa/informativa degli asset sono verificati.

## Destinazioni e funzionalità

- [ ] Prima della produzione ricordare all’utente che il modulo Community ha
      l’invio disattivato per sua scelta temporanea; definire ricezione e
      informativa applicabile oppure concordare esplicitamente come presentarlo.


- [ ] Le destinazioni di `Apri il conto`, `Accedi`, onboarding privati/business e
      assistenza sono confermate.
- [ ] Link a partnership e servizi esterni, inclusi Apple Pay, Google Pay, American
      Express, Alipay+, Gift Card e WISHOPe, sono verificati.
- [ ] Non esistono form, account, checkout o onboarding simulati senza endpoint
      approvato.
- [ ] La scelta su URL legacy e redirect è documentata.

## Privacy, accessibilità e sicurezza

- [ ] Privacy e cookie policy descrivono il runtime effettivo del sito.
- [ ] Cookiebot è configurato sul dominio di produzione con categorie, fornitori,
      finalità, durate e dichiarazione coerenti con il runtime effettivo.
- [ ] Google Tag Manager usa il container approvato e non attiva analytics, pixel,
      advertising, profiling o altri tag non necessari prima del consenso corrispondente.
- [ ] Il comportamento del consenso è verificato in tutti gli stati: nessuna scelta,
      rifiuto, accettazione selettiva, accettazione completa e revoca successiva.
- [ ] Le richieste di rete, i cookie, il local storage e i tag attivati sono controllati
      prima e dopo ogni scelta; non restano servizi o embed di terze parti non approvati.
- [ ] La pagina Cookie, la dichiarazione Cookiebot e la configurazione GTM sono
      sincronizzate e riportano le stesse categorie e finalità.
- [ ] La QA da tastiera copre skip link, menu, focus, link, immagini e documenti.
- [x] La QA responsive copre viewport stretto e largo su homepage e pagine
      rappresentative: carta, piani, news, assistenza e brand guidelines.
- [ ] `prefers-reduced-motion`, contrasto, reflow e titoli sono verificati in browser.
- [ ] PDF, recapiti per assistenza/reclami/accessibilità e documenti pubblicati sono
      verificati.

## Build e pubblicazione
### Staging American Express — 4 dicembre 2026

- [x] Richiesta esplicita per tutte le ultime modifiche approvate di American Express.
- [x] Trasferimento selettivo su ultimo main, senza includere i lavori Investimenti locali.
- [x] Check Astro, build preview, output, A11Y e audit asset superati.
- [x] Nove test del gruppo superati, compresi gruppi espandibili, tastiera e no-JS.
- [x] Noindex, canonical e controllo di esclusione degli originali conservati.

Destinazione ed esiti: `docs/amex-staging-20261204.md`. Solo preview GitHub Pages.

### Staging Gruppi e raccolte — 3 dicembre 2026

- [x] Richiesta esplicita per tutte le ultime modifiche della pagina.
- [x] Trasferimento selettivo su ramo dedicato, altre pagine preservate.
- [x] Check senza diagnostiche e build con configurazione GitHub Pages.
- [x] Validazione di 91 HTML, A11Y e audit asset superati.
- [x] Suite completa di 64 test browser superata.
- [x] Noindex, canonical, prefisso preview ed esclusione degli originali verificati.

Perimetro e successiva verifica online: docs/gruppi-raccolte-staging-20261203.md.
Solo preview GitHub Pages; produzione e WordPress esclusi.
### Staging Carta prepagata e American Express — 1 dicembre 2026

- [x] Richiesta esplicita per tutte le ultime modifiche approvate delle due pagine.
- [x] Trasferimento selettivo nel checkout dedicato, preservando il Conto online.
- [x] Check Astro, build GitHub Pages, output, A11Y strutturale e audit asset superati.
- [x] Otto test browser del gruppo superati, inclusi tastiera, mobile e condizioni desktop.
- [x] Noindex e controllo di esclusione dei documenti interni conservati.

Destinazioni ed evidenze: `docs/carte-staging-20261201.md`. Questa checklist
riguarda la preview GitHub Pages; produzione e WordPress restano esclusi.

### Aggiornamento staging richiesto il 29 ottobre 2026

- [x] Check Astro senza errori, warning o hint.
- [x] Suite completa: 16 test browser superati.
- [x] Output statico: 55 pagine di contenuto e due redirect verificati.
- [x] Struttura A11Y delle pagine generate verificata.
- [x] Menu, breadcrumb e pagina Educazione finanziaria aggiornati.
- [x] Manuale d’uso, PSD2 e Whistleblowing nel footer senza frecce.

Destinazione richiesta: preview GitHub Pages `/bancaprofilo-www/` tramite il
workflow su `main`. L’esito del workflow e la verifica del sito pubblico vanno
confermati dopo il push. Questa consegna non autorizza un deploy di produzione.

### Preview richiesta il 23 ottobre 2026

- [x] Navigazione, footer e breadcrumb verificati: 16 test browser superati.
- [x] Check Astro: nessun errore, warning o hint.
- [x] Build con prefisso GitHub Pages `/bancaprofilo-www/` completata.
- [x] Output preview: 54 file HTML validati; struttura A11Y verificata.
- [x] Commit `e02ac1b` pubblicato su `main`; workflow Pages `39969877870`
      concluso con successo.
- [x] URL pubblico verificato dopo il deploy: homepage, Privati, Chi Siamo e
      Conto Deposito rispondono 200; menu, footer, breadcrumb e prefissi corretti.

Questa consegna aggiorna esclusivamente la preview GitHub Pages. Le approvazioni
editoriali/legal e i controlli di produzione elencati sopra restano separati.

### Baseline precedente

Aggiornamento successivo della stessa preview: menu desktop compattato con
interlinea 1.25 e righe da 36px per il mouse; touch/mobile mantengono 44px.
Gli 8 test di navigazione sono passati. Build GitHub Pages, validazione dei
54 file HTML e controllo strutturale A11Y sono passati prima del push.

- [x] `npm run check` passa senza errori, warning o hint.
- [x] `npm run build` genera l’output statico completo in `dist/`.
- [x] `npm run check:a11y` controlla tutte le pagine HTML generate.
- [x] `npm run validate` passa in un ambiente autorizzato e la pipeline CI è definita in
      `.github/workflows/validate.yml`.
- [x] Route, metadata, link locali, immagini, favicon, `robots.txt` e `sitemap.xml` sono
      controllati nell’output. L’audit corrente copre 49 pagine, i documenti PDF
      pubblicati e nessun link locale mancante.
- [x] `npm run test:visual` passa senza differenze di snapshot non approvate sulle route
      rappresentative.
- [ ] Il dominio canonico della sitemap è confermato.
- [x] Il workflow GitHub Pages di preview è stato eseguito con successo e l’URL generato
      è stato verificato; il deploy di produzione resta registrato separatamente dalla
      build locale.


### Staging non indicizzata richiesta il 27 novembre 2026

La preview resta pubblica tramite link. Tutti gli HTML devono contenere noindex,
inclusi i redirect. Il controllo di output lo verifica prima del caricamento
su Pages. robots.txt consente la scansione delle direttive e omette la sitemap.
La produzione conserva index, follow. L'intervento aggiorna solo la configurazione
della preview esistente, senza pubblicare le revisioni locali ancora in lavorazione.
Non garantisce la rimozione immediata di eventuali risultati già presenti su Google.

- [x] Build staging e controllo noindex su tutti i 57 HTML superati.
- [x] Prova negativa: una pagina con index viene rifiutata dal controllo.
- [x] Check Astro: zero errori, warning e hint.
- [x] Build produzione verificata: conserva index, follow e sitemap canonica.

### Aggiornamento Home, Profili, Valore e Assistenza — 27 novembre 2026

- [x] Importate le revisioni dal commit locale `77cac1a`, con Privati e Power
      come destinazioni collegate; escluse le nuove lavorazioni Conto/Carta/Pagamenti.
- [x] Check Astro: zero errori, warning e hint.
- [x] Build GitHub Pages: 59 pagine di contenuto e 15 redirect.
- [x] Collegamenti locali e noindex verificati su tutti i 74 HTML.
- [x] Controllo strutturale A11Y e audit degli asset superati.
- [x] Controlli browser su navigazione, breadcrumb, Home, Profili e Valore
      superati nella preview isolata. I controlli obsoleti su Home mobile e
      Assistenza sono stati aggiornati e ripetuti con successo (7 test,
      compreso il nuovo controllo Contattaci/FAQ/chat).
- [x] Verificato che la chat non carichi servizi esterni prima dell'avvio
      esplicito e che la chiusura ripristini il focus.
- [x] Screenshot di Home mobile e indice Assistenza aggiornati e ispezionati.

Il primo tentativo locale di check ha incontrato EPERM nella cache delle
dipendenze condivise; il retry autorizzato ha completato check e build.
Una prima prova browser riusava un server di un'altra lavorazione: esclusa
dalle evidenze definitive e ripetuta sulla porta dedicata 4337.
La verifica online segue il completamento del workflow Pages.
Le approvazioni per la produzione restano separate dalla presente preview.


### Aggiornamento staging richiesto il 30 novembre 2026

- [x] Richiesta esplicita di aggiornare la preview, inclusa la notizia Sphere/MDOTM.
- [x] Copia runtime aggiornata dal progetto locale, senza originali interni o output.
- [x] Astro check: 82 file, nessun errore, warning o hint.
- [x] Build di staging completata con prefisso /bancaprofilo-www/.
- [x] Validazione output: 87 HTML, noindex in tutte le pagine.
- [x] A11Y strutturale: 54 contenuti e 33 redirect.
- [x] Test negativo: originale interno rinominato respinto dal controllo SHA-256.

I cinque originali restano locali. La CI usa soltanto i nomi e le impronte
registrati in docs/Riferimenti/source-fingerprints.json per escluderli anche
quando rinominati. Nessuna autorizzazione alla produzione implicata.
Esito della pubblicazione da verificare dopo il workflow GitHub Actions.

### Staging della sola pagina Conto Deposito — 4 dicembre 2026

- [x] Richiesta esplicita di pubblicare la versione approvata della pagina.
- [x] Ramo dalla base remota df70239, inclusa la Home più recente.
- [x] Trasferimento selettivo dei soli sorgenti e test Conto Deposito.
- [x] Check, build preview, validazione di 98 HTML e A11Y strutturale superati.
- [x] Altri 97 HTML invariati, normalizzando i soli nomi CSS generati.
- [x] Noindex globale e prefisso GitHub Pages conservati.

La verifica online segue il workflow Pages; produzione e WordPress esclusi.


### Staging completo — richiesta del 9 dicembre 2026

- [x] Richiesta esplicita per tutte le modifiche locali delle pagine realizzate.
- [x] Tutti i 284 file runtime confrontati e trasferiti, comprese le dipendenze.
- [x] Astro check, build con prefisso preview, output, A11Y e audit asset superati.
- [x] Controlli browser aggiornati ai titoli approvati e ripetuti con successo.
- [x] Originali interni e materiali di lavoro esclusi; noindex conservato.

Perimetro ed evidenze: `docs/staging-completo-20261209.md`.
La checklist di produzione rimane separata da questo rilascio di staging.

## Footer — punti aperti prima della produzione

- [ ] Chiudere le verifiche di informative privacy/cookie, dichiarazione Web, istruzioni App e collegamenti esterni registrate in [footer-staging-20261214.md](footer-staging-20261214.md), eventualmente con DPO e Legal. Staging autorizzato separatamente.


## Staging Chi Siamo, Partnership e Charity — 16 dicembre 2026

- [x] Richiesta esplicita e base remota 86ebee6, inclusa Educazione finanziaria.
- [x] Trasferimento selettivo delle tre pagine e dipendenze; altri contenuti conservati.
- [x] Check Astro, build Pages, output e struttura A11Y superati.
- [x] Noindex verificato su tutti i 164 HTML e prefisso preview conservato.
- [x] Link e asset delle tre pagine verificati; 156 HTML preesistenti invariati nei contenuti.

Esiti browser e verifica online registrati in docs/chi-siamo-staging-20261216.md
e nella consegna. Pubblicazione limitata allo staging, produzione esclusa.

- [x] Suite browser: tutti i 201 casi verificati, con ripetizioni mirate dei timeout
  e verifica del collegamento Charity corretto. Nessun aggiornamento dello snapshot
  delle altre pagine.

### Staging Conto Deposito — 30 dicembre 2026

- [x] Richiesta esplicita di pubblicare i feedback approvati.
- [x] Base remota 18f6ee3 e trasferimento selettivo.
- [x] Conservati grafica, schermate e animazioni correnti del prodotto.
- [x] Check, build, 169 HTML e A11Y strutturale superati.
- [x] Dieci test dedicati superati.
- [x] Altri 168 HTML invariati, salvo nomi CSS generati; noindex mantenuto.

Il controllo online segue il workflow Pages. Produzione e WordPress esclusi.

### Staging Salvadanaio — 30 dicembre 2026

- [x] Richiesta esplicita e trasferimento selettivo dalla base d8c86ad.
- [x] Check, build, 169 HTML e A11Y strutturale superati.
- [x] Altri 168 HTML equivalenti; noindex e route conservati.
- [x] QA su cinque viewport e contenuti senza JavaScript.

Evidenze: docs/salvadanaio-staging-20261230.md. Produzione esclusa.

### Staging vetrina Risparmi — 30 dicembre 2026

- [x] Richiesta esplicita e trasferimento selettivo dalla base be3a730.
- [x] Check, build preview, 169 HTML e A11Y strutturale superati.
- [x] Nove test dedicati e QA della copia statica con prefisso preview.
- [x] Noindex, layout condivisi, asset e pagine prodotto conservati.

Evidenze: docs/vetrina-risparmi-staging-20261230.md. Produzione esclusa.
