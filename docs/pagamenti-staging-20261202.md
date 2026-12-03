# Pagamenti e Alipay+ — aggiornamento staging, 2 dicembre 2026

Autorizzazione esplicita dell’utente a portare in staging le pagine costruite e mancanti, verificando Conto, Carta prepagata e American Express. Produzione e WordPress esclusi.

## Perimetro

Checkout dedicato staging-noindex, ramo codex/staging-pagamenti-2026-12-02, basato su origin/main 1cc991d. I sorgenti pagina di Conto, Carta e American Express sono già identici alle versioni locali approvate e vengono conservati. Nel solo dato del Conto si corregge Esplora i bonifici verso l’ancora #bonifici della pagina Pagamenti.

Trasferite le revisioni di Pagare e trasferire denaro e Alipay+, incluse le ultime modifiche a testi, struttura, Gift Card e assistenza. Inclusi gli occhielli approvati per Privati, Educazione finanziaria e sei pagine indice. Homepage e contenuti delle altre pagine conservati. Destinazione FAQ pagamenti centralizzata.

Riferimento visivo Alipay+ aggiornato alla composizione approvata; test relativi a testi e selettori aggiornati. Nessun originale, wireframe, mirror, estrazione o output locale viene aggiunto al commit. Gli asset necessari erano già nel checkout di staging.

## Verifiche prima dell’invio

Check Astro su 84 file senza errori, warning o hint. Build con GITHUB_ACTIONS=true, come nella pubblicazione reale: 54 pagine statiche, prefisso /bancaprofilo-www/, noindex e canonical conservati. Output validato su 87 HTML; accessibilità strutturale su 54 contenuti e 33 redirect. Audit di 84 asset sorgenti senza duplicati. Controlli browser completi e verifica online registrati nell’esito finale.

Pubblicazione limitata a GitHub Pages tramite workflow esistente che carica solo dist. Nessun collegamento operativo a WordPress o al deploy di produzione.

Esito controlli browser prima dell’invio: 57 prove riuscite nella suite completa; tre prove Valore Mese/Valore per te interrotte per timeout durante un’esecuzione con durata anomala. Ripetute soltanto le tre prove fallite, senza modifiche ai test o alle pagine: tutte riuscite (18,1 secondi). Tutti i 60 controlli richiesti risultano superati. Git diff --check riuscito.
