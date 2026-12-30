# Tinaba / Banca Profilo — nuovo sito Astro

## Obiettivo

Ricostruire il sito pubblico di Tinaba con Astro, partendo dai contenuti verificabili
nel mirror WordPress locale e introducendo una nuova identità visiva istituzionale:
elegante, sobria, affidabile e chiaramente digitale.

Il claim principale è:

> **Il conto per *ciò che conta.***

Principio istituzionale non negoziabile: Banca Profilo è il soggetto bancario titolare
della licenza; Tinaba è l’abilitatore tecnologico e operativo. Copy, gerarchia visuale,
footer, pagine prodotto e riferimenti istituzionali devono mantenere sempre questa
distinzione e non rappresentare Tinaba come banca.

Il sito deve parlare soprattutto a persone tra 25 e 40 anni, usando il “tu”, con un tono
umano e semplice ma compatibile con una banca regolamentata. L’ispirazione funzionale
può prendere il meglio di Cash App, Monzo, Revolut e Wise — chiarezza, ritmo, prodotto
visibile, copy conversazionale — senza copiarne stile, asset o linguaggio.

## Fonte dei contenuti

- Il mirror è in `httrack/`.
- `httrack/bancaprofilo-www/index.html` è soltanto l’indice locale di HTTrack e non è la
  homepage del sito.
- La fonte principale della homepage è
  `httrack/bancaprofilo-www/tinaba.bancaprofilo.it/index.html`.
- Le altre pagine HTML nello stesso percorso sono la fonte primaria per contenuti,
  struttura informativa, titoli, link e terminologia.
- Gli asset locali WordPress sono in
  `httrack/bancaprofilo-www/tinaba.bancaprofilo.it/wp-content/` e possono essere
  riutilizzati dopo verifica di pertinenza, qualità, dimensioni, diritti e testo
  alternativo.
- Il mirror contiene anche copie di risorse tecniche e di terze parti. Non importare
  automaticamente tracking, reCAPTCHA, Google Tag Manager, Cookiebot, chat esterne,
  embed, font remoti o script WordPress.
- Il mirror è una fonte editoriale e visiva, non una fonte sufficiente per inventare
  condizioni economiche, dati regolamentari, claim finanziari o informazioni legali. Per
  questi contenuti conservare il testo approvato e segnalare i dati mancanti.

## Stack e confini

- Usare Astro con output statico prerenderizzato.
- Creare il progetto sorgente in una struttura Astro standard (`src/pages`,
  `src/components`, `src/layouts`, `src/content` o `src/data`, `public`), documentando
  la scelta effettiva quando verrà inizializzato.
- Non migrare template o dipendenze WordPress; estrarre e riscrivere contenuti e
  componenti.
- Tenere separati contenuti, layout, token visuali e asset.
- Non modificare il mirror per trasformarlo nel sito finale: il mirror resta materiale
  di riferimento.
- GitHub Pages è documentato esclusivamente come preview tramite GitHub Actions, con
  pubblicazione dell’artifact generato da `dist/`; non trattarlo come deploy di
  produzione né come deploy eseguito finché non esiste una verifica operativa.
- Nessun backend, account, checkout o onboarding funzionante va simulato nel sito
  statico. I link di prodotto devono puntare alle destinazioni approvate e verificabili.

## Direzione visiva

### Posizionamento

Design istituzionale con energia digitale: non una landing “tech bro”, non un collage di
promo, non un clone di una neobank estera. Il risultato deve trasmettere solidità,
controllo e semplicità.

### Sistema visivo iniziale

- Palette sobria basata su fondo caldo chiaro, blu notte/ink per il testo e un solo
  accento Tinaba deciso, da ricavare e verificare dagli asset approvati del mirror.
- Evitare l’uso indiscriminato di molti colori promozionali. Gli accenti secondari
  servono solo a distinguere stati, categorie o messaggi già presenti nei contenuti
  approvati.
- Tipografia elegante, leggibile e locale/self-hosted quando possibile. Definire una
  scala tipografica con un display autorevole per titoli e un sans molto leggibile per
  interfaccia e corpo testo.
- Ampio respiro, griglia editoriale, bordi contenuti e card usate per gerarchia
  informativa, non come decorazione automatica.
- Contrasto, focus, riduzione del movimento e comportamento mobile sono requisiti
  progettuali, non rifiniture successive.

### Homepage proposta

1. Header minimale con logo Tinaba, navigazione per prodotto e una sola CTA primaria:
   **Apri il conto**.
2. Hero con il titolo **Il conto per ciò che conta.**, una frase di supporto
   concreta e una preview del prodotto (carta/app/dashboard) usando asset reali o
   composizioni CSS/SVG approvate.
3. Fascia di fiducia integrata nella narrazione: Banca Profilo, riferimenti
   regolamentari/istituzionali approvati, partnership e dati verificabili.
4. Sezione “Tutto quello che ti serve” organizzata per bisogni: pagare, condividere,
   risparmiare, investire, viaggiare.
5. Sezione prodotto con carta, conto, piani e principali funzionalità, con CTA coerenti
   e non ripetitive.
6. Sezione editoriale “Oltre il prodotto” per community, valori, charity e iniziative.
7. News/promozioni con gerarchia controllata: il contenuto commerciale non deve dominare
   la comprensione del prodotto.
8. Footer completo con assistenza, società, documenti legali, accessibilità,
   privacy/cookie e link istituzionali.

### Interazioni

- Animazioni brevi, sottili e funzionali: entrate progressive, micro-interazioni su
  carta e dashboard, hover/focus leggibili.
- Nessuna animazione indispensabile alla comprensione.
- Rispettare `prefers-reduced-motion`.
- Evitare slider automatici non necessari; se una fonte editoriale li richiede, fornire
  controlli da tastiera, stato annunciato e pausa.
