# American Express — staging del 4 dicembre 2026

Richiesta esplicita dell’utente: aggiornare la sola pagina American Express
con tutte le ultime modifiche approvate. Produzione e WordPress esclusi;
ulteriori pubblicazioni richiedono una nuova richiesta.

## Perimetro

Checkout `staging-noindex`, ramo `codex/staging-amex-2026-12-04`, base
`origin/main` al commit `d75fbc0`. Trasferiti quattro file: pagina American
Express, sole varianti condizionali del suo layout hero, stili dedicati e test.
Conservate tutte le altre modifiche online, inclusi Risparmi, Valore, Gruppi,
Pagamenti, Conto e Carta prepagata. I lavori Investimenti solo locali non sono
inclusi. Nessun originale, mirror o output di lavoro aggiunto alla pubblicazione.

## Modifiche approvate incluse

- Hero: freccia verso il basso per Come richiedere la carta; secondo pulsante
  blu con testo bianco verso Blu, Oro e Platino.
- Confronto: In generale interamente visibile; Premi, Assicurazioni e viaggi e
  Documentazione espandibili nativamente. Aspetto finale senza riquadri azzurri,
  con separatori sottili e nessuno spazio fra le tre righe.
- Testo “precontrattuale” e CTA Apri il conto e richiedi la carta all’onboarding
  ufficiale già configurato; il percorso successivo nell’App è spiegato nel testo.
- Rimosso soltanto l’occhiello Conto e carta dalla navigazione conclusiva;
  link e FAQ separate conservati.

Titolo e testi precedentemente approvati, condizioni, valori, scadenze,
documenti e asset conservati. Riferimento editoriale: `amex-commenti-20261204.md`
nel checkout locale.

## Verifiche prima dell’invio

Nel checkout di staging, con configurazione GitHub Pages: 94 file Astro
senza errori, warning o hint; build statica di 52 pagine; validazione su 98 HTML;
A11Y strutturale su 52 pagine e 46 redirect; audit di 86 asset senza duplicati.
Noindex, canonical e prefisso di preview conservati. Le prove browser sono
eseguite sul medesimo checkout; impronte dei testi di Conto e Carta online
registrate prima dell’invio a 390 e 1440px.

Destinazione: https://tinabaofficial.github.io/bancaprofilo-www/privati/american-express/
Evidenze locali: `outputs/amex-staging-20261204/`.

Nove test browser superati nel checkout dedicato. Il catalogo generato
dall’audit segnala anche asset di Risparmi già online ma non catalogati in
main: tale differenza generata resta fuori dal perimetro di questo invio.
