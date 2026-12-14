# Perimetro e verifiche del progetto

## Aggiornamento staging del 27 novembre 2026

La consegna richiesta include Home, Profili (Start, Premium, Minorenni,
confronto), Valore per te, Valore Scuola, Valore Mese e Assistenza
(indice, FAQ, Contattaci). Include Privati e Power, necessari ai percorsi
di navigazione. Il riferimento sorgente è il commit locale `77cac1a`;
le revisioni successive non ancora salvate di Conto, Carta e Pagamenti
non fanno parte di questo aggiornamento.

La build di staging genera 59 pagine di contenuto e 15 redirect statici.
Check Astro senza errori, warning o hint; validazione dei collegamenti
locali, noindex su tutti i 74 HTML e controllo strutturale A11Y superati.
La verifica del sito pubblicato deve confermare gli stessi percorsi,
il prefisso GitHub Pages e il noindex. Le approvazioni per la produzione
restano separate. I documenti originali interni non sono inclusi.

## Baseline precedente (ottobre 2026)

La preview GitHub Pages è aggiornata al 23 ottobre 2026: commit `e02ac1b`,
workflow `39969877870` concluso con successo. Verificati online homepage,
Privati, Chi Siamo e Conto Deposito, inclusi menu/footer, breadcrumb e prefisso
`/bancaprofilo-www/`. La pubblicazione di produzione resta separata.

- Sito Astro statico con output in `dist/`.
- Homepage Tinaba e layout editoriale riusabile.
- Route editoriali oltre alla homepage, più `/soluzioni/`, `/brand-guidelines/`,
  `/promozioni/scuola/`, cinque indici di navigazione e `/404.html`, per 53 pagine
  di contenuto generate, oltre al redirect statico legacy.
- La struttura di menu e footer approvata il 23 ottobre 2026 è implementata senza
  riscrivere i testi editoriali. Mappature, route indice e voci in attesa sono in
  `docs/navigation-architecture.md`.
- News è rimossa dal sito e conservata integralmente in `archive/news/`, con
  istruzioni di ripristino e hash delle copie. La pagina brand guidelines resta
  pubblica; i link Banca Profilo, Investiamo e brand guidelines sono rimossi dal footer.
- Tutte le 52 pagine interne, compresa la 404, hanno breadcrumb coerenti con
  il menu, navigabili da tastiera e adattabili al mobile. Promo SDD resta
  in grassetto senza sottotitoli di indisponibilità e senza collegamento.
- Contenuti strutturati in `src/data/editorial/`, aggregati da `src/data/pages.ts`, con
  componenti globali per header e footer, sitemap statica e `robots.txt`.
- Route prodotto, pagamenti, condivisione, risparmio, investimenti, piani, business,
  community, chi siamo, assistenza, documenti, accessibilità, privacy e cookie.
- Route Viaggiare per Alipay+, con Tinaba descritta come abilitatore digitale e Banca
  Profilo come soggetto bancario.
- Asset visuali locali selezionati e verificati, loghi locali e documenti PDF
  regolamentari, privacy, disconoscimento e stampa selezionati dal mirror.
- Le immagini applicative sono migrate in `src/assets/media/` e vengono renderizzate tramite
  `astro:assets`: il build ottimizza gli asset usati, inclusi i source responsive di
  `AssetPicture.astro`, e genera dimensioni intrinseche, URL hashati e conversioni WebP.
- Il layout editoriale principale delega le sezioni specialistiche a componenti dedicati in
  `src/components/editorial/`; i dati sono tipizzati in `src/data/editorial/types.ts`.
- Il registry tipizzato in `src/data/editorial/section-registry.ts` separa la selezione delle
  sezioni specialistiche dalle condizioni del layout e il modello discrimina pagine prodotto,
  istituzionali e di assistenza.
- Le URL operative ed esterne sono centralizzate in `site.config.mjs`, esposte al codice
  Astro da `src/config/site.ts` e utilizzate da config Astro, sitemap, consenso, header,
  footer, homepage, news, prodotti e promozioni.
- Il CSS editoriale è suddiviso per responsabilità in `src/styles/editorial/` e mantenuto
  compatibile tramite l’indice importato dal layout globale.
- `npm run audit:assets` mantiene il catalogo tecnico degli asset: al momento risultano 61
  asset sorgente, senza candidati inutilizzati o duplicati.
- `npm run test:visual` verifica snapshot responsive, regressioni di overflow, skip link,
  menu mobile, reduced motion e le principali coppie di contrasto su homepage,
  `/chi-siamo/` e cinque percorsi specialistici: piani, investimenti, community,
  assistenza e Alipay+.
- Gli snapshot visuali sono stati riallineati dopo le modifiche recenti a `/chi-siamo/`
  e alle sezioni editoriali specialistiche; la suite viene rieseguita in modalità seriale
  per evitare la terminazione concorrente del server locale.