- Non usare 3D o video pesanti come requisito del primo rilascio: introdurli solo se
  migliorano davvero il messaggio e hanno asset/diritti verificati.

## Architettura dei contenuti

La prima ricognizione del mirror individua almeno questi nuclei da mappare in pagine o
sezioni:

- home;
- carta;
- conto e piani;
- conto deposito;
- conto titoli e investimenti;
- cripto;
- pagamenti, gruppi e denaro collaborativo;
- Apple Pay, Google Pay, American Express, gift card ed e-commerce;
- viaggi e vantaggi;
- business;
- community, charity, ambassador e valori;
- chi siamo e Banca Profilo;
- area stampa e news;
- aiuto, accessibilità, documenti legali e impostazioni cookie.

Prima dell’implementazione definire una matrice contenuti con: URL sorgente, titolo,
scopo, audience, CTA, asset, claim sensibili, stato di approvazione e nuova route Astro.
Non perdere silenziosamente pagine utili del mirror e non portare nel nuovo sito pagine
tecniche generate da WordPress.

## Privacy, sicurezza e accessibilità

- Sito statico e senza tracking per impostazione predefinita.
- Nessun analytics, pixel, advertising, profiling, cookie non necessari, font CDN o
  embed di terze parti.
- Mantenere una pagina privacy/cookie coerente con il runtime effettivo. Se mancano dati
  del titolare, finalità, basi giuridiche, conservazione o responsabili, fermarsi sul
  punto e segnalarlo.
- WCAG 2.2 AA come baseline operativa: landmark semantici, un solo `h1` significativo
  per pagina, gerarchia corretta, skip link, link descrittivi, alt text, focus visibile,
  tastiera, reflow mobile, contrasto e stati ridotti.
- Tutti i font usati nel rendering iniziale devono essere locali e caricati con
  dimensioni/weight necessari e senza layout shift evitabile.
- Le immagini informative devono avere alt text utile; quelle decorative `alt=""`.
- Non presentare condizioni, rendimenti o benefici finanziari come garantiti. Mantenere
  disclaimer e documentazione approvati.

## Piano operativo

### Fase 0 — baseline e inventario

1. Verificare stato Git, eventuali file nascosti e configurazione del repository.
2. Inizializzare Astro solo dopo avere confermato package manager, target di deploy e
   convenzioni locali.
3. Catalogare pagine, titoli, CTA, asset, font e link del mirror.
4. Separare contenuti editoriali, promozioni temporanee, dati regolamentari e risorse
   tecniche.
5. Produrre una matrice route/contenuto e una lista di domande editoriali/legal da
   risolvere.

### Fase 1 — fondazioni del design

1. Definire token colore, tipografia, spaziature, griglia, radius, ombre, breakpoint e
   motion.
2. Definire layout globale, header, footer, CTA, card, badge di fiducia, link e
   componenti di contenuto.
3. Stabilire il trattamento di logo, carta/app preview e immagini editoriali.
4. Verificare una prima homepage responsive in desktop, tablet e mobile, inclusi focus e
   reduced motion.

### Fase 2 — homepage verticale

1. Implementare la homepage completa come percorso end-to-end.
2. Usare prima contenuti e asset già verificati nel mirror.
3. Collegare CTA a destinazioni reali approvate, senza fingere flussi di registrazione.
4. Validare struttura semantica, performance, font locali, assenza di richieste esterne
   e qualità visuale.

### Fase 3 — pagine prodotto e istituzionali

1. Portare le pagine prodotto con template riusabili e dati strutturati.
2. Portare business, community, valori, chi siamo, assistenza e stampa.
3. Portare documenti legali, accessibilità, privacy/cookie e redirect/compatibilità URL
   solo dopo inventario.
4. Eliminare duplicati e pagine obsolete identificati durante la revisione.

### Fase 4 — verifica e consegna

1. Eseguire build Astro, lint, type-check e test disponibili.
2. Controllare route, metadata, immagini, font, link interni/esterni e output statico.
3. Eseguire controllo no-tracking su sorgenti e pagine generate.
4. Fare QA browser manuale su homepage e campioni rappresentativi, con viewport
   stretto/largo, tastiera, focus, hover e reduced motion.
5. Riportare separatamente build/test, QA visuale, accessibilità, privacy/no-tracking e
   deploy; non dichiarare verifiche non eseguite.
6. Chiudere `docs/release-checklist.md` prima della pubblicazione e conservare separate
   le evidenze tecniche dalle approvazioni editoriali/legal.
7. Aggiornare questo file quando cambiano stack, source/output boundary, direzione di
   marca, contenuti approvati o destinazione di pubblicazione.

Nota operativa Windows: se `npm run build` o una prova browser restituisce `spawn EPERM`,
classificare l'esito come blocco dell'ambiente di esecuzione e non come errore del codice.
Non attribuire automaticamente l'errore a un eventuale server `npm run dev`: un processo
locale aperto può causare un conflitto di porta, ma non spiega di per sé `spawn EPERM`.
Riprovare subito il comando in un ambiente autorizzato. Registrare separatamente il
fallimento nella sandbox, il retry autorizzato e gli eventuali conflitti di porta; non
considerare superato il gate finché il comando interessato non è terminato con successo.

### Configurazione corrente

- Il watcher del server locale esclude presentazioni `.pptx`, `outputs/`,
  `.codex-finalizer/` e il mirror `httrack/`: sono materiali di riferimento o output
  esterni al runtime e possono essere bloccati da Office o OneDrive (`EBUSY`).
- La homepage e il template editoriale Astro sono implementati; il contenuto è
  strutturato nei moduli tipizzati di `src/data/editorial/`, aggregati da
  `src/data/pages.ts`; il layout globale delega le sezioni specialistiche al registry
  `src/data/editorial/section-registry.ts` e ai componenti di `src/components/editorial/`.
