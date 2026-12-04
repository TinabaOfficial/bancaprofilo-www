# Conto Deposito — staging, 4 dicembre 2026

Richiesta esplicita di pubblicare solo l’ultima versione approvata del Conto
Deposito. Ramo dedicato `codex/staging-conto-deposito-2026-12-04`, basato su
`df70239`, che include anche la nuova Home già pubblicata. Checkout separato
dal progetto locale; nessuna modifica a produzione o WordPress.

Trasferiti pagina Conto Deposito, componente tabella tassi, simulatore, dati
di calcolo e stili dedicati. Aggiornati i test pertinenti e rimosso il vecchio
controllo sulle due tabelle ora sostituite dal confronto unico. Layout,
metadati condivisi, asset e dati delle altre pagine restano quelli dello staging.

La pagina approvata comprende tabella unica con 4% Premium evidenziato,
simulatore senza selettore del profilo e confronto Start. Criterio interessi
allineato a Promo Casa: ritenuta del 26% sottratta, bollo separato e dichiarato
in nota. Rimando sintetico alla Trasparenza. Tutela FITD visibile, dettagli
essenziali consultabili e richiamo fotografico alle iniziative “Più Valore
per le spese di casa” e “Più Valore per le spese scolastiche”.

Verifiche prima dell’invio:

- Check Astro: zero errori, warning e hint.
- Build GitHub Pages completata con prefisso `/bancaprofilo-www/`.
- Output: 98 HTML validati e noindex mantenuto su tutte le pagine.
- A11Y strutturale: 52 contenuti e 46 redirect.
- Confronto prima/dopo: gli altri 97 HTML identici, normalizzando solo i
  nomi CSS generati; nessuna pagina aggiunta o rimossa.
- Test dedicati del simulatore e delle tre pagine Risparmi su cinque
  larghezze, tastiera, reduced motion, contenuti senza JS e richieste esterne.

La verifica della pubblicazione e della pagina online segue il workflow Pages.
Le approvazioni per la produzione restano separate.
