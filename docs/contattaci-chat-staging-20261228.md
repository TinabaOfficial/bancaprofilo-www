# Contattaci: icona chat nello staging

Aggiornamento richiesto dall’utente il 28 dicembre 2026. Base dell’ultimo staging: ecdc8530654ee5c30068e51bf59c725bb218452e. Preservati gli aggiornamenti recenti di Charity, Educazione finanziaria, Valore Scuola e tutti i rilasci precedenti.

## Modifica

Nella sola scheda “Apri la chat”, sostituita la cuffia con il fumetto blu a tre puntini già verificato in locale. SVG decorativo aria-hidden, stesso colore e stesse dimensioni. “Chiamaci” conserva la cuffia. Nessun componente condiviso, testo, recapito, collegamento o comportamento modificato; trasferito solo il simbolo, non il file locale completo.

## Controlli prima dell’invio

Check Astro: 141 file, zero errori/warning/hint. Build staging con prefisso /bancaprofilo-www/ riuscita. validate:output superato su 169 HTML; check:a11y superato su 71 contenuti e 98 redirect. Confronto finale: 168 HTML byte per byte identici, solo Contattaci diversa; rimosso il blocco del simbolo, anche l’HTML di Contattaci è identico. Nessun asset aggiunto, rimosso o modificato. Unico sorgente runtime diverso: src/pages/assistenza/contattaci.astro.

Il primo confronto è stato annullato perché due compilazioni si erano sovrapposte, causando un errore temporaneo nell’output. Ripetute le build in sequenza; soltanto gli esiti finali indipendenti sono usati come evidenza. Nessuna modifica al codice per aggirare l’errore.

L’ultimo staging aveva già il workflow generale fallito (run 52284136676) con dieci test browser relativi ad altre pagine: Valore per te; due casi Valore Mese; Alipay; foto Chi Siamo; motion safe e saving; Cripto con e senza JavaScript; RoboAdvisor responsive. Annotazioni conservate in outputs/contattaci-chat-staging-20261228/baseline-ci.json. Non modificati quelle pagine o quei test. Il nuovo esito remoto va confrontato con tale baseline, separatamente dal deploy e dalle verifiche mirate della chat.

Evidenze e copia prima della modifica: outputs/contattaci-chat-staging-20261228/ del worktree. Prima di pubblicare solo dist è sottoposto al controllo di esclusione dei riferimenti interni. Produzione, WordPress e server locale 4321 esclusi. La verifica online e il confronto degli esiti CI sono registrati nel rapporto locale conclusivo.

Per annullare il rilascio, usare un revert mirato del relativo commit, senza reset o force-push che eliminino rilasci successivi.