- Sono disponibili 55 pagine di contenuto statiche: homepage, le panoramiche `/soluzioni/` e
  `/brand-guidelines/`, e le route editoriali per prodotto, pagamenti, condivisione,
  risparmio, investimenti, piani, business, community, chi siamo, assistenza, documenti,
  accessibilità, privacy e cookie, più sette indici di navigazione e la pagina
  Educazione finanziaria. “Soluzioni” conserva
  la panoramica complessiva; `/privati/` è l’ingresso dedicato ai privati e `/carta/`
  resta una pagina prodotto. La build aggiunge anche due redirect statici legacy.
- La route `pagamenti/alipay-plus/` completa il nucleo “Viaggiare”. Tinaba resta
  l’abilitatore digitale e Banca Profilo il soggetto bancario di riferimento.
- Nel source boundary sono presenti asset visuali locali selezionati e verificati, due
  loghi duplicati nei percorsi runtime richiesti e quattro documenti PDF selezionati dal
  mirror. Non sono stati importati script, CSS, tracking o template WordPress.
- La favicon ufficiale Tinaba è copiata in `public/favicon.png` dalla variante 32×32 del
  mirror e viene dichiarata dal layout globale Astro.
- La build genera output statico in `dist/`; la preview usa GitHub Pages tramite
  `.github/workflows/deploy-pages.yml`, che pubblica `dist/` come artifact. La
  pubblicazione di produzione resta separata.
- I link interni passano da `sitePath()` in `src/config/site.ts`, così il prefisso del
  project site GitHub Pages (`/bancaprofilo-www/`) viene mantenuto anche nelle route
  editoriali e nelle card generate dai dati.
- La sitemap statica è disponibile in `/sitemap.xml` e usa
  `https://tinaba.bancaprofilo.it` come base canonica; sostituire la base se il dominio
  pubblico definitivo sarà diverso.
- `docs/legacy-url-redirects.json` mantiene le mappature iniziali degli URL legacy;
  le regole 301 vanno collegate all'hosting di produzione prima del rilascio.
- La pagina News è rimossa dal runtime, dalla sitemap e dai collegamenti del sito.
  Sorgente Astro, modulo dati con le 40 card e CSS originali sono conservati in
  `archive/news/`, fuori da `src/pages/` e `public/`, con manifest SHA-256 e istruzioni
  di ripristino in `archive/news/README.md`. Non viene introdotto un Blog sostitutivo.
- La route `/piani/` usa un blocco dedicato di confronto, ispirato alla struttura della
  pagina originale `confronta-i-piani.html`: tre schede di scelta e una tabella sintetica
  per bisogni. Non importa il vecchio layout o gli script WordPress; prezzi, commissioni,
  limiti e disponibilità restano subordinati alla documentazione aggiornata.
- Il controllo strutturale A11Y ripetibile è `npm run check:a11y` e verifica tutte le
  pagine HTML generate. I controlli correnti coprono 55 pagine di contenuto e due redirect
  legacy; `npm run check` non deve produrre errori, warning o hint e
  `npm run build` deve generare l’intero output statico.
- La QA browser responsive, tastiera, reduced motion, verifica completa dei link esterni
  e il deploy restano attività manuali da eseguire prima della pubblicazione.
- Il CSS editoriale è organizzato per responsabilità in `src/styles/editorial/` e raccolto
  da un foglio indice importato globalmente dal layout; gli snapshot specialistici sono in
  `tests/visual/site.visual.spec.ts-snapshots/`.
- Il riepilogo operativo e le questioni aperte sono mantenuti in
  `docs/project-status.md` e `docs/editorial-legal-questions.md`.
- Il file pubblico `public/llms.txt` offre una sintesi selettiva per crawler e sistemi
  generativi: include identità, ruoli istituzionali, aree dell’offerta, assistenza e
  link verificabili, ma non sostituisce i documenti ufficiali né importa il runbook
  interno o claim non verificati.
- Le URL canoniche e le destinazioni esterne applicative sono centralizzate in
  `site.config.mjs`, con accesso tipizzato da `src/config/site.ts`; ogni nuova destinazione
  operativa deve essere aggiunta lì prima dell’uso nei componenti o nei dati editoriali.

### Decisioni di design

- Su American Express, C1–C3 usano gli SVG forniti per Assistenza, Sicurezza e
  Lifestyle. Le carte B1–B3 della Partnership si aprono a ventaglio al passaggio
  sul blocco con un puntatore preciso e all’ingresso in viewport su touch
  compatibile. Con movimento ridotto la composizione è statica. Le tre carte
  sono immagini HTML con alt descrittivi e varianti responsive WebP.
- Il media A1 di American Express usa il ritratto WebP quadrato fornito,
  mantenendo l’inquadratura e gli angoli trasparenti nelle varianti responsive.

- Il blocco B del Conto usa gli SVG da `B1.svg` a `B9.svg` in
  `src/assets/media/conto-carta/conto/`, nell’ordine dei servizi in
  `src/data/conto-carta.ts`. L’ombra e il movimento seguono Premium,
  con focus da tastiera e rispetto per la preferenza di movimento ridotto.
- Il media A1 del Conto ricompone la tavola fornita con la foto WebP responsive
  e sei SVG in `AccountHeroVisual.astro`. I riquadri partono dal telefono
  al passaggio sul blocco iniziale o al focus visibile dei suoi controlli.
  Su touch il movimento segue l’ingresso del visual in viewport nei browser
  compatibili. Con movimento ridotto la tavola è statica.
- Il media D1 del Conto usa il fronte carta fornito e il telefono da
  `DIETRO.svg`, convertito in WebP trasparente. Il fronte parte alla scala
  relativa del formato ID-1 rispetto a iPhone 15, poi entra nel riquadro
  dell’App Tinaba. L’effetto segue hover, focus e ingresso in viewport su
  touch compatibile. Con movimento ridotto la carta è già nel riquadro.
