# Riallineamento test staging — 18 dicembre 2026

Richiesta: correggere i quattro test falliti secondo le modifiche già approvate, senza cambiare pagine pubblicate, produzione o WordPress. Base 6e3a5c84ca436c607207f951d66f4107ca4b1be5; ramo codex/staging-tests-20261218.

## Modifiche

Solo tests/visual/profiles.spec.ts e tests/visual/home-trust.spec.ts:
- Start Power: verifica della composizione a due livelli, alt decorativo vuoto sul retro, alt informativo sulla schermata anteriore e caricamento di entrambe le immagini.
- Start: sei immagini servizio approvate, alt decorativi e caricamento reale, al posto del vecchio requisito di sei SVG inline.
- Minorenni: quattro immagini servizio approvate, alt decorativi e caricamento reale. Conservato il controllo di coerenza con le icone Conto e Gruppi di Start confrontando il contenuto delle immagini servite, anziché il markup SVG inline non più presente.
- Home WISHOPe: destinazione interna /chi-siamo/wishope/#natale-2026; verificati anche navigazione effettiva e sezione di arrivo visibile.

Nessun test disattivato, nessuna tolleranza aumentata, nessuno screenshot aggiornato e nessuna modifica alle pagine o alle immagini. Le altre aspettative restano invariate.

## Verifiche locali

Primo passaggio: tre casi superati, Minorenni ha evidenziato un secondo riferimento obsoleto agli SVG nella parte finale dello stesso test; aggiornato conservando il confronto delle icone. Passaggio finale: quattro test superati in 17,1 secondi.

Astro check: 133 file, zero errori/warning/hint. Build staging con prefisso /bancaprofilo-www/ riuscita. validate:output superato su 169 HTML; A11Y strutturale superata su 71 contenuti e 98 redirect.

Confronto SHA-256 prima/dopo: 511 file runtime invariati; tutti i 169 HTML generati identici byte per byte. Nessuna modifica a src/, public/, configurazioni o workflow. Il server locale originale 4321 resta invariato; i test usano il server effimero già previsto dalla suite.

Backup dei test e manifest in outputs/staging-tests-20261218/ del worktree. L’esito effettivo dei workflow dopo l’invio è registrato nella consegna finale e nel rapporto locale conclusivo. Nessuna pubblicazione di produzione o modifica WordPress.

Per annullare il riallineamento usare un revert mirato del commit dei test, senza reset o force-push che eliminino rilasci successivi.
