# Staging completo — 9 dicembre 2026

Richiesta esplicita: portare in staging tutte le modifiche locali delle pagine realizzate.
Base: origin/main `37b3c711ed421151452ec515114b67cc5fdbee29`.
Checkout di preparazione esistente, ramo `codex/staging-tutte-pagine-2026-12-09`.

## Perimetro

Tutti i 284 file runtime di `src/` e `public/` verificati identici al locale.
Incluse tutte le pagine e dipendenze, Risparmi, Salvadanaio, Gruppi e raccolte,
revisioni Conto, Home e promozioni; punti rimossi dai titoli, H1 uniformati
nella dimensione e 13 blocchi di assistenza con testo e contatto uniformi.
Testi e condizioni del sito locale conservati, senza ulteriori revisioni editoriali.
Documenti originali, mirror, output di lavoro e credenziali esclusi dal commit.
Conservati i controlli già presenti nello staging e il catalogo preesistente non incluso.

## Verifiche prima dell’invio

- Astro check: zero errori, warning e hint.
- Build GitHub Pages completa: 52 pagine di contenuto e 52 redirect.
- Output, esclusione dei documenti interni, noindex e struttura A11Y superati.
- Audit: 99 asset, nessun gruppo duplicato.
- Suite browser locale: 83 controlli eseguiti; aggiornate quattro aspettative
  riferite ai precedenti titoli/nomi, ripetuti 17 controlli con successo.
- Conservato e verificato separatamente il test assistenza già presente nello staging.
- Snapshot aggiornati per la nuova dimensione e punteggiatura dei titoli.

Evidenze locali: `outputs/staging-all-20261209/` e report browser JSON.
Invio, workflow e confronto online vengono verificati dopo il push.
Solo staging GitHub Pages; produzione e WordPress esclusi.