- Il media C1 di Carta prepagata riusa il componente `AccountCardVisual.astro`
  del Conto nella stessa fascia a due colonne, con il testo della carta virtuale.
- Il blocco E di Carta prepagata e il blocco B di American Express usano
  `AmexCardStack.astro` per comporre le carte Blu, Oro e Platino. Il pannello
  azzurro è attivo nella sola pagina American Express.
- Il blocco C del Conto usa tre foto dedicate alle schede Start, Premium
  e Minorenni, con alt descrittivi e WebP responsive.

- Il media A1 di Minorenni ricompone la tavola fornita con sfondo fotografico e
  ritratto trasparente WebP responsive, più quattro SVG sopra il ritratto.
  I box si muovono al passaggio sul blocco iniziale completo o al focus visibile
  su dispositivi con hover. Durante lo scroll lo sfondo scorre in orizzontale
  e il ritratto in verticale, con composizione statica quando è attivo il movimento ridotto.

- Il blocco servizi di Minorenni usa gli SVG forniti `B1.svg` (Conto e App),
  `B2.svg` (Carta prepagata Mastercard), `B3.svg` (Spese condivise) e
  `B4.svg` (Parental control). Ombra e movimento delle icone usano gli stili
  condivisi delle schede dei profili.

- Minorenni, staging del 18 dicembre 2026: trasferiti il media A1 e le quattro
  icone dei servizi su base 3c55cff. Pubblicazione tramite la preview GitHub Pages.

- Start, staging del 18 dicembre 2026: il hero usa la foto e il telefono
  WebP forniti, sovrapposti, con avvicinamento orizzontale al passaggio sul
  blocco desktop e allo scroll su mobile. Le sei icone dei servizi
  conservano ombra e movimento. La fascia Power usa telefono e fulmine
  con alone e apertura orizzontale allo scroll. Il movimento ridotto
  conserva le composizioni statiche. Perimetro limitato a Start.

- Area stampa, aggiornamento staging del 18 dicembre 2026: nuova route
  `/chi-siamo/area-stampa/` nel menu Chi Siamo. Quattro comunicati del 2026 e
  rassegna per anno con un collegamento diretto per voce. La homepage resta
  raggiungibile dal blocco Tinaba di Banca Profilo. Le URL precedenti puntano
  direttamente alla nuova pagina. Contatti stampa da definire prima di un
  eventuale rilascio di produzione.

- Il media A1 di Premium usa sette livelli dalla tavola quadrata fornita:
  ritratto trasparente WebP responsive e sei SVG per fondo, arco, corona e tre
  icone (Sconti, Power e Assistenza). Il componente `PremiumHeroVisual.astro`
  anima corona e icone al passaggio sul blocco iniziale completo o al focus
  visibile dei suoi controlli su dispositivi con hover. Durante lo scroll,
  arco e ritratto scorrono in direzioni orizzontali opposte, a partire
  dall’apertura su desktop e dall’ingresso del visual in viewport su mobile.
  Entrambi gli effetti rispettano il movimento ridotto.
  La foto usata nelle altre pagine resta separata.
- Il blocco B di Premium usa i nove SVG forniti, da B1 a B9 nell'ordine
  delle schede in `src/data/profiles.ts`. I file sono in
  `src/assets/media/profiles/premium/` e usano ombra e movimento del
  componente condiviso per le icone dei servizi.
- Il media C1 di Premium riprende la composizione Power a due livelli approvata localmente per Start
  con smartphone, fulmine e alone. Su desktop con puntatore preciso, il
  passaggio sul blocco Power o il focus visibile apre i due livelli in
  orizzontale. Su mobile la composizione si apre allo scorrimento. Con
  movimento ridotto mostra la composizione statica.
- Staging Premium richiesto il 17 dicembre 2026: trasferiti soltanto i media Premium
  A1, B1–B9 e C1 con le relative dipendenze su GitHub Pages con noindex.

- WISHOPe, staging del 16 dicembre 2026: pagina approvata in
  `/chi-siamo/wishope/` sotto Il nostro impegno, con tre passaggi espandibili,
  un unico pannello per Natale 2026 e archivio storico. Trasferiti solo i
  collegamenti pertinenti e i redirect dei precedenti URL. Pubblicazione
  limitata alla preview GitHub Pages.


- Staging Educazione finanziaria, 15 dicembre 2026: revisione della sola pagina
  e dei rimandi necessari, sulla base 2587167 che include il Footer approvato.
  Video e articolo Investiamo usano lo snapshot locale verificato. Il player
  si carica su richiesta e i Gruppi mantengono il proprio componente.
  Aggiornamento automatico online, produzione e WordPress fuori perimetro.

- Business e Community, staging dell’11 dicembre 2026: trasferite solo le tre
  pagine approvate su base 7713dc2, con dipendenze e collegamenti del gruppo.
  Ultima Home, sei animazioni e altre pagine conservate. Il modulo Community
  resta con invio disattivato per scelta dell’utente. Prima della produzione
  ricordarglielo esplicitamente e risolvere ricezione e informativa applicabile.

- Home, staging richiesto il 4 dicembre 2026: nuova struttura locale approvata
  con foto alternate, Profili compatti, Minorenni sabbia, Fiducia originale e
  News affiancate. Nel blocco Business resta soltanto «Tutto per il tuo business».
  Conservati gli aggiornamenti Risparmi e gli altri già online. Nessuna modifica
  a produzione o WordPress. Perimetro ed esiti: `docs/home-staging-20261204.md`.

