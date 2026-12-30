# Conto Deposito — staging, 30 dicembre 2026

Richiesta esplicita di pubblicare i feedback approvati del Conto Deposito.
Ramo `codex/staging-conto-deposito-20261230`, base remota `18f6ee3`:
conservati gli ultimi aggiornamenti Chi siamo, FAQ e tutti gli altri gruppi.

Trasferimento selettivo dei testi dell’apertura, sezione tassi, tabelle
Premium/Start e approfondimento stipendio, con link alle pagine dei profili.
Aggiornate le date e il collegamento al foglio informativo di dicembre;
percentuali e formula del simulatore invariate. Il nuovo testo d’apertura è
“Un tasso fisso per i tuoi progetti”, con Banca Profilo esplicita nel lead.

La copia locale di lavoro non includeva alcune rifiniture grafiche più
recenti già pubblicate. Sono state preservate dal ramo remoto: apertura
quadrata con tasso nel badge, tre schermate App e relative animazioni,
destinazioni correnti della Trasparenza e delle iniziative. Layout condivisi,
asset, simulatore e altre sezioni non sono stati sovrascritti.

## Verifiche prima dell’invio

- Check Astro: 141 file, nessun errore, warning o hint.
- Build con prefisso `/bancaprofilo-www/` completata.
- Output: 169 HTML validati, noindex mantenuto in tutte le pagine.
- A11Y strutturale: 71 contenuti e 98 redirect.
- Altri 168 HTML invariati, normalizzando solo i nomi CSS generati;
  nessuna pagina aggiunta o rimossa.
- Dieci test dedicati superati: tassi, requisiti, simulatore, responsive
  da 320 a 1440 px, tastiera, reduced motion, contenuti senza JavaScript,
  metadata e assenza di richieste esterne all’apertura.
- Verifica della copia statica con prefisso preview prima della pubblicazione.

Evidenze locali: `outputs/deposit-20261230-preservation.json`,
`outputs/deposit-20261230-review/` e log della build. Produzione e WordPress
esclusi; pubblicazione tramite il workflow GitHub Pages esistente.
Esito del deploy e controllo online da registrare dopo il completamento.
