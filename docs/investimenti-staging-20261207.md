# Investimenti — staging richiesto il 7 dicembre 2026

## Richiesta e perimetro

Pubblicare le quattro pagine approvate Soluzioni di investimento, RoboAdvisor,
Conto Titoli e Cripto nel solo staging GitHub Pages. Produzione e WordPress
esclusi. Preparazione nel checkout `staging-noindex`, ramo
`codex/staging-investimenti-2026-12-07`, base `f7f30b7`.

## Conservazione degli aggiornamenti online

La base comprende l’ultimo Conto Deposito, oltre a Home, Risparmi, American
Express, Confronto profili, Valore, Gruppi, Pagamenti, Conto e Carta già online.
Trasferiti selettivamente pagine, layout, dati, CSS, due icone, quattro immagini
social e undici asset del gruppo. Nessuna copia integrale del checkout locale.
Configurazione, stili globali, workflow e testi delle altre pagine conservati.
Uniche variazioni ai loro link: destinazioni definitive del gruppo Investimenti.
Nel recap, link Risparmio adattato alla route già online `/privati/risparmi/`.
Conservati menu Risparmi, destinazioni e redirect già pubblicati.

Confronto dell’output prima/dopo: testi invariati per tutte le altre 48 pagine;
collegamenti identici salvo le sostituzioni autorizzate verso Investimenti.
Nessun originale interno, mirror o output di lavoro incluso nel commit.
Il catalogo asset generato, già modificato nel checkout, resta escluso.

## Controlli prima del rilascio

Astro check: 102 file, zero errori, warning e hint. Build con prefisso
`/bancaprofilo-www/` riuscita; output su 104 HTML; A11Y strutturale su 52
contenuti e 52 redirect. Audit di 97 asset, zero gruppi duplicati.
Suite browser completa: 84 test superati. Aggiornato il solo vecchio controllo
del template Investimenti, sostituito dalle nove prove dedicate al nuovo gruppo.
Noindex, canonical, sitemap e redirect conservati/verificati.

Evidenze preparazione nel checkout staging:
`outputs/investimenti-staging-20261207/`.
Confronti build locale/staging online nel checkout principale:
`outputs/investimenti-qa-20261207/release/`.

L’esito dell’invio, dei workflow e della verifica pubblica viene aggiunto dopo
il rilascio effettivo.