- Staging vetrina Risparmi, richiesta del 4 dicembre 2026: trasferita solo
  l’ultima panoramica commerciale, con richiami Valore, Educazione finanziaria
  e Investimenti. Base remota `30f3232`; gli altri 97 HTML sono conservati,
  normalizzando solo i nomi CSS generati. Pagine prodotto, American Express,
  confronto profili e altre pagine restano nelle versioni già pubblicate.
  Dettagli in `docs/vetrina-risparmi-staging-20261204.md`.
- Staging American Express, 4 dicembre 2026: su richiesta esplicita incluse
  tutte le ultime modifiche approvate. CTA hero con freccia in giù e secondo
  pulsante blu/bianco; In generale visibile e tre gruppi espandibili con righe
  semplici senza fondi azzurri né spazio tra loro. Precontrattuale, CTA onboarding
  e occhiello finale aggiornati. Varianti limitate ad American Express;
  altre pagine preservate. Nessuna modifica a produzione o WordPress.
  Perimetro ed evidenze: `docs/amex-staging-20261204.md`. Nuovi invii solo su richiesta.
- Staging Risparmi, richiesta del 4 dicembre 2026: trasferite le ultime
  versioni approvate di Soluzioni di risparmio, Conto Deposito e Salvadanaio,
  con simulatore, asset e collegamenti necessari. Base remota `05c4274`,
  conservate le revisioni già pubblicate di Gruppi e raccolte e Valore.
  Verificato noindex e confronto degli altri 89 HTML. Dettagli e limiti in
  `docs/risparmi-staging-20261204.md`. Produzione e WordPress esclusi.
- Staging Valore, richiesta del 3 dicembre 2026: titoli e introduzioni di
  Valore Scuola e Valore Mese allineati ai Profili con token condivisi.
  Valore Mese passa a `/privati/promozioni/valore-mese/`, con collegamenti,
  canonical, sitemap e rimando diretto dalla vecchia URL aggiornati.
  Questa scelta supera la precedente conservazione di `/promo-casa/`.
  Landing esterna conservata. Nessuna modifica a produzione o WordPress.
  Esiti: `docs/valore-staging-20261203.md`.

- Staging Pagamenti e Alipay+, richiesta del 2 dicembre 2026: trasferite le
  revisioni approvate e gli occhielli mancanti, preservando la homepage.
  Conto, Carta e American Express già allineati; nel Conto aggiornato il solo
  link Bonifici. Checkout dedicato e pubblicazione limitata a GitHub Pages,
  con noindex e prefisso preview; produzione e WordPress esclusi. Perimetro
  e verifiche in `docs/pagamenti-staging-20261202.md`.
- Staging Carte, 1 dicembre 2026: trasferite su richiesta esplicita tutte le
  ultime modifiche approvate di Carta prepagata e American Express. Prepagata
  con testi finali, quattro box azzurri bianchi al mouse, foto viaggio e FAQ
  separate. American Express con titolo “Molto di più di una carta.”, richiesta
  prima dei termini, condizioni allineate su desktop e FAQ separate. Conservati
  gli aggiornamenti precedenti del Conto e il noindex della preview.
  I futuri aggiornamenti dello staging richiedono una nuova richiesta esplicita.
  Perimetro e destinazioni: `docs/carte-staging-20261201.md`.
- Staging Conto, 1 dicembre 2026: trasferita su richiesta esplicita la revisione
  approvata del Conto, con nove servizi in ordine Bonifici, Trasferimenti
  istantanei, Pagamenti e altre sei voci. Desktop 3×3 con Dettagli nativi;
  telefono due colonne compatte e un pannello a tutta larghezza. Nuovo hero,
  profili fotografici e chiusure Carta/FAQ secondo i feedback della chat.
  Le altre pagine e il noindex della preview restano conservati.
  Perimetro e controlli: `docs/conto-staging-20261201.md`.

- La route `/chi-siamo/` usa una pagina dedicata, allineata alla struttura editoriale
  verificata nel mirror: hero illustrato, piattaforma aperta, tre principi, community e
  recruiting. Gli asset locali selezionati sono copiati in `public/assets/about/`; non
  vengono importati script, modal, rating o metriche non verificate dal runtime originale.

- La homepage usa l’arancione Tinaba derivato dagli asset approvati come unico accento
  di marca: CTA, focus e segnali di navigazione. I colori secondari non definiscono più
  categorie prodotto concorrenti.
- Il hero usa l’asset app verificato `public/assets/editorial/hero-app-wallet.png` come
  immagine principale; il fondale è costruito con forme CSS blu notte e arancioni, senza
  ritagli sovrapposti né la grafica dei sistemi di pagamento della schermata carta. La
  fascia istituzionale è separata dal hero e chiarisce i ruoli di Banca Profilo, Tinaba
  e della documentazione, senza badge o metriche non verificati.
- La tipografia del sito usa localmente Manrope, distribuito dal pacchetto open source
  `@fontsource/manrope` con pesi 400 e 700; non vengono introdotti font remoti.
- Per la conformità al contrasto WCAG AA, l’arancione ufficiale Tinaba è `#FF5E00` e
  resta invariato per superfici, bordi, icone e segnali decorativi. Non va usato come
  testo piccolo su fondo chiaro né con testo bianco nelle CTA: le CTA usano testo
  `--ink`, i testi su fondo chiaro usano `--ink` o `--accent-dark` (`#A83900`) e il
  footer scuro usa la variante chiara `#ffb08a` per titoli e focus.
- La homepage deve mantenere sempre esattamente tre card nella sezione news/highlight:
  la card “Alipay+ si espande” non va reinserita. Promozioni, prezzi, tassi e condizioni
  restano nell’archivio/news o nelle pagine prodotto, dove possono essere verificati e
  aggiornati separatamente.
- L’header resta visibile durante lo scroll e indica la route corrente con
  `aria-current`. L’accesso all’Home Banking è nel footer come “Area riservata”.
