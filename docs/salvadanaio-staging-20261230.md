# Salvadanaio — staging, 30 dicembre 2026

Pubblicazione richiesta esplicitamente dall’utente dell’ultima revisione
approvata. Base remota `d8c86ad`, ramo isolato
`codex/staging-salvadanaio-20261230`.

Trasferiti soltanto pagina Salvadanaio, CSS dedicato, oggetto editoriale
`goals` ed esempi. Gratuità e ricarica automatica in apertura; esempi casa,
formazione e imprevisti; disponibilità delle somme spiegata con la ricarica
della carta; confronto con Conto Deposito. Tre smartphone statici senza
Pausa/Riprendi. Asset e layout condivisi già pubblicati conservati.
Aggiornato solo il test obsoleto della precedente animazione Salvadanaio.

## Verifiche prima della pubblicazione

- Check Astro: 141 file, nessun errore, warning o hint.
- Build preview completata; 169 HTML validati, noindex mantenuto.
- A11Y strutturale: 71 contenuti e 98 redirect.
- Altri 168 HTML equivalenti alla base, nessuna route aggiunta o rimossa.
  Normalizzati i nomi CSS generati e i nomi SVG solo dopo confronto SHA-256
  dei byte. Raccolte Flash cambia il nome generato B2/D1 della stessa icona,
  senza cambiare l’immagine. Conto Deposito invariato.
- Browser a 320/390/768/1024/1440 px: HTTP 200, nessun overflow,
  immagini caricate, tre smartphone statici, nessun pulsante Pausa/Riprendi,
  esempi allineati, link Conto Deposito funzionante, nessuna richiesta
  esterna all’apertura. Contenuti principali verificati senza JavaScript.
- Screenshot desktop esaminato; evidenze in
  `outputs/goals-staging-20261230-review/` e confronto in
  `outputs/goals-20261230-preservation.json`.

La prima build in sandbox ha incontrato spawn EPERM; il retry autorizzato
è completato con successo. Chromium locale non installato: test ripetuto
con Edge. La CI generale precedente aveva dieci errori browser già presenti;
nessuna correzione introdotta sulle altre pagine.

Produzione e WordPress esclusi. Esito Pages e verifica online da registrare
dopo la pubblicazione.
