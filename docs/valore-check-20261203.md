# Valore Scuola e Valore Mese — 3 dicembre 2026

## Titoli e sottotitoli

Perimetro chiarito dall’utente: solo Valore Scuola e Valore Mese, usando i Profili
come riferimento. Valore per te conserva la propria tipografia.

Gli H1 desktop delle due pagine erano limitati a 48 px, contro il massimo di
64 px dei Profili. Gli H2 di sezione avevano una scala leggermente inferiore;
le introduzioni erano invece più grandi (19,2 contro 17,6 px).

Token condivisi in tokens.css per H1, H2 di sezione e introduzioni, riusati
nei Profili senza cambiarne le dimensioni. Colonna hero lievemente ampliata
per conservare le due righe approvate di Valore Scuola. Testi, colori,
evidenziature, ordine e percorsi di adesione conservati.

## URL Valore Mese

La richiesta del 3 dicembre supera la precedente decisione di conservare
/promo-casa/ (Piano di redirect, riga 27). La nuova destinazione è
/privati/promozioni/valore-mese/, coerente con la gerarchia di Valore Scuola.
Il foglio Nuova struttura, riga 23, proponeva invece valore-casa: prevale
il naming richiesto oggi. Gli originali non sono stati modificati.

Aggiornati pagina, menu, card, breadcrumb, canonical, Open Graph, dati
strutturati, sitemap e llms.txt. Vecchia URL con rimando diretto alla nuova.
Conservata la landing esterna https://promo.bancaprofilo.it/promo-casa.
Su hosting statico il rimando è HTML; il 301 HTTP di produzione resta
da configurare al rilascio, senza interventi su WordPress.

## Riferimenti e verifiche

Letto l’indice e consultati i cinque originali: architettura (Privati/Valore),
sitemap e redirect, piano di revisione, identità/voce e SEO/GEO (URL,
canonical, heading, sitemap). Estrazioni solo in outputs/valore-check-20261203.

- Astro check: zero errori, warning e hint.
- Build statica e build con prefisso preview riuscite.
- Output: 92 HTML verificati; A11Y strutturale: 52 contenuti e 40 rimandi.
- Undici test browser Valore superati: testi approvati, metadati, immagini,
  ancore, link e coerenza delle due pagine.
- Confronto delle dimensioni con Premium a 320/390/744/810/1024/1440/1920 px:
  H1, H2 principali e introduzioni identici; nessun overflow.
- QA locale della nuova URL e del rimando diretto dalla precedente riuscita;
  noindex della preview conservato. Screenshot desktop/mobile ispezionati.

Modifiche solo locali. Nessun aggiornamento dello staging, della produzione
o di WordPress eseguito in questo intervento.
