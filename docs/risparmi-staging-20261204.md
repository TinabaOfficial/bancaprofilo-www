# Risparmi — aggiornamento staging, 4 dicembre 2026

Richiesta esplicita dell’utente di aggiornare Soluzioni di risparmio, Conto
Deposito e Salvadanaio preservando tutte le altre pagine pubblicate.
Produzione e WordPress esclusi.

Checkout separato `outputs/staging-risparmi`, ramo
`codex/staging-risparmi-2026-12-04`, base remota `05c4274`.
Preservati Gruppi e raccolte e le revisioni Valore già pubblicate. Trasferiti
le tre pagine approvate, i loro dati/stili/layout, il simulatore e due asset
ufficiali. Aggiornati soltanto i collegamenti Risparmi nelle pagine esistenti,
menu, breadcrumb, sitemap, llms e sei redirect di compatibilità.
Il richiamo Valore Mese usa la destinazione definitiva già nello staging.

## Verifiche prima della pubblicazione

- Check Astro: zero errori, warning e hint.
- Build con `GITHUB_ACTIONS=true`: prefisso `/bancaprofilo-www/` e noindex.
- Output validato su 98 HTML; A11Y strutturale su 52 contenuti e 46 redirect.
- Nove test dedicati superati: cinque larghezze da 320 a 1440 px, tastiera,
  reduced motion, contenuti senza JS, link/metadati e simulatore.
- Confronto della build prima/dopo: tutti gli altri 89 HTML preservati,
  normalizzando solo i link Risparmi e i nomi dei file CSS generati. Nessun
  cambiamento di contenuto nelle altre pagine; tre vecchie route migrate.
- Noindex presente in tutti i 98 HTML, compresi i redirect.
- Nessun documento originale, mirror o output locale inserito nel commit.

L’offerta Conto Deposito riporta scadenza 9 dicembre 2026; non autorizzata
alcuna pubblicazione sul dominio di produzione.
