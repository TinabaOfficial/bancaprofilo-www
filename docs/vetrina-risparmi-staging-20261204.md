# Vetrina Soluzioni di risparmio — staging, 4 dicembre 2026

Richiesta esplicita di aggiornare soltanto la panoramica approvata, preservando
tutte le altre pagine. Base remota `30f3232`, comprese le ultime revisioni di
American Express e del confronto profili. Ramo dedicato
`codex/staging-vetrina-risparmi-2026-12-04` nello stesso checkout di staging.

Trasferiti solo `src/pages/privati/risparmi/index.astro`, i dati della
panoramica e delle sue schede in `src/data/savings.ts`, gli stili relativi
alla vetrina e due selettori del test di allineamento. Nessuna modifica alle
pagine prodotto, ai loro dati o alle condizioni complete. Nessun nuovo asset.

La vetrina è più breve, con tre vantaggi per prodotto, massimo 4% annuo lordo
nella scheda Conto Deposito, richiamo compatto a Valore e due inviti a
Educazione finanziaria e Investimenti. Le specifiche del tasso sono nella
pagina prodotto come approvato dall’utente.

## Verifiche prima dell’invio

- Check Astro: zero errori, warning e hint.
- Build con prefisso GitHub Pages e noindex: 98 HTML validati.
- A11Y strutturale: 52 pagine di contenuto e 46 redirect.
- Nove test dedicati superati: responsive da 320 a 1440 px, allineamenti,
  tastiera, reduced motion, link/metadati, contenuti senza JS e simulatore.
- Confronto della build prima/dopo: gli altri 97 HTML sono identici,
  normalizzando esclusivamente i nomi CSS generati. Nessun link o contenuto
  cambiato nelle altre pagine. Noindex presente in tutti i 98 HTML.
- Diff limitato alla vetrina e ai relativi test; nessun originale, mirror o
  output locale incluso nel commit. Produzione e WordPress esclusi.