- La navigazione primaria mantiene Privati, Business, Chi Siamo e Assistenza,
  oltre alla CTA Apri il conto, su desktop e mobile. I pannelli raggruppati
  sono definiti in `src/data/navigation.ts`; Privati usa `/privati/`, Business usa
  `/business/panoramica/` e raccoglie Business e Servizi per Community. Il blocco
  E-commerce è reso anche in `/business/` riutilizzando gli stessi dati editoriali.
  I cinque nuovi indici contengono solo navigazione. Valore Mese rimane testo non
  cliccabile finché non esiste una pagina, come confermato dall’utente.
- Il footer usa Assistenza, Sicurezza, Trasparenza e Privacy e cookie, con download
  App e Area riservata (Home Banking, destinazione del precedente Accedi). Logo,
  dati societari, social e ulteriori
  riferimenti verificabili restano nella fascia istituzionale. Impostazioni cookie
  richiama Cookiebot solo quando disponibile, con fallback all’informativa locale.
  La matrice delle destinazioni e le verifiche sono in `docs/navigation-architecture.md`.
- Il footer non mostra più la fascia centrale “Trasparenza — Una banca. Una
  piattaforma digitale.”. La distinzione dei ruoli è conservata in forma compatta
  accanto a logo e dati societari. “Scarica l’App” e i badge degli store sono in basso
  a destra, sopra i social; la colonna dei documenti Trasparenza resta disponibile.
- Il pannello Privati usa sei categorie in tre colonne e una fascia evidenziata
  separata “Più valore per te”, con il testo “Valore per ciò che conta.” e collegamenti
  diretti a Tutte le promozioni, Valore Scuola e Altri vantaggi. Valore Mese resta
  visibile ma non cliccabile. La pagina intermedia `/privati/iniziative/` non viene
  generata: l’utente ha richiesto accesso diretto dal menu. La stessa fascia è presente
  nel menu mobile. Gift Card non è una voce autonoma del menu né di Altri vantaggi:
  i relativi contenuti confluiranno nella pagina “Pagare e trasferire denaro”.
  La pagina esistente resta conservata durante la riorganizzazione dei contenuti.
  Nella fascia desktop, Valore Scuola, Valore Mese e Altri vantaggi sono su una riga
  orizzontale sotto il pulsante Tutte le promozioni, allineato a sinistra con Promo
  Scuola. Valore Mese usa lo stesso grassetto delle altre voci senza diciture di
  indisponibilità; resta non cliccabile. Su mobile le voci sono impilate.
- Tutte le pagine interne, inclusi indici, linee guida e 404, usano il componente
  `Breadcrumbs.astro` al posto dei link generici “Torna a…”. La gerarchia esplicita
  in `src/data/breadcrumbs.ts` segue il menu approvato e non soltanto i segmenti URL.
  I link usano `sitePath()`, l’ultima voce usa `aria-current="page"` ed è testo;
  i separatori sono decorativi. La homepage non mostra breadcrumb. Le varianti
  chiara/scura mantengono contrasto e i percorsi vanno a capo sui viewport stretti.
  `/piani/` mostra “Home › Privati › Confronta i profili”. Start, Premium e
  Minorenni sono pagine sorelle del confronto sotto Privati: “Profili” è un
  raggruppamento del menu, non una pagina genitore.
  Il breadcrumb di `/business/` usa “Business” come voce corrente, coerente
  con il menu, senza rinominarla “Conto Business”.
- Il pannello desktop Chi Siamo usa quattro colonne: Tinaba di Banca Profilo,
  Il nostro impegno, Partnership e Area stampa sulla stessa riga. Su mobile
  resta una colonna, con Area stampa subito dopo Partnership.
- Partnership include le pagine “Partner tecnologici” e “Partner commerciali e
  di servizio”, sotto `/chi-siamo/partnership/`. Sono strutture di pagina con
  breadcrumb, header e footer: i contenuti e l’assegnazione dei partner alle due
  categorie restano da definire. Gli approfondimenti esistenti restano nell’indice
  Partnership senza assegnazioni non approvate.
- “Identità e valori” è una sezione della pagina Tinaba di Banca Profilo e non
  una seconda pagina nel menu. I testi esistenti sono riutilizzati senza riscritture;
  `/chi-siamo/valori/` rimanda a `/chi-siamo/#identita-e-valori` ed Educazione
  finanziaria ha una pagina dedicata `/chi-siamo/educazione-finanziaria/`, con
  breadcrumb sotto Chi Siamo e Il nostro impegno. La pagina riutilizza il testo
  esistente senza aggiungere nuovi contenuti; la vecchia ancora resta valida.
  I titoli che organizzano
  sottovoci restano testo se la panoramica duplica quelle destinazioni. I link
  diretti e le panoramiche utili hanno sottolineatura sottile al passaggio del
  puntatore e al focus da tastiera
  e freccia decorativa subito dopo il nome, come “Tutto per i privati”.
  Lo stesso trattamento vale per desktop, mobile e indici.
  Nel menu Business, “Business” e “Servizi per Community” sono titoli di sezione
  non cliccabili e senza freccia. Sotto ciascuno compare il collegamento alla
  pagina omonima, rispettivamente `/business/` e `/community/`.
  La stessa struttura vale per Tinaba di Banca Profilo e Area stampa nel menu
  Chi Siamo, e per FAQ e Contattaci nel menu Assistenza: titolo non cliccabile
  senza freccia, con il collegamento omonimo sotto.
  “Pagamenti” resta un titolo di raggruppamento senza freccia né collegamento.
  I link Manuale d’uso, PSD2 e Whistleblowing nel footer non mostrano frecce esterne.
- Su richiesta dell’utente, i gruppi del menu usano interlinea 1.25 e righe
  da almeno 36px sui desktop con mouse. Su mobile e dispositivi touch restano
  almeno 44px; la deroga desktop riguarda solo le voci dei gruppi del menu.
