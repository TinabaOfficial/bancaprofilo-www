# FAQ e Contattaci — staging del 18 dicembre 2026

Aggiornamento autorizzato esplicitamente dall’utente. Base: d2a1a6f0f8a471e40ef86b5130cbf9d539813763, ultimo staging con gli aggiornamenti di Minorenni, Start, Premium e Area stampa. Preparazione sul ramo codex/assistenza-staging-20261218, distinta dal checkout locale sulla porta 4321.

## Perimetro

- FAQ: struttura approvata con switch Privati/Business sotto la ricerca, otto categorie Privati e cinque Business, navigazione per gruppi, titoli blu e icone arancioni, ricerca degli argomenti e chiusura Contattaci. Domande e risposte restano segnaposto espliciti, come richiesto per la prima fase. Nessun FAQPage applicato ai segnaposto.
- Copertina social della bozza e soli dati, CSS e script necessari.
- Contattaci risulta già allineata nei contenuti, recapiti, chat e grafica: sorgente e HTML pubblicati conservati. Conservato il collegamento diretto già pubblicato a /assistenza/reclami-e-disconoscimenti/; non trasferito il diverso alias locale /documenti/reclami/, estraneo a questa pubblicazione.
- Menu desktop/mobile e footer usano le stesse definizioni FAQ e Contattaci. Etichette, ordine e URL già pubblicati conservati.
- FAQ esclusa temporaneamente dalla sitemap, coerentemente con il noindex della bozza. Da reinserire insieme alla revisione dell’indicizzazione dopo approvazione dei contenuti.

Non trasferiti il navigation.ts locale intero, configurazioni, breadcrumb o componenti condivisi divergenti: conservati quelli dell’ultimo staging. In particolare ProfileServiceIcon mantiene il supporto alle immagini approvate di Start e Premium. Nessuna modifica alle altre pagine o al checkout locale, nessun intervento su produzione e WordPress.

## Controlli prima dell’invio

Astro check: 133 file, zero errori/warning/hint. Build con prefisso /bancaprofilo-www/ riuscita. validate:output superato su 169 HTML, tutti con noindex; A11Y strutturale superata su 71 contenuti e 98 redirect.

Confronto completo con la build dell’ultimo staging: 168 HTML byte per byte identici, solo FAQ diversa; nessuna pagina aggiunta o rimossa. Tutti gli asset precedenti conservati byte per byte. Uniche variazioni runtime: HTML FAQ, sitemap (sola esclusione FAQ), nuovo CSS FAQ e nuova copertina social. Nuovi link e asset FAQ verificati con prefisso corretto, un H1, 13 categorie, nessun collegamento mancante. Contattaci è identica anche nell’output.

Evidenze: outputs/assistenza-staging-20261218/ del worktree, non incluse nell’artifact pubblico. Per i test CI e la verifica online vedere la successiva consegna. Pubblicato soltanto dist tramite il workflow GitHub Pages esistente. Noindex non implica accesso riservato.

## Recupero e punti aperti

Base di ripristino d2a1a6f; per annullare il rilascio usare un revert mirato del commit di questa pubblicazione, senza reset o force-push che eliminino rilasci successivi. La preparazione isolata conserva confronto e baseline completa.

FAQ ancora prive dei contenuti definitivi e ricerca limitata agli argomenti: prima del rilascio finale occorrono domande/risposte approvate, ricerca sui testi, description/copertina finali e nuova revisione SEO. La chat resta quella già pubblicata, con caricamento del servizio esterno solo su richiesta. Nessun invio di dati di prova effettuato.