- Gli stili dei componenti, layout e pagine sono estratti in `src/styles/extracted/`; la
  base globale resta in `src/styles/base.css`, con token e primitive condivise in
  `src/styles/tokens.css` e `src/styles/components.css`.
- Hero homepage con un asset di wallet/carta reale, selezionato dal mirror e copiato nel
  source boundary; fascia istituzionale articolata per Banca Profilo, Tinaba e
  trasparenza documentale.
- L’arancione Tinaba è l’unico accento di marca per CTA, focus e segnali di navigazione;
  le aree prodotto non usano più palette concorrenti.
- La voce di navigazione “Soluzioni” porta a `/soluzioni/`, un riepilogo dell’offerta
  per conto e carta, pagamenti, condivisione, risparmio, investimenti e business.
  `/carta/` resta una pagina prodotto specifica.
- Il runtime può usare Cookiebot e Google Tag Manager solo con `PUBLIC_CONSENT_ENABLED=true`,
  `PUBLIC_COOKIEBOT_ID` e `PUBLIC_GTM_ID` configurati, e solo sull’hostname di produzione
  `tinaba.bancaprofilo.it`. Preview e localhost restano senza richieste a terze parti.
  L’abilitazione resta subordinata alla chiusura delle verifiche privacy e consenso.
- `npm run validate` esegue in sequenza Astro check, build statico, controllo dei riferimenti
  locali nell’output, controllo strutturale A11Y, audit asset e test visuali/browser.
- La dev toolbar A11Y di Astro è riabilitata con Astro 5.18; la compatibilità viene lasciata
  alla gestione standard di Vite del pacchetto CommonJS `axobject-query` e la presenza della
  toolbar è coperta dalla verifica browser locale.
- Il build corrente genera 49 pagine HTML, inclusi `/news/`, `/soluzioni/`,
  `/brand-guidelines/`, `/promozioni/scuola/` e `/sitemap.xml`.

## Controlli automatici

- Astro check: passato; 0 errori, 0 warning e 0 hint.
- Build statico: passato; 49 pagine generate, inclusa `/sitemap.xml`, in `dist/`.
- Controllo strutturale A11Y: passato; 49 pagine HTML controllate da
  `npm run check:a11y`.
- Test visuali: passato dopo l'aggiornamento degli snapshot approvati; la verifica seriale
  copre homepage, `/chi-siamo/`, overflow rappresentativo e cinque route specialistiche.
- Audit SEO/output: passato; title, description, canonical, robots e sitemap presenti
  sulle 49 pagine generate. Verificati anche 1.723 link interni e 5 riferimenti PDF,
  senza destinazioni locali mancanti.
- QA browser responsive: completata su viewport stretto e largo per homepage e pagine
  rappresentative (carta, piani, news, assistenza e brand guidelines); tutte le route
  rappresentative rispondono `200` dal server locale attivo.
- QA automatizzata di skip link, focus iniziale, menu mobile, reduced motion e principali
  coppie di contrasto: passata nei test browser. Restano da eseguire manualmente la
  navigazione completa da tastiera e il comportamento di tutti i controlli interattivi.
- Verifica HTTP delle destinazioni esterne: eseguita il 20 settembre 2026; la maggior parte
  risponde 200, mentre alcuni provider rispondono 403/400 o rifiutano HEAD. Questo non
  sostituisce la verifica manuale del contenuto, del redirect e dell’endpoint approvato.
- Preview: workflow GitHub Pages configurato; la preview non è ancora verificata con
  un’esecuzione riuscita del workflow.
- Produzione: deploy separato non eseguito.

## Decisioni operative

- La preview è pubblicata tramite `.github/workflows/deploy-pages.yml`, che ricostruisce
  Astro e pubblica `dist/` come artifact su GitHub Pages. GitHub Pages non è il canale
  di produzione.
- La base canonica corrente della sitemap è `https://tinaba.bancaprofilo.it`.
- Il mirror `httrack/` resta materiale di riferimento e non viene modificato.
- `docs/legacy-url-redirects.json` contiene la prima mappatura verificata, da
  `/confronta-i-piani.html` a `/piani/`. La regola 301 non è ancora attiva: va
  collegata alla configurazione dell'hosting di produzione, ancora da definire.

Le attività pre-produzione sono raccolte in `docs/release-checklist.md`. Le domande
editoriali e legal sono raccolte in `docs/editorial-legal-questions.md`; la matrice
delle fonti è in `docs/content-inventory.md`.

- Footer, staging autorizzato del 14 dicembre 2026: trasferimento selettivo dalla V1 locale sulla base d19e604. Home, menu Valore, Business e tutte le altre pagine già pubblicate conservate. Testi legali originali, PDF locali e revisioni richieste dall'utente; validazione DPO/Legal ancora aperta e separata. Produzione e WordPress esclusi. Dettagli: docs/footer-staging-20261214.md.
