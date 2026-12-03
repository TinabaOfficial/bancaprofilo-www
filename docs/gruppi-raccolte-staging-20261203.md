# Gruppi e raccolte — staging, 3 dicembre 2026

## Autorizzazione e perimetro

Richiesta esplicita dell’utente a pubblicare nello staging tutte le ultime
modifiche della pagina Gruppi e raccolte. Produzione e WordPress esclusi.

Preparazione nel checkout esistente staging-noindex, sul ramo dedicato
codex/staging-gruppi-2026-12-03, a partire da origin/main 762097a. Conservate
le altre revisioni già online. Non trasferite le modifiche locali estranee
ai componenti AccountCardFeatures e AccountServices né spaziature vuote o
variazioni della data del Conto nella sitemap.

Trasferiti pagina, dati, CSS, player su richiesta e immagine social. Inclusi
i collegamenti alla destinazione definitiva, breadcrumb, sitemap, sei alias
di compatibilità e le note Privacy/Cookie necessarie ai video su richiesta.
I testi delle altre pagine sono conservati: cambiano solo i collegamenti alla
nuova pagina. Nessun originale interno, mockup, mirror o output di lavoro
incluso nel commit o nell’artifact pubblico.

## Versione della pagina

Raccolte Fondi centrata anche su desktop; Charity e trasferimenti in sequenza.
Testi approvati completi, inclusi vantaggio di non anticipare per tutti e
informazioni Charity. Sei video: quattro contesti dei Gruppi, uno Flash e
uno Fondi nelle rispettive sezioni. Nessun video generale dei Gruppi, nessuna
Gift Card e nessun elenco duplicato dei metodi di pagamento.

## Controlli prima dell’invio

Check su 87 file senza errori, warning o hint. Build con configurazione reale
di preview GITHUB_ACTIONS=true; prefisso /bancaprofilo-www/, noindex/follow e
canonical conservati. Validazione output su 91 HTML; controllo A11Y strutturale
su 52 contenuti e 39 redirect. Audit di 84 asset sorgenti senza duplicati.
Suite browser completa e pubblicazione da registrare nell’esito finale.

Destinazione prevista: https://tinabaofficial.github.io/bancaprofilo-www/privati/spese-condivise/gruppi-e-raccolte/.
Pubblicazione tramite il workflow GitHub Pages esistente, limitato a dist/.

Suite browser completa conclusa: 64 test superati, nessuno saltato o instabile.
Diff del commit controllato e privo di errori di whitespace. Verifica del sito
pubblico da completare dopo il workflow Pages.
