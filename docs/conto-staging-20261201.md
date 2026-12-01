# Conto — aggiornamento staging, 1 dicembre 2026

Richiesta esplicita dell’utente: portare in staging la revisione approvata del
Conto. Destinazione: GitHub Pages, con `noindex, follow`, canonical di produzione
e prefisso `/bancaprofilo-www/`. Nessuna modifica a WordPress o produzione.

## Perimetro

Checkout dedicato `staging-noindex`, ramo `codex/staging-conto-2026-12-01`,
base `origin/main` al commit `99aef1b`. Trasferiti solo pagina e dati del Conto,
CSS del gruppo, nuovo componente AccountServices, slot di chiusura del layout,
destinazione FAQ Conto e test pertinenti. Preservati Home, Start, gli altri profili,
Pagamenti, Carta e American Express già presenti sul ramo principale.

Include tutti i feedback approvati in questa chat: hero e sezioni rivisti,
nove servizi con ordine iniziale Bonifici, Trasferimenti istantanei, Pagamenti,
griglia desktop 3×3, due colonne compatte su telefono e pannello a tutta
larghezza, profili fotografici, passaggi apertura e chiusure Carta/FAQ.

Gli otto testi forniti dall’utente sono conservati; Pagamenti parla di acquisti
con carta e di QR Alipay+ negli esercizi aderenti, con approfondimenti nelle
due pagine pertinenti. Nessun originale di riferimento o output locale viene
incluso nel commit o nell’artifact pubblico.

## Verifiche prima dell’aggiornamento

Build eseguita nel checkout di staging con `GITHUB_ACTIONS=true`, come nel
workflow reale: 83 file Astro senza errori, warning o hint; build statica di
54 pagine; validazione output su 87 HTML; A11Y strutturale su 54 pagine e 33
redirect; audit asset su 84 sorgenti senza duplicati. Il test browser attende
ora l’inizializzazione della griglia responsive prima di usare i controlli,
evitando di interagire con il fallback mentre la pagina si sta inizializzando.

I controlli GitHub e la verifica dell’URL pubblico confermano separatamente
l’esito della pubblicazione dello staging. Le questioni editoriali/legal
pre-rilascio del gruppo Conto/Carta restano separate.
