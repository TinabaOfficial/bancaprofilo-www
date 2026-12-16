# Chi Siamo, Partnership e Charity — staging del 16 dicembre 2026

## Perimetro

Pubblicazione richiesta esplicitamente dall'utente. Preparazione isolata sul ramo
`codex/chi-siamo-staging-20261216`, partendo da `86ebee6`, ultimo staging che
include la revisione già pubblicata di Educazione finanziaria. Il progetto locale
originale e il server sulla porta 4321 restano separati dalla preparazione del deploy.
Produzione e WordPress esclusi.

## Pagine trasferite

- `/chi-siamo/`: versione locale più recente, con evoluzione del 2026, distinzione
  fra banca e piattaforma, timeline e pallini animati, ultimi titoli e ordine dei
  valori, spazi ridotti, impegno, collaborazioni su fondo bianco e breadcrumb completo.
- `/chi-siamo/partnership/`: unica pagina con quattordici partner e loghi originali,
  due categorie, titolo principale blu su due righe e qualifiche dei titoli in
  arancione scuro. Grigio caldo della seconda categoria conservato su conferma
  dell'utente; eliminati navigazione iniziale, occhielli ripetuti e link Switcho.
- `/chi-siamo/charity-e-iniziative-solidali/`: ultimi testi approvati, titolo
  “Fare del bene è molto semplice” con accento scuro, sezione “Le raccolte solidali”,
  otto card con “Scopri di più”, negozio solidale e contatto compatto centrato.
  Conservati gli stati di chiusura delle raccolte e rimossi i richiami finali indicati.

Sono trasferite soltanto le dipendenze necessarie: layout dedicato, stili, dati,
fotografie, loghi locali, immagine social Chi Siamo, breadcrumb e collegamenti del
gruppo. La pagina Charity usa una route dedicata per non modificare il template
editoriale delle altre pagine. Il menu collega la pagina Partner unica e la
nuova route Charity. I vecchi indirizzi rimandano alle destinazioni aggiornate;
i due vecchi percorsi Partner conservano l'ancora della categoria corrispondente.
Nessun aggiornamento del contenuto di Educazione finanziaria, WISHOPe o Area stampa.

## Controlli prima della pubblicazione

- Astro check: 125 file, zero errori, warning e hint.
- Build GitHub Pages completata con prefisso `/bancaprofilo-www/`.
- Output validato su 164 HTML, tutti con noindex; robots consente di leggere
  noindex e omette la sitemap della produzione.
- Struttura di accessibilità: 71 contenuti e 93 redirect controllati.
- Verifica mirata dei link, ancore e asset nelle tre pagine: superata.
- Confronto delle pagine esistenti: 156 HTML conservano testo principale,
  immagini e metadati, salvo i collegamenti contestuali Charity aggiornati alla nuova route. Cambiamenti attesi limitati a Chi Siamo, pagina
  Partner, indice Il nostro impegno per il link Charity e vecchie route divenute redirect.
- Inventario asset aggiornato; nessun duplicato. Nessuna cancellazione automatica
  dei candidati inutilizzati già presenti.
- Snapshot mobile della sola Chi Siamo aggiornato alla fotografia approvata;
  controllo responsive delle sorgenti immagine superato. Altri snapshot conservati.

Gli esiti della suite browser e della pubblicazione sono registrati nelle
evidenze e nella consegna finale. Evidenze locali in
`outputs/chi-siamo-staging-20261216/` del worktree staging-noindex, fuori dall'artifact.
Viene pubblicato soltanto `dist/` tramite il workflow GitHub Pages esistente.

## Vincoli conservati

ROSSO Health resta rinviato in attesa della fonte che l'utente recupererà.
Non aggiunti backend, form operativi, tracker, font remoti o condizioni economiche.
La produzione resta subordinata alle approvazioni editoriali e legali già previste,
comprese quelle del Footer; il modulo Community rimane disattivato come concordato.
Questa pubblicazione riguarda esclusivamente lo staging pubblico tramite link,
con noindex, senza password o riservatezza implicita.

Aggiornati anche i soli link contestuali Charity da Gruppi e raccolte e dai
dati editoriali condivisi, per evitare il passaggio dal vecchio indirizzo.

Suite browser: 201 casi verificati. Primo passaggio 194 superati; sei casi
con timeout/chiusura della sessione ripetuti con due worker e superati. Il
settimo ha individuato il collegamento Charity ereditato da Gruppi e raccolte:
corretto il solo href, controllo ripetuto e superato. Nessuna modifica alle
aspettative per nascondere questo errore. Ultima build e output nuovamente validati.

Integrazione concorrente: prima dell'invio origin/main è avanzato a 4436b91
(WISHOPe). Integrato senza forzature, mantenendo entrambi i nuovi percorsi
Charity e WISHOPe nei punti condivisi. File della nuova pagina WISHOPe, suoi
dati, stili, foto e immagine social conservati integralmente. Verifiche finali
Astro su 127 file e output su 166 HTML, sempre con noindex. I conteggi precedenti
si riferiscono alla verifica sulla base iniziale 86ebee6.
