# Valore Scuola e Valore Mese — staging, 3 dicembre 2026

## Perimetro autorizzato

Richiesta esplicita di pubblicare le due pagine Valore e la nuova URL Valore Mese.
Base origin/main 7e986b2, ramo codex/staging-valore-2026-12-03 nel checkout
staging-noindex. Produzione e WordPress esclusi.

Titoli, titoli di sezione e introduzioni condividono la scala dei Profili,
che conserva le proprie dimensioni. La colonna hero delle due pagine è più
ampia per mantenere le righe approvate. Testi, colori, ordine e CTA conservati.

Nuova route /privati/promozioni/valore-mese/, con rimando diretto da
/promo-casa/. Aggiornati tutti i link interni, breadcrumb, canonical,
Open Graph, dati strutturati, sitemap e llms.txt. Landing esterna conservata.
Su GitHub Pages il rimando è statico HTML, con prefisso /bancaprofilo-www/.

Non trasferiti il cambio locale del menu Pagamenti né la data locale del
Conto nella sitemap. Nessun originale, mirror o output di lavoro incluso.
Tutte le altre revisioni già online conservate.

## Controlli

Check Astro: zero errori, warning e hint. Build con configurazione preview
riuscita. Validazione output: 92 HTML. A11Y strutturale: 52 contenuti e 40
rimandi. Audit: 84 asset, nessun duplicato. Nessuna modifica agli asset.
Suite browser e verifica online registrate nell’esito finale locale.

## Destinazioni dello staging

- https://tinabaofficial.github.io/bancaprofilo-www/privati/promozioni/valore-scuola/
- https://tinabaofficial.github.io/bancaprofilo-www/privati/promozioni/valore-mese/

La pubblicazione usa il workflow GitHub Pages esistente, limitato a dist/.

Suite browser completa: 64 test superati. Diff controllato senza errori di whitespace.