- La route `/brand-guidelines/` resta una pagina pubblica e continua a documentare
  principi, palette, tipografia e regole di accessibilità del sistema visivo, ma non
  è più collegata dal footer. Anche i link Banca Profilo e Investiamo sono rimossi
  dalla riga inferiore del footer; le pagine e i dati istituzionali restano conservati.
  Anche News è rimossa dal footer e conservata soltanto nell’archivio interno.
- Le superfici arancioni Tinaba usano testo `--ink` anche nelle CTA editoriali estese:
  non usare testo bianco su `#FF5E00`. I controlli principali dell’header mobile devono
  mantenere un’altezza minima di 44px e gli ancoraggi devono considerare l’header sticky.
- Le pagine prodotto condividono nel layout editoriale una gerarchia stabile per riepilogo,
  prossimo passo e documentazione: il richiamo informativo è generale e non sostituisce
  condizioni, costi, rischi o documenti ufficiali specifici del servizio.
- La pagina `/pagamenti/alipay-plus/` include una sezione dedicata con mappa locale,
  flusso d’uso, elenco indicativo dei paesi presenti nel mirror e PDF di dettaglio.
  L’elenco e la mappa sono informativi e accompagnati dall’avvertenza che copertura,
  esercenti e modalità operative possono cambiare.
- Header, menu mobile, link di navigazione e social footer mantengono target interattivi
  di almeno 44px, salvo le voci dei gruppi desktop con mouse indicate sopra,
  senza introdurre controlli o animazioni indispensabili alla comprensione.

## Regole di lavoro

- Prima di modificare codice leggere questo file e controllare il diff.
- Conservare le modifiche preesistenti e non sovrascrivere il mirror.
- Usare modifiche piccole e verificabili; non generare un’intera nuova grafica senza
  prima validare una homepage verticale.
- Per copy, condizioni economiche, dati regolamentari e legali usare il mirror solo come
  punto di partenza e chiedere evidenza/approvazione quando il testo non è
  determinabile.
- Nei testi editoriali e istituzionali usare sempre la formula “Tinaba di Banca
  Profilo”; non usare “Tinaba con Banca Profilo”.
- Formattare i sorgenti in modo leggibile anche senza formatter automatici: evitare
  linee eccessivamente lunghe, distribuire markup, attributi, proprietà CSS, oggetti e
  array su più righe quando migliora la lettura umana.
- Non introdurre Prettier o altri formatter come dipendenze obbligatorie per risolvere
  la leggibilità; privilegiare una formattazione manuale coerente con il contesto Astro
  e verificare il diff dopo ogni intervento.
- Documentare ogni decisione architetturale o editoriale duratura qui.
- Il pilota del flusso editoriale AI on-demand è documentato in
  `docs/marketing-agent/`: i colleghi usano Codex sul repository locale, descrivono
  direttamente le modifiche, avviano una preview locale e consegnano il lavoro tramite
  branch e pull request. Slack e un journal separato non fanno parte del flusso. Le
  modifiche economiche, finanziarie, legali e regolamentari richiedono approvazione
  esplicita; la richiesta o la PR non autorizzano da sole la pubblicazione in produzione.


### Preview condivisibile senza indicizzazione — 27 novembre 2026

Su richiesta dell'utente, la preview GitHub Pages è pubblica tramite link, con
noindex, follow su tutti gli HTML, verificato prima di caricare dist/.
robots.txt consente la scansione per leggere noindex e omette la sitemap.
La produzione conserva index, follow. Non sono richiesti password o account.
Noindex non implica riservatezza né rimozione immediata dai risultati esistenti.

### Aggiornamento della preview — 27 novembre 2026

Su richiesta dell'utente, la preview include le revisioni di Home, Profili
(Start, Premium, Minorenni e confronto), Valore per te, Valore Scuola,
Valore Mese e Assistenza (FAQ e Contattaci), recuperate dal commit locale
77cac1a. Sono inclusi la panoramica Privati e Power, collegati da queste pagine.
I vecchi indirizzi dei profili, delle promozioni e dell'assistenza mantengono
reindirizzamenti verso le destinazioni aggiornate. Menu, footer e breadcrumb
usano le nuove route. Valore Mese ora è una pagina disponibile e cliccabile.
Le ulteriori revisioni locali di Conto, Carta e Pagamenti restano escluse
da questa pubblicazione. I documenti interni di riferimento non sono importati.
Il noindex globale della preview prevale sulle impostazioni delle singole pagine.
Le approvazioni editoriali e legali per la produzione restano separate.

## Staging Gruppi e raccolte — 3 dicembre 2026

Su richiesta esplicita, preparata la versione approvata di Gruppi e raccolte
nella route /privati/spese-condivise/gruppi-e-raccolte/, con tutti gli ultimi
feedback della chat. Raccolte Fondi centrata su desktop; Charity e trasferimenti
impilati. Sei video ufficiali caricati solo su richiesta, nessun autoplay,
nessuna Gift Card. Incluse navigazione, compatibilità legacy e note sui video
nelle pagine Privacy/Cookie. Produzione e WordPress esclusi. Pubblicazione solo
tramite il workflow GitHub Pages esistente; nessun originale o mockup in dist.
Fonti e perimetro: docs/gruppi-raccolte-staging-20261203.md.

## Staging Conto Deposito — 4 dicembre 2026

Su richiesta esplicita, pubblicata la revisione approvata della sola pagina
Conto Deposito: tabella unica con massimo evidenziato, simulatore con confronto
Premium/Start e criterio interessi Promo Casa, tutela FITD e richiami grafici
alle due iniziative con i nomi approvati. Conservate la Home di df70239 e
tutte le altre pagine: confronto su 97 HTML invariati, salvo nomi CSS generati.
Noindex globale e prefisso preview conservati. Produzione e WordPress esclusi.
Perimetro e controlli: docs/conto-deposito-staging-20261204.md.

