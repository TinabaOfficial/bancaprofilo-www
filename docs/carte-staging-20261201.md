# Carta prepagata e American Express — staging, 1 dicembre 2026

Richiesta esplicita dell’utente di pubblicare in staging tutte le ultime
modifiche approvate delle due pagine. Questa richiesta supera il vincolo
“solo locale” per questo intervento; i prossimi aggiornamenti dello staging
richiedono comunque una nuova richiesta esplicita.

## Perimetro selezionato

Checkout `staging-noindex`, ramo `codex/staging-carte-2026-12-01`, basato su
`origin/main` al commit `1e96677`. Trasferiti solo otto file di pagina, dati,
stili, icone, destinazione FAQ e test pertinenti. Conto e altre pagine già
online sono conservati. Nessun originale dei riferimenti, estrazione, output
locale o file del mirror viene aggiunto al commit. Pubblicato soltanto `dist/`
tramite il workflow GitHub Pages esistente. Produzione e WordPress esclusi.

## Carta prepagata

- “La carta prepagata”, H1 “Una carta / per pagare ovunque” e introduzione
  “Ottieni una carta…”.
- Quattro funzioni con testi sempre visibili, tutte azzurre e bianche al mouse;
  icone distinte e versione mobile compatta.
- Gestione dalla Home dell’App; frase sulla gratuità delle ricariche oltre
  20€ rimossa. Prezzo della carta fisica conservato per istruzione esplicita.
- Carta virtuale gratuita durante l’attivazione del conto; frase finale
  “Contestualmente alla carta virtuale, puoi richiedere anche la carta fisica
  oppure farlo più avanti in App nella sezione ‘La mia Carta’.”
- “Con te ogni giorno” e “Con te anche in viaggio”, foto viaggio già locale,
  rimozioni approvate, richiamo American Express e FAQ separati.
- Nessuna grafica personalizzata aggiunta. Fitbit Pay escluso dalle
  disponibilità attive in seguito alla verifica Google già documentata.

## American Express

- H1 finale “American Express. Molto di più di una carta.”, introduzione e
  testi Sicurezza/Lifestyle approvati; “ma anche” nei vantaggi.
- Nota hero rimossa; titolo scelta carte senza esclamativo; nota sulle fonti
  rimossa sopra il confronto. Valori economici, condizioni e scadenze conservati.
- Condizioni allineate per riga sul desktop anche a dettagli aperti.
- Richiesta in App nella sezione “I tuoi soldi”, senza frase ripetuta, occhiello
  “Per iniziare”; sezione prima dei Termini e Condizioni. CTA hero a `#richiedi`.
- Disclaimer dopo i termini, in fondo ai contenuti; FAQ separate dai link
  di prodotto, come nelle altre due pagine.

Le note locali dettagliate restano in `carta-feedback-20261201.md` e
`amex-feedback-20261201.md` del checkout di lavoro. Nessuna nuova offerta,
condizione economica, versione inglese o autorizzazione di produzione introdotta.

## Destinazioni

- https://tinabaofficial.github.io/bancaprofilo-www/privati/carta-prepagata/
- https://tinabaofficial.github.io/bancaprofilo-www/privati/american-express/

Restano `noindex, follow`, canonical di produzione e prefisso della preview.
Le verifiche prima dell’invio e quelle sulla pubblicazione sono registrate
separatamente nella consegna.

## Verifiche prima dell’invio

Eseguite nel checkout dedicato con `GITHUB_ACTIONS=true`: check Astro su 83
file senza errori, warning o hint; build statica di 54 pagine; validazione
output su 87 HTML; A11Y strutturale su 54 pagine e 33 redirect. Audit asset:
84 sorgenti, nessun duplicato. Nessun errore di spaziatura in `git diff --check`.
Controlli browser del gruppo eseguiti sul medesimo checkout.

La prima esecuzione ha evidenziato un’assunzione errata del test tastiera:
un dettaglio del Conto risultava già aperto, mentre l’asserzione presumeva
sempre una partenza da chiuso. Il controllo ora verifica il cambio di stato
e il ritorno allo stato iniziale effettivo, conservando entrambe le prove
di attivazione da tastiera. Nessuna modifica alla pagina o al componente Conto.