- Footer, staging autorizzato del 14 dicembre 2026: trasferimento selettivo dalla V1 locale sulla base d19e604. Home, menu Valore, Business e tutte le altre pagine già pubblicate conservate. Testi legali originali, PDF locali e revisioni richieste dall'utente; validazione DPO/Legal ancora aperta e separata. Produzione e WordPress esclusi. Dettagli: docs/footer-staging-20261214.md.


## Chi Siamo, Partnership e Charity — staging del 16 dicembre 2026

Trasferimento selettivo su richiesta esplicita dalla versione locale approvata,
con base staging 86ebee6. Chi Siamo include evoluzione 2026, storia animata,
valori in ordine Accessibilità, Trasparenza, Sicurezza e Ascolto, impegno e
collaborazioni su fondo bianco. Breadcrumb con Tinaba di Banca Profilo corrente.
Partner è una pagina unica con due categorie, quattordici loghi originali,
titolo blu su due righe e qualifiche dei titoli in accent-dark. Commerciali
su grigio caldo #eeeae3 confermato dall'utente. Charity mostra Fare del bene
è molto semplice, ultimi testi e spazi richiesti, otto raccolte, negozio solidale
e contatto email; niente richiamo finale a WISHOPe. Vecchie URL compatibili.
Conservate Home, Privati, Business, Educazione finanziaria, Footer e le altre
pagine già online. Solo GitHub Pages con noindex; produzione e WordPress esclusi.
Dettagli e verifiche: docs/chi-siamo-staging-20261216.md.

Prima dell'invio integrato lo staging WISHOPe 4436b91 pubblicato nel frattempo;
la sua pagina, asset e destinazioni restano conservati integralmente.



## FAQ e Contattaci — staging del 18 dicembre 2026

Su richiesta esplicita, trasferimento selettivo dalla base d2a1a6f: nuova struttura
FAQ con le ultime revisioni e link Assistenza condivisi fra menu e footer.
Contattaci già allineata e conservata integralmente; nessuna migrazione di altri
link legali locali. Otto categorie Privati e cinque Business, risposte segnaposto,
ricerca degli argomenti e noindex. FAQ esclusa temporaneamente dalla sitemap.
Preservati i rilasci più recenti di Minorenni, Start, Premium e Area stampa: 168
HTML invariati byte per byte e tutti gli asset precedenti identici. Solo FAQ,
sitemap e nuove risorse dedicate cambiano nel runtime. Produzione, WordPress
e server locale 4321 invariati. Dettagli: docs/assistenza-staging-20261218.md.


## Test staging riallineati — 18 dicembre 2026

Su richiesta aggiornati i quattro casi obsoleti di profiles.spec.ts e
home-trust.spec.ts: immagini Start/Minorenni, Power a due livelli e link interno
WISHOPe. Conservati e rafforzati i controlli di caricamento e navigazione;
confronto delle icone condivise tramite contenuto delle immagini. Quattro
casi corretti superati localmente; check/build/output/A11Y superati.
511 file runtime e 169 HTML compilati invariati byte per byte. Nessuna
modifica a pagine, asset, configurazioni o workflow. Rapporto e backup:
docs/staging-tests-20261218.md e outputs/staging-tests-20261218/.
Produzione e WordPress esclusi; verificare il risultato del workflow dopo invio.


## Contattaci: fumetto chat nello staging — 28 dicembre 2026

Su richiesta, dalla base ecdc853 sostituita la sola icona della scheda chat
con un fumetto blu a tre puntini; telefono invariato. Nessun testo o link
modificato. Confronto: 168 HTML e tutti gli asset invariati; nell’unico HTML
diverso cambia solo il simbolo. Check/build/output/A11Y superati. L’ultimo
staging aveva già dieci test browser falliti su altre pagine: non modificati
né quei contenuti né i test. Confrontare gli esiti remoti prima della consegna.
Produzione e WordPress esclusi. Dettagli: docs/contattaci-chat-staging-20261228.md.

## Staging Conto Deposito — 30 dicembre 2026

Su richiesta esplicita, recepiti i feedback approvati della pagina Conto
Deposito sulla base remota 18f6ee3: nuovo titolo e ruolo Banca Profilo,
tabelle Premium/Start con tasso base e stipendio, link ai profili e dettaglio
requisiti. Percentuali e simulatore invariati; date dal foglio di dicembre.
Preservati badge tasso, schermate App e animazioni già pubblicati.
Gli altri 168 HTML restano invariati, salvo nomi CSS generati.
Noindex e prefisso preview conservati. Produzione e WordPress esclusi.
Perimetro e controlli: docs/conto-deposito-staging-20261230.md.

## Staging Salvadanaio — 30 dicembre 2026

Su richiesta esplicita, trasferita l’ultima revisione approvata sulla base d8c86ad.
Gratuità, risparmio automatico, pianificazione, disponibilità delle somme e
confronto Conto Deposito. Tre smartphone statici senza Pausa/Riprendi.
Gli altri 168 HTML equivalenti: soli nomi CSS e SVG identici nei byte normalizzati.
Noindex conservato; produzione e WordPress esclusi.
Evidenze: docs/salvadanaio-staging-20261230.md.

## Staging vetrina Risparmi — 30 dicembre 2026

Richiesta esplicita sulla base be3a730. Trasferita la sola vetrina approvata:
apertura con Banca Profilo, accantonamento distinto dal prodotto Conto
Deposito, richiamo promozionale aggiornabile e pianificazione finanziaria.
Nuovi stili isolati dalla pagina Criptovalute; asset e layout conservati.
Tassi e pagine prodotto invariati. Nessuna nuova offerta anticipata.
Perimetro ed esiti: docs/vetrina-risparmi-staging-20261230.md.
