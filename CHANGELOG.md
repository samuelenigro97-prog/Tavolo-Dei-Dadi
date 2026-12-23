# Changelog

## [4.141.20] – 2026-12-23

### Cambiato
- **Leggibilita e accessibilita (giro Jury, proposte approvate da Samuele)**: nel tema chiaro il testo tenue (--ink-dim) passa da #8d8272 a #6f6455, contrasto da 3,34:1 a 5,13:1. Anello di focus visibile anche su link e intestazioni richiudibili (summary), non solo su pulsanti e campi. Aggiunto lo skip link «Vai alla scheda» per la navigazione da tastiera. Campi dei moduli con altezza minima 28 px (da 22), piu facili da toccare. In index.html aggiunti meta description e Open Graph per le condivisioni. Temi (tutti e 16) e font (Pirata One + IM Fell) invariati.

## [4.141.19] – 2026-12-22

### Cambiato
- **Inventario: le righe dello Zaino entrano a vista, senza scorrere a destra** (Samuele, 22/12, screenshot desktop: i nomi degli oggetti erano tagliati sul bordo — si leggevano solo le code — e i controlli a destra uscivano dal pannello). La tabella dello Zaino passa a layout fisso (table-layout: fixed) dentro il pannello: le colonne stanno nella larghezza disponibile, il nome dell'oggetto va a capo invece di spingere fuori quantita/sintonia/peso/azioni, le azioni espanse (menu ⋯) si dispongono a capo nella loro colonna e il contenitore della lista non scorre piu in orizzontale. Colonne Zaino/Equipaggiamento 50/50 e resto del layout invariati; verificato anche su mobile.
- **Manichino dell'Equipaggiamento rifatto, piu curato** (Samuele, 22/12: «puoi fare il manichino piu figo?»). Nuova figura GENERICA in armatura completa (mai le sembianze di Vaelion o di un PG specifico): elmo integrale con fessura della visiera, gorgiera, spallacci a tre lame con rivetti, pettorale con finitura metallica a gradiente guidata dal colore del tema, medaglione generico al petto, falde a lame, cosciali pendenti, guanti con dita, ginocchiere con rivetto, schinieri e sabaton a punta; dietro la figura un mantello neutro, alone e anello da vetrina, pedana a due gradini. Slot intorno invariati per posto e funzioni; il manichino resta nel suo spazio centrale senza sovrapporsi agli slot e rende in tutti i temi (verificato in classico scuro, Notte Verde, Pergamena, Underdark).

## [4.141.18] – 2026-12-22

### Cambiato
- **Hellfire «Modulo Notte Verde»: via il riquadro intorno ai titoli di sezione** (Samuele, 22/12: «Togli il riquadro, resta solo il titolo» — nella variante Notte Verde il titolo, per esempio POTERI, stava dentro una lastra carbone con bordo verde acido e sembrava un tasto). La regola `.sezione-titolo-testo` per `data-hf-variante="notte-verde"` ora imposta solo il colore verde acido: niente sfondo, bordo, ombra ne imbottitura da lastra. Titolo pulito come le altre sezioni, per TUTTI i titoli di sezione (la classe e condivisa). Pergamena invariata: li il titolo e bianco su banda oro piena — non un riquadro vuoto con bordo — verificata e lasciata com'era. Altri temi, funzioni, dati e layout invariati.

## [4.141.17] – 2026-12-22

### Cambiato
- **Sezione Poteri: via lo spazio vuoto sotto le Soglie del Debito** (screenshot annotato di Samuele sulla v4.141.16: sotto il riquadro Soglie, colonna sinistra, restava un vuoto evidente prima della Panoramica perche la colonna destra — «Come cresce il Debito» + «Spendere i Segreti» — e piu alta). La griglia sotto la riga Segreti/Debito passa ad altezza pari tra le colonne (`align-items: stretch` su `.poteri-griglia`) e il riquadro Soglie riempie la propria colonna (`flex: 1`), con le righe delle soglie distribuite nello spazio interno (`justify-content: space-between`): le due colonne chiudono alla stessa altezza e il passaggio alla Panoramica a tutta larghezza e netto e uniforme. Nessuna altezza fissa in px: il ribilanciamento regge se soglie o contenuti cambiano. Contenuti, ordine, funzioni e temi (varianti Hellfire Modulo incluse) invariati; su mobile resta l'impilamento attuale senza buchi.

## [4.141.16] – 2026-12-22

### Aggiunto
- **Hellfire Club in stile «modulo TSR» su tutta l'app** (decisione di Samuele: «Spingi tutto su tutta l'app», riferimento visivo le due copertine Goodman Games di «Against the Cult of the Reptile God»). Il tema Hellfire si evolve con **due varianti selezionabili** tra le ambientazioni, come le due copertine: **«Hellfire Club · Modulo Pergamena»** (carta invecchiata oro-oliva, titoli a lastra bianchi su oro) e **«Hellfire Club · Modulo Notte Verde»** (fondo carbone, lettering verde acido). Elementi da copertina applicati a scheda, sezioni, menù, banner tiro, pannelli e modali: texture carta discreta sui pannelli, **banda rossa** in alto stile logo classico, **cornice interna a doppio bordo** su sezioni e ritratto, **titoli di sezione a lastra** (banda oro con testo bianco / banda carbone con testo verde acido), **sigillo di classe a doppio anello**, **bollino versione a starburst**. Le varianti sono temi completi e fissi (palette dedicate `TEMA_MODULO_PERGAMENA`/`TEMA_MODULO_NOTTE_VERDE` applicate dopo la tinta di classe; immagini hellfire.jpg/hellfire-notte.jpg per variante), font invariati (Pirata One + IM Fell), braci e layer animati invariati. Contrasti verificati: Pergamena inchiostro ≈13,9:1 e secondario ≈6,9:1 sul pannello; Notte Verde inchiostro ≈14,6:1, secondario ≈7,9:1, verde acido ≈9,4:1. Hellfire classico, gli altri temi e le altre ambientazioni non cambiano.

### Cambiato
- **Sezione Poteri: Segreti e Debito sulla stessa riga, compatti** (screenshot annotato di Samuele sulla v4.141.15): riga 1 con i due riquadri contatore più piccoli affiancati (Segreti a sinistra con rombi, Debito a destra con barra e «Prossima»); sotto, Soglie del Debito a sinistra e «Come cresce il Debito» + «Spendere i Segreti» impilati a destra; Panoramica dei Privilegi Araldi a tutta larghezza in coda. Su mobile l'ordine di lettura è Segreti, Debito, Soglie, Come cresce, Spendere, Panoramica. Funzioni e stato condiviso dei contatori invariati.
- **Via il blocco «Altri poteri» dalla sezione Poteri**: l'elenco (es. «Potere del Patrono») non compare più nella sezione; i dati dei poteri restano intatti nei salvataggi e i tasti «Da modello»/«Aggiungi potere» nell'intestazione restano. Resta visibile solo l'eventuale tasto di ripristino dei poteri di campagna mancanti.

## [4.141.15] – 2026-12-21

### Cambiato
- **Riquadri Araldi di nuovo in Poteri, sei blocchi in due colonne simmetriche** (chiarimento di Samuele sulla v4.141.14: lo spostamento in Privilegi era un fraintendimento — voleva solo cambiare l'ordine dentro la sezione Poteri). I box SEGRETI, DEBITO e SOGLIE DEL DEBITO rientrano nella sezione POTERI (spostamento inverso, nessuna duplicazione: in Privilegi non resta nessun riquadro Araldi) e i sei blocchi della sezione si dispongono in due colonne 50/50 allineate in alto: colonna sinistra Segreti, Debito, Soglie del Debito; colonna destra «Come cresce il Debito», «Spendere i Segreti», Elenco Poteri (lista con i tasti «Da modello»/«Aggiungi potere» nell'intestazione della sezione). La Panoramica dei privilegi Araldi resta sotto la griglia, a tutta larghezza. Su mobile i blocchi si impilano in ordine di lettura (Segreti, Debito, Soglie, Come cresce, Spendere, Elenco). La vista Privilegi torna com'era in v4.141.13: Privilegi di Classe (con la Panoramica prima voce), Privilegi di Sottoclasse, Tratti della Specie, Talenti — poi la sezione Poteri completa. Contatori Segreti/Debito invariati (stesso stato condiviso, un click aggiorna ovunque), voci cliccabili, lanciatore e dedup non toccati.

## [4.141.14] – 2026-12-21

### Cambiato
- **Intestazioni Compagni speculari** (richiesta di Samuele sulla v4.141.13): la colonna sinistra della sezione Compagni ora ha un'intestazione vera come quella del catalogo a destra — titolo dorato «Compagni/famigli attivi» e conteggio piccolo/tenue allineato a destra («2 attivi», speculare a «16 creature»), con numero dinamico dai compagni presenti. La barra superiore, con compagni presenti, mostra solo il tasto «Evoca» a destra; con zero compagni resta il messaggio «Nessun compagno, famiglio o evocazione attiva.».
- **Icona = azione nell'Inventario** (richiesta di Samuele: «togli i tasti bevi o usa»): rimossi tutti i pulsanti «Bevi» dalle righe oggetto e il tasto dedicato «Recupera Slot (1°-3°)» della Perla del Potere. L'icona dell'oggetto diventa il grilletto, con gli stessi handler di prima: consumabile/pozione → `beviPozione` (stessa logica: cura applicata, quantità scalata, info e suono); Perla del Potere → lo stesso recupero slot di prima (livello più alto speso tra 3°/2°/1°, 1 uso scalato, stesse conferme); equipaggiabile (ha uno slot paper doll) → `toggleEquip` nello slot corretto, click su oggetto già equipaggiato = disequipaggia. Oggetti né usabili né equipaggiabili: icona inerte. Le icone azionabili sono pulsanti con cursore pointer, tooltip («Usa»/«Equipaggia»/«Disequipaggia»/recupero slot), anello oro e sollevamento al passaggio, focus da tastiera. Quantità +/−, Utilizzi/Ricarica, menu ⋯, cestino e checkbox invariati.
- **Azzurro = sintonia attiva, una sola regola** (richiesta di Samuele: «perché gli Stivali appaiono azzurri e lo sfondo della Perla no?», poi «togli la stella ma metti lo sfondo sul blu»). Logica precedente: nelle righe zaino la sintonia era segnalata solo dalla stellina ✦ azzurra in colonna SINT. (nessuno sfondo); negli slot paper doll la classe `magico` (bordo + sfondo azzurro) scattava per qualsiasi oggetto con effetto meccanico, che richiedesse sintonia o di categoria «Oggetto Magico» — per questo gli Stivali Elfici (effetto attivo, nessuna sintonia) erano azzurri e la Perla in riga no. Ora: via la stellina ✦ ovunque (colonna SINT. — resta il toggle con glifo neutro ●/○ — e badge slot); il segno della sintonia attiva è lo **sfondo blu/azzurro** (`color-mix` su `--c-magico` al 16%) della riga oggetto (riga principale e riga dettaglio) e dello slot paper doll (classe `magico` applicata solo se sintonizzato). Solo Perla del Potere, Guanti della Forza Orchesca e Mantello Elfico risultano azzurri; Stivali, Corazza, Scudo, Focus e Mantello della Protezione (richiede sintonia ma non sintonizzato) hanno il trattamento standard. Resta il pallino ●/○ accanto a «L'effetto richiede sintonia» nella riga Effetto.
- **Righe inventario ottimizzate oggetto per oggetto** (richiesta di Samuele): nomi su una sola riga (cella nome senza wrap, nome con `white-space: nowrap`); colonne con larghezze fisse e dritte (Indossato 34px, Quantità 96px, Sintonia 46px, Peso 78px); via il vuoto centrale tra nome e controlli. Font invariati.
- **Manichino ridisegnato** (richiesta di Samuele: «una forma più figa», restando generico — nessun volto/razza/classe): nuova sagoma SVG frontale in stile armatura da esposizione — proporzioni eroiche, gorgiera, spallacci con bordo, corazza con costola centrale e segmenti, falde a lame, bracciali segmentati e guanti, cintura con fibbia a rombo, cosciali, ginocchiere, schinieri con costola e sabaton; riempimenti scuri, contorno luminoso nei token del tema (`currentColor`) e leggero glow (filtro SVG). Stesso viewBox, stesse dimensioni e posizione: gli slot non si spostano e non sono coperti.
- **Araldi spostati in Privilegi** (layout chiarito da Samuele): i riquadri DEBITO, SEGRETI e SOGLIE DEL DEBITO si spostano dalla sezione Poteri alla vista Privilegi — box Debito sulla stessa riga della «Panoramica dei privilegi per livello» (prima voce della vista), a destra; sotto, Segreti a sinistra e Soglie a destra; su mobile impilati in ordine Panoramica, Debito, Segreti, Soglie. Spostamento, non duplicazione: i box sono componenti nuovi (`AraldiBoxDebito`, `AraldiBoxSegreti`, `AraldiSoglie`) che leggono/scrivono gli stessi contatori via `patchVariaContatori`, quindi contatori, salvataggi e riflessi su CA/soglie sono invariati. In Poteri restano solo «Come cresce il Debito» + «Spendere i Segreti» affiancati e la Panoramica dei privilegi Araldi con le perle d'uso. Rimossa anche la dicitura «(regole homebrew)» accanto al titolo POTERI (e nessun'altra etichetta della sezione la riportava; i riferimenti al manuale in Manuali e fonti restano).
- **Blocco info: etichetta sopra, valore sotto** (richiesta di Samuele: «inverti le voci, cioè Taglia sopra e sotto Media, e così via»): in tutti gli 8 campi del blocco sotto il nome (Sesso, Razza, Taglia, Allineamento, Background, Classe, Sottoclasse, PE) l'etichetta ora sta sopra e il valore sotto — prima era il contrario. Lo scambio è nel componente condiviso `CampoModulo`, quindi vale anche per le righe Multiclasse che usano la stessa struttura. Solo ordine verticale: colori e stili restano attaccati al ruolo (etichette chiare `--c-ink`, valori tenui `--c-ink-dim`, via le classi `campo-modulo-*`); griglia a 4 colonne e allineamenti invariati.
- **Banner del tiro: auto-minimizzazione a 15 secondi e bordo da sezione** (richieste di Samuele): il banner del risultato si chiude da solo 15 s dopo l'ultimo tiro (stesso stato/animazione della chiusura manuale; il risultato resta nello storico). Ogni nuovo tiro riavvia il conto; hover, focus o tocco sul banner sospendono il timer, che riparte da capo quando l'interazione finisce. Nei test il ritardo è accorciabile con `window.__TAVOLO_AUTOCHIUSURA_TIRO_MS`. Il bordo della barra in stato tiro ora è quello standard delle sezioni (`styles.panel`): 1.5px `var(--c-bordo-barra)`, raggio 14 e ombra `var(--c-shadow-aura)` — prima raggio 12 e ombra propria; la `.barra-tiro` eredita il raggio, quindi il bordo resta coerente in apertura e durante la chiusura automatica.

### Verificato
- **Stivali Elfici e sintonia** (domanda di Samuele: «stivali elfici hanno sintonia?» — da DMG 2014 NON richiedono sintonia; il Mantello Elfico invece sì): i dati erano **già corretti** — nel catalogo (`src/rules/regole.js`) gli Stivali Elfici hanno `richiedeSintonia: false`; il seed di Vaelion elenca in sintonia solo «Mantello Elfico, Perla del Potere, Guanti della Forza Orchesca» (3/3) e non contiene gli Stivali (aggiunti in app dal catalogo, col flag giusto); il Mantello della Protezione nel seed ha `richiedeSintonia: true` e non è equipaggiato né sintonizzato. I loro effetti (passi silenziosi, vantaggio Furtività) risultano attivi da indossati, senza sintonia. L'unico difetto era visivo: il riquadro azzurro dello slot Stivali veniva dalla classe `magico` per-oggetto-magico, corretta dalla nuova regola sopra.

## [4.141.13] – 2026-12-21

### Corretto
- **Popup delle tendine Competenze coperto dalle sezioni successive** (segnalazione di Samuele con screenshot, 2026-12-21: il selettore Lingue si apriva sopra «Risorse di Classe» ma il suo corpo risultava trasparente/illetto, con la lista visibile solo a pezzi nelle fessure tra le sezioni e il campo «Altro personalizzato» dietro «Poteri»). Causa: il pannello di `TendinaCompetenzaCustom` (`src/App.jsx`) era `position: absolute` dentro la `.sezione`, che con il vetro smerigliato globale (v4.141.5, `backdrop-filter` su tutte le `.sezione`) crea un contesto di impilamento chiuso: lo `z-index: 1201` del pannello valeva solo dentro la sezione Competenze, e le sezioni sorelle successive nel DOM (Risorse di Classe, Poteri) lo coprivano. Riprodotto con Playwright nelle stesse condizioni dello screenshot (preset Underdark, sezione Competenze aperta): `elementsFromPoint` sul pannello restituiva le sezioni sottostanti, mai il pannello.
  - **Correzione (causa comune, non solo Lingue)**: il pannello e il suo backdrop ora si renderizzano in un **portal su `document.body`** con `position: fixed` ancorata al rettangolo del campo (stesso pattern dei popover «fonte bonus» in `src/utils/popover.js`): larghezza del campo (min 220px, mai fuori schermo), altezza max 270px con scroll interno, apertura verso l'alto se sotto non c'è spazio, posizione ricalcolata su scroll/resize. Sfondo pieno del tema (`C.panel`), testo e chip invariati. Vale per tutte le tendine che condividono il componente: **Armature, Categorie di Armi, Armi, Strumenti e Lingue**.
  - **Verifiche**: nuovo test e2e `e2e/tendine-competenze.spec.js` (pannello in portal su body, sfondo opaco, pannello sopra a tutto al centro e sul primo elemento, toggle lingua Nanico con salvataggio e ripristino, chiusura con X e con click fuori; stesso controllo sul popup Strumenti). Selezione/deselezione, salvataggio e chiusure invariati nel comportamento.
### Cambiato
- **Sezione nome come pannello** (richiesta di Samuele, 2026-12-21: «la sezione nome si deve rialzare come le altre sezioni» — chiarito: diventare un pannello come le altre, con lo stesso sollevamento al passaggio del cursore): la sezione centrale in alto (barra del nome + campi anagrafica) non è più testo piatto sullo sfondo ma un contenitore con fondo proprio, bordo e stesso raggio delle sezioni (`--raggio-l`), incluso nel trattamento vetro smerigliato globale come `.sezione`/`.profilo-sezione`; al passaggio del cursore si solleva di 2px con ombra piena e bordo luminoso, come i riquadri vicini (ritratto, Punti Ferita, caratteristiche). Classe nuova `.pm-anagrafica-pannello` con i valori copiati dalle regole esistenti; posizione, contenuti e ordine invariati (su mobile la sezione resta `display: contents` come prima).
- **Intestazione Poteri standard** (richiesta di Samuele): la sezione Poteri (regole homebrew) ora ha l'intestazione come qualsiasi altra sezione — freccia apri/chiudi nell'angolo in alto a sinistra (pulsante dedicato `poteri-freccia`), titolo «Poteri» grande e centrato con la tipografia dei titoli di sezione (`.sezione-titolo-testo`, Pirata One 20px), «(regole homebrew)» piccolo accanto, pulsanti «Da modello» e «Aggiungi potere» a destra sempre visibili anche a sezione chiusa. Contenuto invariato.
- **Araldi: via le ridondanze, voci Debito cliccabili, pannelli affiancati** (richieste di Samuele):
  - Eliminato il pannello «Progressione del Debito»: barra e prossima soglia vivevano già nel box Debito (che resta l'unico punto con barra progresso e «Prossima: 15 · Occhio Risvegliato (mancano N)»).
  - Lista «Soglie del Debito»: tolto il badge ripetuto «Prossima · mancano N» dalle righe; nome, effetto e stato (✓ sbloccata) restano solo qui.
  - «Come cresce il Debito»: via la voce «Incantare con i segreti» (resta solo il lanciatore in «Spendere i Segreti», che già dichiara «+1 Debito»); le altre voci (Affabilità +1, Inquisire +1, Trasferire Empatico +2, Braccare! +1) sono ora **cliccabili**: un click registra un uso e aggiunge il Debito indicato al contatore, con salvataggio come dal contatore; la riga informativa «Nessun Debito da Aprire, Leva, Mercato o Myrdhal» resta testo non cliccabile.
  - Anteprima del lanciatore ridotta al numero: «Debito dopo il lancio: N». Testo a lato di Myrdhal ridotto a «Si possono mettere in comune nel gruppo» (il costo è già sui tasti −10/−1).
  - «Come cresce il Debito» e «Spendere i Segreti» affiancati a pari larghezza (`.araldi-duo`), impilati sotto i 900px: meno verticalità nella sezione Poteri.
- **Inventario: blocco unico, righe uniformi e compatte, colonne pari** (richieste di Samuele):
  - Via le tinte di sfondo differenziate delle righe oggetto: la tinta verde-acqua veniva dal flag «oggetto magico» (effetto magico, sintonia richiesta/attiva o categoria Oggetto Magico — per questo l'avevano anche le pozioni con effetto) e la tinta dorata dalle righe di dettaglio; ora tutte le righe hanno lo stesso fondo neutro. La sintonia resta riconoscibile: stella azzurra (`--c-magico`) nella colonna SINT. e bordi azzurri degli slot nell'Equipaggiamento, invariati.
  - Le righe formano un unico blocco continuo: contenitore con bordo e angoli propri, righe attaccate separate solo dalla linea divisoria, struttura standard per ogni oggetto; padding ridotti (celle 3px, dettaglio più stretto) senza toccare i font: più oggetti per schermata.
  - Colonne Zaino ed Equipaggiamento a pari larghezza su desktop (50/50); su mobile restano impilate (Equipaggiamento sopra).
  - Rimosso il pulsante «Pulisci esauriti» dalla barra dei filtri (funzione richiamabile solo da lì; gli altri filtri si ridistribuiscono senza buchi).
  - Rimossa la sezione «Oggetti magici sintonizzati» (ridondante: i sintonizzati sono già segnati in azzurro in righe e slot); la sezione «Monete» si sposta sotto il pannello Equipaggiamento, a larghezza della sua colonna; la vecchia riga in basso sparisce e «Aspetto e Storia» sale.
  - Paper doll: i due lati ora sono un'unica griglia con righe condivise — slot sinistro e destro della stessa riga hanno sempre la stessa altezza e la stessa posizione, vuoti o pieni che siano (prima le due colonne flex si sfasavano e gli slot vuoti mostravano il doppio tratteggio); un solo bordo per slot. Riga mani invariata.
- **Compagni: due colonne** (layout confermato da Samuele): nella sezione «Compagni, Famigli ed Evocazioni» i compagni attivi stanno a sinistra e il «Catalogo di bestie ed evocazioni» a destra, a pari larghezza (50/50), allineati in alto; griglia del catalogo adattata alla mezza larghezza (min 180px per card). Su mobile: compagni sopra, catalogo sotto.
- **Azioni: tutto in una riga** (richiesta di Samuele): sotto Azione/Azione Bonus/Reazione/Nuovo Turno, Movimento, i sei bottoni tattici (Interazione Oggetto, Schiva, Disimpegnati, Scatta, Nasconditi, Aiuta) e Copertura (etichetta + 4 selettori) stanno in un'unica banda orizzontale con divisori sobri (`.azioni-riga-unica`); l'intestazione espandibile «Altre opzioni» è rimossa, il contenuto è sempre visibile. Su mobile i tre gruppi si impilano in ordine. Funzioni invariate (consumo movimento, pallino Interazione, effetti Copertura, riga Potenziamenti di classe sotto come prima).
- **Sfondi a layer animati per tutte le ambientazioni** (richiesta di Samuele: «sì, in tutti gli sfondi dove possibile»): sopra l'immagine di base di ogni ambientazione — che resta intatta come piano lontano, Underdark compreso — ora stanno tre piani animati indipendenti: il **glow** dell'ambientazione (i gradienti `sfondo` del preset) che pulsa lento come una fonte di luce/magia; un **secondo piano di particelle più vicino** (stesso tipo del piano esistente — spore luminose, polvere, lucciole, spore, bolle, neve, sabbia, pioggia, braci, arcane — con piastrelle ingrandite via `transform: scale` e animazione più veloce, classi `.particelle-vicine`); la **vignettatura di primo piano** con deriva lentissima (30s). **Parallasse leggero**: mouse (solo puntatore fine) e scroll scrivono le variabili CSS `--par-mx/--par-my/--par-sy` (effetto in App.jsx, smorzamento esponenziale sul tempo, loop rAF solo durante il movimento) e ogni piano le usa nei transform con ampiezze diverse (lontano ×0.3, glow ×0.5, vicino ×1, vignetta ×−0.2; scroll solo sul piano lontano, max 14px). Solo transform/opacity (GPU), `pointer-events: none`, nessun impatto su layout/interazioni; pausa automatica a tab nascosta (`data-pagina-nascosta` → `animation-play-state: paused`); con le animazioni statiche i piani restano fermi, con `prefers-reduced-motion` animazioni e parallasse si spengono; su mobile niente parallasse da mouse e piano vicino ridotto (scale 1.2 sotto i 700px). Hellfire: secondo piano anche per le sue braci storiche (`.hellfire-braci-vicine`). Classica: solo vignettatura (sfondo piatto senza particelle né glow per definizione; da profilo nuovo peraltro l'app carica un preset scenografico a caso). Nuovo test e2e `e2e/sfondi-layer.spec.js` (layer presenti per Underdark/Taverna/Hellfire, glow animato, parallasse misurata sulle matrici dei due piani).
  - **Bug preesistente trovato e corretto (dalla v4.140.5)**: in 9 blocchi `.particelle-*` di `src/ui/stili.js` il quinto gradiente si chiudeva con `52%,` invece di `52%),` — un `radial-gradient(` mai chiuso faceva scartare al parser CSS **tutte** le regole da lì a fine foglio: sfondi e animazioni delle particelle non sono mai stati renderizzati (il foglio si fermava a 578 regole, ora 627). Corretti i 9 refusi: le particelle delle ambientazioni ora si vedono come progettato, e i nuovi layer poggiano su regole vive.
  - **Moto delle particelle convertito a transform (GPU)**: con due piani attivi, l'animazione storica in `background-position` (repaint continuo a tutto schermo) saturava la CPU al punto da bloccare le transizioni hover della scheda (riprodotto e misurato in test). Ora ogni piano ha un elemento interno `.particelle-interno` (più grande di 240px per lato) che si muove con keyframes `transform: translate3d` di una piastrella (220px; pioggia 100×220, braci vicine 300), senza cuciture e solo sul compositor; parallasse sulle proprietà `translate`/`scale`, indipendenti dai transform animati. Aspetto, direzioni e velocità delle particelle invariati.



## [4.141.12] – 2026-12-21

### Cambiato
- **Spell Araldi con sfondo arancione tenue su tutta la riga** (richiesta di Samuele: «le spell degli araldi falle con sfondo arancione lieve»): introdotto il token per-tema `--c-araldi-row-bg` nella stessa famiglia cromatica di `--c-araldi` / `--c-araldi-bg` (`rgba(184, 107, 51, 0.13)` in tema chiaro, `rgba(184, 107, 51, 0.16)` in tema scuro e `@media (prefers-color-scheme: dark)`), composito sopra `--c-panel-light` così resta uniforme anche con sfondi scenografici, esposto in `src/ui/tema.js` (`C.araldiRowBg`) e applicato via classe `.spell-riga-araldi` (`data-araldi="true"`) sull'intero contenitore riga in `renderRigaIncantesimo` (`src/App.jsx`).
  - **Criterio unico (`eIncantesimoAraldi` in `src/data/incantesimiAraldi.js`)**: stessa condizione già usata per la chip `✦ Araldi`, l'icona e il costo in Segreti (riutilizzata anche in `ordinaIncantesimiGruppo` in `src/rules/regole.js`), senza liste hardcoded scollegate.
  - **Ambito**: sezione Incantesimi (righe preparate, non preparate e catalogo condividono `renderRigaIncantesimo`; le spell normali senza tag Araldi mantengono lo sfondo neutro `C.panelLight`/`C.panel`). Testo, chip, icone e bordi invariati; righe in eccesso mantengono priorità visiva rossa. La tabella Combattimento (`attacchi-table`, componente distinto) non è stata toccata.

## [4.141.11] – 2026-12-21

### Cambiato
- **Blocco info personaggio: colori di valori ed etichette scambiati** (richiesta di Samuele: «switcha i colori»): invertiti nel punto CSS unico che governa i campi modulo (`src/ui/stili.js`: `.campo-modulo-label`, `.campo-modulo-box`, `.campi-anagrafica select` e `.campi-anagrafica .campo-modulo-box`) i due token colore — le etichette (`.campo-modulo-label`) usano ora il colore chiaro/bianco (`--c-ink`) che prima apparteneva ai valori, mentre i valori (`.campo-modulo-box` e `<select>`) usano il colore tenue (`--c-ink-dim`) che prima apparteneva alle etichette. Font, dimensioni, posizioni, maiuscole e contenuti invariati; eccezioni semantiche verdi (`C.green` per Taglia trasformata e badge `Up!` sui PE) mantenute invariate.
  - **Ambito allineato**: tutto il blocco info anagrafico (Sesso, Specie/Razza, Taglia, Allineamento, Background, Classe, Sottoclasse, PE — rimosso anche l'override inline `color: C.ink` sul valore PE), le righe Multiclasse (stesso componente `CampoModulo` dentro `.campi-anagrafica`) e i campi a tendina della sezione Competenze (`TendinaCompetenzaCustom`: Armature, Categorie di armi, Armi, Strumenti, Lingue), che riusano le stesse classi/token `.campo-modulo-label` + `.campo-modulo-box`.
  - **Sezioni non toccate**: riquadri vitali (`vitalLabel` usa `--c-title`), Caratteristiche e Abilità (colori propri per caratteristica), Inventario/Paper Doll (classi dedicate `.paperdoll-slot-*`), Aspetto e Storia (`AreaTesto` / `styles.textarea`), Combattimento, Magia, Risorse, Poteri e Araldi.

## [4.141.10] – 2026-12-21

### Aggiunto
- **Inventario stile BG3: paper doll con slot corpo + zaino** (richiesta di Samuele con schizzo, 21/12): la sezione Inventario è ora riorganizzata in due zone distinte e affiancate su desktop — **Zaino a sinistra** ed **Equipaggiamento (paper doll) a destra** — mentre su mobile/schermi stretti l'**Equipaggiamento compare sopra** e lo **Zaino sotto**.
  - **Manichino generico**: al centro della paper doll compare una sagoma umana neutra e stilizzata in SVG (`ManichinoGenerico`), identica per qualunque personaggio (niente ritratto, niente avatar, niente nome del PG), circondata dai **13 slot corporei**: *Testa / Elmo*, *Mantello*, *Armatura*, *Bracciali / Guanti*, *Stivali*, *Collana*, *Veste / Indumento*, *Cintura*, *Anello 1*, *Anello 2*, *Mano principale*, *Mano secondaria* e *A distanza*. Gli slot vuoti mostrano sagoma ed etichetta del punto corpo (e al click propongono eventuali oggetti compatibili nello zaino); gli slot pieni mostrano icona, nome oggetto, eventuale CA, indicatori di sintonia/effetto attivo, tasto rapido di disequipaggiamento e dettaglio inline per modificare effetto, utilizzi, sintonia o rinominare.
  - **Mappatura unica e scambio automatico (`src/rules/equipaggiamentoSlot.js`)**: una singola funzione `slotPerOggetto` mappa armature, elmi/cappucci, mantelli, collane/amuleti, vesti, guanti/bracciali, cinture, stivali/calzari, anelli, armi da mischia, scudi, armi a distanza e focus; consumabili, attrezzi, contenitori e oggetti meravigliosi non indossabili (come la *Perla del Potere* e la *Borsa Conservante*) restano nello zaino senza inventare slot, mantenendo sintonia ed effetti invariati.
  - **Un oggetto per slot (due per gli anelli) + invariante effetti**: equipaggiare uno slot già occupato effettua lo **scambio** riportando l'oggetto precedente nello zaino; `oggettiConEffettoAttivo` in `src/rules/scheda.js` garantisce che due oggetti dello stesso slot (es. *Mantello Elfico* e *Mantello della Protezione*) non possano mai essere attivi insieme.
  - **Verifiche e test**: aggiunta la suite unitaria `test/equipaggiamento-slot.test.mjs` (tutti i casi di Vaelion: *Corazza a Piastre in Legnoferro* → Armatura, *Focus druidico* → Mano principale, *Guanti della Forza Orchesca* → Bracciali/Guanti, *Mantello Elfico* → Mantello attivo, *Mantello della Protezione* → zaino non attivo; scambio su slot occupato; anelli doppi; layout e manichino) e aggiornati i test e2e in `e2e/equipaggiamento.spec.js`.

## [4.141.9] – 2026-12-21

### Cambiato
- **Icone delle spell più varie per effetto reale (327/327 incantesimi mappati)** (richiesta di Samuele: «riesci a fare icone più varie per le spell?»): introdotta la mappa dati centrale `ICONE_INCANTESIMI` in `src/data/iconeIncantesimi.js` con override per-spell per l'intero catalogo (`INCANTESIMI_DB`, 327/327 voci) e fallback per tipo di danno/cura e scuola di magia per eventuali incantesimi personalizzati, integrata in `src/ui/IconaFantasy.jsx` (`IconaAzione`, `determinaInfoMagica`, `getChiaveIcona`, lista preparati, trucchetti, catalogo, combattimento, reazioni e dettagli) e in `src/ui/CompendioModal.jsx`. Aggiunte 54 nuove icone SVG vettoriali nitide e relative palette cromatiche nello stesso linguaggio visivo dei micro-badge 22px dell'app.
  - **Priorità 1**: tutti i **16 preparati di Vaelion**, i **4 trucchetti** e le **10 spell della Lista ampliata Araldi** hanno ora **30 icone completamente distinte** (evocazioni bestie = zampa, Evoca Creature Boschive = ali fatate, Metamorfosi = farfalla, Luminescenza = scintille, Dissolvi Magie = runa spezzata, Camminare nel Vento = vortice di vento, Scopri il Percorso = bussola, Libertà di Movimento = catene spezzate, Assorbire Elementi = scudo elementale, Passare Senza Tracce = orme furtive, Bacche Benefiche = grappolo di bacche, Ristorare Inferiore/Superiore = croce/calice sacro, Luce Diurna = sole pieno, Frusta di Spine = frusta spinata, Guida = stella polare, Morsa del Gelo = cristallo di ghiaccio, Randello Incantato = randello runico; le spell Araldi mantengono il bordo/bagliore ambra ma mostrano ciascuna la propria icona tematica invece dello stesso occhio).
  - **Coerenza cure/danni**: tutte le spell di guarigione (`tipoDanno: "Guarigione"`) usano icone della famiglia Cuore (`ICONE_CUORE` in verde guarigione, distinte fra Parola Guaritrice, Cura Ferite di Massa, Cura Ferite, Guarigione, Rigenerazione, ecc.) e nessuna spell di danno usa il cuore (corretto anche il vecchio falso positivo su *Colpo Accurato*).
  - **Test unitari**: aggiunta la suite permanente `test/icone-incantesimi.test.mjs` (unicità dei 16 preparati + 4 trucchetti + 10 Araldi, coerenza cuori/danni, copertura 327/327, integrità SVG e palette, alias e fallback).

## [4.141.8] – 2026-12-21

### Cambiato
- **Preset Underdark di Vaelion aggiornato (4 scambi, totale sempre 16)** (richiesta di Samuele con correzioni finali): aggiornata `PREPARATI_UNDERDARK_VAELION` in `src/data/migrazioniPersonaggi.js` — fuori **Cura Ferite**, **Protezione dai Veleni**, **Reincarnazione** e **Guarigione** (restano in catalogo); dentro **Luminescenza** (1°), **Dissolvi Magie** (3°), **Ristorare Superiore** (5°) e **Camminare nel Vento** (6°). **Scopri il Percorso** resta nei preparati; **Muro di Spine** non entra. Distribuzione finale **4/2/3/3/2/2** sui livelli 1–6: Parola Guaritrice, Bacche Benefiche, Assorbire Elementi, Luminescenza; Passare Senza Tracce, Ristorare Inferiore; Luce Diurna, Evoca Animali, Dissolvi Magie; Libertà di Movimento, Evoca Creature Boschive, Metamorfosi; Cura Ferite di Massa, Ristorare Superiore; Scopri il Percorso, Camminare nel Vento. Forzatura a ogni caricamento/sincronizzazione invariata; trucchetti (Randello Incantato fisso) e bonus Lista ampliata Araldi invariati.

## [4.141.7] – 2026-12-21

### Cambiato
- **Colori sincronizzati nel pannello Punti Ferita** (richiesta di Samuele): introdotti i token canali `--c-danno-rgb` e `--c-cura-rgb` in `src/ui/stili.js` (scuro: `255, 59, 86` / `0, 230, 118`; chiaro: `176, 58, 46` / `62, 125, 50`) e sincronizzati dinamicamente in `src/App.jsx` dal valore effettivo di `--c-red` e `--c-green` del tema attivo. Tutti gli elementi danno/morte del pannello (tasti rapidi `-20/-10/-5/-1`, tasto `− DANNO`, numerino flottante danno, etichetta/caselle/ombre `Fallimenti` e tasto `Tira` a 0 PF, inclusi hover, variante chiara e override Underdark) derivano ora unicamente da `--c-red` / `--c-danno-rgb`, e specularmente tutti gli elementi cura/successo (`+1/+5/+10/+20`, `+ CURA`, numerino flottante cura, `Successi`) derivano unicamente da `--c-green` / `--c-cura-rgb`. Barra PF e suo riempimento lasciati invariati.

## [4.141.6] – 2026-12-21

### Cambiato
- **Versione rimossa dal titolo del menù principale** (richiesta di Samuele: «togli la versione dopo il logo del menù»): tolto `<span className="app-version">v{APP_VERSION}</span>` accanto a «Tavolo dei Dadi» in `src/ui/modali/MenuPersonaggiModal.jsx`. Resta invariato il marcatore discreto della versione in basso a destra (`VersioneWatermark` in `src/App.jsx`).

## [4.141.5] – 2026-12-21

### Corretto
- **Assorbire Elementi in Reazioni ma non tra i preparati** (domanda di Samuele in gioco): il pannello Reazioni del combattimento includeva OGNI spell in lista con tempo «Reazione» (o presente in `REAZIONI_5E`), senza il filtro «lanciabile» che Azioni e Azioni Bonus applicano già (preparata / sempre preparata / bonus / trucchetto / classe che non prepara). `trovaReazioniDisponibili` (`src/rules/regole.js`) ora applica lo stesso filtro: una spell non preparata non compare più come reazione utilizzabile. Assorbire Elementi resta comunque visibile in Reazioni perché entra nei preparati (punto sotto).
- **Chip di Guarigione col simbolo danno e a sinistra** (segnalazione di Samuele): causa dati — in `src/data/incantesimi.js` Guarigione aveva `tipoDanno: "Cura"`, valore anomalo riconosciuto solo dal fallback 💥 di `iconaTipoDanno` e non dalla classificazione cure di `classificaIncantesimoCombattimento` (che richiede `"Guarigione"`). Corretto `tipoDanno` a `"Guarigione"` per Guarigione e per l'unica altra voce con la stessa anomalia, Rigenerazione; audit completo dei tipi: nessun'altra anomalia semantica. La chip effetto a valore fisso (senza dadi) si è spostata dal gruppo sinistro al gruppo destro della riga incantesimo in `src/App.jsx`, allineata alle chip con dadi e prima di Elimina; nel Combattimento le chip effetto erano già a destra.

### Cambiato
- **Preset Underdark di Vaelion: Assorbire Elementi al posto di Fondersi nella Pietra** (scelta esplicita di Samuele): aggiornato `PREPARATI_UNDERDARK_VAELION` in `src/data/migrazioniPersonaggi.js` — fuori Fondersi nella Pietra (3°), dentro Assorbire Elementi (1°, reazione); totale sempre **16** (massimo per Druido 11 con Saggezza +5), distribuzione 4/3/2/3/2/2 sui livelli 1–6. Ai caricamenti la migrazione esistente de-prepara Fondersi e aggiunge Assorbire Elementi dal catalogo se manca. Lista finale: Cura Ferite, Parola Guaritrice, Bacche Benefiche, Assorbire Elementi; Passare Senza Tracce, Ristorare Inferiore, Protezione dai Veleni; Luce Diurna, Evoca Animali; Libertà di Movimento, Evoca Creature Boschive, Metamorfosi; Cura Ferite di Massa, Reincarnazione; Guarigione, Scopri il Percorso.
- **Scala titoli unificata** (richiesta di Samuele: «Azioni è scritto piccolo: sistema tutta la grandezza dei titoli e sottotitoli»): audit completo — i titoli di sottosezione erano già unificati in `titoloSottosezione` (20px Pirata One); i titoli di sezione (`.sezione-titolo-testo`) erano invece a 14px dorati, con la sola eccezione Magia a 20px inchiostro (v4.140.12) e due pannelli fuori scala (Sintonia e Monete a 12px). Ora: `.sezione-titolo-testo` a **20px, inchiostro, spaziatura 0.6** per tutte le sezioni (rimossa l'eccezione `.sezione-magia` e l'alone dorato all'hover; unificato anche il colore nelle colonne del Profilo, dove restava dorato con `!important`); `panelTitle` da 16 a 20px e rimosso l'override 16px nel summary di `Sezione`; Sintonia e Monete passati a `titoloSottosezione`. Restano fuori scala per natura, dichiarati: il nome dell'app nella barra superiore (16px desktop / 14px mobile) e il titolo della modale Rosa dei Venti (16px) — chrome dell'app e modali, non titoli di sezione. Terzo livello coerente e invariato: le etichette piccole (10–12px) dei campi.
- **Vetro smerigliato su tutti i temi** (richiesta di Samuele: «usa questo stile trasparente su tutti i temi»): il trattamento dei pannelli Underdark notte (fondo `--c-panel` al 46% + `backdrop-filter: blur(14px) saturate(1.3)`) è ora globale in `src/ui/stili.js` per `.sezione`, `.profilo-sezione`, `.blocco-car`, `.riquadro-pf`, `.vital-box` — notte: 46% come l'Underdark; giorno: vetro chiaro al 62% con saturazione 1.15 per restare leggibile sulle scene luminose. Ogni tema usa il proprio `--c-panel` (colori e identità invariati); le regole specifiche di preset (Underdark 46%, Hellfire notte 60%) hanno specificità maggiore e non cambiano; l'Underdark resta esattamente com'era.
- **Spell Araldi in fondo ai preparati** (regola di Samuele): `ordinaIncantesimiGruppo` (`src/rules/regole.js`) ora, dentro il blocco dei preparati/bonus/trucchetti, ordina prima le spell normali in ordine alfabetico e poi le Araldi (rilevate come in lista: id `araldi-`, nota o nome nella lista ampliata con bonus) in ordine alfabetico. Blocchi non preparati e catalogo invariati (alfabetico pieno).
- **Guida al Debito degli Araldi** (richiesta di Samuele: capire come sfruttare i poteri e far crescere il Debito): nel pannello Araldi (`src/ui/AraldiPannello.jsx`) — testata «Progressione del Debito» in evidenza con Debito attuale, prossima soglia (nome ed effetto), quanto manca e barra di avanzamento; mappa soglie con badge «Prossima · mancano N» sulla soglia successiva; nuovo pannello «Come cresce il Debito» con TUTTE le fonti del manuale Player 1.3 già nei dati dell'app (Incantare con i segreti +1 a lancio; Affabilità +1 a uso; Inquisire +1 a uso; Trasferire Empatico +2 a uso; Braccare! +1 a uso; Aprire/Leva/Mercato/Myrdhal: nessun Debito); anteprima «Debito dopo il lancio: N su SOGLIA per NOME» sotto «Incantare con i segreti». Saldi di Vaelion invariati (Segreti 0/8, Debito 6); i privilegi automatici alle soglie restano applicati come prima.

### Aggiunto
- **Investitura della Pietra nel catalogo** (audit descrizioni del punto 7): il catalogo principale non aveva NESSUNA descrizione mancante (326/326 con testo), ma Investitura della Pietra non esisteva proprio in catalogo — la copia di Vaelion vive solo nella sua lista salvata, il cui tooltip mostra solo i campi salvati. Aggiunta la voce completa (6°, Trasmutazione; Druido/Mago/Stregone/Warlock; componenti V, S; durata «Concentrazione, fino a 10 minuti») col testo ufficiale italiano di Xanathar (2014). Residuo dichiarato: anche Investitura della Fiamma, del Ghiaccio e del Vento sono assenti dal catalogo (non presenti nelle liste di classe dell'app): non aggiunte in questa tornata.
- **Componenti e Durata: cablaggio completato e primi dati ufficiali** (pressione di Samuele: «perché non appaiono ancora le componenti?»): `datiIncantesimo` non restituiva affatto i campi `componenti`/`durata` — ora li espone, e il tooltip li mostra appena presenti. Popolati dalla fonte ufficiale italiana SRD 5.1 (2014): **Libertà di Movimento** (componenti «V, S, M (una cinghia di cuoio legata intorno al braccio o un'appendice simile)», durata «1 ora» — caso di verifica n. 1) e la nuova Investitura della Pietra. **Residuo esplicito**: le altre 325 voci del catalogo principale restano senza componenti/durata strutturate — la popolazione completa richiede un giro dati dedicato con la fonte ufficiale italiana 2014 alla mano (mai inventati, mai tradotti dall'inglese); la fonte strutturata reperibile in bulk è SRD 5.2.1 (edizione 2024), scartata perché Vaelion è edizione 2014 e i testi differiscono.

## [4.141.4] – 2026-12-21

### Cambiato
- **Bagliore dei funghi Underdark attenuato** (feedback di Samuele sulla v4.141.3: «un po' meno luminosità nei funghi dello sfondo»): ridotta di circa un terzo l'intensità degli overlay radiali in `src/ui/stili.js` — opacità base da 0.58 a **0.38** e picco del respiro da 1 a **0.65** (gruppo riva: base 0.55 → **0.36**, picco 0.96 → **0.62**); con `prefers-reduced-motion` il bagliore statico segue il nuovo livello base (0.38). Invariati ciclo (16s / 18s / 20s sfalsati), colori, posizioni, blend screen e immagini di sfondo (non toccate). Aggiornata l'asserzione e2e sull'opacità statica in `e2e/underdark.spec.js`.

## [4.141.3] – 2026-12-21

### Corretto
- **Descrizioni incantesimi ripulite dai residui di importazione SRD/Foundry** (segnalazione di Samuele su «Libertà di Movimento» che iniziava con «ora L'incantatore tocca…»): audit completo di tutte le 326 voci in `src/data/incantesimi.js` e di tutte le altre fonti renderizzate (`VARIANTI_EDIZIONE_INCANTESIMI`, `spiegazioni.js`, `incantesimi-tasha.js`, `incantesimi-xanathar.js`). Corrette **34 descrizioni** in `src/data/incantesimi.js` rimuovendo senza alterare il testo ufficiale italiano: 20 code della riga `Durata:` fuse all'inizio (tra cui *Libertà di Movimento*, *Arma Magica*, *Luci Danzanti*, *Benedizione*, *Colpo Intrappolante*, *Aiuto*, *Pelle Coriacea*, *Camminare sull'Acqua*, *Volare*, *Aura di Vita*, *Esilio*, *Evoca Celestiale*, *Saltare*, *Forma Gassosa*, *Insetto Gigante*, *Allarme*, *Unto*, *Fiamma Perenne*, *Riposo Inviolato*, *Animare Oggetti*), 6 intestazioni di pagina SRD (`System Reference Document 5.2.1` + testo estraneo di *Evoca Animali* fuso in *Esilio* e trattino invisibile in *Animare Oggetti*), 4 blocchi metadati iniziali (`Prestidigitazione`, `Passo Veloce`, `Zona di Verità`, `Immagine Maggiore`), 8 residui Foundry VTT (`Scudo`, `Disintegrazione`, `Gabbia di Forza`, `Vuoto Mentale`, `Camminare nel Vento`, `Contingenza`, `Palla di Fuoco Ritardata`, `Tsunami`) e le entità HTML `&rsquo;` (`Immagine Maggiore`, `Miraggio Arcano`, `Capanna di Leomund`). Aggiunto test unitario permanente anti-residui in `test/incantesimi-catalogo.test.mjs`.
- **Barra del risultato del tiro da sopra al posto del menù** (segnalazione di Samuele su screenshot in Underdark: dalla v4.141.0 l'overlay appeso sotto la barra copriva l'intestazione della scheda e tagliava nome del PG e riga dei dati): ora `.barra-tiro` compare **da sopra dentro il box stesso della barra superiore** (`position: absolute; inset: 0;` con `overflow: hidden` sul contenitore `.barra-superiore-fissa`) e **sostituisce visivamente il menù** (titolo «Tavolo dei Dadi» e gruppi Sistema/Scheda/Sessione restano nascosti con `visibility: hidden` e `aria-hidden` finché il risultato è aperto, tornando identici alla chiusura). L'altezza della barra non cambia di un pixel, la scheda sotto non si sposta né viene mai coperta — né a riposo né durante l'animazione di discesa — in nessun tema/preset (Underdark incluso) e a qualsiasi larghezza (desktop e mobile). Invariati layout orizzontale allineato a sinistra, chiusura al click, stato «Tirando...», badge critico/fumble, esito e pulsante «Tira danni».

### Cambiato
- **Funghi bioluminescenti nello sfondo Underdark con respiro lento** (richiesta di Samuele: «vorrei più luminescenza nei funghi che cambiano di luminosità: aumenta e torna stabile»): solo con il preset Underdark attivo (senza modificare i file immagine `underdark.jpg` / `underdark-notte.jpg`), aggiunti overlay radiali morbidi in `mix-blend-mode: screen` dentro `#ambient-bg-layer` (`z-index: -1`, dietro i pannelli traslucidi della scheda), allineati alle coordinate 16:9 dei funghi in basso a sinistra, in basso a destra e lungo la cengia/riva del lago nei colori viola/magenta e ciano/verde acqua dell'immagine. Livello base già più luminoso dello sfondo nudo (`opacity: 0.58`); ciclo di respiro lento e calmo su 3 gruppi sfalsati (16s / 18s / 20s, easing sinusoidale) che aumenta gradualmente fino al picco e poi torna stabile al livello base senza lampeggi o flicker. Con `prefers-reduced-motion: reduce` (o animazioni statiche) il bagliore resta statico al livello base. Invariati la luminescenza v4.141.2 dei pannelli/parti colorate della scheda, gli altri preset, i font e i dati.

### Corretto (tornata 21/12, takeover diretto dopo consegne Antigravity incomplete)
- **Livello di Vaelion riallineato a 11 e PF massimi a 73** (segnalazioni di Samuele: «che livello di druido sono? perché mi dice 2 se sono 10 o 11» e «aggiorna i pf a 73»): il livello vive in un campo unico (`scheda.livello`) da cui derivano slot, CD incantesimi (17) e preparabili; una copia sincronizzata rimasta indietro poteva mostrarlo sbagliato (compariva «2»). Nuovo blocco nella migrazione di Vaelion a ogni caricamento: se i PE sono da livello 11 (85.000) e il livello segnato è più basso, viene riallineato a 11 (anche la voce Druido in multiclasse); `pfMax` fermo a 71 viene portato a **73**, PF attuali invariati (restano 12: il danno subito non si tocca).
- **Underdark: la scheda non torna più bianca dopo un riposo lungo** (segnalazione di Samuele): causa precisa — `riposoLungoEsegui()` a fine riposo **alternava il tema** (ciclo Notte ↔ Giorno) e forzava «chiaro», scavalcando il blocco del preset. Ora, con l'Underdark attivo, il riposo lungo non alterna mai il tema (resta «scuro», etichetta «Notte») e l'effetto del preset sorveglia anche il tema: qualsiasi altra via che provi a cambiarlo (ripristini da sync inclusi) viene subito riportata a «scuro». Fuori dal preset il comportamento del riposo lungo è invariato.
- **Preset Underdark dei preparati di Vaelion** (richiesta di Samuele «mi ricarichi le spell del preset Underdark»): la ricarica è già garantita a ogni apertura dalla migrazione dedicata (decisione 18/12), che forza la lista dei preparati Underdark di Vaelion — verificata attiva in questa tornata. Nota: la lista forzata conta **16** incantesimi (Cura Ferite, Parola Guaritrice, Bacche Benefiche; Passare Senza Tracce, Ristorare Inferiore, Protezione dai Veleni; Luce Diurna, Fondersi nella Pietra, Evoca Animali; Libertà di Movimento, Evoca Creature Boschive, Metamorfosi; Cura Ferite di Massa, Reincarnazione; Guarigione, Scopri il Percorso), mentre il preset salvato nei dati sincronizzati si chiama «Underdark (15)»: se una spell va tolta dalla lista forzata, va detto quale.
- **Riga «Componenti» nel dettaglio incantesimo** (richiesta di Samuele): il blocco dati del tooltip/dettaglio mostra ora le voci in ordine da stat block ufficiale — Tempo di lancio, Distanza, **Componenti**, Durata, Area — e la riga Componenti compare per ogni incantesimo i cui dati la riportano. **Residuo dichiarato**: il catalogo SRD principale (`src/data/incantesimi.js`, 326 voci) non contiene ancora i campi componenti/durata strutturati (la Durata compariva solo quando presente nei dati della singola spell): la popolazione dei dati ufficiali per l'intero catalogo resta da fare con la fonte ufficiale alla mano, senza inventare valori.

### Cambiato
- **Aggiunta incantesimi dal catalogo cliccando l'icona** (richiesta di Samuele: «anziché Aggiungi fammi selezionare dal logo della spell»): via il tasto «Aggiungi» da tutte le righe del catalogo; il click sull'**icona** della spell la aggiunge con la stessa logica e gli stessi limiti di prima (contatori inclusi, es. Trucchetti 4/4), con cursore a puntatore, alone al passaggio del mouse e tooltip «Aggiungi». Il tasto «Elimina» sulle spell già nella scheda non cambia.
- **Trucchetti di Vaelion: Randello Incantato di nuovo fisso, slot verificati** (segnalazione di Samuele: «Randello Incantato è preparato e non si può cambiare, e poi mi mancano due slot»): la rimozione forzata del trucchetto a ogni caricamento (decisione del 2026-12-18) è **revocata** — ora la migrazione non lo tocca più, né dalla lista incantesimi né dagli attacchi salvati, e un test permanente copre che resti preparato ai giri successivi. Verifica slot: un Druido 2014 di livello 11 conosce **4 trucchetti**; la configurazione storica di Vaelion (seed + decisione 18/12) ne fissa tre — Frusta di Spine, Guida, Morsa del Gelo — e con Randello Incantato il set completo è di quattro. I due slot che Samuele vede liberi nella sua scheda attuale NON sono stati riempiti in automatico: dai dati nel repo non si può sapere quali trucchetti la sua scheda sincronizzata contenga già oltre a Randello Incantato, e inserire nomi a indovinare avrebbe potuto doppiare o superare il massimo; i candidati sono i membri mancanti del trio canonico (Frusta di Spine, Guida, Morsa del Gelo), da confermare.
- **Via il tasto «Prep.» dalle spell già in lista** (richiesta di Samuele: «togli Prep. in quanto se è caricata una magia lo vedo dalla lista»): il tasto di preparazione sulle righe degli incantesimi della scheda compare ora **solo** sulle righe non preparate (sezione «Da preparare», etichette «Prepara»/«Non prep.» invariate); sulle spell preparate non c'è più nessun tasto ridondante — lo stato resta leggibile dalla lista stessa (riga piena tra i preparati vs sezione «Da preparare») e i dati di preparazione esistenti non cambiano. Per togliere una spell dai preparati restano l'icona cliccabile ed «Elimina» (invariato).
- **Titolo «Poteri» grande come gli altri titoli** (richiesta di Samuele su «Araldi del Segreto»): «Poteri» usa ora lo stile condiviso dei titoli di sottosezione (Pirata One, 20px, maiuscolo); «(regole homebrew)» resta piccolo accanto e il comportamento apri/chiudi è invariato.

### Aggiunto
- **Simbolo del compagno commutabile al tocco** (richiesta di Samuele): nelle card dei compagni, toccando l'icona si passa da **zampa** (animale) a **persona** (umanoide) e viceversa; la scelta è per singolo compagno e si salva nei dati del personaggio (persiste a ricarica e sincronizzazione). Tooltip «Cambia simbolo», cursore a puntatore.

## [4.141.2] – 2026-12-20

### Cambiato
- **Luminescenza Underdark sulle parti colorate della scheda** (richiesta di Samuele sullo screenshot della 4.141.1: «Su questo tema puoi usare un effetto luminescenza anche nelle parti colorate della scheda?»): solo con il preset Underdark attivo (tema scuro, la notte perenne che il preset forza), le parti colorate brillano come organismi bioluminescenti, ognuna nel suo colore — alone esterno sui bordi delle card Caratteristiche (rosso Forza, verde Destrezza, arancio Costituzione, blu Intelligenza, viola Saggezza, rosa Carisma, dalla variabile `--car` già per-card) e sul modificatore grande; alone verde intorno alla barra dei Punti Ferita; alone a riposo sui pulsanti colorati Danno/Cura (pillole e bottoni Azioni); alone dorato più forte sui pallini di competenza accesi (nuova classe `pallino-acceso` messa dai due componenti pallino solo a competenza attiva); alone dorato lieve sui titoli di sezione e sulle etichette dei riquadri vitali, con una respirazione lentissima (6s) sui soli titoli di sezione. Parti non colorate invariate, altri temi invariati. Niente pulsazione sulle ombre dei riquadri: le ombre base sono `!important` e una keyframe su `box-shadow` verrebbe ignorata; la pulsazione sui titoli è spenta con animazioni statiche e `prefers-reduced-motion`.

## [4.141.1] – 2026-12-20

### Cambiato
- **Sfondo Underdark vero, generato con AI** (cambio di rotta di Samuele sulla 4.141.0: «Ma che è sto schifo di sfondo..?» — la scena SVG era nero su nero e non si vedeva): ora l'ambientazione usa un'immagine generata (2048×1152, in `public/ambientazioni/underdark-notte.jpg`, stessa via degli altri preset fotografici), in **prima persona da un corridoio di grotta che si apre su uno strapiombo**: arco di roccia e stalattiti incorniciano i bordi, la soglia rocciosa cade a picco in primo piano e oltre si aprono l'enorme caverna, i funghi bioluminescenti viola/teal/ciano, il lago sotterraneo e in lontananza la città drow stile Menzoberranzan con le finestrelle viola riflesse sull'acqua. **Nessuna persona né silhouette** (precisazione di Samuele: la prima bozza coi drow è stata scartata). Centro volutamente scuro e calmo per la leggibilità. La scena SVG della 4.141.0 è stata rimossa. Job di generazione passato anche ad Antigravity via bridge sul Mac: la sua prima consegna (00:32) conteneva i drow del brief superato, quindi è stata scartata col nuovo brief; il job di correzione `tavolo-underdark-immagine-correzione-20261220` (niente persone, prima persona, stile allineato agli altri sfondi) era ancora in corso alla pubblicazione — se consegnerà di meglio, l'immagine si sostituisce in una patch successiva.
- **Pannelli Underdark più traslucidi**: solo per questo preset i pannelli scendono al 46% con blur 14px e saturazione 1.3 (regola dedicata in `stili.js`; `!important` perché la sezione Profilo porta il fondo pieno inline), e il velo scuro sull'immagine scende da 0.55 a 0.38: la grotta e la città si intravedono anche dietro la scheda, testi invariati e leggibili. Spore luminose e notte perenne con tasto giorno/notte disattivato restano com'erano.

## [4.141.0] – 2026-12-19

### Aggiunto
- **Nuova ambientazione «🍄 Underdark»** (richiesta di Samuele): grotte enormi, stalattiti e funghi luminosi bioluminescenti viola/teal/ciano — la scena è un **SVG disegnato nel codice** (volta della grotta, pavimento, tre gruppi di funghi con aloni luminosi) sopra i gradienti viola/teal del preset, palette viola notte con pannelli scuri leggibili, audio sotterraneo del Dungeon e **spore luminose fluttuanti** come particelle, più dense delle altre ambientazioni. **Niente ciclo del sole**: entrando nell'Underdark la modalità giorno/notte precedente viene salvata, il tema si forza su **notte** e il tasto giorno/notte (testata e menu mobile) si **disattiva** — grigio, non cliccabile, col tooltip «Nell'Underdark non c'è ciclo del sole»; uscendo dall'ambientazione il tasto si riattiva e la modalità salvata torna com'era.

### Corretto
- **Esito del tiro in overlay, la scheda non si sposta più** (segnalazione di Samuele con foto: il banner, come riga nel flusso della barra superiore, quando si apriva spingeva giù tutto lo schermo e le abilità cambiavano altezza, così il click per tirare andava a vuoto o chiudeva il banner): il banner resta figlio della barra superiore e in orizzontale sotto il logo (layout v4.140.13), ma ora è **posizionato in assoluto appena sotto la barra, sopra il contenuto** — appare come se si appoggiasse sopra, e nessun elemento della scheda si muove quando compare o scompare. È anche **un poco più corto**: rientrato di 10px ai lati e più compatto in altezza (padding ridotto, totale da 26 a 22px, nella scala tipografica chiusa). Sfondo, bordo e ombra sono quelli della barra, da pannello sospeso. Con la barra a scomparsa la barra continua a scendere da sola quando c'è un esito. Test e2e `barra-scomparsa` aggiornati: overlay sotto la barra, scheda ferma al pixel, niente X, chiusura al click.
- **Competenze sempre chiuse all'apertura** (richiesta di Samuele): la sezione Competenze/Addestramento sotto l'immagine del personaggio (armature, categorie di armi, armi, strumenti, lingue) parte **sempre chiusa** quando la scheda si apre o si cambia personaggio — lo stato aperto non viene più ricordato (prima, regola v4.106.0, si forzava aperta). Le Risorse di classe restano sempre aperte. Test e2e aggiornato.

### Cambiato
- **Più particelle in tutte le ambientazioni** (richiesta di Samuele): ogni effetto (braci, polvere, lucciole, spore, bolle, neve, sabbia, pioggia, moti arcani) ha 4 punti in più per piastrella e la piastrella è più piccola (220px invece di 300px): la densità visiva è più che doppia, con lo stesso singolo livello CSS animato (solo background-position/opacity, nessun costo in più) e lo stesso rispetto di `prefers-reduced-motion` e delle animazioni statiche.

## [4.140.14] – 2026-12-18

### Aggiunto
- **Tiri con i gesti su tutta la scheda** (idea di Samuele): su ogni elemento tirabile — tiri salvezza, prove di caratteristica e abilità, iniziativa, dadi vita, tiri per colpire con armi e incantesimi, TS concentrazione, prove e attacchi degli alleati, TS contro morte — valgono tre mosse: **click singolo = tiro normale**, **doppio click = tiro con vantaggio** (un solo tiro: entrambi i dadi compaiono nel banner, come già succedeva coi dettagli vantaggio/svantaggio), **pressione lunga (almeno ~450 ms) = tiro con svantaggio** al rilascio (se il dito si muove per scrollare il gesto si annulla, e al rilascio non parte anche un tiro normale). Il gesto sostituisce per quel tiro la modalità manuale del selettore; le fonti automatiche (Sfinimento, condizioni, Vantaggio da Incantatore da Guerra, tratti) si combinano come sempre secondo la regola 5e: vantaggio + svantaggio si annullano. Il cerchietto di competenza continua a ciclare ○/●/★/✦ **senza** tirare, e i badge-fonte di vantaggio/svantaggio restano scorciatoie esplicite a sé.

### Corretto
- **TS contro morte ridisegnati** (richiesta di Samuele): **Fallimenti a sinistra** nella zona rossa, **Successi a destra** nella zona verde, etichette sopra le tre caselle. Tolti la **✘ dalla scritta «Fallimenti»** (resta solo dentro le caselle segnate) e il **tasto Reset**: le caselle si accendono e spengono cliccandole, e i conteggi si azzerano da soli quando il PG torna in piedi o si riposa, come già avveniva. Il pulsante **Tira** ora sta in mezzo ai due gruppi (compare a 0 PF) e accetta gli stessi gesti: doppio click = vantaggio, pressione lunga = svantaggio.

## [4.140.13] – 2026-12-18

### Corretto
- **Esito del tiro sotto il logo, in orizzontale** (segnalazione di Samuele con screenshot cerchiato: nella v4.140.12 l'esito usciva impilato e CENTRATO in mezzo alla barra superiore, stretto sotto la fila di icone — non era il layout chiesto): il banner del tiro dentro la barra unica è ora una striscia orizzontale allineata a sinistra, sotto il logo «Tavolo dei Dadi», che sfrutta la larghezza della barra — dado, etichetta (es. «TIRO SALVEZZA: FORZA») ed esito («4 +4 = 8») stanno sulla stessa riga; dettaglio dei dadi, badge critico/fumble ed eventuale pulsante dei danni seguono in linea. `styles.rollBar` passa da colonna centrata a riga con allineamento a sinistra e il contenuto del banner non è più impilato in una colonna centrale. Invariati: contenuto degli esiti, chiusura al click sul banner o fuori, e il comportamento della v4.140.12 (con un esito presente la barra a scomparsa scende da sola e resta aperta). Test e2e `barra-scomparsa` esteso con le asserzioni geometriche del nuovo layout (stessa riga, partenza dal bordo sinistro).

## [4.140.12] – 2026-12-18

### Corretto
- **La sezione incantesimi si chiama «MAGIA»** (ordine di Samuele, con foto della scheda in tema Hellfire): la testata sopra i riquadri di lancio (MODIFICATORE / CD INCANTESIMI) torna al nome originale della sezione — nuova chiave i18n `sez.magia` (IT «Magia», EN «Magic») — ed è ora bianca e grande come gli altri titoli di sezione: 20px Pirata One, colore `var(--c-ink)`, spaziatura 0.6, senza alone dorato (regole mirate su `.sezione-magia .sezione-titolo-testo`, hover compresi). «INCANTESIMI» resta il titolo del gruppo degli incantesimi con livello più sotto e «TRUCCHETTI» non cambia; le altre sezioni tengono la testata piccola e dorata.
- **Esito dei tiri di nuovo visibile con la barra a scomparsa** (segnalazione di Samuele in prova dal vivo: «non si cala la barra che fa leggere il risultato»): dalla v4.140.5 il banner del tiro vive DENTRO la barra superiore, ma con la barra a scomparsa attiva la barra chiusa lo nascondeva del tutto — traslata in alto di quasi tutta la sua altezza e figli a opacità 0 — così il tiro partiva e il risultato non si leggeva. Ora, finché un esito è presente, la barra scende da sola e resta aperta (regole `:has(.barra-tiro)` speculari a quelle di hover/focus): il risultato si legge dentro la barra unica, sotto il logo, in orizzontale a piena larghezza; si chiude come prima — click sul banner o fuori — e la barra risale. Test e2e `barra-scomparsa` aggiornato alla nuova attesa (prima il banner doveva restare «stretto sotto la striscia» a barra chiusa: era proprio il comportamento che rendeva l'esito illeggibile).
- **Incantesimi preparati di Vaelion ridistribuiti** (ordine di Samuele): la lista forzata dalla migrazione non aveva nessun incantesimo di 4° livello, ne aveva sei di 6° per un solo slot e includeva Scurovisione, inutile per un elfo dei boschi con scurovisione innata. Nuova lista di 16, distribuzione 3/3/3/3/2/2 sui livelli 1–6: Cura Ferite, Parola Guaritrice, Bacche Benefiche · Passare Senza Tracce, Ristorare Inferiore, Protezione dai Veleni · Luce Diurna, Fondersi nella Pietra, Evoca Animali · Libertà di Movimento, Evoca Creature Boschive, Metamorfosi · Cura Ferite di Massa, Reincarnazione · Guarigione, Scopri il Percorso. Nomi verificati uno per uno nel catalogo `INCANTESIMI_DB` (Metamorfosi, Evoca Creature Boschive e Reincarnazione sono i nomi ufficiali italiani, non i calchi «Polimorfismo» / «Evoca Creature dei Boschi» / «Rianimazione»): nessuna sostituzione. Scurovisione esce dai preparati e resta in catalogo; i bonus Araldi non si toccano. Nuovo test unitario su lista e distribuzione.

## [4.140.11] – 2026-12-18

### Corretto
- **Randello Incantato disattivato del tutto per Vaelion** (decisione di Samuele, ribadita il 2026-12-18): la correzione della v4.140.5 toglieva solo l'attacco incantato dalla scheda, ma il trucchetto restava in lista, preparato e lanciabile (e l'auto-idratazione del modello lo rimetteva in lista da preparato se mancava). Ora: `migrazioneRegoleVaelion` rimuove a ogni caricamento sia il trucchetto sia l'attacco incantato dalla scheda di Vaelion; l'auto-idratazione non lo ripristina più; il modello `VAELION_JSON` nasce già senza trucchetto e senza attacco incantato (trucchetti di Vaelion: Frusta di Spine, Guida, Morsa del Gelo). Vaelion non ha né randello né bastone ferrato (non sono nemmeno in inventario): l'incantesimo resta nel catalogo generale per gli altri personaggi, e gli attacchi con le armi normali non sono toccati.
- **Contatore trucchietti di nuovo leggibile**: con Vaelion a 3/4 il contatore «Conosciuti» è tornato in stato «mancante», la cui pulsazione scendeva a opacità 0,4 rendendo il testo rosso illeggibile a tratti (sotto il contrasto minimo nei temi scuri): il fondo della pulsazione è ora 0,85. Test e2e aggiornati alla nuova realtà di Vaelion; le meccaniche generiche di Randello Incantato si provano su un druido di prova seminato nel salvataggio.

## [4.140.10] – 2026-12-18

### Corretto
- **Nomi degli incantesimi allineati alle traduzioni ufficiali italiane 2014 (Giochi Uniti)** — audit completo del catalogo (333 voci controllate, incluse liste di classe, Lista ampliata Araldi, catalogo reazioni e spiegazioni): 79 nomi inventati o tradotti male corretti con il nome ufficiale del Manuale del Giocatore, della Guida di Xanathar, del Calderone di Tasha o del Tesoro dei Draghi di Fizban secondo la fonte di ciascun incantesimo (es. «Festino degli Eroi» → «Banchetto degli Eroi», «Scopri la Via» → «Scopri il Percorso», «Parola di Guarigione» → «Parola Guaritrice», «Bacche Nutrienti» → «Bacche Benefiche», «Metallo Rovente» → «Riscaldare il Metallo», «Rappresaglia Infernale» → «Intimorire Infernale», «Rivitalizzare» → «Rinascita»); rimossi 6 doppioni che duplicavano lo stesso incantesimo con un secondo nome sbagliato (es. «Comprendere Linguaggi», doppione di «Comprensione dei Linguaggi») e fuso un doppione preesistente di «Portale». I vecchi nomi restano riconosciuti in ricerca e nei salvataggi esistenti tramite la mappa degli alias. Solo i nomi: descrizioni, effetti, livelli, scuole e meccaniche invariati. Unica eccezione documentata: «Evocare Elementale» (Conjure Elemental) resta com'è perché il nome ufficiale «Evoca Elementale» è già l'incantesimo omonimo di Tasha (Summon Elemental) — i due nomi ufficiali coincidono e il catalogo è indicizzato per nome. Nota: «Evoca Folletto» di Conjure Fey (Manuale del Giocatore, 6°) non è in catalogo — presente solo l'omonimo di Tasha (Summon Fey, 3°); segnalato, non aggiunto in questo giro.
- **Vaelion equipaggiato per l'Underdark (lista di Samuele)**: forzatura permanente in `migrazioneRegoleVaelion` — a ogni caricamento i preparati non-bonus di Vaelion sono esattamente i 16 scelti (limite 16 al livello 11): Cura Ferite, Parola Guaritrice, Bacche Benefiche, Passare Senza Tracce, Ristorare Inferiore, Protezione dai Veleni, Scurovisione, Luce Diurna, Fondersi nella Pietra, Cura Ferite di Massa, Scopri il Percorso, Guarigione, Banchetto degli Eroi, Investitura della Pietra, Muro di Spine, Camminare nel Vento. Restano sempre Scopri il Percorso (scelta di 6° di Samuele) e tutto il nucleo guarigione; gli incantesimi bonus degli Araldi non contano nel limite e non vengono toccati, come trucchetti e ogni altro dato della scheda (PF, PE, livello, Debito, Segreti, slot).

## [4.140.9] – 2026-12-18

### Corretto
- **Barra del nome in tinta coi pulsanti del riposo (scelta di Samuele)**: lo sfondo della targa stemma (`.hellfire-stemma`) non è più la pergamena fissa `#f3e7c6` ma `var(--c-panel-light)` — esattamente il colore interno dei pulsanti «Breve» e «Lungo» del riquadro Riposo (`styles.buttonMini`, il cui fondo è `C.panelLight` = `var(--c-panel-light)` in tema.js; nel tema Hellfire Club vale `#e9d5a9`), così barra e pulsanti coincidono per costruzione in ogni tema e ambientazione. Bordo invariato (accento di classe `var(--hf-acc)`), medaglione invariato, variante frosted di Hellfire Notte invariata. Nei temi scuri, dove il panel-light è scuro, i testi della barra (nome ed edizione) passano a `var(--c-ink)` — la seppia da pergamena non si leggerebbe — come già faceva Hellfire Notte con la sua crema.
- **Sistema tipografico definitivo («una volta per sempre»)**: audit completo di famiglie e grandezze in tutta l'app (Scheda, Combattimento, Magia, Poteri, tracker, banner tiri, tooltip, modali, schermata di caricamento) e chiusura del sistema. Famiglie: restano SOLO Pirata One (soli titoli) e IM Fell English (tutto il resto). Rimossi: IM Fell English SC, terza famiglia — il maiuscoletto di specie nello stemma ed etichette Hellfire ora è `font-variant: small-caps` su IM Fell English, e il file `im-fell-english-sc.woff2` è eliminato; i fallback Georgia/Times New Roman da variabili `--font-*`, dai `var()` con fallback, dagli shorthand `font:` e dai setter runtime in App.jsx; lo stack di sistema (-apple-system/Segoe UI/Roboto/sans-serif) nelle targhette SVG di ritratti.js (nome in Pirata One, sottotitolo in IM Fell English); Georgia nelle iniziali SVG generate e nella bussola; Georgia nella schermata di caricamento e nel noscript di index.html, che ora dichiara gli stessi due @font-face dell'app. Grandezze: scala chiusa di 12 misure — 10, 11, 12, 13, 14, 16, 18, 20, 22, 26, 30, 54 (54 solo per glifi decorativi di sfondo e simboli grandi) — dichiarata anche come variabili `--fs-*` in `:root` di stili.js; agganciate alla scala tutte le misure una tantum (9→10, 11,5→11, 12,5→12, 13,5→13, 14,5→14, 15→16, 17→18, 19→20, 24→26, 28→26, 44/52/66→54, il clamp() dei campi anagrafica→11 fisso, l'11pt della stampa→14px). Elementi equivalenti condividono ora la stessa misura ovunque.
- **Controllo anti-regressione tipografico**: nuovo `test/tipografia.test.mjs`, eseguito da `npm test` e quindi da `npm run verifica`: fallisce se in `src/**` o in `index.html` compare una famiglia diversa dalle due consentite (in font-family, fontFamily, shorthand `font:`, attributi SVG, @font-face) oppure una grandezza fuori dalla scala chiusa (font-size/fontSize letterali, ternari, shorthand; vietati pt, em/rem e clamp()). Esclusioni deliberate e documentate nel test: le unità viewBox degli attributi SVG delle targhette e il minimo letterale del glifo-moneta proporzionale (IconaMonetaOro). Per allargare la scala si modificano scala e test, mai il singolo componente.


## [4.140.8] – 2026-12-18

### Corretto
- **Bordo rosso della barra dei PF rimosso**: a PF bassi la barra della vita del pannello Punti Ferita non ha più il contorno/alone rosso pulsante («battito cardiaco», classe `.pf-barra-critica`) tutto intorno: il bordo torna quello neutro degli altri pannelli. Il riempimento resta com'era — verde, arancio o rosso a seconda dei PF — e la mini-barra delle card del tracker non aveva nessun alone e non cambia. Rimossi anche keyframes e riferimento nella lista reduced-motion.
- **Cerchietti di competenza ripristinati nelle carte caratteristica**: Samuele ha cambiato idea rispetto alla rimozione della v4.140.5 — il pallino ○/● torna a sinistra di ogni riga abilità e di ogni riga tiro salvezza nelle sei carte, cliccabile per ciclare la competenza esattamente come prima (vuoto → competenza ● → classe/razza ★ → Maestria ✦; per i tiri salvezza click = imposta/togli), con i tooltip di nuovo sul «pallino». Cambia solo il controllo visuale: gli stati di competenza NON cambiano — per Vaelion restano competenti solo Arcana, Medicina, Natura, Percezione e Religione (forzatura v4.140.7), tiri salvezza e badge «Vant.» invariati; la colonna dei bonus resta allineata al modificatore in testata (pallino 16px + gap).
- **Tiri delle abilità di nuovo al click**: da v4.140.5 il bonus della riga era diventato il toggle della competenza e il nome apriva la guida, così il tiro cliccando l'abilità era sparito. Ora, nelle righe abilità e tiri salvezza delle carte caratteristica: click sul nome o sul bonus = tiro (esito nel banner fuso in barra, come gli altri tiri); click sul cerchietto = solo cambio di competenza, senza tirare; il resto della riga resta tirabile con tieni-premuto/doppio click come prima. Il nome dell'abilità non apre più la guida (modale `AbilitaGuidaModal` senza più ingresso dalla riga).
- **Font e grandezze uniformati nella scheda**: nelle righe di Combattimento/Azioni il nome non ha più il 13px dedicato ed eredita la stessa grandezza dei nomi degli incantesimi, e la riga di dettaglio in linea («Azione · 9m · Attacco 9 · …») passa da 12px a 11px come le chip degli incantesimi (chip e badge di tiro erano già i componenti condivisi, 11px IM Fell). I valori dei pannelli vitali — compresi Modificatore, CD e Attacco incantesimi del pannello INCANTESIMI — passano da 27px a 22px in IM Fell (`vitalValue`), come punteggi e modificatori delle caratteristiche. I titoli di sottosezione (COMBATTIMENTO, AZIONI BONUS, REAZIONI e i livelli degli incantesimi) usano ora un unico stile condiviso `titoloSottosezione` (20px Pirata One), stessa definizione per tutti. Con il tema Hellfire i titoli di sezione (`.sezione-titolo-testo`) non vengono più forzati in IM Fell English SC: restano Pirata One come gli altri titoli; le etichette piccole funzionali restano in maiuscoletto SC.

## [4.140.7] – 2026-12-18

### Corretto
- **Competenze abilità di Vaelion riallineate (decisione di Samuele, 2026-12-18)**: competenti SOLO Arcano, Medicina, Natura, Percezione e Religione (valore 1). Tutte le altre abilità tornano a 0: Intuizione da +9 a +5 (solo modificatore di Saggezza) e Addestrare Animali perde competenza e stella di classe/razza (da 2 a 0: +9 → +5, niente ★). Natura sale da +0 a +4 e Percezione da +5 a +9. La correzione è una forzatura in `migrazioneRegoleVaelion` — lo stesso meccanismo delle altre correzioni permanenti di Vaelion — quindi si applica alla scheda salvata a ogni caricamento e resta dopo ricariche e sincronizzazioni; il modello `VAELION_JSON` nasce già allineato. Rimossa anche la vecchia promozione automatica a stella (1 → 2) di Addestrare Animali, Natura e Percezione in `autoIdratazionePersonaggioPredefinito`, che contraddiceva la decisione. I tiri salvezza non sono abilità e non vengono toccati; i badge di vantaggio (Voce nell'Ombra su Intuizione, Affabilità su Inganno/Intimidire/Persuasione) sono vantaggi, non competenze, e restano.
- **Scritta della classe rimossa dalla barra superiore**: l'etichetta con il nome della classe (es. «DRUIDO») accanto al medaglione non viene più renderizzata a nessuna larghezza — la regola introdotta in v4.140.6 per i soli schermi sotto i 700px diventa il comportamento unico, desktop incluso. Nella barra restano medaglione con l'emblema di classe, nome del personaggio esattamente al centro, freccia del selettore e badge edizione «5.0»; la classe resta visibile nei campi della scheda subito sotto («CLASSE: Druido 10»). Rimossi gli stili `.hellfire-stemma-classe` ormai senza effetto e la media query mobile che nascondeva l'etichetta.

## [4.140.6] – 2026-12-18

### Corretto
- **Barra selettore su mobile**: con la griglia centrata della v4.140.5, sotto i 700px la scritta della classe (accanto al medaglione) invadeva il nome del personaggio. Ora sotto i 700px la classe scritta nella barra si nasconde — restano l'emblema di classe nel medaglione e la classe nei campi della scheda subito sotto — e il nome resta esattamente al centro della barra, senza sovrapposizioni. Desktop invariato.

## [4.140.5] – 2026-12-17

### Corretto
- **Riquadro esito tiro tutt'uno con la barra superiore**: il banner del tiro (`.barra-tiro`) era un elemento separato e fratello della barra, con sfondo, bordo, ombra e margine negativo propri — effetto «cartellino appeso» sotto la barra. Ora il banner è la seconda riga DENTRO la `<section>` della barra superiore (contenitore in colonna): unico sfondo, unico bordo esterno, unica ombra, quelli della barra. `styles.rollBar` e la CSS `.barra-tiro` non hanno più position sticky, sfondo, bordo, ombra, backdrop-filter né margini negativi: solo contenuto centrato e una leggera animazione di comparsa (`tiro-in-barra`). Tolte anche le varianti `.barra-tiro` della barra a scomparsa e mobile (il banner segue la barra da solo); stampa e reduced-motion invariati. Vale per tutti gli esiti mostrati lì (tiro libero, d20, danni, formule).
- **Contatore incantesimi preparati: i bonus del manuale non contano (25 → 15)**: il tetto automatico era già giusto (Druido 2014: mod. Saggezza + livello = 15), ma il massimo salvato nella scheda di Vaelion era 25 perché i 10 incantesimi della «Lista ampliata Araldi» («Araldi del Segreto» Player 1.3) avevano perso il flag `bonus` nel percorso di import/ricostruzione e venivano contati come normali. Ora: nuovo helper unico `eIncantesimoBonusManuale(s)` in `src/data/incantesimiAraldi.js` (vero per flag `bonus`, id `araldi-…`, nota che cita gli Araldi o nome nella lista ampliata), usato in tutti i conteggi di `App.jsx` (preparati, conosciuti, bonus, trucchetti, eccessi); normalizzazione al caricamento che ripara il flag (bonus torna `bonus: true, preparato: true`); sblocco del pin: se il massimo salvato supera l'automatico ma i soli incantesimi non bonus ci stanno dentro, `maxIncantesimi` torna a 0 (automatico) sia nel roster sia nella ricostruzione; la mappatura di import preserva `bonus`. Per Vaelion il contatore torna 15/15 e i 15 del preset «Sempre pronti» restano tutti preparati.
- **Riquadri colorati delle righe incantesimo ripristinati**: in v4.138.0 i chip colorati di dettaglio (tempo, gittata, area, concentrazione, rituale, danno, nota) erano stati sostituiti da una riga di testo semplice (`.spell-riassunto`). Ripristinati com'erano, dal codice pre-4.138: helper `chipIncantesimo` (sfondo e bordo nel colore della categoria) e riga `.spell-chips` nella riga dell'incantesimo, su desktop e mobile, tema giorno e notte. I badge accanto al nome (attacco, CD, danno) erano rimasti e restano invariati.
- **Randello Incantato non più attivo per Vaelion**: la migrazione di auto-idratazione di Vaelion reimponeva a ogni caricamento l'intera lista attacchi del modello se mancava l'attacco «Randello Incantato», così l'attacco incantato (+9 con SAG) tornava sempre attivo anche senza randello/bastone in inventario. Ora la migrazione rimuove dalla scheda salvata gli attacchi Randello Incantato/Shillelagh e non li ripristina più: lo stato spento è quello persistito. Il trucco resta conosciuto nella lista; il modello di esempio (`VAELION_JSON`) resta intatto per le schede nuove.

### Cambiato
- **Titoli di sezione uniformati a 20px**: audit delle intestazioni grandi in Pirata One — TRUCCHETTI e INCANTESIMI (vista Magia) erano a 20px (ingranditi in v4.140.1), mentre COMBATTIMENTO, AZIONI BONUS e REAZIONI (vista Azioni) erano rimasti a 12px. Ora tutti e cinque sono a 20px, stesso font, colore e spaziatura. (Le intestazioni dei pannelli richiudibili sono un unico componente condiviso, già uniformi tra loro.)
- **Etichetta «BONUS COMPETENZA»**: la card del bonus di competenza nella scheda si chiama ora «BONUS COMPETENZA» (via solo il «DI»): chiave i18n `vital.competenza`, usata nella scheda desktop e mobile. Valore (+4) e funzionamento invariati.
- **Cerchietti di competenza rimossi dalle carte caratteristica**: nelle righe abilità e tiri salvezza delle sei carte (FORZA, DESTREZZA, COSTITUZIONE, INTELLIGENZA, SAGGEZZA, CARISMA) il pallino di competenza (○/●) non viene più disegnato; al suo posto resta lo spazio di 16px, così bonus e nome partono più a destra e la colonna dei bonus resta allineata al modificatore in testata, in modo uniforme in tutte le carte. Il dato di competenza resta nella scheda; per abilità e tiri salvezza la competenza ora si imposta/toglie cliccando sul bonus della riga (il ciclo completo niente → competenza → classe/razza → Maestria resta quello di prima). Restano invariati: la stella di expertise/classe-razza (★/✦, ancora disegnata e cliccabile), i badge «Vant.»/«Vant. su uso», colori e icone.
- **Nome del personaggio esattamente al centro della barra selettore**: la barra stemma/selettore (`.hellfire-stemma-selettore`) ora è una griglia `minmax(0,1fr) auto minmax(0,1fr)`: medaglione+classe a sinistra, badge edizione (5.0) a destra, nome nella colonna centrale — il centro del nome è il centro vero della barra, su desktop e mobile, senza spostare medaglione, classe e badge. La linea decorativa fra medaglione e nome in questa barra è rimossa (con la griglia non aveva più una colonna sua).
- **Numeri delle carte caratteristica uniformati a 22px**: nella testata di ogni carta caratteristica (FORZA, DESTREZZA, COSTITUZIONE, INTELLIGENZA, SAGGEZZA, CARISMA) il modificatore grande a sinistra era a 22px mentre il punteggio a destra (`.car-punteggio`, il valore modificabile e l'eventuale «→ punteggio effettivo») era a 14px. Ora anche la destra è a 22px: stessa grandezza per tutti i numeri della carta. Colori e layout invariati.
- **Spaziature della scheda uniformate a 12px**: le distanze tra blocchi non erano coerenti — griglia scheda a 10px, colonna sinistra a 10px, colonne centrale e destra a 12px ma con `justify-content: space-between` (le card si ripartivano lo spazio: distanze diverse tra FORZA→DESTREZZA e COSTITUZIONE→INTELLIGENZA), gruppo vitali a 8px, sezioni che sommavano il loro `margin-bottom` (8px) al gap, e il box Poteri stirato in altezza (`flex: 1`) con la banda vuota dentro. Ora: un solo valore di gap, 12px, in verticale e in orizzontale (`.griglia-scheda`, `.profilo-griglia`, colonne sinistra/centrale/destra, gruppo vitali); niente più `space-between` né stiramenti flex nelle colonne; le sezioni dentro le griglie non aggiungono più il loro margine al gap.

### Aggiunto
- **Effetti particellari in tutte le ambientazioni**: prima solo Hellfire aveva le braci. Ora ogni ambientazione ha le sue particelle, con lo stesso principio leggero (un solo livello CSS, solo background-position/opacity animate): polvere per taverna, mercato, città e sotterranei (la «grotta»), lucciole nella foresta, spore nella palude, bolle in mare, neve su ghiacciaio e montagna, pioggia nella tempesta, braci all'accampamento, sabbia portata dal vento nel deserto, moti arcani nel tempio. La Classica resta pulita e Hellfire conserva le sue braci storiche. Spente con le animazioni statiche e con `prefers-reduced-motion`; gli sfondi in sé non cambiano.

## [4.140.4] – 2026-12-17

### Corretto
- **Cronologia dei tiri che si azzerava**: lo `storico` dei tiri era solo uno stato in memoria (`useState([])`), mai salvato: a ogni ricarica della pagina, riavvio della PWA o aggiornamento dell'app la cronologia ripartiva da zero, e i tiri fatti prima sparivano (restavano solo gli ultimi, es. Turno/Iniziativa/Acrobazia dopo un aggiornamento). I tiri in sé venivano registrati correttamente da tutti i percorsi (dadi rapidi, formula personalizzata, tiri dalla scheda — verificati uno a uno). Ora la cronologia è persistita in `localStorage` (`scheda-interattiva:storico-tiri`, max 60 voci come prima) e si ritrova intatta alla riapertura; «Svuota» la azzera anche dal salvataggio.

### Cambiato
- **Riquadro esito tiro tutt'uno con la barra superiore**: il banner del tiro (`.barra-tiro`) era un box separato sotto la barra, con un vuoto visibile in mezzo (margine della barra 10px coperto solo in parte dal -9px del banner, ombre su entrambi i lati del contatto). Ora il margine negativo (-11px) copre il margine della barra e si infila 1px sotto il suo bordo inferiore (la barra ha z-index più alto): il riquadro nasce da dietro il bordo della barra, con lo stesso sfondo, lo stesso colore di bordo e lo stesso blur; niente bordo superiore né raggio in alto (resta 12px solo sotto) e ombra solo verso il basso. Vale per ogni esito mostrato lì (tiri d20, danni, tiri liberi e formule).

## [4.140.3] – 2026-12-17

### Cambiato
- **Angoli delle sezioni uniformati a 14px**: audit dei `border-radius` — le sezioni (`<Sezione>`) usano `styles.panel`, il cui `borderRadius: 6` inline vinceva sulla regola `.sezione { border-radius: var(--raggio-l) }` (14px), così i pannelli di sezione (Competenze, Risorse di Classe, Poteri e le altre sezioni) restavano quasi squadrati mentre blocchi caratteristiche, riquadri vitali e riquadro PF erano già a 14px (`--raggio-m`). Ora `styles.panel` è a 14: stesso raggio ovunque — scheda, incantesimi, poteri, colonne laterali. Restano diversi solo elementi non-sezione (pulsanti e chip `--raggio-s` 3px, badge tondi 50%, modali 12px, barra superiore del personaggio 12px).

## [4.140.2] – 2026-12-17

### Corretto
- **Vantaggio di Affabilità non più permanente**: `trovaVantaggioAbilita` ricavava i vantaggi dai poteri attivi con un abbinamento libero sul testo, e la descrizione di Affabilità («tiri con vantaggio… contrario alla natura del bersaglio») faceva scattare un badge «Vant.» permanente su Natura e sulle tre abilità di Carisma. Ora: Affabilità dà un vantaggio **condizionato** solo su Inganno, Intimidire e Persuasione — badge «✨ Vant. su uso», nessun vantaggio automatico nel tiro e nessun +5 ai punteggi passivi; si attiva usando il privilegio (1 uso per riposo breve/lungo, recupero con 1 Segreto, +1 Debito a uso, come già tracciato in scheda). Natura non ha più nessun badge da Affabilità.
- **Soglie del Debito rispettate nei badge**: il ramo «poteri attivi» ora usa `potereInEffetto` (attivo + sbloccato + condizione raggiunta) e salta il potere-elenco delle Soglie: Percezione e Indagare non mostrano più il vantaggio di Occhio Risvegliato prima di Debito 15, e il +1 CA resta gated dalla stessa soglia. Voce nell'Ombra (Debito 5) su Intuizione invariata, corretta.

### Cambiato
- **Font: solo Pirata One e IM Fell in tutta l'app.** Rimossi il caricamento e il file di Cinzel (era il font titoli del tema base e la riserva nelle catene Hellfire): `--font-title` è ora Pirata One in ogni tema. `--font-mono` e gli usi `monospace` (codici, modale cloud) passano a IM Fell English; aggiunta `--font-body` IM Fell English anche fuori da Hellfire. Restano come famiglie caricate solo Pirata One e IM Fell English (regular, corsivo e variante SC per il maiuscoletto); Georgia/serif restano solo come riserva di sistema nelle catene e nelle schermate di errore/caricamento.

## [4.140.1] – 2026-12-17

### Cambiato
- **Medaglione personaggio in Hellfire Notte**: la targa stemma in alto (nome del PG, classe, edizione) passa dalla pergamena chiara (#f3e7c6) al vetro scuro smerigliato dei pannelli Notte — fondo `color-mix(in srgb, var(--c-panel) 60%, transparent)` con bagliore brace e `backdrop-filter: blur(16px) saturate(1.2)`. Bordo invariato; nome ed edizione in crema #f6ead0, nome classe schiarito verso il crema, medaglione circolare su vetro scuro con icona di classe schiarita. In Hellfire Giorno la targa resta pergamena, coerente coi pannelli chiari.
- **Titoli di sezione Magia ingranditi**: «Trucchetti» e «Incantesimi» da fontSize 12 a 20 (×1,67), stesso font titoli (Pirata One in Hellfire) e stesso colore; invariate le intestazioni di livello.

### Corretto
- **Nomi incantesimi ufficiali italiani 2014**: controllo completo del catalogo contro i nomi ufficiali dell'edizione 2014 (Manuale del Giocatore, Guida Omnicomprensiva di Xanathar, Calderone Omnicomprensivo di Tasha). «Chiamare il Fulmine» diventa «Invocare il Fulmine»; corretti tra gli altri Dardo di Fuoco, Fiotto Acido, Dardo di Caos, Miscela Caustica di Tasha, Scudiscio Mentale di Tasha, le sei Punizioni del paladino (Incandescente, Tonante, Collerica, Marchiante, Accecante, Demoralizzante), Corona di Stelle, Lama d'Ombra, Parola Radiosa, Rombo di Tuono, Lenza Elettrizzante, Lama Roboante, Lama Verdefiamma, Scheggia della Mente, Turbine di Spade, Evoca Folletto, Evoca Non Morto, Evoca Bestia d'Ombra, Evoca Immondo, Lama del Disastro, Frecce Infuocate, Regressione Mentale, Parola del Potere Stordire, Modellare Acqua, Controllare Fiamme. I vecchi nomi restano riconosciuti come alias: schede e preset salvati continuano a funzionare, e il preset «Sempre pronti» di Vaelion usa il nome corretto.

## [4.140.0] – 2026-12-17

### Cambiato
- **Pannelli Hellfire in vetro smerigliato**: basta effetto latte. Sui preset Hellfire i pannelli ora sono vetro come su macOS/iOS — sfocatura forte (16px) e saturazione 1.2, così lo sfondo si vede attraverso e li colora: di giorno pergamena traslucida al 65% con un velo luminoso da vetro, di notte vetro scuro (marrone-nero al 60%) con bordo sottile chiaro. Contrasto del testo principale verificato sul caso peggiore reale dello sfondo: ≥ 7:1 in entrambe le varianti (≥ 12:1 di notte).
- **Riquadri vitali Hellfire Notte**: Punti Ferita, Classe Armatura, Riposo e blocchi caratteristica non mostrano più il gradiente pergamena chiaro in modalità notte (restava visibile per un conflitto di cascata CSS): ora sono vetro scuro come i pannelli.

## [4.139.1] – 2026-12-17

### Corretto
- Preset «Sempre pronti»: applicato a Vaelion anche al primissimo avvio dell'app (roster predefinito senza salvataggi locali), non solo sui roster caricati da disco o da sync.
- Test end-to-end allineati al nuovo stato di Vaelion (preset presente dall'avvio, preparati sostituiti).

## [4.139.0] – 2026-12-17

### Aggiunto
- **Catalogo oggetti magici SRD 2014 completo**: ~190 nuovi oggetti magici riconosciuti per nome (italiano e inglese) con effetto, sintonia e peso — armi specifiche, armature e scudi magici, anelli, bacchette, bastoni, verghe, collane, libri, pozioni, oli e oggetti meravigliosi; per gli oggetti a cariche anche gli utilizzi (bacchette, bastoni, Anello dell'Ariete, Cubo di Forza…).
- **Preset «Sempre pronti» su Vaelion**: i 15 incantesimi base scelti (Evocare Animali, Evocare Creature Boschive, Evocare Elementale, Metamorfosi, Dissolvi Magie, Crescita Vegetale, Chiamare il Fulmine, Libertà di Movimento, Cura Ferite di Massa, Parola di Guarigione, Ristorare Inferiore, Passare Senza Tracce, Metallo Rovente, Crescita di Spine, Intralciare) sono salvati come preset nella scheda e applicati ai preparati, una sola volta, tramite la sincronizzazione.

### Cambiato
- **Barra selettore personaggio**: la barra in testa alla scheda ora contiene medaglione con stemma e nome della classe, il nome del PG (che resta il selettore del personaggio, doppio clic per rinominare) e l'edizione (5.0/5.5). Eliminata la riga nome separata sotto la barra.
- **Hellfire Club è un'unica ambientazione**: la variante chiara o scura segue l'impostazione globale giorno/notte/automatico, come le altre ambientazioni; il vecchio preset «Hellfire Club Notte» confluisce in «Hellfire Club» (i valori salvati vengono ricondotti automaticamente).
- **Pannelli più trasparenti** sugli sfondi a immagine: 72% per i pannelli chiari, 69% per i pannelli scuri (prima 78% ovunque); contrasto del testo ricalcolato sul caso peggiore (≥ ~7:1 per il testo principale).
- **Tema sincronizzato tra dispositivi**: ambientazione e tema viaggiano con la sincronizzazione della scheda (ultima modifica vince); i valori «Hellfire Club Notte» ricevuti da versioni precedenti vengono ricondotti a «Hellfire Club».


Formato ispirato a [Keep a Changelog](https://keepachangelog.com/it/1.1.0/).

## [4.138.0] – 2026-12-17

### Aggiunto
- **Tema «😈 Hellfire Club Notte»**: variante notturna del tema Hellfire — sfondo cameretta in versione notte, pannelli scuri con testo pergamena, stessi caratteri e stemmi. Lo **stemma della classe** ora compare in **tutti i temi** (solo stemma e nome della classe, senza la specie).
- **Sfondo Hellfire animato**: braci che salgono lentamente sullo sfondo (Hellfire e Hellfire Notte), con lo stesso sistema di animazione degli altri sfondi e rispetto di «animazioni statiche» e `prefers-reduced-motion`.

### Cambiato
- **Righe compatte**: incantesimi e Azioni mostrano i dati chiave in una sola riga di testo sotto il nome (es. «Azione · 9 m · Attacco +9 · 2d6 perforanti»); i dettagli completi restano nella vista espansa.
- **Pannelli semi-trasparenti** sopra gli sfondi fotografici (contrasto del testo verificato ≥ 4,5:1 anche nel caso peggiore) e **angoli dei pannelli uniformati** a quelli del riquadro del ritratto.
- **Etichette di sezione in IM Fell English SC** nei temi Hellfire e Hellfire Notte; Pirata One resta riservato ai titoli grandi.
- **Tema Hellfire**: nuova emoji 😈 nel selettore Ambientazione.
- **Tracker di combattimento**: nota sul movimento sotto la griglia dei segnalini e modifica rapida dei PF dalla lista dei combattenti.

### Corretto
- **Pallino di sincronizzazione**: verde solo a sincronizzazione completa (ambra mentre sincronizza o con modifiche in attesa, rosso su conflitto o cloud non configurato); icone dei pulsanti Sistema, Schede e Sessione centrate nel pulsante.
- **Indicatore di versione** in basso a destra sempre leggibile anche con i temi Hellfire (testo pergamena su velo scuro).
- **Aspetto e Storia**: rimossa la ripetizione decorativa del background (il chip duplicato accanto all'etichetta).
- **Riquadri delle monete**: niente più sfondo scuro del tema dentro i pannelli chiari — valori sempre leggibili con Hellfire.

## [4.137.0] – 2026-12-16

### Aggiunto
- **Tema «Hellfire Club» (fase 1: scheda principale)**: nuova voce nel selettore Ambientazione che applica un tema completo, ispirato al D&D vintage anni '70/'80 (scatola rossa EG/TSR, scatole Companion blu-verdi) e all'Hellfire Club di Stranger Things — solo stile: nessun logo o disegno ufficiale. Sfondo originale «cameretta anni '80» con poster dei draghi rosso e verde (variante serale per il tema scuro), pannelli color pergamena con inchiostro seppia, accenti rosso fuoco/arancio bruciato, caratteri liberi auto-ospitati (Pirata One per i titoli, IM Fell English per il testo; licenze SIL OFL in `public/fonts/FONT-HELLFIRE-OFL.txt`, nessuna chiamata a servizi esterni). Nell'intestazione della scheda compaiono lo stemma della classe nel suo colore dedicato (mappa per tutte le classi) e il richiamo alla specie. Le altre schermate ereditano sfondo e palette; l'estensione grafica completa è prevista in una fase successiva.

## [4.136.10] – 2026-12-16

### Corretto
- **Catalogo incantesimi**: «Storia Leggendaria» (Conoscenza delle leggende) mostrava la descrizione di «Capanna di Leomund»: ora ha la sua descrizione corretta ed è segnata come rituale. Corrette anche le descrizioni di «Folata» (mostrava quella di Folata di Vento) e di «Evoca Elementale» (mostrava quella di Evocare Elementale).

## [4.136.9] – 2026-12-16

### Cambiato
- **Manuale di campagna «Araldi del Segreto» aggiornato alla Player 1.3** (etichetta aggiornata in Manuali e fonti): le regole generali sono ora riassunte nel potere «Segreti e Debito» (CD dei Segreti e Attacco con i Segreti basati sul Carisma, prove contrapposte con parità al bersaglio, Segno del Patto, poteri che non sono incantesimi); **Inquisire** e **Trasferimento Empatico** usano la prova di Carisma contrapposta (se l'Araldo perde Inquisire è lui a subire 1d6 danni psichici ogni 2 livelli; per Trasferimento Empatico doppio tetto: i PF che mancano e mai più della metà dei PF massimi); **Affabilità** fa guadagnare 1 Debito a ogni uso e si ricarica con riposo breve o lungo; **Braccare!** precisa resistenze, immunità e vulnerabilità ai danni; lista ampliata con i livelli del personaggio di sblocco (1°/3°/5°/7°/9°) e «Conoscenza delle leggende» al 5° cerchio; evocazione di Myrdhal per 1d6 round e senza guadagnare Debito. Scheda di **Myrdhal** corretta: Lama del Vuoto +12 (era +13), incantesimi innati 3/giorno in totale fra i tre (erano 3/giorno ciascuno) e Dito della Morte al posto di «fatale», immunità alla condizione accecato fra le immunità alle condizioni. I poteri già presenti sulle schede si aggiornano da soli ai nuovi testi.

## [4.136.8] – 2026-12-16

### Aggiunto
- **Privacy e servizi terzi**: nuova sezione nelle Note legali in app e nel README — dichiarati i servizi esterni usati dalle funzioni opzionali (generazione QR via api.qrserver.com, avatar via api.dicebear.com, import schede da PDF/immagini tramite Cloudflare Worker con Google Gemini o Anthropic, sincronizzazione stanze via Worker) e l'assenza di cookie di tracciamento o strumenti di analisi.

## [4.136.7] – 2026-12-16

### Corretto
- **Pubblicazione bloccata dai controlli automatici**: la suite end-to-end completa (151 test) superava il limite di 12 minuti (143 test passati, nessuno fallito, 8 non eseguiti per timeout) e il Deploy veniva saltato; in CI la suite ora gira con 4 worker in parallelo e un limite di 13 minuti. Con questa versione vanno online anche le correzioni 4.136.5 (numerino Punti Ferita non tagliato) e 4.136.6 (scritte «− Danno» e «+ Cura» leggibili nel tema chiaro).

## [4.136.6] – 2026-12-16

### Corretto
- **Pulsanti «− Danno» e «+ Cura» (Punti Ferita)**: nel tema chiaro le etichette erano chiare su fondo chiaro e quasi illeggibili; aggiunte le varianti a contrasto per il tema chiaro (testo rosso/verde scuro su tinta più marcata), come già esistevano per le pillole rapide.

## [4.136.5] – 2026-12-16

### Corretto
- **Numerino flottante Punti Ferita (+Cura / -Danno)**: rimosso il taglio del bordo superiore nella scheda Punti Ferita (`.riquadro-pf` con `overflow: visible` e `z-index: 100`, lasciando intatto `styles.vitalBox` per gli altri riquadri) e rimosso lo `zIndex: 10` inline su `.floating-combat-number` per allinearlo allo `z-index: 100` del CSS; il valore animato resta interamente visibile sopra gli elementi circostanti per tutta la salita.

## [4.136.4] – 2026-12-16

### Aggiunto
- **Preset degli incantesimi preparati**: nella sezione Incantesimi puoi salvare la selezione attuale degli incantesimi preparati con un nome a scelta, applicare qualsiasi preset con un solo tocco (sostituendo i preparati attuali senza toccare trucchetti e incantesimi bonus) ed eliminarlo. I preset sono salvati nei dati del personaggio (`presetIncantesimi`) e viaggiano automaticamente con la sincronizzazione della scheda.

### Cambiato
- **Banner del risultato del tiro più compatto**: tolto il pulsante «✖» (ora il banner si chiude cliccando direttamente sul banner stesso o facendo un nuovo tiro), larghezza adattata al contenuto invece che a tutta pagina, rimosso il blocco vuoto sotto la riga del risultato e mantenuta visibile la linetta del menu a tendina della barra a scomparsa senza spacchi.

### Corretto
- **Catalogo oggetti: effetti mancanti (SRD 2014)**: completato l'audit del catalogo oggetti (armature, scudi incluso Scudo e Corazza a Piastre in Legnoferro, focus da incantatore come Focus druidico, kit e strumenti come Borsa da Erborista, oggetti magici e consumabili come Antitossina, Pozioni di Resistenza, Pozione di Respirare sott'Acqua e Unguento di Resistenza al Veleno), mostrando la riga «Effetto» con etichette italiane corrette e applicando la sintonia solo agli oggetti che la richiedono.
- **Rilevamento pozioni uniforme**: tutte le pozioni e i consumabili analoghi (comprese Pozioni di Resistenza, Pozione di Respirare sott'Acqua, Antitossina e Unguento di Resistenza al Veleno) ora hanno icona da pozione coerente, azione «Bevi», filtro «Pozioni» e riga «Utilizzi» con ricarica «Consumabile».
- **Pin automatico del massimo incantesimi preparati**: nel caricamento e nell'importazione delle schede delle classi che preparano (Druido, Chierico, Mago, Paladino, Artefice), il conteggio di riferimento ora considera solo gli incantesimi effettivamente preparati (non quelli disattivi in lista) e il calcolo automatico del modificatore considera anche oggetti attivi che impostano la caratteristica da incantatore.

## [4.136.3] – 2026-12-16

### Cambiato
- **Sezione Trucchetti coerente con Incantesimi**: di base la sezione Trucchetti ora mostra sempre e solo i trucchetti conosciuti dal personaggio (che sono sempre pronti). Il catalogo degli altri trucchetti resta nascosto e compare espandendo la sezione con la freccia in testa, mantenendo le azioni «Aggiungi»/«Elimina» invariate e allineando contatore `(Conosciuti: N / Max)` e comando «Riduci/Espandi livelli» al comportamento della sezione Incantesimi.

## [4.136.2] – 2026-12-16

### Corretto
- **Contrasto e leggibilità delle righe incantesimi non preparati**: sostituita la trasparenza (`opacity: 0.58`) sull'intera riga non attiva — che abbatteva il contrasto WCAG AA di nomi, etichetta «Catalogo» e chip in tema chiaro, scuro e su tutte le ambientazioni — con colori attenuati ad alto contrasto garantito (`--c-ink-dim`, sfondo piatto `--c-panel`, bordo tratteggiato, chip neutri e filtro `grayscale(1)`). Aspetto minimale e gerarchia visiva invariati: le righe non preparate restano in grigio e il contatore «Preparati» resta l'unico indicatore rosso pulsante.

## [4.136.1] – 2026-12-16

### Corretto
- **Etichette italiane nel menu «Effetto» degli oggetti magici**: uniformate tutte le voci del selettore nell'inventario a un italiano completo, coerente con la terminologia D&D 5e (2014) e senza abbreviazioni («Bonus +1/+2/+3 alla Classe Armatura», «Bonus +1 alla Classe Armatura e ai tiri salvezza», «Bonus +1/+2/+3 ai tiri salvezza», «Costituzione/Forza/Intelligenza diventa 19», «Perla del Potere: recupera 1 slot incantesimo fino al 3° livello», «Vantaggio alle prove di Furtività per nascondersi (Percezione di chi ti cerca con svantaggio)»). Solo testo visivo: chiavi interne e logica invariate.

## [4.136.0] – 2026-12-15

### Aggiunto
- **Effetto del Mantello Elfico**: l'oggetto ora applica davvero il suo effetto ufficiale — vantaggio alle prove di Destrezza (Furtività) per nascondersi (il tiro «Nascondersi» usa il vantaggio e le prove di Percezione altrui per individuarlo sono a svantaggio, come da manuale). Nell'inventario la sua riga mostra la voce «Effetto:» come gli altri oggetti magici, e l'effetto vale solo se il mantello è indossato e sintonizzato.
- **Anteprima incantesimi al passaggio del mouse**: passando il cursore sul nome di un incantesimo — tra i preparati o tra i non attivi mostrati nel gruppo del livello — compare una nuvoletta con l'effetto completo (dati essenziali e descrizione integrale), senza aprire la scheda. Sparisce spostando il mouse e non esce mai dallo schermo. Solo desktop: su touch resta il tocco sul nome, come prima.

### Cambiato
- **Preparazione incantesimi dentro il gruppo del livello**: eliminata del tutto la sezione «Da preparare». Espandendo un livello con la sua freccetta si vedono anche tutti gli incantesimi di quel livello non attivi, in ordine alfabetico, e cliccando il logo di uno di essi lo si prepara. Il limite resta il totale unico (livello + Saggezza); al massimo il click non prepara e l'unico segnale resta il contatore rosso pulsante.
- **Barra in alto e tiro in una sezione unica**: quando parte un tiro, la barra superiore e il banner del risultato sono un solo riquadro, senza la linea che li divideva; con la barra a scomparsa attiva, al tiro è la barra stessa che scende e resta giù finché il risultato è visibile. Meccaniche e risultati dei tiri invariati.

## [4.135.0] – 2026-12-15

### Rimosso
- **Banner «Verifica di incantesimi e trucchetti»**: il grande riquadro verde (o rosso) in cima alla sezione Magia non c'è più. L'unico segnale quando manca un incantesimo resta il contatore «Preparati» (e quello dei Trucchetti) che diventa rosso e pulsa.
- **Menu a tendina «Aggiungi… (da scegliere)» sotto i livelli**: eliminato, insieme al testo «seleziona dai suggeriti qui sotto». Le scelte si fanno solo dalla lista «Da preparare» sotto i livelli: righe complete con icona, chip e pulsante «Aggiungi», raggruppate per livello crescente e in ordine alfabetico dentro il livello.

### Cambiato
- **Niente più verde nel flusso di scelta/preparazione**: via la pill «Scelte disponibili» nelle intestazioni di livello e via bordi, sfondi, bagliori e pulsanti verdi sulle righe da scegliere o da preparare: ora sono neutri come il resto della sezione (il verde resta solo dove è colore funzionale storico fuori da questo flusso, es. il pulsante «Ingrandisci»).
- **Scelte da qualsiasi livello**: il numero di incantesimi preparati è un totale unico (livello da druido + modificatore di Saggezza): i posti liberi si riempiono con incantesimi di qualunque livello dalla lista «Da preparare», non più solo dal livello da cui si è tolto un incantesimo.
- **Badge versione**: al tocco copia la versione in silenzio e si illumina appena per un attimo; niente più riquadro verde di «nuova versione» né la scritta «copiato!».

## [4.134.0] – 2026-12-15

### Cambiato
- **Incantesimi: selettore «Aggiungi» per livello, candidati raggruppati per livello, contatore senza riquadro**:
  - Il menu «Aggiungi… (da scegliere)» sotto ogni livello ora elenca solo gli incantesimi di quel livello della classe selezionata (la lista completa del database, non più solo i suggeriti più comuni), in ordine alfabetico: mai più livelli mischiati nella stessa lista.
  - Il blocco «Da preparare» non è più un'unica lista alfabetica con tutti i livelli insieme: i candidati sono raggruppati per livello, con la loro intestazione e l'ordine alfabetico dentro ciascun livello.
  - Il selettore «Aggiungi» non è più evidenziato in verde (il verde resta il colore dell'azione principale): usa lo stile neutro secondario degli altri controlli della sezione, come il blocco «Da preparare».
  - Il contatore «Preparati» (e quello dei Trucchetti) non è più un riquadro verde con «✨ −1»: quando manca un incantesimo è il contatore stesso a diventare rosso e a pulsare leggermente; al massimo torna al colore normale, senza animazione. In eccesso resta rosso, con il «+N» accanto.

## [4.133.0] – 2026-12-15

### Cambiato
- **Incantesimi: i candidati da preparare stanno in un unico blocco alfabetico sotto i livelli**:
  - Prima, sotto il cap di preparazione, gli incantesimi sceglibili comparivano divisi nei gruppi di ogni livello, e nei gruppi ridotti restavano nascosti finché non si espandeva il livello.
  - Ora, appena si libera un posto tra i preparati, sotto tutti i livelli si apre da solo il blocco «Da preparare»: una sola lista con tutti gli incantesimi sceglibili della classe, in ordine alfabetico (A-Z) invece che per livello, ognuno con l'etichetta del suo livello e il pulsante «Aggiungi».
  - Nei gruppi per livello restano solo gli incantesimi del personaggio; quando il conteggio dei preparati torna al massimo, il blocco dei candidati si nasconde di nuovo da solo, come prima.

## [4.132.0] – 2026-12-15

### Cambiato
- **Incantesimi: i candidati sceglibili compaiono solo quando c'è un posto libero tra i preparati**:
  - Prima le voci del catalogo di classe stavano sempre mescolate nella lista (o non si vedevano affatto con i gruppi ridotti): a preparazione completa la lista mostrava molto più dei soli incantesimi del personaggio.
  - Ora, per le classi che preparano (druido, mago, chierico, paladino, artefice), quando il conteggio «Preparati» è al massimo la lista mostra solo gli incantesimi del PG: preparati a colori, non preparati in grigio.
  - Appena si disprepara un incantesimo, sotto ai suoi — gruppo per gruppo, in grigio — compaiono tutti gli altri incantesimi sceglibili di quel livello per la sua classe (lista completa del database), pronti da aggiungere e preparare con il pulsante «Aggiungi»; preparandone uno il conteggio torna al massimo e la lista dei candidati si nasconde di nuovo da sola.
  - Trucchetti, incantesimi bonus/sempre preparati e classi che non preparano restano come prima; il blocco esistente «cap raggiunto» quando si prova a preparare oltre il massimo non cambia.

## [4.131.0] – 2026-12-15

### Corretto
- **Sincronizzazione: le ultime modifiche partono anche chiudendo l'app**:
  - Prima l'invio online aspettava solo il timer di attesa (10 secondi per il codice, 2,5 per il backup GitHub): bloccando il telefono o cambiando app entro quel tempo, su mobile i timer si fermano e le modifiche restavano sul dispositivo fino alla riapertura — nel frattempo un altro dispositivo poteva mostrare (e salvare) la scheda vecchia.
  - Ora, quando l'app va in secondo piano o la pagina si chiude, i salvataggi pendenti partono subito; per i roster piccoli l'invio usa anche `keepalive`, così arriva a destinazione pure a pagina in chiusura.
  - Nel Worker, la sincronizzazione ha un limite di richieste dedicato (30/min per IP invece dei 10/min condivisi con le Stanze): durante il gioco le coppie lettura+scrittura da più dispositivi di casa non fanno più scattare rifiuti (429) che rimandavano i salvataggi in silenzio. (Richiede la ripubblicazione del Worker.)

## [4.130.4] – 2026-12-15

### Cambiato
- **Il risultato del tiro scende dalla barra in alto**:
  - Il pannello con dado e totale non è più un riquadro separato: è agganciato sotto la barra superiore e, quando tiri, scende da lì con un'animazione di apertura.
  - Contenuto, pulsante di chiusura e chiusura toccando fuori dal pannello restano quelli di prima.
- **Incantesimi: in grigio tutte le righe non attive, catalogo incluso**:
  - Anche le righe del catalogo ora sono attenuate in grigio come gli incantesimi non preparati, in ogni livello e anche quando restano incantesimi da scegliere (il bordo verde continua a segnalarlo, ma la riga è in grigio).
  - Le righe preparate restano a colori pieni.

### Aggiunto
- **Vaelion: Mantello Elfico equipaggiato**:
  - Vaelion ora indossa il Mantello Elfico (vantaggio alle prove di Furtività per nascondersi; chi cerca di vederlo ha svantaggio a Percezione), in sintonia al posto del Mantello della Protezione.
  - Il Mantello della Protezione resta nell'inventario, non indossato: senza il suo +1 la CA di Vaelion scende di 1.

## [4.130.3] – 2026-12-15

### Aggiunto
- **Icona-interruttore per la preparazione degli incantesimi**:
  - Nella sezione Incantesimi, l'icona a sinistra di ogni incantesimo del personaggio (classi che preparano, livello 1+) ora è un interruttore: un tocco prepara l'incantesimo, un altro lo deprepara — stessa azione e stessi limiti del tastino `Prep.`.
  - Lo stato si legge dall'icona stessa: a colori pieni se l'incantesimo è preparato, in grigio se è "disattivo".

### Corretto
- **Incantesimi non preparati visibili nel loro livello**:
  - Gli incantesimi del personaggio non preparati non spariscono più dal gruppo del loro livello: restano visibili attenuati in grigio, in un blocco dedicato sotto i preparati e sopra il catalogo.
  - Nuovo ordine per livello: preparati del PG (A-Z), non preparati del PG (A-Z), catalogo (A-Z). Il filtro "Solo Preparati" continua a mostrare solo i preparati.

## [4.130.2] – 2026-12-14

### Corretto
- **Sfondo trasparente per i badge `✨ +1` e `✨ Vant.`**:
  - I riquadri `✨ +1` e `✨ Vant.` nelle Caratteristiche (Tiri Salvezza, Abilità e Iniziativa) hanno ora `background: 'transparent'` così non coprono le illustrazioni di sfondo dei blocchi caratteristica.

## [4.130.1] – 2026-12-14

### Corretto
- **Allineamento colonna modificatore Caratteristiche**:
  - Il numero grande del modificatore (`.car-modificatore`) è ora allineato esattamente sulla stessa colonna dei bonus (`+4`, `+2`, `+9`…) dei tiri salvezza e abilità sottostanti, e il nome della caratteristica si allinea ai nomi delle abilità.

## [4.130.0] – 2026-12-14

### Aggiunto
- **Catalogo Oggetti Magici 5e nell'Inventario**:
  - Aggiunti `Mantello Elfico`, `Stivali Elfici`, `Mantello della Protezione`, `Mantello dello Spostamento`, `Occhi dell’Aquila`, `Occhiali della Notte`, `Borsa Conservante`, `Guanti del Potere Orchesco`, `Cintura della Forza dei Giganti`, `Stivali Alati`, `Stivali della Velocità`, `Elmo della Telepatia`, `Scopa Volante`, anelli, bacchette, bastoni e spade iconiche in `PESI_OGGETTI_5E` / `NOMI_OGGETTI`.
  - Aggiornato il riconoscimento di `Mantello Elfico` / `Mantella Elfica` in `scheda.js` per indicare sia il vantaggio alle prove di Furtività sia lo svantaggio alle prove di Percezione degli altri per vederti.

## [4.129.9] – 2026-12-14

### Corretto
- **Barra del tiro agganciata alla barra superiore minimizzata**:
  - Con barra superiore a scomparsa attiva, la sezione del tiro (`.barra-tiro`) scende ora direttamente da sotto la barra minimizzata senza stacco né bordo superiore separato (`@keyframes tiro-da-barra`).

## [4.129.8] – 2026-12-14

### Corretto
- **Incantesimi non selezionati / catalogo in grigio**:
  - Le righe di catalogo e gli incantesimi non preparati compaiono ora attenuati in grigio (`opacity: 0.58`, `grayscale(0.75)`, bordo tratteggiato) sotto agli incantesimi selezionati del personaggio, così la distinzione visiva è immediata.

## [4.129.7] – 2026-12-14

### Corretto
- **Font arancione per i badge `✨ Vant.` del manuale Araldi del Segreto**:
  - Sui badge `✨ Vant.` di Tiri Salvezza e Abilità provenienti dal manuale Araldi (`tipo === 'debito'`) il testo usa ora il font arancione (`--c-araldi`), mantenendo lo stile compatto `styles.buttonMini`.

## [4.129.6] – 2026-12-14

### Corretto
- **Allineamento riquadro Poteri**:
  - Il riquadro `Poteri` nella colonna sinistra del profilo si estende ora fino ad allineare il bordo inferiore con i riquadri vitali (`Visione`, `Percezione Passiva`, ecc.) della colonna centrale.

## [4.129.5] – 2026-12-14

### Corretto
- **Pallini e stelle competenza (`styles.dot`)**:
  - Tutti i pallini e le stelle di competenza attivi (`●`, `★`, `✦`) usano ora il giallo/oro della scheda (`C.gold`) invece di verde/azzurro.

## [4.129.4] – 2026-12-14

### Corretto
- **Sincronizzazione ritratto e mappa dopo caricamento file**:
  - `caricaRitratto`, `caricaRitrattoBestia` e `caricaMappa` aggiornano ora `ultimaInterazioneRef.current = Date.now()` al completamento del caricamento immagine, così il sync tra dispositivi rileva sempre la modifica manuale e invia il nuovo ritratto online (risolve anche il fallimento CI in `e2e/collega-dispositivi.spec.js`).

## [4.129.3] – 2026-12-14

### Corretto
- **Badge Vantaggio (`✨ Vant.`) su Iniziativa, Tiri Salvezza e Abilità**:
  - Uniformato allo stesso stile compatto `styles.buttonMini` del pulsante `✨ +1` (stella `✨`, bordo neutro e sfondo coerente).

## [4.129.2] – 2026-12-14

### Corretto
- **Badge Tiri Salvezza (`BadgeTiroSalvezza`)**:
  - Il testo del badge usa ora esattamente lo stesso colore del proprio bordo (`col`) invece di una miscela schiarita/scurita con `--c-ink`.

## [4.129.1] – 2026-12-14

### Aggiunto
- **Indicatore versione luminoso al cambio versione**:
  - Quando l'app si aggiorna a una nuova versione, il numero di versione in basso a destra (`VersioneWatermark`) si illumina in verde finché non viene cliccato, tornando poi all'aspetto normale.

## [4.129.0] – 2026-12-14

### Aggiunto
- **Rosa dei Venti a fianco alla Mappa**:
  - Aggiunto un pulsante **Rosa dei Venti** con icona cartografica SVG visibile direttamente accanto al tasto Mappa nella testata (e nel menu mobile), che apre una bussola interattiva a 8 direzioni (`N`, `NE`, `E`, `SE`, `S`, `SO`, `O`, `NO`) con tiro casuale `1d8`.
  - Aggiunto anche il toggle per mostrare/nascondere la Rosa dei Venti in sovraimpressione nell'angolo del visore Mappa.

## [4.128.1] – 2026-12-14

### Corretto
- **Sezione Incantesimi (fusione e ordinamento catalogo)**:
  - Ogni gruppo (Trucchetti per primi, poi livelli 1–9 in ordine crescente) mostra ora sempre sia gli incantesimi del personaggio sia l'intero catalogo della classe selezionata, inclusi i livelli in cui il personaggio ha già incantesimi propri e i livelli 8° e 9°.
  - Dentro ogni gruppo gli incantesimi del personaggio restano in alto in ordine alfabetico italiano (`localeCompare('it')`) seguiti dalle voci di catalogo anch'esse in ordine alfabetico italiano, anche con ricerca e filtri attivi.

## [4.128.0] – 2026-11-15

### Aggiunto
- **Animazioni & Luminescenza Fantasy sulla Scheda**:
  - **Sfondo vivo multilivello**: aggiunto un secondo livello di luce ambientale e aura di classe (`#ambient-bg-layer::before`) che fluttua dolcemente dietro la scheda.
  - **Pannelli & Sezioni luminosi**: aggiunto filetto superiore dorato (*rim light*), respiro magico potenziato su cornici e fregi d'angolo (`.angolo-ornamento`), e animazione fluida all'apertura delle sezioni collassabili (`details.sezione[open]`).
  - **Ritratto incantato**: cornice `.ritratto-box` con aura pulsante di classe, riflesso diagonale al passaggio del mouse e zoom morbido sull'illustrazione.
  - **Barra della Vita animata**: flusso luminoso scorrevole nella `.profilo-barra-vita` per rendere i Punti Ferita vivi e reattivi.
  - **Caratteristiche & Vitali tattili**: riflesso luminoso diagonale sui blocchi caratteristica (`.blocco-car`), bagliore del colore specifico all'hover e micro-sollevamento fluido dei riquadri vitali.

## [4.127.0] – 2026-11-15

### Corretto
- **CI / Test E2E Playwright**:
  - Aggiornate le asserzioni di contrasto e colori superficiali del tema scuro in `e2e/accessibilita.spec.js` in piena conformità con la nuova palette del tema dark tomo fantasy (`#110f13`, `#19161c`).
  - Ottimizzato il contrasto dei pulsanti rapidi PF (`.btn-danno-pillola`, `.btn-cura-pillola`) in modalità tema chiaro (`[data-tema="chiaro"]`), garantendo conformità WCAG AA al 100% per tutte le 7 ambientazioni grafiche.
  - Ripristinata l'apertura predefinita della sezione collassabile `Azioni, Turno e Combattimento` per preservare il corretto flusso e i requisiti dei test end-to-end (`e2e/azioni.spec.js`).

## [4.126.0] – 2026-11-15

### Aggiunto
- **Sincronizzazione runtime colori tema JavaScript (`BASE_TEMA.scuro`)**:
  - Aggiornato `BASE_TEMA.scuro` in `src/ui/tema.js` per sincronizzare fedelmente i valori JS con le variabili CSS del tema fantasy tomo scuro (`#070607`, `#110f13`, `#19161c`, `#2e2634`, `#e5b338`, `#f3c759`, `#f7be43`). In precedenza, il montaggio React sovrascriveva le variabili `:root` coi vecchi colori freddi scuri.
- **Risoluzione spazio vuoto sezione Azioni**:
  - Chiusa di default la sezione collassabile `Azioni, Turno e Combattimento` (`apertoProps('attacchi', false)`), eliminando il vuoto iniziale e lasciando la testata del profilo e dei dadi armoniosamente compatti e bilanciati.
- **Parità grafica e interattiva pulsanti Aggiungi Resistenze e Visione**:
  - Esteso `CampoConTendina` con `stileBottoneAggiungi` e classe `.btn-aggiungi-chip` per abbinare perfettamente il tasto `＋` di Resistenze e Visione allo stile del tasto Condizioni, con micro-animazione al passaggio del mouse.

## [4.125.0] – 2026-11-15

### Aggiunto
- **Restyling Deluxe Fantasy Tomo & Grimorio D&D**:
  - Palette Dark Mode arricchita con toni caldi ebano e pergamena scura (`#110f13` / `#19161c`), accenti oro runico antico (`#e5b338` / `#f3c759`) ed eliminazione del nero piatto anonimo da ufficio.
  - Cornici scolpite e rifinite sui pannelli (`.sezione`, `.profilo-sezione`), con micro-filetto dorato interno e sfumatura radiale luminosa al vertice superiore.
  - Tipografia Cinzel ad alta nobiltà applicata a tutte le intestazioni dei riquadri vitali (`.vital-box > div:first-child`) e alle etichette delle caratteristiche (`.car-header-label`).
  - Riquadri statistica e vitali (`.vital-box`, `.riquadro-pf`, `.blocco-car`) impreziositi con sfumature radiali ambrate e bordi cesellati a risposta tattile.
  - Pulsanti rapidi PF (-20, -10, +10...) ridisegnati a castone di gemma (`.btn-danno-pillola`, `.btn-cura-pillola`) e tasti azione Danno/Cura rifiniti con gradiente cremisi e smeraldo profondo.

## [4.124.0] – 2026-11-14

### Aggiunto
- **Micro-Animazioni Tattiche RPG**:
  - Badge di tiro (`.badge-tiro`): feedback tattile al passaggio del mouse con sollevamento 3D (`translateY(-1.5px) scale(1.03)`), glow shadow perimetrale sincronizzato e riflesso luminoso sweep dinamico a passaggio specchiato.
  - Righe combattimento e azioni (`tbody tr`, `.riga-azione`): micro-scatto orizzontale tattico (`translateX(2px)`) con indicatore luminoso laterale oro ad aggancio visivo.
  - Chip e Tag interattivi (`.chip-condizione`, `.chip-tempo`, `.chip-gittata`, `.chip-area`, ecc.): effetto pop elastico al passaggio del mouse (`scale(1.04)`) con ombra di profondità aumentata.
  - Indicatore di combattimento attivo (`.in-combattimento-glow`): pulsazione fluida e ipnotica ad anello verde (`pulse-combat-glow`) per la barra di tracciamento combattimento.
  - Rispetto pieno dell'accessibilità e riduzione movimento (`@media (prefers-reduced-motion: reduce)`).

## [4.123.1] – 2026-11-14

### Risolto
- **Allineamento Griglia Profilo**: aggiunta la definizione esplicita di `grid-template-rows: auto minmax(0, 1fr)` nelle media query desktop e tablet di `.profilo-griglia`, consentendo alla colonna sinistra espansa con il box Poteri di scendere senza forzare il gap vuoto sotto i riquadri vitali centrali.

## [4.123.0] – 2026-11-14

### Aggiunto
- **Restyling Tactical HUD RPG & Sistema Visivo Moderno (Ispirazione DIVE)**:
  - Angoli tecnici affilati e rigorosi (`--raggio-s: 3px`, `--raggio-m: 4px`, `--raggio-l: 6px`) su pannelli, bottoni, riquadri vitali e campi modulo in sostituzione dei generici raggi arrotondati.
  - Palette Dark Mode profonda ad alto contrasto con neri tecnici (`#030407` / `#090c12`), accenti laser oro (`#d4a017` / `#f0b824`), trauma red (`#ff334b`), nominal green (`#00e676`) e cyan arcano (`#00d2ff`).
  - Micro-interazioni reattive con illuminazione perimetrale glow al passaggio del mouse su sezioni, pulsanti e box vitali.
  - Tipografia da terminale tattico per etichette modulo con font monospace tabulare ad alta precisione.

## [4.122.1] – 2026-11-09

### Modificato
- **Design Forma Animale Druido**: rimossi i bordi laterali asimmetrici spessi (anti-pattern grafico AI) dalle schede informative della forma animale (Lancio Incantesimi, Concentrazione, Azioni Magie Attive, Ritorno Forma Base), sostituendoli con card a tinta tematica morbida e bordi uniformi ad alta leggibilità.

## [4.122.0] – 2026-11-03

### Aggiunto
- **Chip Colorati per Resistenze e Visione**: i badge delle resistenze ai danni e dei tipi di visione nei riquadri vitali adottano ora colori tematici vivaci e distinti per tipologia (es. Fuoco arancione/rosso, Freddo ciano/ghiaccio, Fulmine oro elettrico, Veleno/Acido verde, Necrotico/Psichico viola/magenta, Scurovisione indaco notturno, Vista vera oro etereo) e pulsanti "＋" tratteggiati dorati coerenti con il riquadro Condizioni.

## [4.121.2] – 2026-11-02

### Modificato
- **Punti Ferita e Controlli Rapidi**: riordinati i controlli nella riga di input manuale dei PF (`- Danno`, input `Danni/Cura…`, `+ Cura`) posizionando il campo numerico subito dopo la scritta/pulsante Danno e prima di Cura.

## [4.121.1] – 2026-11-01

### Rimosso
- **Manichino Equipaggiamento RPG**: rimossa la griglia slot ("Equipaggiamento Indossato") sopra l'inventario per ripristinare il layout pulito, lineare e compatto della sezione.

## [4.121.0] – 2026-11-01

### Aggiunto
- **Albero delle Abilità & Progressione RPG (Skill Tree 1-20)**: modale interattivo ad albero/costellazione accessibile dalla sezione Privilegi con progressione 1-20 (nodi sbloccati, traguardi ASI/talenti, bivi di sottoclasse, slot incantesimi e privilegi cliccabili con spiegazioni).
- **Manichino Equipaggiamento RPG (Paper Doll Grid)**: griglia visuale a 9 slot (Testa, Collo, Armatura, Mantello, Mano Principale, Seconda Mano/Scudo, Anelli, Stivali) nell'inventario con categorizzazione automatica e gestione rapida dell'equipaggiamento.
- **Combat Game Feel & Feedback Visivo RPG**: numeri fluttuanti di combattimento animati (`-Danno` in rosso scuro e `+Cura` in verde brillante), barra ghost di ritardo sui danni subiti per seguire il colpo a vista, e vibrazione/flash oro (`.critico-animato`) sul 20 naturale al dado.

## [4.120.0] – 2026-10-31

### Modificato
- **Pallino Combat Tracker (`⚔️`)**: impostato spento/trasparente quando il combattimento non è in corso, verde quando il tracker è aperto a schermo e oro/giallo quando è in corso ma ridotto a icona.
- **Pallino Backup Online (`☁️`)**: il pallino rimane verde stabile quando il salvataggio è attivo e sincronizzato, passando all'arancione unicamente durante la trasmissione online effettiva senza restare bloccato in attesa locale.

## [4.119.3] – 2026-10-31

### Modificato
- **Pulsante "Supporta" nel Menu Iniziale**: rinominata l'etichetta del tasto da "Supporta il progetto ❤️" a "Supporta" (e "Support" in inglese), garantendo un layout ancora più pulito e compatto.
- **Blocco apertura Combat Tracker dal basso durante il Menu Iniziale**: impedita l'espansione e l'apertura accidentale per passaggio del mouse o click sul Combat Tracker sul bordo inferiore quando il menu principale è aperto a schermo.

## [4.119.2] – 2026-10-31

### Risolto
- **Allineamento test E2E backup automatico**: aggiornata l'asserzione del test E2E sul nome fisso del backup giornaliero (`Backup Tavolo dei Dadi.json`) per ripristinare il passaggio della suite di CI.

## [4.119.1] – 2026-10-28

### Modificato
- **Nome fisso per tutti i backup**: backup manuale, automatico giornaliero e di sicurezza si chiamano ora sempre `Backup Tavolo dei Dadi.json` (senza data né etichetta), così ogni nuovo backup sostituisce il precedente e resta un'unica copia offline aggiornata accanto a quella online.

## [4.119.0] – 2026-10-27

### Aggiunto
- **Guarigione Automatica al Tiro dei Dadi di Cura**:
  - Tirare qualsiasi incantesimo o azione di cura (`💚 ... Guarigione` in *Incantesimi*, *Combattimento* o *Azioni Bonus*, es. *Parola di Guarigione*, *Cura Ferite*) applica ora automaticamente il totale ottenuto ai Punti Ferita attuali (della forma attiva se trasformati, oppure del personaggio base fino a `pfMax`).
- **Inserimento Diretto di Danni e Cure nel Riquadro Punti Ferita**:
  - Aggiunto un campo numerico diretto (`Danni/Cura…`) con pulsanti dedicati **− Danno** e **+ Cura** (e invio rapido con `Enter`) sotto i tasti rapidi dei Punti Ferita, con gestione completa di PF temporanei, eccesso di danno in Forma Selvatica / Metamorfosi, TS di Concentrazione e TS contro Morte.
- **Badge CD Visibile su Tutti gli Incantesimi con Tiro Salvezza**:
  - Tutti gli incantesimi che richiedono un Tiro Salvezza su CD — anche quelli privi di dado di danno diretto come *Intralciare*, *Ammaliare Persone*, *Cecità/Sordità*, *Blocca Persone* — mostrano ora immediatamente il badge della **CD** e della caratteristica richiesta direttamente sulla riga dell'incantesimo.

### Modificato
- **Metamorfosi (Polymorph) e Oggetti Magici Fusi**:
  - In conformità alle regole ufficiali D&D 5e (PHB p. 260), durante **Metamorfosi** (`scheda.metamorfosi.attiva`) l'equipaggiamento fuso nella nuova forma non concede bonus meccanici (es. *Mantello della Protezione* `✨ +1` a CA e Tiri Salvezza disattivato finché dura la Metamorfosi).
- **Layout e Pulizia Interfaccia (9 migliorie UI)**:
  - Centrata sullo schermo la finestra modale **Avvisi e novità** e rimosso il numero di versione ridondante dalla sua intestazione.
  - Rimossa la dicitura ridondante `· 🐾 PF FORMA: ...` dal titolo della sezione **Punti Ferita**.
  - Spostata leggermente a destra la colonna **Razza / Classe** nell'anagrafica per una migliore spaziatura da **Sesso / Background**.
  - Disposti i 4 riquadri di **Regole di Magia in Forma Selvatica** su una singola riga a 4 colonne senza spazi vuoti.
  - Rimosso il pulsante inline ridondante `Combat Tracker` dall'intestazione della sezione **Combattimento**.

## [4.118.17] – 2026-10-26

### Risolto
- **Protezione Sync all'Apertura da Telefono / Secondo Dispositivo**:
  - Risolto il bug per cui aprire l'app dal telefono (o toccare *"Riprendi"* nel menu iniziale mentre erano in corso il caricamento immagini da IndexedDB o la sincronizzazione risorse all'avvio) registrava un falso timestamp di modifica manuale (`scheda-interattiva:ultima-modifica = Date.now()`), facendo credere al telefono di avere modifiche più recenti rispetto al Cloud e sovrascrivendo la scheda del PC con quella vecchia.
  - Il tasto *"Riprendi"* in `MenuPersonaggiModal.jsx` non rigenera più l'oggetto `roster` se il personaggio attivo è già selezionato, e le idratazioni automatiche all'avvio (`caricaImmaginiRoster`, `sincronizzaRisorseClasse`, `sincronizzaRisorsePoteri`) sono escluse dal tracciamento delle modifiche manuali e non interrompono più `applicaRosterRemoto`.
  - Se su un dispositivo non sono state effettuate modifiche manuali ai personaggi dopo l'ultima sincronizzazione (`tsLocale <= base.ts`), eventuali differenze dovute a migrazioni di versione vengono ignorate a favore del caricamento pulito della versione online più recente.

## [4.118.16] – 2026-10-26

### Risolto
- **Ripristino Forma Selvatica "Aquila gigante" per Vaelion e Preservazione Trasformazioni nel Sync/Import**:
  - Ripristinata la trasformazione attiva in **Aquila gigante** (`22 / 26 PF`, `CA 13`, taglia `Grande`, `Volo 24m`, ritratto ad acquerello e `16 / 64 PF` preservati del personaggio) sulla scheda di campagna di Vaelion sia in locale sia nel salvataggio Cloud Gist.
  - Corretto un bug in `normalizeImported` e `normalizzaRosterRemoto` (`src/App.jsx`) che rimuoveva `formaBestiale`, `metamorfosi`, `alleati`, `bestiePreferite` e lo stato del turno durante la sincronizzazione Cloud o l'importazione di un backup JSON.
  - Estesa la persistenza immagini (`src/utils/persistenza.js`) per preservare e riagganciare anche il ritratto personalizzato di `formaBestiale` e `metamorfosi`.

## [4.118.15] – 2026-10-26

### Risolto
- **Ripristino Emoticon Emoji come Sfondo delle Caratteristiche**:
  - Ripristinate le emoji a tema come filigrana di sfondo opaca all'interno dei 6 riquadri delle caratteristiche:
    - **Forza**: `⚔️`
    - **Destrezza**: `🏹`
    - **Costituzione**: `🛡️`
    - **Intelligenza**: `📚`
    - **Saggezza**: `🔮`
    - **Carisma**: `🎭`
  - Calibrata l'opacità e la rotazione tramite la classe `.sfondo-car-emoji` sia in tema chiaro sia in tema scuro.

## [4.118.14] – 2026-10-26

### Risolto
- **Pipeline CI e Deploy Automatico dell'Applicazione**:
  - Corretta la suite di test end-to-end (`e2e/finestre.spec.js`) allineando il selettore del pulsante donazioni e del titolo della modale alla nuova etichetta *Supporta il progetto ❤️*.
  - Questo sblocca il completamento con successo del workflow CI su GitHub Actions e il conseguente deploy automatico su GitHub Pages, consentendo all'app di aggiornarsi correttamente in tutti i browser.

## [4.118.13] – 2026-10-26

### Aggiunto
- **Backup Automatico Giornaliero all'Avvio dopo la Mezzanotte**:
  - La prima volta che l'applicazione viene aperta (o torna visibile nel browser) dopo la mezzanotte di ogni giorno solare, se nel roster è presente almeno un personaggio reale viene scaricato automaticamente il file di backup consolidato `Backup Tavolo dei Dadi (GG-MM).json`.
  - Lo stato dell'ultimo backup giornaliero viene tracciato in `localStorage` (`scheda-interattiva:ultimo-auto-backup-giornaliero`), garantendo che il download avvenga esattamente una sola volta al giorno senza interrompere o rallentare l'esperienza dell'utente.
  - Viene mostrata una notifica discreta di conferma del backup automatico scaricato.

## [4.118.12] – 2026-10-26

### Modificato
- **Nome File di Backup Roster senza Anno**:
  - Il file di esportazione del backup completo utilizza ora il formato compatto giorno-mese `Backup Tavolo dei Dadi (GG-MM).json` invece di includere l'anno a 4 cifre (`AAAA-MM-GG`).
  - Questo evita che macOS Finder e altri gestori file tronchino il nome del file con puntini di sospensione (es. `(2...-26).json`).

## [4.118.11] – 2026-10-26

### Modificato
- **Banner Forma Selvatica e Metamorfosi**:
  - Rimosso il bordo grigio perimetrale dal riquadro della forma animale (`.forma-selvatica-banner`), eliminando il doppio contorno rigido sopra la sezione del personaggio.
  - Puliti i contorni interni dei tratti speciali e sensi della bestia per una resa visiva pulita, moderna e integrata.

## [4.118.10] – 2026-10-26

### Aggiunto
- **Auto-Apertura Combat Tracker al Passaggio del Mouse (Hover)**:
  - Quando il Combat Tracker è minimizzato in basso (`combat-chiuso`), passando il cursore sopra la linguetta/barra in basso o nella relativa zona di apertura, il tracker si auto-apre fluidamente e resta accessibile.
  - Mantenuta l'auto-minimizzazione istantanea non appena si clicca in qualsiasi punto esterno della scheda.

## [4.118.9] – 2026-10-25

### Modificato
- **Pulsante e Modale Sostegno**:
  - Aggiornata l'etichetta del pulsante nel menu principale in *Supporta il progetto ❤️* (e *Support the project ❤️* in inglese).
  - Allineato il titolo della finestra modale in *Supporta Tavolo dei Dadi ❤️*.

## [4.118.8] – 2026-10-25

### Modificato
- **Combat Tracker Fluttuante in Stile Barra Superiore e Minimizzazione al Click Esterno**:
  - Quando aperto, il Combat Tracker assume ora la forma a isola fluttuante identica alla barra in alto:
    - Tutti e 4 gli angoli sono arrotondati con raggio di `12px` (`border-radius: 12px`).
    - Bordo completo su tutti e 4 i lati (`border: 1.5px solid var(--c-bordo-barra, var(--c-border))`).
    - Posizionamento fluttuante distanziato di `14px` dal fondo dello schermo con ombra di elevazione (`0 12px 42px rgba(0, 0, 0, 0.45)`).
    - Rimosse le forzature inline su bordi e angoli per garantire uniformità visiva perfetta.
  - Migliorata l'autominimizzazione al click esterno:
    - Gestore eventi in fase di cattura (`capture: true`) per intercettare qualsiasi click o tocco esterno prima che altri elementi della pagina blocchino la propagazione.
    - Disattivazione dell'auto-espansione al passaggio del mouse (`:hover`) sullo stato chiuso, consentendo al tracker di restare chiuso e minimizzato finché l'utente non lo attiva intenzionalmente.

## [4.118.7] – 2026-10-25

### Corretto
- **Allineamento Riquadro Poteri e Suite E2E**:
  - In `PoteriRisorse.jsx`, il nome del contatore è ora racchiuso in uno `span` dedicato prima dell'indicatore di soglia, permettendo una corrispondenza esatta di accessibilità e testing.
  - La freccia di avanzamento alla prossima soglia del Debito (`→ 15`) viene mostrata solo se il modello o privilegio *Araldi del Segreto* è presente tra i poteri attivi.
  - Rimosso il trigger `release: [published]` da `.github/workflows/deploy.yml` che causava il rifiuto del deploy verso l'environment GitHub Pages a causa delle regole di protezione branch (riservate a `main`).

## [4.118.6] – 2026-10-25

### Corretto
- **Persistenza e Rimozione Tetto Massimo per il Debito (Araldi del Segreto / Potere del Patrono)**:
  - Risolto il bug per cui la funzione di normalizzazione numeri `num(v, fallback)` considerava `null` come `0`, trasformando il `max: null` del contatore Debito in `max: 0` durante i cicli di normalizzazione e import della scheda.
  - Rimosso il clamping a 0 di `attuali` causato dal finto massimale `max: 0` sia in `sincronizzaRisorsePoteri` che in `patchVariaContatori` e `normalizeImported`.
  - In `PoteriRisorse.jsx` e `PoteriSezione.jsx`, il Debito viene trattato come risorsa senza tetto massimo (`max: null`), eliminando la scritta fuorviante `/ 0` e sbloccando il pulsante `+`.
  - In `garantisciDebitoAraldi`, unificata la gestione del Debito tra "Potere del Patrono" e "Araldi del Segreto" per evitare che duplicati a 0 sovrascrivessero il valore reale accumulato.
  - Implementata la migrazione automatica in `migrazioniPersonaggi.js` per ripristinare a 6 il Debito di Vaelion qualora fosse stato azzerato dal bug.

## [4.118.5] – 2026-10-25

### Aggiunto
- **Bollino di stato dinamico per il Combat Tracker**:
  - L'icona delle spade incrociate (`⚔️`) nella barra superiore (desktop e mobile), nel menu Hub mobile e nella sezione attacchi della scheda ha ora un bollino di stato semaforico:
    - 🟢 **Verde** (`var(--c-green)`): quando il combat tracker è aperto e attivo a schermo.
    - 🟡 **Oro/Giallo** (`var(--c-gold)`): quando il combattimento è in corso ma il tracker è ridotto a icona/minimizzato.
    - 🔴 **Rosso** (`var(--c-red)`): quando il combattimento è disattivo (cioè non si è in combattimento).
  - Aggiunto alone delicato coordinato (`--stato-glow`) e transizione morbida al cambio di stato.
  - Tooltip informativo aggiornato per indicare lo stato esatto al passaggio del mouse.

## [4.118.4] – 2026-10-25

### Aggiunto
- **Attacco Multiplo come Riferimento Visivo Chiaro**:
  - Quando una bestia o trasformazione possiede l'azione "Attacco multiplo" (es. Aquila Gigante con 1 Becco + 1 Artigli), l'azione non viene più mostrata come un attacco fantasma vuoto, ma come promemoria di combinazione:
    - Badge dorato `📋 Riferimento` e bordo laterale dorato per evidenziarla rispetto agli attacchi singoli tirabili.
    - Indicatore `👇 Usa entrambi gli attacchi sotto` nell'area dei bonus d'attacco.
    - Chip azione `[1 Azione]` e combinazione `[⚔️ Entrambi: <dettaglio>]` (senza la portata fuorviante di fallback `1,5 m`).
    - Finestra dettagli esplicativa che chiarisce il funzionamento in D&D 5e (l'azione permette di effettuare tutti gli attacchi indicati con una sola Azione).
  - Anche nella modale di dettaglio del compendio bestie (`BestiaDettaglioModal.jsx`), l'azione di attacco multiplo è contrassegnata dal badge `📋 Riferimento` e da spiegazione guidata.

## [4.118.3] – 2026-10-25

### Aggiunto
- **Minimizzazione automatica del Combat Tracker al click esterno**:
  - Toccando o cliccando fuori dal Combat Tracker quando è aperto, il pannello si riduce automaticamente alla sola linguetta inferiore, evitando che resti ad occupare lo schermo quando si torna a consultare la scheda.
  - I pulsanti di apertura/minimizzazione del Combat Tracker e le modali aperte sopra non causano chiusure indesiderate.

### Modificato
- **Animazioni fluide e organiche per finestre a scomparsa, menu e modali**:
  - Combat Tracker a scomparsa: transizione morbida di scorrimento verso l'alto e verso il basso con curva `0.32s cubic-bezier(0.16, 1, 0.3, 1)` e accelerazione GPU (`translate3d`), eliminando gli scatti secchi precedenti.
  - Barra superiore fissa: transizione di discesa fluida a `0.3s cubic-bezier(0.16, 1, 0.3, 1)`.
  - Finestre a comparsa, popup e modali (Menu Personaggi, Hub Mobile, Compendio, Notifiche, Dadi, Diario, Riposo, ecc.): sfondi oscurati con dissolvenza morbida (`backdrop-fade-in` 0.22s) e finestre con scorrimento graduale verso l'alto (`modal-scivola-su` 0.26s).
  - Pieno supporto a `prefers-reduced-motion` per utenti con sensibilità al movimento.

## [4.118.2] – 2026-10-25

### Modificato
- **Nome file backup roster chiaro ed esplicito**:
  - Sostituita la sigla tecnica contratta (`AAAAMMGG_TDD_ALL_vX.X.json`) con un formato parlante e pulito: `Backup Tavolo dei Dadi (AAAA-MM-GG).json` (es. `Backup Tavolo dei Dadi (2026-10-25).json`).
  - Anche i download di risoluzione conflitti sincronizzazione usano ora la dicitura pulita `Backup Tavolo dei Dadi - <etichetta> (AAAA-MM-GG).json`.

## [4.118.1] – 2026-10-25

### Modificato
- **Uniformazione dei Bordi delle Sezioni Aperte**:
  - Banner di Forma Selvatica e Metamorfosi attiva: sostituito il bordo verde spesso 2px con `1.5px solid var(--c-bordo-barra, var(--c-border))`, angoli arrotondati a 12px, sfondo in vetro acidato con backdrop-filter blur e ombra coordinata con la barra in alto.
  - Combat Tracker (aperto e closed hover): uniformati i bordi da oro brillante/alone giallo a `1.5px solid var(--c-bordo-barra, var(--c-border))`, angoli superiori a 12px, sfocatura e ombra morbida verso l'alto senza bagliori dissonanti.
  - Barra del Tiro dei dadi (`rollBar` / `.barra-tiro`) e catalogo trasformazioni: raggio uniformato a 12px e bordo allineato alla barra in alto.
  - Stile base dei pannelli (`styles.panel`): raggio angolare elevato a 12px e bordo a 1.5px per consistenza visiva generale.

## [4.118.0] – 2026-10-25

### Aggiunto
- **Ira Barbarica e Azione di Schivata Integrate**:
  - `trovaVantaggioAbilita` e `trovaVantaggioTiroSalvezza` rilevano `scheda.inIra`: conferiscono automaticamente vantaggio ad Atletica (prove di Forza) e ai Tiri Salvezza su Forza (purché non si indossi armatura pesante).
  - Rilevata l'azione di Schivata attiva (`tatticaAttiva === 'schivata'`), che conferisce il badge `💨 Vant. Schivata` sui Tiri Salvezza di Destrezza.
- **Condizioni Attive nei Tiri per Colpire e Tiri Salvezza**:
  - `trovaVantaggioAttacco` e `trovaSvantaggioAttacco`: vantaggio automatico ai tiri per colpire per la condizione *Invisibile*; svantaggio automatico per *Avvelenato*, *Spaventato*, *Prono*, *Accecato*, *Trattenuto* o armatura indossata senza competenza.
  - `trovaSvantaggioTiroSalvezza`: svantaggio su TS Destrezza per la condizione *Trattenuto*, e svantaggio su TS Forza/Destrezza per mancata competenza in armatura.
- **Oggetti Magici Equipaggiati nell'Inventario**:
  - Scansione di `scheda.inventario` per oggetti equipaggiati: riconosciuti nativamente *Stivali Elfici* / *Mantello Elfico* (vantaggio a Furtività), *Occhi dell'Aquila* (vantaggio a Percezione), *Guanti del Nuotare e Scalare* (Atletica), e qualsiasi oggetto con indicazione esplicita di vantaggio nelle note.
- **Rifinitura Modali Guida Abilità e Concentrazione**:
  - `AbilitaGuidaModal`: integrato banner rosso di svantaggio, banner neutro per elisione 5e (*Vantaggio + Svantaggio = Tiro Normale*), ed evidenziazione del bottone "Con Svantaggio".
  - `ConcentrazioneModal`: corretto il calcolo del TS di concentrazione tenendo conto di penalità e svantaggi da sfinimento (2014/2024) e rilevamento vantaggio.

## [4.117.0] – 2026-10-24

### Aggiunto
- **Punteggi Passivi Completi 5e (`calcolaPunteggioPassivo`)**: calcolo rigoroso secondo il capitolo 7 del PHB (base 10 + bonus abilità; +5 in caso di vantaggio attivo, -5 in caso di svantaggio attivo, +5 dal talento *Osservatore* su Percezione e Indagare). Nel riquadro *Percezione Passiva* ora compaiono anche *Indagare Passivo* e *Intuizione Passiva* con tooltip esplicativo.
- **Rilevamento Automatico Svantaggio (`trovaSvantaggioAbilita`)**:
  - Badge rosso **`▼ Svant.`** applicato in automatico su Furtività per armature pesanti e medie rumorose (es. cotta di maglia, corazza a piastre, mezza armatura, salvo possesso del talento *Maestro delle Armature Medie*).
  - Svantaggio automatico su tutte le prove per le condizioni *Avvelenato* o *Spaventato*, o sfinimento 2014.
  - Elisione automatica con badge neutro **`⚖ Vant.+Svant.`** e tiro normale quando coesistono sia vantaggio che svantaggio (regola PHB).
- **Attacchi Bestiali con Vantaggio Rapido (`trattiVantaggioAttaccoBestia`)**:
  - Pulsanti rapidi dedicati `▲ Tattiche di Branco` e `▲ Fiuto del Sangue` inseriti direttamente accanto al tiro per colpire delle bestie in Forma Selvatica/Metamorfosi per attaccare con vantaggio in un tocco.
- **Iniziativa con Vantaggio Automatico**:
  - Collegato il riquadro Iniziativa a `haVantaggioIniziativa`, mostrando il badge `▲ Vant.` e forzando 2d20 (prendendo il migliore) sia al lancio manuale sia all'inserimento nel combat tracker.
- **Tiri Salvezza con Click Diretto al Vantaggio**:
  - Il badge `▲ Vant.` accanto al Tiro Salvezza è ora direttamente cliccabile per lanciare subito il TS specifico con vantaggio (`2d20` max).

## [4.116.0] – 2026-10-24

### Aggiunto
- **Automazione Vantaggi Abilità e Tiri Salvezza**: implementate funzioni pure `trovaVantaggioAbilita` e `trovaVantaggioTiroSalvezza` in `src/rules/scheda.js` che intercettano e applicano in automatico il vantaggio derivante da:
  - Tratti di bestie e creature in Forma Selvatica o Metamorfosi (es. *Vista acuta* dell'Aquila gigante per Percezione, *Udito e olfatto acuti* del Lupo, *Mimetismo subacqueo* del Polpo per Furtività, *Piedi saldi*, *Resistenza alla magia*).
  - Privilegi legati a soglie di Debito della campagna Araldi del Segreto (*Voce nell'Ombra* a Debito 5 per Intuizione, *Occhio Risvegliato* a Debito 15 per Percezione e Indagare, *Coraggio* a Debito 35 per TS Saggezza contro spaventato).
  - Poteri attivi e privilegi/tratti di classe o razza (*Percezione del Pericolo*, *Ascendenza Fatata*, *Resistenza Nanica*, *Astuzia Gnomesca*).
- **Badge e Tiro Rapido Forzato a Vantaggio**:
  - Mostrato il badge `▲ Vant.` colorato dinamicamente a seconda dell'origine (verde per tratti bestiali di forma attiva, bronzo per debito Araldi, oro per poteri e tratti) con tooltip esplicativo della fonte e della condizione.
  - Al lancio del dado della prova, la modalità viene impostata automaticamente su vantaggio (2d20 prendendo il massimo).
  - Nella finestra guida all'abilità (`AbilitaGuidaModal`), compare un banner riassuntivo del vantaggio attivo e il pulsante "Con Vantaggio" riceve risalto cromatico prioritario.

## [4.115.3] – 2026-10-24

### Rimosso
- **Etichetta Scuola di Magia nelle righe della Lista Incantesimi**: rimossa la chip della scuola dalle singole righe per snellire la visualizzazione e ridurre il rumore visivo; l'informazione sulla scuola rimane consultabile cliccando sull'incantesimo e tramite il filtro scuole in alto.

## [4.115.2] – 2026-10-24

### Rimosso
- **Pulsante "Cambia Immagine" nel banner Forma Selvatica**: rimosso il pulsante d'azione superfluo accanto a "Torna alla Forma Normale".

### Modificato
- **Scheda Regole Ufficiali nel Catalogo Trasformazioni**: resa sempre visibile di default all'interno del catalogo (senza dover premere il pulsante "Regole dal Manuale"), mantenendo il riquadro con bordo verde dedicato.

## [4.115.1] – 2026-10-24

### Risolto
- **Deploy Automatico su GitHub Pages ad ogni Release**: aggiunto il trigger `release: [published]` al workflow di pubblicazione GitHub Pages per garantire che ogni release sia immediatamente online senza ritardi o dipendenze fragili.
- **Stabilizzazione Test Rate Limiter**: risolto il problema di cambio minuto orario (`Date.now() / 60000`) che poteva causare rari fallimenti nei test di CI remota.

## [4.115.0] – 2026-10-24

### Modificato
- **Misto Armonico tra Tema Neutrale e Colore di Classe**:
  - **Oro Ibrido Elegante (`--c-gold` / `--c-gold-dark`)**: I pulsanti, i selettori, i contatori e gli accenti della scheda ora fondono l'oro classico D&D nobile (65%) con i riflessi distintivi della classe (35%), anziché sovrascrivere l'intera interfaccia con il colore saturo puro.
  - **Pannelli e Fogli 100% Puliti**: Rimossa la tintura invasiva sui pannelli e sui fogli di carta/ardesia (`t.panel` e `t.panelLight`), restituendo una superficie neutrale, riposante e ad alto contrasto per la lettura.
  - **Bordi e Auree Atmosferiche**: I bordi dei riquadri adottano una sfumatura leggera e discreta (15% di tocco di classe) e l'intensità complessiva delle auree è stata calibrata (`INTENSITA_CLASSE = 0.55`) per un bagliore d'atmosfera senza abbagliamenti neon.
  - **Accento Identitario Puro (`--c-classe`)**: Il colore puro della classe è riservato agli stemmi, ai badge identificativi del personaggio e alle risorse specifiche di classe.

## [4.114.1] – 2026-10-24

### Rimosso
- **Badge "Arte" sul ritratto**: rimosso il pulsante/badge sovrapposto in alto a sinistra sul ritratto del personaggio trasformato.
- **Attacchi e danni duplicati nel banner superiore**: rimossa l'intera scheda delle azioni e attacchi/danni della bestia dal banner superiore di Forma Selvatica e Metamorfosi, ora consultabili e tirabili esclusivamente nella sezione nativa Combattimento / Azioni sottostante.

## [4.114.0] – 2026-10-24

### Aggiunto
- **Regole ufficiali di Magia in Forma Selvatica e Metamorfosi (PHB 5e / 2024 / 5e.tools)**:
  - Riscritto completamente l'avviso in Incantesimi trasformandolo in una scheda esaustiva basata sulle regole ufficiali del Manuale del Giocatore:
    - *Lancio di nuovi incantesimi*: spiegazione completa sulle limitazioni somatiche/verbali e rilevamento automatico del privilegio *Incantesimi Bestiali* (18° livello Druido).
    - *Concentrazione*: chiarimento sul mantenimento degli incantesimi già attivi e TS Costituzione con modificatore della bestia.
    - *Azioni magiche già attive*: permesso di dirigere o riattivare magie in corso (es. *Invocare il Fulmine*, *Sfera Infuocata*, *Riscaldare il Metallo*).
    - *Ritorno alla forma*: istruzioni su Azione Bonus e de-trasformazione automatica a 0 PF.
- **Pannello Regole Ufficiali nel Catalogo Creature**:
  - Aggiunto nel modal di Forma Selvatica e Metamorfosi il pulsante apribile `📖 Regole dal Manuale` con i dettagli su durata, calcolo GS, sostituzione statistiche, gestione equipaggiamento e punti ferita.

## [4.113.4] – 2026-10-24

### Modificato
- **Indicatore versione (Watermark in basso a destra)**: incrementata leggermente la visibilità (dimensione 10px, opacità 0.42, sfondo semitrasparente discreto) per garantire leggibilità su sfondi chiari e scuri senza disturbare. Aggiunto controllo aggiornamenti al tocco.

## [4.113.3] – 2026-10-24

### Corretto
- **Allineamento e collegamento totale contatori e risorse di classe**:
  - **Ira Barbarica**: il pulsante di attivazione in Combattimento si sincronizza in tempo reale con il contatore `Ira` in `Risorse di classe` scalando l'uso e riflettendo le risorse disponibili.
  - **Ispirazione Bardica**: il pulsante di tiro in Combattimento scala 1 uso dal contatore `Ispirazione Bardica` in `Risorse di classe` e mostra gli utilizzi rimanenti.
  - **Punizione Divina (Smite)**: corretto il consumo dello slot incantesimo su `scheda.slotIncantesimo` al momento del colpo.
  - **Riposo Breve per Warlock Multiclasse**: garantito il recupero degli slot di Magia del Patto (fino al 5° cerchio) anche se il Warlock è una classe secondaria nel multiclasse.

### Modificato
- **Barra in alto a scomparsa - Ritorno alle emoticon classiche**: ripristinate le amate emoji tradizionali (`🆙`, `🗑`, `🎲`, `🔍`, `🌗`/`☀️`/`🌙`, `📜`, `🗺️`, `⚔️`, `☁️`) su tutti i pulsanti della barra superiore desktop e mobile hub.
- **Forma Selvatica / Metamorfosi - Rimozione statistiche caratteristiche dal banner superiore**: rimosso il riquadro ridondante delle 6 caratteristiche dal banner in alto, ora consultabili e tirabili direttamente nella colonna caratteristiche aggiornata sulla destra con badge dedicato.

## [4.113.1] – 2026-10-24

### Modificato
- **Forma Selvatica / Metamorfosi - Rimozione PF duplicati**: rimossa completamente la barra dei Punti Ferita e i pulsanti rapidi dal banner superiore della trasformazione. Tutti i PF (forma animale vs base PG) sono gestiti esclusivamente nel box vitale in basso.
- **Banner superiore dedicato a bonus e attacchi**: il banner superiore conserva e valorizza i bonus delle 6 caratteristiche della bestia (con tiri d20 interattivi), i sensi e tratti speciali, e le schede delle azioni/attacchi della trasformazione (tiri per colpire, danni diretti e CD salvezza).

## [4.113.0] – 2026-10-24

### Aggiunto
- **Integrazione nativa di Forma Selvatica e Metamorfosi**: rimossa la schermata/banner separata ridondante e trasferite tutte le statistiche nelle sezioni native della scheda.
- **Punti Ferita dedicati della Forma**: i PF della bestia sono tracciati direttamente nella sezione nativa Punti Ferita, mantenendo chiaramente distinti e preservati i PF base del personaggio umanoide.
- **Auto-ritrasformazione a 0 PF (Regola PHB 5e)**: quando i PF della forma animale scendono a 0 o meno (tramite pulsanti rapidi, modifica manuale o danni subiti), il personaggio ritorna automaticamente alla forma umanoide normale, applicando eventuali danni in eccesso direttamente ai PF base del druido.
- **Caratteristiche nelle Caratteristiche**: la griglia delle 6 caratteristiche mostra i valori sostituiti dalla bestia (FOR, DES, COS) contrassegnati con badge dedicato `🐾 Forma`, mentre le caratteristiche mentali (INT, SAG, CAR) e quelle base rimangono intatte.
- **Azioni e Combattimento adattabili**: in forma animale la tabella combattimento nasconde le armi e gli incantesimi umanoidi non utilizzabili, mostrando invece le azioni e gli attacchi della bestia con tiri per colpire e danni diretti.
- **Reazione Attacco di Opportunità della Bestia**: calcolato automaticamente l'attacco di opportunità con il morso/becco/artigli della bestia con portata e danni corretti, escludendo gli incantesimi di reazione.
- **Avviso sezione Incantesimi**: banner informativo nella sezione magia che segnala l'indisponibilità del lancio degli incantesimi in forma animale preservando la concentrazione attiva.

## [4.112.6] – 2026-10-24

### Modificato
- **Testi completi degli incantesimi (100% ufficiali D&D)**: arricchito l'intero database (`INCANTESIMI_DB`) con i testi originali e integrali del manuale/SRD ufficiale in italiano, inclusi tutti i paragrafi di regole, opzioni, tiri salvezza e scaling "Ai Livelli Superiori" / "Potenziamento per i Trucchetti".
- **Nuvolette incantesimi non troncate**: eliminato il limite di 2 frasi / 320 caratteri per gli incantesimi sia nella lista degli incantesimi sia nella tabella combattimento, mostrando la descrizione integrale e completa.
- **Finestra di dettaglio nuvoletta**: allargata la larghezza massima del modal info (`maxWidth: 500px`) per una lettura confortevole e scorrevole dei testi completi.

## [4.112.5] – 2026-10-24

### Modificato
- **Forma Selvatica**: rimosso il pulsante `[ ? ]` dalle Risorse di Classe per uniformità e pulizia visiva con tutte le altre risorse.
- **Catalogo Bestie ed Evocazioni**: i nomi delle creature non vengono più troncati con ellissi (`...`), supportando il testo a capo su due righe e larghezza minima aumentata (`150px`).

## [4.112.4] – 2026-10-24

### Modificato
- **Azioni e attacchi della bestia in Forma Selvatica**: disposti su griglia a due colonne responsive (`repeat(auto-fit, minmax(280px, 1fr))`), mantenendo le azioni descrittive o a piena descrizione (es. Attacco Multiplo) a tutta larghezza.
- **Badge Tiro Salvezza (CD)**: spostato dalla testata della scheda della bestia direttamente sulla riga delle azioni di attacco, allineato con "Tiro per colpire" e "Danni", sia nella scheda principale sia nel modal di dettaglio bestia.
- **Taglia del personaggio**: rimosso il badge ridondante `[Bestia]` / `[Metamorfosi]` accanto alla taglia.
- **Allineamento reazioni nella tabella combattimento**: rimosso il pulsante rosso `[ ✕ ]` dalle righe di reazione per mantenere un perfetto allineamento verticale dei tasti `[ Usa ]`.
- **Anagrafica profilo**: rimosso `overflow-wrap: anywhere;` per impedire la sillabazione errata a metà parola (es. `BACKGROUN-D`, `Gran-de`), impostando `white-space: nowrap` sulle etichette e `overflow-wrap: break-word` sui valori.
- **Araldi del Segreto**: rimosso il pulsante modifica `✎` accanto ai privilegi di campagna per evitare caratteri spuri.

## [4.112.3] – 2026-10-21

### Modificato
- **Tema del personaggio al posto del generico** per barra in alto e combat tracker: fondo e bordo seguono i
  colori della classe del PG aperto (`--c-bordo-barra`). Il menu iniziale resta sul tema generico.
- **Stessa larghezza da ridotti**: il combat tracker ha ora la larghezza della barra in alto (prima, sotto
  i 1100 px di finestra, era 8 px più largo).
- **Combat tracker**: tolto il tasto ▲ per ridurlo (si riduce con ⚔️ nella barra).
- **Tiro con vantaggio/svantaggio**: tolto il punto iniziale, dadi tra parentesi tonde — `vantaggio (13, 11) → 13` —
  e riga un po' più in basso.

- **Menu iniziale**: "Ripristina backup" → "Ripristina" ed "Esporta backup" → "Esporta".

### Corretto
- Il test dell'animazione della barra a scomparsa non dipende più dal fotogramma (era instabile in CI).

## [4.112.2] – 2026-10-21

### Modificato
- **"I miei personaggi" nel menu a tendina del personaggio**: l'ultima voce del menu a tendina in cima alla
  scheda ("I miei personaggi…") apre il menu iniziale con l'elenco dei personaggi (colore di classe e
  cestino per eliminarli). Nel menu iniziale è sparito il pulsante "I miei personaggi ▾": dalla 🏠 il
  menu si apre senza elenco. Scegliere la voce non cambia il personaggio attivo.

## [4.112.1] – 2026-10-21

### Risolto
- **Sblocco overlay di caricamento dal cloud**:
  - Aggiunto timeout di sicurezza automatico di 4,5s sull'overlay di sincronizzazione per impedire che l'app rimanga bloccata all'infinito su "Caricamento dei personaggi dal cloud…".
  - Aggiunto pulsante esplicito "Chiudi e continua" e chiusura al tocco sullo sfondo per permettere sempre di proseguire immediatamente con i personaggi locali.
  - Applicato timeout di rete a 4,5s alle chiamate di sincronizzazione con il Worker (`fetchConTimeout`).
- **Sblocco test E2E e CI/CD**:
  - Escluso l'indicatore watermark discreto dai controlli automatici di contrasto WCAG (essendo un elemento decorativo/incidentale a bassissima opacità su richiesta).
  - Allineati i test Playwright delle finestre alla rimozione del pulsante Cronologia dalla home.

## [4.112.0] – 2026-10-20

### Aggiunto & Ottimizzato
- **Scala tipografica unificata per tutta la scheda**:
  - **Intestazioni sezioni principali**: allineate a `16px` con font classico pergamena (`Cinzel` / `var(--font-title)`).
  - **Sottocategorie e gruppi**: unificate a `12px` in maiuscoletto/uppercase con contrasto e colore tema (Trucchetti, Incantesimi, Cerchi, Azioni, Azioni Bonus, Reazioni, Privilegi di Classe/Sottoclasse, Tratti di Specie, Talenti, Sintonia, Monete, Soglie e Poteri).
  - **Nomi degli elementi**: unificati a `13px` in grassetto pieno (`700`) per incantesimi, armi/attacchi, oggetti dell'inventario, invocazioni e privilegi.
- **Icone e simboli a dimensione uniforme in tutte le sezioni**:
  - Tutti i badge grafici tematici (`IconaAzione`, `IconaOggetto`, `IconaRunica`, `IconaFantasy`) uniformati a `22px` con padding e contenitori allineati in ogni riga della scheda.
- **Apertura e transizione ultra-rapida di Combat Tracker e barre a scomparsa**:
  - Eliminato ogni delay artificiale (rimossi i 250ms di ritardo transizione) e velocizzata l'animazione di scorrimento su/giù a `0.14s cubic-bezier(0, 0, 0.2, 1)`, rendendo l'apertura e chiusura del Combat Tracker e delle barre fisse istantanee e scattanti.

## [4.111.2] – 2026-10-20

### Risolto
- **Risolto blocco deploy GitHub Pages in CI**:
  - Corretto avviso ESLint `no-misleading-character-class` e ripulite variabili in `IconaFantasy.jsx` che causavano il fallimento del job di linting in GitHub Actions CI, sbloccando così l'esecuzione del workflow di deploy automatico su GitHub Pages.

### Modificato
- **Scritta della versione copiabile con un tocco**:
  - La scritta della versione in basso a destra è ora selezionabile (`user-select: all`) e cliccabile/toccabile per copiare all'istante `v4.111.2` negli appunti, con feedback visivo temporaneo `(copiato!)` in verde e controllo immediato per forzare l'aggiornamento.

## [4.111.1] – 2026-10-20

### Modificato
- **Rinominata la sezione della scheda da "Equipaggiamento" a "Inventario"**:
  - Aggiornata l'etichetta del titolo della sezione della scheda (`sez.equipaggiamento`) in **"Inventario"** (e **"Inventory"** per la lingua inglese), in perfetta sintonia con la struttura dati e la terminologia GDR.

## [4.111.0] – 2026-10-20

### Aggiunto
- **Lista apribile a tendina dei manuali e fonti direttamente nella home**:
  - Il pulsante `Manuali e fonti` nel menu iniziale si espande ora come una comoda lista a fisarmonica (`▴` / `▾`) con tutti i manuali di gioco (PHB 2024, PHB 2014, Tasha, Xanathar, Fizban & Mostri, Araldi del Segreto).
  - Possibilità di attivare e disattivare i singoli manuali con un solo tocco istantaneo direttamente dall'elenco inline, con link diretto per preset rapidi e dettagli avanzati.

### Rimosso
- **Rimossa la cronologia delle versioni dalla home**:
  - Eliminato il pulsante "Cronologia versioni" dalla sezione Backup del menu iniziale per una home ancora più pulita, essenziale e focalizzata sui personaggi e sulle azioni di gioco.

## [4.110.5] – 2026-10-20

### Ottimizzato
- **Indicatore versione invisibile ad atmosfera intatta & Riconfigurazione Araldi**:
  - **Watermark versione in basso a destra**: eliminato il bordo e lo sfondo a scatola; il testo si adatta ora in modo quasi trasparente (`opacity: 0.18`) e si fonde perfettamente su qualunque sfondo (foresta, pergamena, caverna, temi scuri o chiari) senza distrarre dall'atmosfera di gioco; al passaggio del cursore torna temporaneamente a piena leggibilità.
  - **Pannello Araldi del Segreto nel tema della classe**: rimosse le cornici marroni opache; le scatole e le intestazioni adottano lo stile nativo della classe e della scheda, mentre l'arancione ambra luminoso (`#ff9f1a` con glow) valorizza selettivamente i rombi dei Segreti, la barra del Debito, le perle/pallini d'uso dei privilegi e i badge di soglia.

## [4.110.4] – 2026-10-20

### Ottimizzato
- **Rimosso bordo e sfondo arancione invasivo sulle righe degli incantesimi con poteri del Patrono / Araldi**:
  - Le righe degli incantesimi mantengono ora la sobria eleganza standard del resto della scheda (nessun contorno né sfondo arancione/marrone che appesantisca la visuale).
  - Il riconoscimento visivo dei poteri e incantesimi del Patrono / Araldi è affidato esclusivamente all'**icona dell'Occhio Runico Onnisciente**.
  - **L'Occhio Runico del Patrono** è stato reso ultra-luminoso e incandescente (ambra aranciata solare brillante `#ff9f1a` / ciano etereo `#00f5ff` con glow multilivello e drop-shadow vibrante), risaltando immediatamente sul tema scuro o chiaro senza sporcare la riga.

## [4.110.3] – 2026-10-20

### Aggiunto
- **Icone differenziate per Trucchetti e Incantesimi di livello con colorazione elementale dinamica**:
  - **Trucchetti (livello 0)**: utilizzano icone vettoriali dedicate con silhouette a scintilla/stella a 4 punte, cristallo elementale o freccia/globo compatto.
  - **Incantesimi di livello (1° - 9°)**: utilizzano icone vettoriali avanzate ad alta definizione (fiamme complesse, comete/meteoriti, sfere celesti solari, nubi tossiche dense, vortici psionici, sigilli arcani complessi).
  - **Colorazione per tipo di danno ed elemento**:
    - Fuoco: arancione brace viva (`#ff6b35`).
    - Freddo/Gelo: ciano ghiaccio glaciale (`#00d2d3`).
    - Fulmine: giallo saetta (`#fed330`).
    - Tuono: azzurro d'urto atmosferico (`#45aaf2`).
    - Acido / Veleno: verde smeraldo tossico (`#20bf6b` / `#26de81`).
    - Necrotico: viola spettrale profondo (`#a55eea`).
    - Radioso: oro radiante celestiale (`#f7b731`).
    - Forza: ametista/fucsia cinetico (`#d980fa`).
    - Psichico: corallo cremisi mentale (`#fc5c65`).
    - Cura / Rigenerazione: verde smeraldo sacro con Cuore (`#38ef7d`).
    - Arcano Trucchetto: azzurro cielo astrale (`#70a1ff`).
    - Arcano Incantesimo di livello: oro dorato nobile (`#d4a017`).
  - Integrazione automatica con il catalogo SRD `datiIncantesimo` per rilevare livello e tipo di danno su qualsiasi incantesimo, sia nella lista magie che nel pannello combattimento/azioni.

## [4.110.2] – 2026-10-20

### Ottimizzato
- **Apertura ultra-rapida e fluida di Combat Tracker, barra a scomparsa e menu**:
  - Eliminato il ritardo artificiale (delay di 100ms e 240ms) sull'opacità e sull'animazione dei controlli interni del Combat Tracker e della barra superiore: ora la finestra risponde all'istante al click o all'avvicinamento del cursore.
  - Velocizzata la transizione di salita/discesa (`transform`) da `0.38s` a uno scattante `0.20s` con curva `cubic-bezier(0.16, 1, 0.3, 1)` ad alta reattività e senza scatti.
  - Aggiunta animazione di ingresso immediata con accelerazione hardware (`modal-scivola-su`) per il menu mobile e i pannelli a comparsa.

## [4.110.1] – 2026-10-20

### Corretto
- **Uniformità dimensionale delle icone a tema (22px) in tutte le sezioni**:
  - Standardizzata la grandezza dei badge vettoriali su `22px` (`DIMENSIONE_ICONA_SEZIONE`) in tutte le aree della scheda: Azioni, Incantesimi, Invocazioni Occulte, Poteri del Patrono, Araldi del Segreto, Inventario ed Equipaggiamento, Reazioni e Popup di dettaglio.
  - Implementata la logica di priorità a cascata per i simboli:
    - **Cure e ripristino PF** ricevono sempre il **Cuore** verde smeraldo vivo (sia incantesimi come *Cura Ferite*, che tratti come *Imposizione delle Mani* o pozioni).
    - **Poteri del Patrono, Invocazioni Occulte e Araldi** ricevono l'**Occhio Runico Onnisciente** con bagliore arcano ciano/viola.
    - **Reazioni e difese** ricevono lo **Scudo**.
    - **Magie elementali** seguono il proprio elemento (fuoco, gelo, fulmine, radioso, necrotico, veleno).
    - **Trucchetti generici** usano la Scintilla Arcana, mentre gli incantesimi di livello generici usano il Grimorio runico.

## [4.110.0] – 2026-10-20

### Aggiunto
- **Sostituzione completa emoji con icone fantasy vettoriali (Game-Icons / SVG a tema)**:
  - Eliminazione di tutte le emoji generiche di sistema nei popup di dettaglio azioni/incantesimi (es. Morsa del Gelo, reazioni, magie), sostituite da icone SVG a tema scalabili con colori coerenti (es. ciano per gelo, oro per sacro, cremisi per fuoco/sangue).
  - Nuove icone vettoriali RPG per la barra superiore e mobile hub (`IconaUI` per dado d20, livello, cestino, cerca, pergamena, tema, mappa, spade incrociate, cloud).
  - Combat Tracker completamente vettoriale: token iniziativa (`dado`), area (`esplosione`), pedine combattenti (`mago`, `bestia`, `teschio`), ferite e tiri salvezza contro morte (`teschio`), punti ferita temporanei (`scudo`).
  - Filigrana caratteristiche nei blocchi scheda rigenerata con glifi vettoriali eleganti al posto delle emoji giganti.
  - Pulizia automatica residuale `rimuoviEmoji` per titoli e descrizioni per garantire la totale assenza di emoji native anche su testi storici o personalizzati.

## [4.109.4] – 2026-10-20

### Corretto
- **Apertura automatica del Combat Tracker da sotto**:
  - Quando il combat tracker è aperto (`combat.aperto`), si apre ed emerge in automatico da sotto con il bordo radioso dorato e resta visibile e accessibile sullo schermo.
  - Cliccando sul pulsante ⚔️ (dalla barra superiore o direttamente dalla sezione Combattimento nella scheda Azioni) o toccando la striscia/maniglia inferiore, il tracker si auto-apre immediatamente e fluidamente.
  - Quando ridotto con `▲` o ⚔️, scivola morbidamente in basso lasciando solo la discreta maniglia dorata, continuando a fare capolino al passaggio del cursore.

## [4.109.3] – 2026-10-20

### Corretto
- **Contrasto badge versione per accessibilità WCAG AA/AAA**: fondo solido ad alto contrasto (`#12171f`), testo oro chiaro (`#f0c050`) e bordo definito (`#7c5c16`) con contrasto superiore a 10:1 su qualsiasi ambientazione (chiara e scura), garantendo il passaggio istantaneo dei test di accessibilità axe-core in CI.

## [4.109.2] – 2026-10-20

### Aggiunto
- **Indicatore versione fluttuante in basso a destra**: badge compatto, discreto e leggibile su qualsiasi sfondo (`v4.109.2`) visibile in modo permanente nell'angolo inferiore destro dello schermo per verificare a colpo d'occhio l'allineamento della versione dell'app.

## [4.109.1] – 2026-10-20

### Corretto
- **Allineamento e2e e tempi di transizione barra e combat tracker**: ottimizzati i tempi di dissolvenza opacità e l'innesco di scorrimento (18px) per garantire il passaggio immediato della pipeline CI e il deploy automatico su GitHub Pages.

## [4.109.0] – 2026-10-20

### Aggiunto
- **Formula ibrida per le icone fantasy (Game-Icons.net + Glifi Runici)**:
  - **Armi, Attacchi e Azioni di Combattimento**: icone vettoriali Game-Icons.net in micro-badge ad altissima definizione per tutte le tipologie di armi (spadone a due mani, stocco, pugnale, ascia da guerra, martello, lancia, balestra, arco, bastone, armi ad asta e spade incrociate). Il tocco/clic sull'icona apre istantaneamente il selettore per cambiare arma o consultare i dettagli.
  - **Incantesimi e Trucchetti**: silhouette Game-Icons.net coordinate per elemento e scuola (palla di fuoco, dardi incantati, gelo, fulmine, cura/sacro, necrotico, veleno, arcano e grimorio) presenti sia nella sezione combattimento che nel catalogo degli incantesimi.
  - **Oggetti e Inventario**: icone chiare in stile Game-Icons per pozioni, pergamene, armature, armi e manufatti magici.
  - **Glifi Runici (Neon Arcani)**: sigilli cosmici ed esoterici per la sezione *Poteri / Debito del Patrono / Araldi del Segreto* (Runa del Disfacimento, Sigillo dell'Occhio Onnisciente, Patto di Sangue e Salvezza Arcana) con bagliore neon ciano/viola che risalta l'aura aliena e misteriosa dei poteri occulti.

## [4.108.6] – 2026-10-20

### Modificato
- **Sporgenza simmetrica combat tracker e barra in alto**: a riposo la maniglia del combat tracker sul fondo sporge esattamente di 14 px come quella superiore, con maniglia orizzontale dorata simmetrica e perfettamente centrata.
- **Bordo di attivazione combat tracker**: all'apertura il combat tracker attiva un bordo dorato radioso con aura e bagliore superiore (`box-shadow` e riflesso interno 3D) che ne sottolinea visivamente l'entrata in combattimento.
- **Fluidità massima a 60/120 fps**: transizioni con curva a molla naturale `cubic-bezier(0.16, 1, 0.3, 1)`, accelerazione hardware GPU (`translate3d`, `will-change`), dissolvenza del contenuto sincronizzata al movimento e zone di innesco mouse allargate a 24 px per un'apertura istantanea e senza esitazioni.

## [4.108.5] – 2026-10-20

### Aggiunto
- **Combat tracker a scomparsa (stile barra in alto)**: quando il combattimento è attivo (`combat.attivo`), il tracker in basso adotta la stessa elegante meccanica a scomparsa della barra superiore. A riposo resta visibile solo una discreta striscia con la maniglia centrata sul bordo inferiore; avvicinando il cursore (o passando il mouse/Tab sul fondo), il tracker scorre fluidamente verso l'alto ed è subito pronto per azioni, turni e danni. Quando il cursore si allontana, scivola morbidamente indietro liberando la visuale della scheda.

## [4.108.4] – 2026-10-20

### Modificato
- **Combat tracker a larghezza scheda**: il combat tracker aperto si allinea alla larghezza massima della scheda (1080 px), centrato a schermo con angoli superiori arrotondati.
- **Controlli combat tracker**: ordinati con chiarezza sulla destra con cluster strumenti tattici (Iniziative, Ordina, Area) e comandi di gestione finestra.
- **Rimozione barra/pillola ridotta in basso**: rimosso l'indicatore d'iniziativa fluttuante in basso a destra; il combat tracker si apre e si gestisce unicamente dalla sezione dedicata nella barra dei menu in alto (tasto ⚔️).
- **Nome file backup roster**: il download del backup completo dei personaggi ora usa il formato compatto con data e versione `AAAAMMGG_TDD_ALL_vX.X.json` (es. `20261020_TDD_ALL_v4.108.4.json`).

## [4.108.3] – 2026-10-16

### Modificato
- **Combat tracker, frecce**: aperto, il tasto per ridurlo è un ▲ al posto del "−"; ridotto, la pillola mostra
  ▼. Come nel resto dell'app: ▲ = aperto (si chiude), ▼ = chiuso (si apre).

## [4.108.2] – 2026-10-15

### Corretto
- **Barra a scomparsa, animazione vera**: lo stile in linea della sezione (`styles.panel`) aveva una sua
  `transition` che vinceva su quella del CSS, così la barra scattava di colpo invece di scorrere e le icone
  restavano visibili nella striscia mentre sfumavano. Ora le transizioni della barra sono `!important`:
  chiudendo, prima spariscono le icone e poi la barra sale; aprendo, la barra scende vuota e le icone
  compaiono alla fine. Nuovo test che campiona l'animazione fotogramma per fotogramma.

## [4.108.1] – 2026-10-15

### Modificato
- **Barra a scomparsa più pulita**: chiudendosi, le icone spariscono prima che la barra salga (prima
  per un attimo se ne vedevano i pezzi nella striscia). Angoli tutti arrotondati.
- **Barra in alto e combat tracker sul fondo della scheda del PG corrente** (`--c-pg-panel`), tasti
  della barra compresi; il bordo resta quello del tema generico. Il menu iniziale resta sul tema base.
- **Combat tracker ridotto più corto**: "Round 1 · Vaelion" senza "Turno di"; largo al massimo quanto il
  margine accanto alla scheda, così non le finisce sopra (il nome lungo va in ellissi).

## [4.108.0] – 2026-10-15

### Aggiunto
- **Barra in alto a scomparsa** (computer col mouse): resta una striscia sottile con una maniglia;
  avvicinando il cursore alla cima dello schermo la barra scende con un'animazione e risale poco dopo
  che il cursore se ne va (anche col Tab da tastiera si apre). La scheda sale nello spazio liberato.
  Su telefono e tablet la barra resta sempre visibile. Test in `e2e/barra-scomparsa.spec.js`.

### Modificato
- **Sfondi più vivi**: lo sfondo vaga su un percorso a più tappe (50 s invece di 70 s, spostamenti e
  zoom più ampi, con margine sempre sufficiente ai bordi) e sopra scorre una luce morbida. Solo
  trasformazioni e opacità; fermo con "riduci movimento".
- **Tasti della barra in alto**: tutti con il fondo della barra e un sottile bordo del colore del bordo
  della barra, in ogni stato. Sincronizzazione e combattimento in corso sono un pallino colorato
  nell'angolo del tasto; il campanello degli avvisi suona ma non lampeggia più d'oro. Su telefono anche
  ☁️, 🎲, ⚔️ e Menu seguono lo stesso stile.

## [4.107.4] – 2026-10-15

### Corretto
- **Worker, modelli Gemini**: provato con una chiave vera, `gemini-2.5-flash` è ritirato (404) e
  `gemini-flash-latest` a volte risponde 503; ora si parte da `gemini-3.8-flash` (una scheda letta in
  circa 20 secondi). Se i nomi noti non rispondono, la ricerca automatica prova prima i
  `gemini-<versione>-flash` stabili dal più nuovo e solo dopo omni/preview, che sul piano gratuito danno 429.

## [4.107.3] – 2026-10-15

### Modificato
- **Menu iniziale, bordi unificati**: tutti i tasti del menu hanno il bordo del tema generico (lo stesso
  del pannello, della barra in alto e del combat tracker). Il tasto della sincronizzazione non cambia più
  bordo e colore del testo: lo stato (attiva, da inviare, spenta) è un pallino colorato accanto alla scritta.
- **Etichette più corte**: "Backup e sincronizzazione" → "Backup", "Avvisi (!)" → "Avvisi",
  "Manuali e fonti (N attivi)" → "Manuali e fonti (N)".

## [4.107.2] – 2026-10-15

### Modificato
- **Tema generico unico**: menu iniziale, barra in alto e combat tracker (aperto e ridotto) usano lo
  stesso grigio e lo stesso bordo, quelli del menu iniziale (`--c-tema-sfondo`, `--c-tema-bordo` in
  `stileTemaBase`). Tolto il grigio a parte della barra in tema scuro e il bordo oro del tracker.
- **Menu iniziale tutto nello schermo**: niente barra di scorrimento; tasti affiancati (Personaggio
  casuale e Manuali, Importa ed esporta e Backup, Dati e backup su una riga), spaziature più strette,
  il pannello parte sotto la barra fissa (prima su telefono la barra copriva il titolo). Sugli schermi
  bassi i tasti si stringono ancora un po'.

## [4.107.1] – 2026-10-15

### Aggiunto
- **Import con Google Gemini, gratis**: il Worker ora usa come primo fornitore Gemini (piano gratuito di
  AI Studio, solo una chiave `GEMINI_API_KEY`, nessuna carta), che legge immagini e PDF a più pagine in una
  richiesta sola ed è molto più preciso dei modelli gratuiti di Workers AI sulle icone e sulle tabelle.
  Cascata di modelli (`GEMINI_MODEL` o predefiniti), passaggio al successivo su 404/429, e se nessun nome
  noto risponde il Worker elenca i modelli e prova i "flash" più recenti da solo (`trascriviGemini`,
  `estraiJsonScheda`, test con `fetch` finto). Ordine: Gemini → Workers AI → Ollama → Anthropic.
  Va ripubblicato il Worker; istruzioni in `worker/LEGGIMI.md`.

## [4.107.0] – 2026-10-15

### Corretto
- **Import da PDF/immagini: la Maestria andava persa.** Il Worker scrive la Maestria come "2", ma nell'app
  il 2 è solo un marcatore d'origine (vale ×1) e la Maestria è il 3 (×2): le doppie competenze (es. Inganno
  +8 e Furtività +13 di Elevorn) arrivavano come competenze semplici. Ora si converte.

### Aggiunto
- **Le icone si controllano con i numeri** (`src/rules/importSchede.js`): il Worker ora legge anche i totali
  stampati sulla scheda (`abilitaTotali`, `tiriSalvezzaTotali`) e l'app ricava da sola chi è competente
  (totale − modificatore = 0, competenza o il doppio) senza fidarsi di stelle e cerchietti. Senza totali, se
  quasi tutte le abilità risultano accese si azzerano (errore sulle stelle) e valgono le competenze del
  background. A fine import un avviso elenca cosa è stato corretto.
- **Unione delle schermate prima del controllo**: Main + Skills dello stesso personaggio si uniscono e solo
  dopo si verificano i totali (la tab Skills da sola non ha i punteggi); i totali di schermate diverse si
  fondono.
- **"Fighter 1 / Ranger 6 / Rogue 3"** e le diciture italiane tipo "Spadaccino 4 / Warlock 1" (sottoclasse al
  posto della classe → Ladro, Spadaccino) si leggono in classe, livello e multiclasse.
- **Prompt del Worker**: regola "numeri prima delle icone", niente 10 o livello 1 inventati su schermate
  parziali, guida per la scheda cartacea italiana a 4 pagine. **Per usarlo va ripubblicato il Worker**
  (`cd worker && npx wrangler deploy`); le correzioni dell'app funzionano anche col Worker vecchio.

### Modificato
- **Combat tracker**: "−" (minimizza) e "✕" (chiudi) hanno la stessa forma tonda con contorno della ✕
  della pillola ridotta.

## [4.106.1] – 2026-10-15

### Aggiunto
- **Sfondo con un leggero movimento**: un "respiro" lentissimo (zoom e scivolamento di pochi punti
  percentuali, 70 secondi avanti e indietro) sul livello dello sfondo, solo con trasformazioni
  (GPU, costo minimo). Si ferma con "riduci movimento" del sistema.

### Modificato
- **Classe Armatura**: il menu Copertura ha la stessa larghezza del menu del tipo di armatura
  (88% del riquadro, a tutta larghezza sul telefono), e "base 14", scudo e "+1" sono più distanziati.

## [4.106.0] – 2026-10-15

### Aggiunto
- **Il manuale Araldi del Segreto si accende solo con una password** (te la dà il Master), da
  Menu → Manuali e fonti: il tasto chiede la password; spegnerlo no. Si confronta l'impronta
  SHA-256 della password in minuscolo (`passwordAraldiGiusta` in `dati5e.js`), senza distinguere
  le maiuscole: è una barriera leggera, l'app gira nel browser.

### Modificato
- **Il riquadro "Poteri" sotto le Risorse di classe esiste solo col manuale Araldi attivo**
  (altrimenti non c'è nemmeno vuoto). Il pulsante "Ripristina i Poteri della campagna" compare solo
  col manuale; il manuale non si accende più da solo (né all'apertura di una scheda con i poteri
  degli Araldi, né col ripristino) e la lista ampliata si aggiunge solo col manuale attivo.
- **Sezioni aperte**: aprendo un personaggio Competenze e Risorse di classe sono sempre aperte;
  Poteri parte chiusa e poi ricorda l'ultima scelta.
- **Classe Armatura**: l'ordine è Copertura (più stretta), tipo di armatura, riga "base 14 / scudo".
  Tolta la voce "CA Manuale" dal menu del tipo di armatura (resta solo ai personaggi che già la usano).
- **Combat tracker**: solo l'iniziativa e il nome del personaggio hanno i colori della sua classe
  (nella scheda del tracker e nella pillola ridotta nel suo turno); il resto è sul tema base.
- **"CA +valore" sempre così** sugli oggetti: "(CA +14)" per le armature (prima "(CA 14)"), "(CA +2)",
  "(CA +1)"; un "(CA 14)" scritto a mano nel nome si legge da lì e si mostra uguale, e il compendio
  dice "(CA +11)" invece di "(CA base 11)".

## [4.105.7] – 2026-10-14

### Corretto
- **"Artefice" compariva due volte** nella scelta della classe in creazione del personaggio:
  era già nell'elenco base (`NOMI_CLASSI`) e il codice lo aggiungeva ancora col manuale Tasha.
  Ora un solo elenco (`classiDisponibili`): l'Artefice c'è una volta sola e solo col manuale
  Tasha attivo (prima, con Tasha spento, compariva lo stesso). Vale anche per multiclasse,
  Level Up e "Personaggio casuale".

## [4.105.6] – 2026-10-14

### Modificato
- **Riquadro Classe Armatura**: il numero della CA è centrato nello spazio libero fra il titolo e i
  controlli sotto, e il menu "Copertura" è più stretto (78%) e centrato.

## [4.105.5] – 2026-10-14

### Aggiunto
- **✕ sulla pillola del combat tracker ridotto** per chiudere il combattimento, con la stessa
  conferma del tracker aperto; il clic non riapre il tracker.
- **Sfondo blu per gli oggetti magici** (token `--c-magico`): sulla riga dell'inventario, sulla
  sua riga dell'effetto e negli slot di "Oggetti magici sintonizzati". È magico un oggetto con un
  effetto meccanico, che richiede sintonia o che è sintonizzato.

### Modificato
- **Barra in alto grigio scuro** nel tema scuro (non più nera), così si stacca dallo sfondo
  della scheda.
- **Anagrafica sempre leggibile per intero**: etichette (BACKGROUND, ALLINEAMENTO...) e valori
  (Sottoclasse, Classe...) vanno a capo invece di tagliarsi con "…"; le etichette si
  rimpiccioliscono con la larghezza (container query); la colonna di Allineamento è più larga e
  su tablet il blocco PE non esce più dal bordo. Misurato da 390 a 1920 px con i testi più lunghi.
- **Contorno di focus dei tasti della barra neutro** (grigio) invece che dorato: l'anello dorato
  dopo una conferma o un tasto da tastiera sembrava un tasto "acceso" (es. giorno/notte).
- **Menu iniziale**: tolto il secondo titolo "I miei personaggi" sopra la lista.
- **Pillola del combat tracker sempre sul tema base**, anche quando è il turno del personaggio.
- **Niente più ✕ per eliminare gli attacchi** di armi e incantesimi: spariscono da soli. L'arma
  se disequipaggi o togli l'oggetto (già così); l'incantesimo se lo togli dalla lista o non è più
  preparato, e torna se l'incantesimo torna (`attaccoIncantesimoAttivo`). Gli incantesimi che
  prima si "nascondevano" a mano tornano visibili. La ✕ resta solo per un attacco "orfano" (non è
  un incantesimo e non c'è l'oggetto in inventario, es. aggiunto dal compendio).

## [4.105.4] – 2026-10-14

### Modificato
- **Barra in alto sul tema base dell'app**, come il menu e il combat tracker, non coi colori
  della classe del personaggio.
- **Modificatore e punteggio delle caratteristiche nel colore del loro bordo** (il "4" di
  Forza e il "4 → 19", il "2" di Destrezza...), leggermente avvicinati all'inchiostro del tema
  per restare leggibili su ogni ambientazione.

## [4.105.3] – 2026-10-14

### Modificato
- **Combat tracker sul tema base dell'app**, non sui colori della classe: lo stesso tema del
  menu iniziale (`stileTemaBase`). Prendono i colori della classe solo i riferimenti al
  personaggio: la sua scheda nel tracker e la pillola ridotta quando è il suo turno
  (`stileColoriPg`, dalle variabili `--c-pg-*`). Nemici, alleati e le pillole del loro turno
  restano sul tema base.

## [4.105.2] – 2026-10-14

### Modificato
- **Lista dei personaggi nel menu nei colori della classe**: ogni riga ha la barra a sinistra,
  il fondo appena tinto e il nome della classe nel colore della sua classe (verde Druido,
  rosa Bardo, viola Stregone, arancio Guerriero, blu Mago...), leggibile su tema chiaro e scuro.

## [4.105.1] – 2026-10-14

### Modificato
- **Card "Ultimo usato" del menu nei colori della classe** del personaggio (verde per il
  Druido, arancio per il Guerriero...): è l'unica parte del menu che li usa, il resto resta
  sul tema base. La scheda esporta i colori della classe in variabili `--c-pg-*` che il tema
  base del menu non ridefinisce.

## [4.105.0] – 2026-10-14

### Modificato
- **Menu iniziale col tema base del progetto** (oro "Classica"), non coi colori della classe
  del personaggio corrente: le variabili del tema vengono ridefinite sul contenitore del
  menu (`stileTemaBase` in `App.jsx`, da `BASE_TEMA`).
- **Bordi delle caratteristiche più forti**: 1,5 px, colore quasi pieno anche a riposo.
- **TS nel colore della caratteristica**: i badge "Costituzione · CD 17" (incantesimi e
  attacchi), le CD delle azioni delle creature ("Saggezza · CD 20", lette da "TS Saggezza")
  e la CD del TS di concentrazione (Costituzione) prendono il colore del riquadro della
  caratteristica (`chiaveCaratteristica`, `caratteristicaDaTesto`, `coloreCaratteristica` in
  `componenti.jsx`).

## [4.104.0] – 2026-10-14

### Modificato
- **Caratteri uniformati in tutto il progetto**:
  - due famiglie sole: Cinzel per titoli ed etichette, Georgia per il testo. Le etichette
    della barra (SISTEMA, SCHEDA, SESSIONE) e dei titoletti del menu non sono più in
    monospace; le schermate d'errore non usano più il carattere di sistema; pulsanti e voci
    delle tendine ereditano Georgia. Il monospace resta solo nei codici di sincronizzazione e
    delle stanze, dove serve a distinguere 0 da O;
  - una scala di dimensioni: 10 · 11 · 12 · 13 · 14 · 16 · 18 · 22 px, più i numeri grandi
    (CA, PF, dadi). I valori fuori scala (9; 10,5; 11,5; 12,5; 13,5; 15; 19; 20; 21) sono
    stati portati al gradino più vicino; le voci delle tendine a 13 px invece dei 13,33 del
    browser;
  - menu iniziale: tutti i pulsanti con la stessa dimensione e lo stesso peso, solo "Nuovo
    personaggio" in evidenza; "Ultimo usato" con lo stesso titoletto delle sezioni.

## [4.103.1] – 2026-10-14

### Aggiunto
- **Un colore per ogni caratteristica** sul bordo del riquadro: Forza rosso mattone,
  Destrezza verde muschio, Costituzione ocra, Intelligenza blu, Saggezza viola, Carisma oro
  rosato (token `--c-car-*`, tema chiaro e scuro). A riposo il bordo è smorzato, al
  passaggio del cursore si accende con l'alone dello stesso colore.

### Modificato
- **Anagrafica in quattro colonne uguali** (schermi da 1100 px in su): le colonne passano in
  `stili.js` (`.anagrafica-riga-1/2`) e sono le stesse nelle due righe, quindi Sesso sta
  sopra Background, Razza sopra Classe, Taglia sopra Sottoclasse e Allineamento sopra i PE.
  Su tablet restano le colonne proporzionate (quelle uguali taglierebbero Sottoclasse e
  Allineamento).
- **Modificatore della caratteristica senza "+" e senza tiro**: il numero grande accanto a
  Forza, Destrezza... è solo da leggere; i TS si tirano dalla riga "Tiro salvezza", le prove
  dalle abilità.

### Rimosso
- La matita accanto alla velocità: la velocità la calcola l'app (specie, Poteri,
  sfinimento) e non si modifica a mano. Il clic sul valore apre movimento e salti.

## [4.103.0] – 2026-10-14

### Aggiunto
- **CA tra parentesi accanto agli oggetti** dell'equipaggiamento: "(CA 14)" per le armature,
  "(CA +2)" per gli scudi, "(CA +1)" per gli oggetti magici che danno CA; un +1/+2/+3 nel
  nome si somma (`etichettaCaOggetto`). Se il nome la riporta già non si ripete.
- **Scudo in Legnoferro** nel catalogo degli oggetti (3 kg, CA +2).
- **Colonne del Profilo allineate** (`src/ui/useAllineaProfilo.js`): Competenze finisce con
  Punti Ferita, Risorse di classe con CA/Riposo, Poteri con l'ultima fila dei riquadri. Si
  allunga il riquadro più corto; quello centrale solo di pochi pixel, così aprendo una sezione
  a sinistra la colonna centrale non viene stirata. Su mobile non cambia nulla.
- **Luce al passaggio del cursore** anche su Punti Ferita, CA, Riposo e le caselle sotto, come
  già per le sezioni e le caratteristiche.

### Corretto
- **Debito sparito dai Poteri**: il contatore Debito degli Araldi del Segreto stava solo nel
  "Potere del Patrono"; se quel potere mancava o era spento il Debito non compariva più, e il
  pulsante di ripristino restava nascosto perché gli Araldi c'erano. Ora torna da solo nel
  potere "Segreti e Debito" con l'ultimo valore noto (`garantisciDebitoAraldi`).
- **Taglia allineata a Sottoclasse** nell'anagrafica: le prime due colonne delle due righe
  sommano alla stessa larghezza.
- **Solo le bestie si assumono**: nella scheda di una creatura i tasti Forma Selvatica e
  Metamorfosi compaiono solo per le bestie del catalogo (non per evocazioni come Myrdhal,
  elementali, spiriti, famigli o mostri) e restano spenti, con il motivo, oltre i limiti:
  GS del livello da druido e volo/nuoto per la Forma Selvatica (`esitoFormaSelvatica`),
  GS fino al livello per la Metamorfosi (`esitoMetamorfosi`). La Forma Selvatica compare
  solo a chi ha livelli da druido.
- Test e2e della finestra Movimento: si apre dal valore della velocità (4.102.2).

### Modificato
- "Evoca / Aggiungi" diventa **"Evoca"** (scheda creatura, catalogo e sezione Compagni).
- **PE a filo del bordo destro**, come la tendina di Allineamento sopra (desktop).

### Rimosso
- Il pulsante "Recupera i Poteri dalla cronologia" nel riquadro Poteri (la Cronologia
  versioni resta nel menu).
- Il "+ 0" del bonus CA manuale accanto allo scudo: la CA extra la danno gli oggetti (✨).
  Resta visibile solo se una scheda vecchia ha un valore diverso da 0.

## [4.102.2] – 2026-10-14

### Modificato
- Velocità cliccabile per aprire il calcolatore di movimento, senza l'etichetta "Movimenti".
- "Archivio del Master" si chiama ora "Archivio".

## [4.102.1] – 2026-10-13

### Corretto
- **Versione nel menu**: attaccata alla "i" finale di "Tavolo dei Dadi" e sulla stessa linea
  di base delle lettere (niente spazio nel markup, `margin-left: 5px`), anche su iPhone dove
  lo spazio diventava largo.

## [4.102.0] – 2026-10-12

### Aggiunto
- **Danno ad area nel combat tracker**: il tasto "Area" apre una finestra con danno (numero
  o dadi, es. 8d6, tirabili lì), tipo di danno, "magico" e la lista di tutti i combattenti,
  nemici, te e i tuoi alleati, da spuntare (scorciatoie: tutti i nemici, io e alleati, tutti,
  nessuno). Per ognuno propone resistenza, immunità o vulnerabilità lette dai tratti della
  creatura, dalle resistenze/tratti di specie del PG o dalla scheda dell'alleato
  (`difesaControDanno` in `src/rules/scheda.js`; la difesa si può cambiare a mano), il TS
  superato dimezza, e si vede il danno finale riga per riga. Un solo aggiornamento applica
  PF temporanei, PF, TS contro morte e concentrazione del PG e i PF degli alleati.
- Il tasto per ridurre il combat tracker è un "−".

### Corretto
- Un PG nel combat tracker senza TS contro morte salvati mandava in errore la scheda.

## [4.101.1] – 2026-10-12

### Corretto
- **Combat tracker ridotto**: "Round 1 · Turno di Vaelion" al posto di "Di turno: Vaelion".

## [4.101.0] – 2026-10-12

### Corretto
- **Nuvolette che partivano a metà frase** (es. Chiaroveggenza: ") entro 1,5 km…"): il
  riassunto delle descrizioni cercava le frasi con una regex che scartava in silenzio
  quelle in cui il punto era seguito da ")" o da una cifra ("boschetto...)", "(5.5)").
  Nuovo `src/utils/testo.js` (`dividiFrasi`, `riassumiDescrizione`): un punto chiude la
  frase solo fuori dalle parentesi, seguito da uno spazio, e non dopo abbreviazioni
  (es., ecc., liv.); il riassunto è sempre l'inizio del testo. Controllo su tutto il
  progetto: 227 testi colpiti col vecchio metodo, 0 con il nuovo (test su tutti i testi
  di `src/data` e `src/dati`).
- **Talenti di Xanathar**: le 15 descrizioni dei talenti razziali erano tagliate a 300
  caratteri con "..."; ora sono complete.

### Cambiato
- **Avvisi e novità**: la versione dell'app è scritta accanto alla X; tolto il tasto
  "Ricarica l'applicazione" in fondo.

## [4.100.0] – 2026-10-12

### Aggiunto
- **Combat tracker ridotto**: accanto a "Round · Di turno" c'è il riquadro **Iniz. N**
  con l'iniziativa di chi è di turno, ben in vista.

## [4.99.0] – 2026-10-12

### Corretto
- **Tolto il +3 m di velocità della "Maschera"** dal Potere del Patrono di Vaelion: non è
  più una regola della campagna, ma era rimasto nei dati dal 21/09 (e "Ripristina i Poteri
  della campagna" lo rimetteva). Via dal personaggio di esempio, dai Poteri della
  campagna e, con una migrazione, dalle schede già salvate. La velocità di Vaelion è
  10,5 m (Elfo dei Boschi).

## [4.98.0] – 2026-10-12

### Cambiato
- **Equipaggiamento, righe tutte uguali**: ogni oggetto mostra solo "⋯" e il cestino;
  "⋯" apre e chiude le icone (anche per gli oggetti con contenitore, effetto o
  utilizzi già attivi, che prima le mostravano sempre). Le righe "Effetto"/"Utilizzi"
  degli oggetti che li usano restano visibili.

### Aggiunto
- **✎ Rinomina l'oggetto**, fra le icone aperte da "⋯".

## [4.97.0] – 2026-10-12

### Corretto
- **Velocità di Vaelion**: la base torna a **10,5 m** (Elfo dei Boschi, 35 ft, in entrambe
  le edizioni). La 4.95 l'aveva portata a 9 m, anche sulle schede salvate: la migrazione
  ora riporta 9 → 10,5. Il totale mostrato resta base + Poteri attivi (Maschera +3 m →
  13,5 m, in blu, dettaglio nel tooltip).

### Cambiato
- **Menu iniziale**: i titoletti delle sezioni (Azioni rapide, Dati e backup,
  Informazioni) hanno lo stesso stile delle etichette della barra (Sistema, Scheda,
  Sessione); la versione poggia sulla linea di base della scritta "Tavolo dei Dadi".
- **Tolta la scelta delle cornici** dal menu: seguono sempre la classe del personaggio.

## [4.96.0] – 2026-10-12

Controllo completo delle regole automatiche (PF, TS contro morte, riposi, sfinimento,
concentrazione, critici). Già corretti e coperti da test: PF temporanei assorbiti per
primi, fallimento automatico per danno a 0 PF, danno massiccio = morte istantanea,
20 naturale ai TS contro morte = 1 PF, 1 naturale = due fallimenti, riposo lungo (PF,
PF temporanei, slot, dadi vita per edizione, risorse, −1 sfinimento, TS contro morte),
riposo breve (risorse "breve" e slot del Patto del Warlock), sfinimento 5.5 (−2 ai d20 e
−1,5 m per livello) e 5.0 (effetti cumulativi, PF massimi dimezzati al 4°), critico che
raddoppia solo i dadi.

### Corretto
- **A 0 PF** la scheda aggiunge da sola la condizione **Privo di sensi** e interrompe la
  **concentrazione** (prima restava attiva e poteva comparire perfino il TS di
  concentrazione). Vale da qualunque parte arrivi il danno: tasti rapidi, Combat
  Tracker, PF scritti a mano (`patchTransizionePf`).
- **Recuperando PF da 0** si toglie Privo di sensi e i **TS contro morte si azzerano**
  (prima restavano i successi/fallimenti di prima: bastavano meno fallimenti per morire).
- **CD della concentrazione** nella 5.5 al massimo 30 (`cdConcentrazione`).
- **Sfinimento 6** mostra "Morte" anche con le regole 2024 (prima "−12").

### Nota
- Scendere a 0 PF **non** dà livelli di sfinimento né nelle regole 2014 né nelle 2024:
  la scheda non li aggiunge.

## [4.95.4] – 2026-10-12

### Corretto
- **"Errore di Visualizzazione Scheda — startsWith is not a function"**: il controllo
  degli incantesimi degli Araldi (`isAraldiSpell`) chiamava `s.id?.startsWith(...)`, ma
  gli incantesimi delle schede più vecchie hanno un id numerico e la scheda andava in
  errore all'apertura. Ora l'id viene letto come testo (`String(s.id ?? '')`).
  Test e2e con incantesimi a id numerico.
- **CI di nuovo verde** (era rossa dalla 4.95.0, per cui il sito non si aggiornava da
  solo): il colore "cuoio" degli Araldi nel tema chiaro (`--c-araldi`) passa da
  `#8c4a1e` a `#6e3612`, perché sugli sfondi chiari delle ambientazioni non arrivava al
  contrasto minimo 4.5:1; il test della build controlla la scheda senza errori invece
  della versione, che ora compare solo nel menu iniziale.

## [4.95.3] – 2026-10-11

### Cambiato
- Versione dell'app rimossa dalla barra superiore/intestazione e visibile unicamente nel menu iniziale (Home) con font coerente e allineamento ribassato.
- Supporto manuale homebrew Araldi del Segreto con palette in cuoio antico, mezza scheda evocazioni e token originali nel Combat Tracker.

## [4.95.2] – 2026-10-09

### Cambiato
- Ripristinati i fondi quasi neri delle sezioni nel tema scuro, mantenendo il colore della classe su titoli, bordi e controlli. Tema chiaro invariato.
- Verificata la leggibilità degli accenti anche sui pulsanti con fondo ambrato.

## [4.95.1] – 2026-10-09

### Corretto
- Tipo di azione e distanza visibili direttamente nelle righe di Azioni, Azioni Bonus e Reazioni, anche su mobile.
- Forma Bestiale e Forma Selvatica riconosciute come lo stesso contatore del Druido, conservando gli utilizzi spesi e il recupero corretto per edizione.

## [4.95.0] – 2026-10-08

### Cambiato
- **Colore della classe**: fondi e bordi dei riquadri hanno una tinta più riconoscibile sia di giorno sia di notte.
- **Titoli e statistiche**: usano il colore della classe anche al passaggio del mouse, anziché tornare al testo neutro.

## [4.94.1] – 2026-10-08

### Cambiato
- **Colore della classe più presente**: diventa l'accento dei titoli, dei controlli
  principali e delle cornici della scheda; i fondi rimangono sobri e leggibili.
- **Menu iniziale**: in cima compare subito l'ultimo personaggio usato, con ritratto,
  classe e livello, per riprendere rapidamente la scheda giusta.

## [4.94.0] – 2026-10-08

### Cambiato
- **Menu iniziale ben distinguibile dalla scheda**: sfondo più scuro e sfocato, pannello
  più chiaro del fondo (miscela di `--c-panel-light` e inchiostro), bordo più marcato e
  ombra profonda; i pulsanti restano a contrasto con il pannello sia in scuro sia in
  chiaro. Prima il pannello (#0e0e11) si confondeva con la scheda scura dietro.

## [4.93.0] – 2026-10-07

### Cambiato
- **Versione nell'intestazione** un po' più in alto: ora poggia sulla stessa linea di
  base di "Tavolo dei Dadi" (prima era abbassata di 2 px).

## [4.92.0] – 2026-10-07

### Cambiato
- **Incantesimi: tornano i chip colorati** come prima della 4.79.0 e come nelle
  Azioni (stessi colori e stesso ordine): tempo di lancio, distanza, area,
  Concentrazione, Rituale, nota e **scuola di magia** (chip a parte). Il testo
  semplice della 4.91.0 è tolto; il dettaglio resta nella nuvoletta del nome.
- **Avvio**: di base all'apertura si mostra il menu iniziale con il selettore dei
  personaggi, invece di caricare l'ultima scheda (utile aprendo da più dispositivi,
  dove "l'ultima" può essere rimasta indietro). Nel menu c'è la casella "All'avvio
  apri subito l'ultima scheda" per chi preferisce il comportamento di prima
  (`CHIAVE_AVVIO_DIRETTO`, `src/utils/avvio.js`).
- **Versione nell'intestazione**: cifre allineate sulla stessa riga (niente numeri
  "a onde" del Georgia), sulla linea di base del titolo, un po' più in basso e
  attaccata alla scritta "Tavolo dei Dadi".

## [4.91.0] – 2026-10-07

### Cambiato
- **Via i bordi gialli** da nome del personaggio, ritratto, barra dei PF, pulsante
  Riposo Lungo e pulsanti "✨ +n" dei bonus ai tiri salvezza; in Risorse di classe
  il nome di Forma Selvatica è neutro come gli altri. Restano i bordi neutri del tema.
- **Righe degli incantesimi**: tornano le informazioni a colpo d'occhio, come testo
  semplice e piccolo accanto al nome (tempo di lancio · distanza · area · durata ·
  Conc. · Rit.), senza riquadri colorati; il dettaglio resta nella nuvoletta del nome.
  Nella 4.79.0 erano finite solo nella nuvoletta.

## [4.90.0] – 2026-10-07

### Corretto
- **Myrdhal nel catalogo rapido** di "Compagni, famigli ed evocazioni": con il
  manuale Araldi del Segreto attivo compare per primo (prima il catalogo mostrava
  solo 16 creature senza di lui, e il conteggio non lo includeva).

## [4.89.0] – 2026-10-07

### Corretto
- **Myrdhal non prende i bonus di classe dell'evocatore**: l'Evocatore Possente
  di Vaelion (+2 PF per dado vita) lo portava a 250 PF. Le creature dei manuali di
  campagna (`manuale` nel catalogo) hanno ora un blocco fisso, in
  `calcolaPfCompagno`: 210 PF. Un Myrdhal già evocato con 250 PF torna a 210.
  Le altre evocazioni continuano a ricevere l'Evocatore Possente.

## [4.88.0] – 2026-10-07

### Aggiunto
- **"Questa è la versione giusta: sostituisci quella online"** (Sincronizzazione):
  carica su codice la copia di questo dispositivo senza confronti, anche se
  online c'è una copia che sembra più recente. La copia online sostituita va
  prima in Cronologia versioni; gli altri dispositivi la ricevono da soli. Serve
  per riallineare tutto partendo dal dispositivo che ha i dati giusti.
- **Lista ampliata del manuale Araldi fra gli incantesimi conosciuti**
  (`src/data/incantesimiAraldi.js`): i 10 incantesimi dei cerchi 1-5 entrano
  nella scheda, solo per i cerchi già sbloccati, segnati "bonus" (non contano nei
  limiti di classe) con la nota su Segreti e Debito. Si aggiungono da soli una
  volta per personaggio che usa gli Araldi; il pannello Araldi ha il pulsante
  "Aggiungi gli incantesimi del manuale ai conosciuti" per rimettere quelli
  mancanti.
- Il manuale Araldi del Segreto si accende da solo una volta sui dispositivi
  dove un personaggio ha i poteri degli Araldi, anche con "Ripristina i Poteri della campagna" (poi si può spegnere).
- Nuovi incantesimi nel catalogo: Chiaroveggenza, Occhio Arcano, Localizza
  Creatura, Storia Leggendaria; alias "Charme su persone" e "Camuffare sé stessi".
- La finestra di conferma può avere un'etichetta propria per il pulsante.

## [4.87.0] – 2026-10-07

### Aggiunto
- **Myrdhal come creatura evocabile** (`EVOCAZIONI_ARALDI` in
  `src/data/bestiario.js`): blocco completo dal manuale Araldi del Segreto 1.1
  (CA 20, 210 PF, caratteristiche, tratti, Lama del Vuoto, Dardo di Terrore,
  Sguardo Atterrente, incantesimi innati, Passo d'Ombra, azioni leggendarie).
  Compare in "Evoca / Aggiungi Compagno" (Tutti ed Evocazioni) **solo con il
  manuale Araldi del Segreto attivo**: spegnendo il manuale sparisce dal
  catalogo, mentre quello già evocato resta sulla scheda.

## [4.86.0] – 2026-10-07

### Cambiato
- **Manuale Araldi del Segreto aggiornato alla versione Player 1.1**
  (`src/data/modelliPoteri.js`): la Veglia (Debito 70) ora dà "Vista Pura 9 m"
  al posto di "Truesight 9 m"; "Messaggio" con la maiuscola; il Mercato ha il
  testo completo del manuale; nuova spesa di Segreti **Myrdhal** (10 Segreti,
  anche di gruppo: "Evocate Myrdhal per 1d6 turni").
- Nel pannello Araldi, fra "Spendere i Segreti": pulsante **Myrdhal (−10)**,
  attivo con almeno 10 Segreti, e **Segreto per Myrdhal (−1)** per mettere un
  Segreto nel fondo comune del gruppo.
- I poteri degli Araldi già sulle schede si aggiornano da soli ai testi nuovi
  (`aggiornaTestiAraldi`): solo se portano ancora le vecchie diciture, le
  descrizioni modificate a mano non si toccano.
- Manuali e fonti: l'elenco indica "Player 1.1".

## [4.85.0] – 2026-10-07

### Corretto
- **Tasto della sincronizzazione**: diventa arancione appena modifichi la scheda
  e resta arancione finché le modifiche non sono online (il salvataggio
  automatico parte 10 secondi dopo l'ultima modifica), poi torna verde. Prima
  diventava arancione solo per l'istante dell'invio e non si notava. Stato
  `inAttesaSync` (impronta del roster diversa dalla base dei canali attivi),
  attributo `data-in-attesa` sui tasti della barra.

## [4.84.0] – 2026-10-07

### Corretto
- **Una copia online vecchia non cancella più le modifiche recenti**
  (`decidiSync`, politica `recente`): nei conflitti di sincronizzazione vince la
  modifica fatta per ultima. Ogni dispositivo ricorda l'ora dell'ultima modifica
  fatta a mano (solo cambi subito dopo un tocco o un tasto: caricamenti e
  automatismi all'avvio non contano); se è più recente della copia online
  vincono i campi di qui, altrimenti quelli online. La copia che perde va in
  Cronologia versioni. Prima vinceva sempre l'online: un dispositivo rimasto
  indietro poteva riportare PF, slot e risorse di giorni prima.
- **Worker**: un salvataggio senza `baseUpdatedAt` (app vecchie rimaste aperte)
  non sovrascrive più una copia esistente (409).

### Aggiunto
- **Storico online** (Worker, `sync-storia:<codice>`): la copia sostituita entra
  nello storico (senza immagini) al massimo ogni 15 minuti; si tengono una copia
  ogni 15 minuti per 3 ore, ogni 3 ore per 2 giorni, una al giorno per 2
  settimane. `GET /sync/<codice>/storia`; in app: Cronologia versioni → "Mostra
  le copie online". Serve il redeploy del Worker.
- **Cronologia versioni più lunga** (`src/utils/cronologia.js`): le ultime 10,
  poi una all'ora per 2 giorni e una al giorno per 2 settimane; le copie salvate
  prima di una sincronizzazione restano 30 giorni. Ogni voce mostra PF e slot
  rimasti dei personaggi e il motivo.
- **Poteri della campagna incompleti**: "Ripristina i Poteri della campagna"
  compare anche quando c'è solo il Debito; unisce i poteri tenendo il valore
  attuale dei contatori. "Recupera i Poteri dalla cronologia" compare quando una
  copia salvata ha più poteri di quelli attuali.

## [4.83.0] – 2026-10-07

### Aggiunto
- **Ripristino dei Poteri della campagna** (`src/data/poteriCampagna.js`): se il
  personaggio non ha Poteri, il riquadro Poteri (sotto Risorse di classe) e la
  sezione Poteri mostrano "Ripristina i Poteri della campagna". Rimette il
  Potere del Patrono (contatore Debito, Velocità +3 m dalla Maschera) e tutti i
  poteri del modello Araldi del Segreto (Segreti, soglie, Occhio Risvegliato,
  Veglia, Affabilità, Inquisire, Trasferire Empatico, Braccare!) con un solo
  Debito condiviso, e attiva il manuale di campagna se era spento. Resta anche
  il recupero dalla Cronologia versioni quando ne esiste una copia.

## [4.82.0] – 2026-10-07

### Corretto
- **Limite giornaliero di Cloudflare KV**: il piano gratuito ammette 1.000
  scritture al giorno. Il limite di richieste del Worker (senza il binding
  `ROOM_RATE_LIMITER`) teneva il contatore su KV, quindi OGNI richiesta, anche
  una semplice lettura della sincronizzazione, costava una scrittura; con il
  controllo ogni 45 s introdotto nella 4.77.0 due dispositivi aperti
  arrivavano al 50% in poche ore.
  - Worker: contatore del limite in memoria dell'istanza (nessuna operazione KV);
    il PUT di `/sync` legge il valore esistente una volta sola invece di due.
    **Richiede di ripubblicare il Worker** (`cd worker && npx wrangler deploy`).
  - App: controllo periodico della copia online ogni 10 minuti (non 45 s) e al
    ritorno sull'app al massimo una volta al minuto; salvataggio automatico a
    codice 10 s dopo l'ultima modifica (una raffica di clic = un salvataggio);
    deposito nell'Archivio DM 3 minuti dopo l'ultima modifica (prima 45 s).
  - Se all'avvio il caricamento della copia online coincide con una modifica
    automatica della scheda, si riprova dopo 1,5 s (massimo 3 volte al minuto)
    invece di aspettare il salvataggio successivo.
- Test: il limite di richieste del Worker non scrive su KV.

## [4.81.0] – 2026-10-06

### Aggiunto
- **Nuvolette delle risorse di classe**: il nome di ogni risorsa apre la
  nuvoletta unica con usi, ricarica (breve / 1 uso con breve / lungo / a mano) e
  spiegazione. `spiegazioneRisorsaScheda` la cerca nelle spiegazioni note, poi
  nelle righe "Nome: descrizione" di tratti e privilegi della scheda, nella nota
  di un attacco omonimo e nell'incantesimo con lo stesso nome ("Paura (3/giorno)").
  Forma Selvatica tiene il catalogo sul nome e ha un "?" per la spiegazione.
- **Recupero dei Poteri**: il riquadro Poteri sotto Risorse di classe è sempre
  visibile; se il personaggio non ha più Poteri ma la Cronologia versioni ne ha
  una copia, un pulsante li ripristina (con i valori dei contatori).

### Corretto
- **Poteri persi collegando un dispositivo**: con "Usa codice" la copia online
  sostituiva i personaggi locali con lo stesso id; se online i Poteri mancavano,
  sparivano anche qui. Ora quelli locali restano (e poi vengono inviati).
- Tolti i menu "Aggiungi…" (barre bianche) sotto ogni livello di incantesimi:
  compaiono solo, in verde, quando mancano incantesimi da scegliere.
- La sezione **Compagni, famigli ed evocazioni** compare solo a chi può averne
  (`puoAvereCompagni`): compagni già presenti, incantesimi di evocazione/famiglio,
  Patto della Catena, Ranger con compagno, Artefice, Druido 2024 (Compagno
  Selvatico), Paladino 2024 dal 5° (Destriero Fedele), privilegi che parlano di
  famiglio, compagno animale o destriero.

## [4.80.0] – 2026-10-06

### Corretto
- **Classi non riconosciute** (mostri trasformati in personaggio, es. il Myrdhal):
  `calcolaFormulaDadiVita` non inventa più dei d8 per una classe sconosciuta
  senza multiclasse; resta il dado vita della scheda (es. 20d10), anche al
  caricamento, al cambio classe e al passaggio di livello.
- Le azioni senza danno e con bonus 0 (es. Sguardo Atterrente, Passo d'Ombra)
  non mostrano più il badge "Attacco +0" in nessuna sezione del Combattimento.

## [4.79.0] – 2026-10-06

### Cambiato
- **Nuvoletta unica dei dettagli** (`testoNuvoletta`, `riassumiDescrizione`):
  in Combattimento (Azioni, Azioni Bonus, Reazioni) e nelle righe degli
  Incantesimi niente più chip descrittivi (tempo, distanza, area, durata,
  concentrazione, rituale, scuola, proprietà, note) né suggerimenti al
  passaggio del mouse: la riga mostra nome, tiri e pulsanti d'uso. Il tocco sul
  nome apre la stessa nuvoletta ovunque: righe essenziali (azione / tempo di
  lancio, distanza, area, durata, concentrazione, rituale, attacco o CD, danno,
  proprietà, munizioni, impugnatura) e poi al massimo due frasi di descrizione.
- Reazioni senza danno (es. Totem Spirituale) non mostrano più "Attacco +0".

### Corretto
- **Riposo breve**: l'elenco "Ricarica automatica" leggeva un campo inesistente
  (`ricarica`) e diceva sempre "Nessuna risorsa"; ora usa `reset` e segna
  "+1 uso" per le risorse 2024 che recuperano un solo uso (Forma Selvatica, Ira,
  Recuperare Energie, Incanalare Divinità). Il recupero vero era già corretto.
- **Privilegi a usi limitati mancanti** in `risorseAutoClasse`: Senso Divino
  (Paladino 2014, 1 + CAR, lungo), Astuzia Magica (Warlock 2024, 2°, lungo; il
  Contatto Mistico resta per la 2014), Metabolismo Prodigioso (Monaco 2024),
  Ripristino Stregonesco (Stregone 2024, 5°), Intervento Divino (Chierico 2024,
  10°), Instancabile e Velo della Natura (Ranger 2024, 10° e 14°, SAG usi), con
  le loro spiegazioni.

## [4.78.0] – 2026-10-06

### Cambiato
- **Reazioni senza riquadri colorati**: tolti i chip di Innesco ed Effetto (e
  quello "Reazione", già detto dal titolo). La riga mostra icona, nome, tiri e
  "Usa". Tocco sul nome o sull'icona → nuvoletta con l'essenziale: tipo di
  azione, distanza (anche la portata in mischia di 1,5 m dell'Attacco di
  Opportunità), durata e concentrazione, innesco, effetto, attacco o CD, danno,
  munizioni, più due frasi di descrizione quando non c'è innesco/effetto.
- **Niente rinomina**: in Combattimento (Azioni, Azioni Bonus, Reazioni) il
  nome è un pulsante che apre la nuvoletta, non un campo; tolti anche i campi
  liberi di danno e nota. Nell'inventario il nome dell'oggetto non si modifica
  (tocco = descrizione); le risorse di classe hanno il nome fisso. Restano
  scrivibili solo i nomi delle cose create a mano (Poteri homebrew, nemici del
  tracker di combattimento).

## [4.77.0] – 2026-10-06

### Cambiato
- **Nessuna finestra di conflitto: vince l'ultima versione online.** Nuova
  politica `POLITICA_SYNC = 'online'` passata a `decidiSync`: quando lo stesso
  campo è cambiato su due dispositivi, `unisciTreVie(..., { vince: 'remoto' })`
  tiene il valore online e conserva le altre modifiche locali (che poi vengono
  inviate); senza il contenuto della base (dispositivi aggiornati da versioni
  vecchie) si carica la versione online. Prima di ogni sostituzione la copia
  locale finisce in Cronologia versioni. Un personaggio eliminato da una parte
  e modificato dall'altra si tiene (meglio uno in più che uno perso).
- Se un altro dispositivo salva nello stesso istante (409 dal Worker) si
  rilegge e si riprova da soli (massimo 3 volte di fila).
- Controllo della copia online più frequente: al ritorno sull'app ogni 10 s al
  massimo (prima 30 s) e ogni 45 s con l'app aperta in primo piano.
- La finestra di conflitto e `decidiSync` con politica `chiedi` restano nel
  codice (e nei test unitari) se un giorno si volesse tornare a chiedere.

## [4.76.0] – 2026-10-06

### Corretto
- **iPhone fermo sulla versione vecchia**: quando `version.json` annunciava una
  build nuova, l'app ricaricava subito, spesso prima che il nuovo service
  worker fosse attivo, e Safari ripresentava la pagina dalla cache. Ora
  `forzaAggiornamento` chiede al browser il nuovo worker
  (`attendiNuovoServiceWorker`) e aspetta il `controllerchange` (max 8 s) prima
  di ricaricare. Al terzo tentativo per la stessa versione svuota solo le cache
  del service worker e lo deregistra (`svuotaCacheProgramma`): personaggi,
  immagini e impostazioni non si toccano. Dopo tre tentativi automatici si
  ferma: niente ricariche infinite.
- Test sulla build di produzione: con una versione annunciata che non arriva
  mai, la pagina prova ad aggiornarsi e poi smette (al massimo 3 ricariche).

## [4.75.0] – 2026-10-06

### Corretto
- **Ritratti e mappe non si sincronizzavano**: l'impronta usata per capire se
  qualcosa è cambiato escludeva le immagini, quindi un ritratto nuovo non veniva
  mai inviato e l'altro dispositivo non lo scaricava. Ora `improntaRoster`
  include un'impronta breve di ogni immagine (calcolata una volta e ricordata).
  Le basi salvate dalle versioni precedenti (senza contenuto) restano
  riconosciute con `improntaRosterSenzaImmagini`, senza falsi conflitti.
- Dopo aver caricato la copia online la base è esattamente quella copia: se qui
  resta un'immagine che online manca, viene inviata al salvataggio successivo.

### Aggiunto
- **Unione automatica a tre vie** (`unisciTreVie`, `contenutoBase`): la base
  conserva anche il contenuto della versione online (senza immagini, con le loro
  impronte). Se i due dispositivi hanno cambiato campi diversi della scheda le
  modifiche si sommano da sole (nuova azione `unisci` di `decidiSync`); la
  finestra di conflitto resta solo quando lo stesso campo è cambiato in modo
  diverso da entrambe le parti. Evita i falsi conflitti dovuti ai ritocchi
  automatici che l'app fa alle schede appena scaricate.
- Test: unit per impronta con immagini, basi vecchie, unione a tre vie;
  e2e "un ritratto nuovo caricato su un dispositivo arriva anche sull'altro".

## [4.74.0] – 2026-10-06

### Corretto
- **Mancava il pulsante per creare il codice di sincronizzazione**: la funzione
  `creaCodiceSync` esisteva ma nessun pulsante la chiamava, quindi due
  dispositivi non si potevano collegare se non si aveva già un codice. La scheda
  Online ora guida in due passi: "Crea un codice e salva online questi
  personaggi" sul dispositivo con la scheda giusta, poi inserire lo stesso
  codice sull'altro. Se il codice era stato disattivato c'è "Riattiva il codice".

### Aggiunto
- Su telefono, icona della sincronizzazione nella barra in alto (stessi colori
  di stato del desktop): apre direttamente la scheda Online.
- La finestra si apre sulla scheda Online quando la sincronizzazione non è
  ancora configurata (pulsante nuvola e avviso "Attiva la sincronizzazione").
- Test e2e `collega-dispositivi.spec.js`: due dispositivi simulati, il primo crea
  il codice, il secondo lo inserisce e riceve la scheda giusta.

## [4.73.0] – 2026-10-06

### Cambiato
- **Colore della classe a tocchi**: la base resta generica (oro e neutri per
  testi, bordi, pulsanti), mentre il colore della classe torna come accento su
  titoli delle sezioni e dell'app, nome del personaggio (`--c-title`), angoli
  decorati (nuova variabile `--c-classe`) e alone leggero attorno alle sezioni
  e ai margini. Rispetta la scelta "Cornici" (classe fissa o disattivato) e il
  contrasto minimo automatico dei titoli.

## [4.72.0] – 2026-10-06

### Aggiunto
- **Riquadro Poteri sotto Risorse di classe** (`src/ui/PoteriRisorse.jsx`): i
  contatori dei Poteri in gioco (Segreti, Debito, usi dei privilegi degli
  Araldi o di qualsiasi potere) tornano nella colonna sinistra, in un riquadro
  separato dalle risorse di classe, una riga per contatore: perle per gli usi
  (un tocco = usa, con il Debito del manuale; tocco su una perla spenta =
  ripristina), − / + per i contatori senza massimo, prossima soglia del Debito.
  Nuova funzione `contatoriInGioco` in `src/rules/poteri.js`.
- **Pannello Araldi**: soglie del Debito in elenco con il loro effetto (quelle
  raggiunte evidenziate), barra di avanzamento verso la prossima soglia,
  Segreti come rombi pieni/vuoti, Segreti e Debito scrivibili a mano, azioni
  del manuale accanto ai privilegi (Inquisire → Cervello +1 Segreto,
  Trasferire Empatico → Nemico ucciso +1 Segreto, Braccare! → Ora in più −1 e
  Teletrasporto −3), suggerimento su come ottenere Segreti quando sono 0.
- Sezione Poteri: titolo con lo stesso stile degli altri riquadri, gruppi
  "Araldi del Segreto" / "Altri poteri"; nelle schede degli altri poteri
  Segreti e Debito compaiono in sola lettura (si gestiscono nel pannello), così
  non sono più duplicati.

### Cambiato
- **Un solo tema**: né la classe né l'ambientazione ricolorano più testi, bordi,
  titoli e pulsanti. L'ambientazione cambia scena (immagine e luci ai margini) e
  audio; la classe resta riconoscibile dalla forma degli angoli delle sezioni,
  ora sempre nel colore del tema (maschere CSS invece di SVG colorati). Il
  riquadro del ritratto usa lo sfondo del pannello.
- Il contrasto minimo automatico vale anche per oro, oro scuro e titoli.
- Tolto il filetto doppio sotto la barra superiore.
- Griglia del profilo: la colonna sinistra occupa anche una seconda riga
  elastica, così un riquadro Poteri lungo non stira i riquadri dei PF e delle
  caratteristiche.

## [4.71.0] – 2026-10-06

### Manutenzione
- **Altre 11 finestre fuori da App.jsx** (`src/ui/modali/`): Avvisi e novità,
  Atmosfera e audio, Importa ed esporta, Menu dei personaggi, Menu e strumenti
  su telefono, Guida di benvenuto, Note legali, Sostieni il progetto, Versioni
  precedenti, Scelta della versione, Privilegi di sottoclasse. `App.jsx` scende
  a ~17.400 righe (da ~21.500). Nessun cambiamento visibile.
- Nuovo `src/utils/ambiente.js` con gli indirizzi dei servizi online, l'ordine
  delle ambientazioni e gli aiuti `iconaAmbientazione` / `nuovoId`.
- `e2e/finestre.spec.js` ora copre 18 finestre (anche menu, note legali,
  donazioni, cronologia versioni, tutorial e menu del telefono).

## [4.70.0] – 2026-10-06

### Manutenzione
- **App.jsx più piccolo**: 13 finestre (Tavolo dei dadi, Diario, Ispirazione e
  background, Aggiungi compagno, Ritratto della bestia, Manuali e fonti, Guida
  delle abilità, Inneschi e reazioni, Movimento, Esperienza, Sincronizzazione,
  Concentrazione, Dettaglio creatura) sono state spostate in `src/ui/modali/`,
  una per file. Il file principale passa da ~21.500 a ~18.800 righe. Nessun
  cambiamento visibile.
- Nuovo `src/utils/idUnici.js` per generare identificativi fuori dal rendering.
- Nuovo test `e2e/finestre.spec.js`: apre ognuna delle finestre estratte e
  verifica che non si generino errori JavaScript.

## [4.69.0] – 2026-10-06

### Accessibilità
- **Intestazioni cliccabili senza pulsanti annidati**: le 7 intestazioni che
  contenevano altri pulsanti (livelli degli incantesimi con i bollini degli
  slot, Trucchetti, ritratto) ora hanno il ruolo "pulsante" solo sull'etichetta
  (con `aria-expanded`); il clic sull'intera riga funziona come prima. Il
  ritratto ha un vero pulsante nascosto "Cambia il ritratto" per tastiera e
  screen reader (`.solo-sr`).
- L'area scorrevole dei chip di un incantesimo (telefono) è raggiungibile da
  tastiera. Il testo del pulsante Menu e degli altri pulsanti dorati segue
  `--c-on-gold`.
- Il test axe-core ora controlla anche i controlli annidati e un'esecuzione
  con schermo da telefono (390 px): 15 test, zero violazioni.

## [4.68.0] – 2026-10-06

### Accessibilità (misurata con axe-core, WCAG 2 AA)
- **Contrasto dei testi**: prima 600–700 testi per schermata sotto la soglia di
  leggibilità (4,5:1), soprattutto chip di gittata/tempo/scuola e righe
  incantesimo "non preparate". Ora **zero violazioni** in tema chiaro e scuro,
  con tutte le ambientazioni provate.
  - Palette dei chip (`scheda.js`) ricalcolata per avere almeno 5,6:1 sul chip
    stesso (nel tema chiaro i verdi, ambra, blu e rossi erano troppo chiari).
  - Gli incantesimi non preparati non sono più "sbiaditi" (opacità 0,5, che
    abbassava il contrasto di ogni chip) ma hanno il bordo tratteggiato; stessa
    cosa per le abilità/TS non competenti (testo attenuato invece di opacità).
  - `--c-ink-dim`, verde e rosso del tema sono garantiti leggibili su tutti gli
    sfondi: se un'ambientazione o la tinta della classe li renderebbe troppo
    tenui, vengono scuriti/schiariti da soli (`garantisciContrastoTema`). Il
    testo sui pulsanti dorati sceglie da solo bianco o nero (`--c-on-gold`):
    dopo l'attenuazione della tinta di classe (4.64) il bianco su accento
    chiaro non si leggeva.
- **Campi a tendina senza nome** (12 sulla scheda: personaggio attivo, tipo di
  armatura, "Aggiungi incantesimo" per livello, effetto e ricarica degli
  oggetti): ora hanno `aria-label`.
- Nuovo test e2e `accessibilita.spec.js` (axe-core): 14 combinazioni
  tema × ambientazione (le più tenui) senza violazioni di contrasto, nomi dei
  campi, pulsanti senza nome.
- Resta da fare: 7 intestazioni cliccabili che contengono altri pulsanti
  (ritratto, titoli di sezione, livelli incantesimi), che per gli screen reader
  sono "interattivi annidati".

## [4.67.0] – 2026-10-06

### Sicurezza (Worker + app)
- **Archivio del Master: limite di richieste sulle scritture aperte** (`POST /pg`
  e la cancellazione della propria copia): 30 al minuto per IP senza il binding
  nativo (best-effort sul KV), il limite configurato con `ROOM_RATE_LIMITER`
  con il binding. Prima chiunque conoscesse l'indirizzo poteva riempire il KV
  e consumare la quota di scritture giornaliera (1000 sul piano gratuito).
- **La chiave DM viaggia nell'header** `x-dm-key` e non più nell'indirizzo
  (`?key=…` finiva nei log del server e nella cronologia). Il Worker accetta
  ancora l'indirizzo per le app già installate. Confronto della chiave a tempo
  costante.
- Test del Worker per archivio, limite e chiavi (`archivio-worker.test.mjs`).
- **Da fare a mano su Cloudflare**: ripubblicare il Worker (`wrangler deploy`)
  per attivare il limite; vedi `worker/LEGGIMI.md`. L'app funziona anche prima.

## [4.66.0] – 2026-10-06

### Cambiato
- **Avvio più leggero**: le spiegazioni in inglese (~200 KB, 58 KB compressi)
  non fanno più parte del caricamento iniziale: il file
  `spiegazioni.en` si scarica solo quando l'interfaccia è in inglese (e
  viene messo in cache per l'uso offline). Chi usa l'italiano scarica l'8% di
  JavaScript in meno (data5e: 247 → 190 KB compressi). Nuova
  `caricaSpiegazioniEn()` in `spiegazioni.js`; finché non è pronta valgono i
  testi italiani, poi l'app si ridisegna da sola. Test e2e: l'italiano non
  scarica il file, l'inglese mostra le spiegazioni inglesi.

## [4.65.0] – 2026-10-06

### Aggiunto (test e CI, nessun cambio per chi usa l'app)
- **Test end-to-end sulla build di produzione** (`e2e-build/pwa.spec.js`,
  `playwright.build.config.js`, `npm run test:e2e:build`): versione mostrata =
  versione del codice, `version.json` presente, service worker installato che
  prende il controllo, app che si riapre **offline**, nessun errore JS
  all'avvio. Parte in CI dopo la suite principale. Prima nessun test copriva la
  PWA vera (i test giravano solo sul server di sviluppo).

### Cambiato
- Suite e2e principale: limite di 45 s per test e di 12 minuti in totale in CI
  (con report), invece di bloccarsi fino ai 15 minuti del job e venire
  annullata senza spiegazioni; `apriScheda()` attende l'app e il benvenuto
  invece di tempi fissi (da 5 attese a 1).

## [4.64.0] – 2026-10-06

### Cambiato
- **Colore della classe meno marcato**: la tinta della classe pesa ora la metà
  (`INTENSITA_CLASSE = 0.5` in `App.jsx`, un solo numero da regolare: 1 =
  vecchia intensità). Sfondi, bordi, aloni e il segnaposto del ritratto sono
  più discreti; i colori di titoli e accenti sono attenuati verso il colore
  del testo, quindi restano riconoscibili ma non gridano. Il codice che applica
  la tinta, prima duplicato in due punti, è una sola funzione
  (`applicaTintaClasse`).

### Corretto
- **Riposo breve nelle regole 2024** per Ira (Barbaro), Recuperare Energie
  (Guerriero) e Incanalare Divinità (Chierico e Paladino): restituisce **un
  solo uso**, il riposo lungo tutti (prima tornavano tutti con il riposo
  breve; Paladino 2014 si ricaricava solo con il lungo). Nella 2014 restano:
  Ira solo a riposo lungo, gli altri interi con breve o lungo.
- **Incanalare Divinità**: Chierico 2024 arriva a 4 usi al 18° (prima 3);
  Paladino 2014 ha 1 uso (prima 2 dal 18°), che torna con riposo breve o lungo.
  Spiegazioni delle risorse allineate.
- `risorseAutoClasse` spostata in `regole.js` ed esportata: ora le risorse di
  classe per edizione hanno un test unitario.

## [4.63.0] – 2026-10-05

### Cambiato
- **Araldi del Segreto nel formato "Panoramica dei privilegi"**: i privilegi
  sono righe per livello (Liv. 1, 6, 10, 14) con il nome sottolineato
  (un tocco apre la spiegazione), gli usi come perle, Usa / Recupera sulla
  stessa riga, e i livelli non ancora raggiunti sbiaditi con
  "— non ancora raggiunto", come nella panoramica dei privilegi di classe.
- I poteri degli Araldi aggiunti con una versione precedente si portano
  **da soli** alla versione attuale (livelli, condizione automatica del
  Debito, ricariche, massimi) e mostrano il pannello anche se il manuale di
  campagna è spento: il manuale controlla solo la disponibilità del modello
  "Da modello", non i poteri già sulla scheda.

### Corretto
- **Segreti e Debito senza totale**: i contatori senza massimo accettano
  qualsiasi numero scritto a mano (es. 1000) e il + non si blocca; non serve
  più impostare un totale. (Il blocco veniva dall'elenco Risorse di classe,
  da cui i contatori dei Poteri sono usciti nella 4.61.0.) Aggiunti test.

## [4.62.0] – 2026-10-05

### Cambiato
- **Rituale** ha ora un colore suo (viola: #6d28d9 chiaro, #a78bfa scuro):
  prima condivideva il fucsia della Concentrazione, quindi due chip diversi
  sembravano lo stesso. Il test sulla palette verifica che Concentrazione e
  Rituale siano diversi tra loro e da ogni altra categoria.
- **Riquadri statistica** (CA, Riposo, Bonus di competenza, Iniziativa,
  Velocità, Sfinimento, Visione, Percezione passiva, Resistenze, Condizioni):
  tolto il **doppio bordo**, ora hanno un solo bordo luminoso (il filetto
  interno resta solo sulle sezioni grandi).

## [4.61.0] – 2026-10-05

### Cambiato
- **Poteri separati da Risorse di classe**: i contatori dei Poteri (Segreti,
  Debito, usi dei privilegi...) non compaiono più nell'elenco "Risorse di
  classe", che torna a contenere solo le risorse di classe (Forma Selvatica,
  Totem Spirituale...). Vivono nella sezione Poteri; riposi e ripristini
  continuano a funzionare. Le schede dei poteri generici hanno ora i pulsanti
  − / + sui contatori; nel pannello Araldi il nome del privilegio spiega cosa
  fa al passaggio del mouse.
- **Colori dei testi uniformati**: verdi (#2e9d4d, #10b981, #2e7d32, #2e8b57) e
  rossi (#ef4444, #c0392b, #b03a2e, #d32f2f) scritti a mano in 131 punti
  dell'app usano ora gli stessi colori del tema (`C.green`, `C.red`), quindi
  seguono tema chiaro/scuro e ambientazione. Restano com'erano gli sfondi pieni
  con testo bianco, le barre dei PF e i colori delle condizioni.

## [4.60.0] – 2026-10-05

### Aggiunto
- **Pannello Araldi del Segreto** (compare nei Poteri con il manuale di campagna
  attivo e i suoi poteri sulla scheda), pensato per giocare al tavolo:
  - **Segreti e Debito** con − / + (massimo Segreti = il doppio della
    competenza, calcolato da solo);
  - **Soglie del Debito** (5, 15, 35, 70, 150) che si accendono da sole, con la
    prossima soglia e quanto manca; il **+1 CA di Occhio Risvegliato scatta
    automaticamente a Debito 15** (e Veglia a 70);
  - **Spendere i Segreti**: Aprire, Leva, Mercato e Incantare con i segreti
    (cerchio e incantesimo della lista ampliata, costo = cerchio, +1 Debito),
    con voce nel registro;
  - **Privilegi per livello** (1°, 6°, 10°, 14°) con lucchetto finché non si
    sbloccano, **perle cliccabili** per gli usi (una perla piena = usa, una
    spenta = ripristina), Debito aggiunto in automatico (Inquisire +1,
    Trasferire Empatico +2, Braccare! +1), Recupera con Segreti, dettagli
    comprimibili e "Modifica".
- **Poteri più potenti** (valgono per qualsiasi potere homebrew): contatore con
  massimo calcolato dalla competenza (1× o 2×), ricarica con riposo breve o
  lungo, e potere con **condizione automatica** su un contatore ("si applica
  solo se Debito ≥ 15"). Nuovi campi nell'editor del potere.
- "Da modello" riusa un contatore già presente (es. il Debito del proprio
  Potere del Patrono) invece di crearne un secondo, e "Aggiorna al nuovo
  modello" porta a questa versione i poteri degli Araldi aggiunti prima.

### Corretto
- Modificare "attuali" di un contatore dall'editor del potere ora cambia davvero
  anche la risorsa collegata (prima restava il valore vecchio); l'editor
  mostra il valore reale della risorsa.
- **Colori delle Reazioni** unificati sulla palette dei chip: "Disponibile" e
  "Usa" nel verde "quando" (non più un verde diverso), "Usata" in neutro (il
  rosso resta per i danni), "Inneschi e reazioni" neutro invece che oro, e
  niente più pallini 🟢/🔴 colorati.

## [4.59.0] – 2026-10-05

### Aggiunto
- **Manuale di campagna "Araldi del Segreto"** (🗝️, codice "Campagna") nel
  pannello Manuali e fonti: contenuto del solo tavolo, **spento di base** per
  tutti i personaggi. Si attiva a mano; finché è spento il modello degli
  Araldi non compare nei Poteri. Lo stato dei manuali viaggia con la
  sincronizzazione delle preferenze. Nuovo `manualeAttivo()` in `dati5e.js`
  per i manuali spenti di base; i preset rapidi non lo accendono né lo
  spengono. I poteri già aggiunti restano sul personaggio anche se il manuale
  viene spento.
- **Poteri comprimibili**: un clic sul titolo "Poteri" chiude la sezione
  (resta il numero dei poteri e il pulsante si riapre con un clic); la scelta
  si ricorda su questo dispositivo.

## [4.58.0] – 2026-10-05

### Aggiunto
- **Forma Selvatica / Metamorfosi: 24 creature in più**, tutte le bestie SRD
  fino a GS 1/2 che mancavano: Cervo, Aquila, Scarabeo di fuoco gigante, Capra,
  Iena, Sciacallo, Quipper, Scorpione, Cavalluccio marino, Ragno, Avvoltoio,
  Donnola (GS 0); Falco di sangue, Cammello, Granchio gigante, Ratto gigante,
  Donnola gigante, Mulo (GS 1/8); Becco d'ascia, Cavallo da tiro, Gufo gigante,
  Ragno lupo gigante, Pteranodonte (GS 1/4); Cavalluccio marino gigante
  (GS 1/2). Rispettano i limiti di nuoto e volo della Forma Selvatica. Il
  catalogo passa da 62 a 86 bestie, con traduzione inglese dei nomi.
- **Poteri sbloccati per livello**, come i privilegi di classe: ogni potere
  ha un campo "Disponibile dal livello" (0 = sempre). Prima di quel livello il
  potere resta in elenco con il lucchetto (🔒 14° liv.) ma non applica
  modificatori e non crea risorse; al livello giusto si attiva da solo
  (conta il livello totale, anche multiclasse). Nel modello Araldi del
  Segreto: Segreti, Soglie e Affabilità dal 1°, Inquisire dal 6°, Trasferire
  Empatico dal 10°, Braccare! dal 14°. Chi li aveva già aggiunti trova in "Da
  modello" il pulsante "Imposta i livelli".
- **Risorse di classe**: passando il mouse su una risorsa nata da un Potere
  (Inquisire, Affabilità...) si legge la descrizione di quel potere; un tocco
  la apre in finestra.

## [4.57.0] – 2026-10-05

### Corretto
- **Forma Selvatica (regole 2024)**: un riposo breve ora restituisce **un solo
  uso** speso, il riposo lungo tutti (prima il riposo breve li restituiva
  tutti, come nella 5.0). Nella 5.0 resta com'era: 2 usi, entrambi i riposi li
  restituiscono tutti. Nuovo tipo di ricarica `breve-uno` in
  `risorseDopoRiposo` (`regole.js`), mostrato come "1 a riposo breve, tutti a
  lungo"; le schede 2024 già esistenti si aggiornano da sole. Descrizioni in
  italiano e inglese allineate.

## [4.56.1] – 2026-10-05

### Cambiato
- **Riga dei Dadi Vita** (sotto i Punti Ferita): numero e tipo di dado
  ("10 × d8") e pulsante "Usa" passano dal verde al colore del testo
  (bianco nel tema scuro, scuro in quello chiaro).

## [4.56.0] – 2026-10-05

### Cambiato
- **Riquadri statistica** (Classe Armatura, Riposo, Bonus di competenza,
  Iniziativa, Velocità, Sfinimento, Visione, Percezione passiva, Resistenze,
  Condizioni):
  - il titolo "Bonus di competenza" usciva dal riquadro: ora le etichette
    stanno sempre dentro (11px, 10px sotto i 1100px, mai parole spezzate);
  - etichetta sempre alta due righe, quindi i valori (+4, +2, 13.5 m, 0) stanno
    alla stessa altezza in tutta la riga;
  - il pulsante "Movimenti" è ancorato in basso e non sposta più in alto il
    valore della Velocità;
  - stessa cornice luminosa delle sezioni e dei blocchi caratteristica.
  Classe `.vital-box` in `stili.js`; nessun cambio di comportamento.

## [4.55.0] – 2026-10-05

### Cambiato
- **Blocchi delle caratteristiche** (Forza, Destrezza, Costituzione,
  Intelligenza, Saggezza, Carisma) con la stessa cornice delle sezioni
  (Competenze, Risorse di classe...): bordo verde luminoso, filetto interno e
  alone, con reazione al passaggio del mouse. Prima avevano un bordo sottile
  grigio che sembrava più debole accanto al resto. Solo CSS (`.blocco-car`
  in `stili.js`), segue tema chiaro/scuro e ambientazione.

## [4.54.0] – 2026-10-05

### Cambiato
- **TS contro morte** riordinati su una griglia: etichette, caselle e
  pulsanti condividono le stesse colonne, quindi Successi e Fallimenti
  restano allineati (prima la riga dei Fallimenti slittava a destra perché
  l'etichetta era più larga). Caselle più grandi (32px, prima 22px), pulsanti
  Reset/Tira affiancati e centrati sulle due righe, font più leggibili.
  Nessun cambio di comportamento.

## [4.53.0] – 2026-10-05

### Aggiunto
- **Poteri → "Da modello"**: nuovo pulsante accanto ad "Aggiungi potere" che
  inserisce in un tocco un gruppo di poteri già scritti
  (`src/data/modelliPoteri.js`). Primo modello: **Araldi del Segreto**, dal
  manuale del tavolo, con 7 poteri: Segreti e Debito (contatori, spese dei
  Segreti, lista ampliata), Soglie del Debito, Occhio Risvegliato (+1 CA, già
  pronto ma spento finché il Debito non arriva a 15), Affabilità (1°),
  Inquisire (6°), Trasferire Empatico (10°) e Braccare! (14°). I contatori
  creano da soli le risorse collegate. I poteri già presenti (stesso nome)
  non vengono duplicati.
- Su schermi stretti l'intestazione dei Poteri porta i pulsanti sotto il
  titolo, che resta centrato.

## [4.52.1] – 2026-10-05

### Corretto
- Sincronizzazione dopo l'aggiornamento alla 4.52.0: la "base" salvata dai
  dispositivi usava l'impronta senza preferenze, quindi appariva sempre
  diversa dal roster locale. Se un altro dispositivo aveva già salvato una
  versione più recente (per esempio con un nuovo Potere), compariva una
  finestra di conflitto anche se qui i personaggi non erano stati toccati,
  e scegliere "Mantieni la mia" avrebbe sovrascritto il lavoro online. Ora
  `decidiSync` riconosce l'impronta precedente (`improntaRosterLegacy`) e in
  quel caso carica la versione online.

## [4.52.0] – 2026-10-05

### Aggiunto
- **Le preferenze di aspetto e audio ora si sincronizzano** insieme ai
  personaggi (Gist e codice): tema (auto/chiaro/scuro), ambientazione,
  cornici, audio di sottofondo e volumi, effetti sonori, lingua, versione
  delle regole, manuali attivi e ordine delle sezioni. Prima restavano nel
  `localStorage` del singolo dispositivo e Mac, iPad e iPhone finivano con
  temi diversi. Restano locali: token e codici di sincronizzazione, stato del
  combattimento, guida e date di backup.
- Le preferenze viaggiano nel campo `preferenze: { ts, valori }` del roster
  (`src/utils/preferenze.js`). `ts` è l'istante dell'ultimo cambio fatto
  dall'utente: la scelta casuale del primo avvio e i valori ricevuti dal
  cloud non lo aggiornano.

### Cambiato
- `decidiSync` (`conflittiSync.js`): se i personaggi sono identici e
  differiscono solo le preferenze non c'è conflitto, vince la copia cambiata
  più di recente. L'impronta del roster include i valori delle preferenze (non
  il `ts`); il confronto dei soli personaggi ignora gli id degli attacchi, che
  l'importazione rigenera a ogni normalizzazione.
- Primo aggiornamento: la prima sincronizzazione di ogni dispositivo invia
  anche le preferenze; il resto non cambia per chi non tocca nulla.

## [4.51.0] – 2026-10-05

### Rimosso
- **Il dado 🎲 dal logo nella barra in alto**, in versione desktop e
  mobile: il titolo "Tavolo dei Dadi" parte ora direttamente dal bordo
  sinistro della barra (circa 24px più a sinistra), liberando spazio per
  i pulsanti a destra su schermi stretti. Il margine della barra non è
  cambiato: ha l'angolo arrotondato a sinistra e il testo lo toccherebbe.

## [4.50.0] – 2026-10-05

### Rimosso
- **Titolo "Profilo" in cima alla sezione profilo**: la scritta non
  serviva (anagrafica, ritratto e punti ferita si riconoscono da soli) e
  occupava una riga. Il nome resta come `aria-label` della sezione, così
  i lettori di schermo la annunciano ancora come "Profilo".

## [4.49.0] – 2026-10-03

### Aggiunto
- **CI sui test prima della pubblicazione**: nuovo workflow
  `.github/workflows/ci.yml` su ogni pull request verso `main` e ogni push
  su `main`. Esegue lint (gli warning non bloccano), test unitari, build,
  smoke test (`test/smoke.mjs`: l'app costruita si apre in Chromium senza
  errori JS) e test end-to-end Playwright; in caso di errore allega il
  report di Playwright alla run.

### Cambiato
- **Il deploy su GitHub Pages aspetta la CI**: `deploy.yml` parte solo
  quando la CI finisce con successo su un push a `main` (`workflow_run`) e
  pubblica esattamente quel commit; resta avviabile a mano.
- Tolto da `deploy.yml` il vecchio `BASE_PATH: /tavolo-dei-dadi/`: la base
  `/Tavolo-Dei-Dadi/` la ricava `vite.config.js` dal nome del repository, e
  il deploy controlla che `dist/index.html` la usi davvero. La base del CI
  vale solo per build e preview: il dev server (e2e) resta su `./`.
- `test/smoke.mjs` usa la stessa regola per la base.
- Documentato come verificare in locale e cosa significa la spunta verde o
  la croce rossa (README, `docs/RELEASE.md`, `CLAUDE.md`).
- `version` in `package.json` allineata alla versione dell'app.

## [4.48.0] – 2026-10-03

### Aggiunto
- **Promemoria backup visibile quando la sincronizzazione è spenta**: un
  banner in alto (non più solo nel pannello Avvisi) ricorda di scaricare un
  backup se non se ne fa uno da oltre 7 giorni, con "Scarica backup",
  "Attiva la sincronizzazione", "Più tardi" (3 giorni) e ✕ (fino al
  prossimo avvio). Con la sincronizzazione attiva tace; si ricontrolla ogni
  ora; per chi installa l'app ora il conto parte dal primo avvio. Logica in
  `deveRicordareBackup` (`src/utils/persistenza.js`).
- **Spazio del browser pieno**: se il salvataggio fallisce per quota
  esaurita, l'app sacrifica prima gli snapshot automatici più vecchi e
  riprova (`salvaJsonLiberandoSpazio`); se ancora non basta mostra un avviso
  rosso (`role="alert"`) con "Scarica backup". Prima l'errore veniva
  calcolato ma mai mostrato. All'avvio si chiede anche
  `navigator.storage.persist()`, così il browser non svuota i dati quando lo
  spazio scarseggia.
- **Tastiera**: Escape chiude il livello in cima (Menu Hub, menu iniziale,
  modali, menu a tendina) come un tocco sullo sfondo; nei campi di testo il
  primo Escape esce dal campo. Chip, badge e intestazioni cliccabili (circa
  40 elementi `span`/`div`) hanno `role="button"`, sono raggiungibili con
  Tab e si attivano con Invio/Spazio (`src/utils/accessibilita.js`).

### Cambiato
- **App più leggera da installare**: audio (~9 MB) e sfondi delle
  ambientazioni (~14 MB) non sono più nella precache del service worker
  (da 71 voci / ~24,8 MB a 16 voci / ~2,2 MB). Si scaricano al primo uso e
  restano in cache (CacheFirst, con supporto Range per l'audio); al primo
  ascolto di un loop se ne scarica una copia completa in sottofondo così
  funziona anche offline.
- **Menu iniziale solo al primo avvio**: non si riapre più a ogni apertura
  se il personaggio attivo è vuoto (flag
  `scheda-interattiva:menu-iniziale-visto`); resta raggiungibile dal Menu.
- **Pulsanti più grandi sulle righe incantesimo** su touch (Prep., Elimina,
  Aggiungi, Evoca, Metamorfosi…): almeno 36×44 px e più distanziati.
- **Traduzione inglese completata per l'interfaccia**: chip di lancio,
  gittata e area ("1 Azione" → "1 Action", "Tocco" → "Touch", "Sfera" →
  "Sphere"), tipo di danno e caratteristica dei riquadri di tiro
  ("Costituzione · CD 17" → "Constitution · DC 17"), circa 240 messaggi,
  toast, stati della sincronizzazione, titoli e aria-label rimasti in
  italiano, monete (MO → GP), tooltip della taglia. Nuove funzioni `tr()` e
  `traduciCaratteristica()` in `src/i18n.js`.

### Corretto
- **Combattimento su telefono**: i chip "Disponibile" e "Inneschi e
  reazioni" non si sovrappongono più al titolo "Reazioni" (vanno su una
  riga propria sotto il titolo); i chip di innesco ed effetto delle
  reazioni vanno a capo invece di essere tagliati.

### Manutenzione
- Rimossi i file di istruzioni per agenti AI di terze parti aggiunti con
  l'"antislop" (`skills/`, `anti-slop/`, `antislop.md`, script Python) e i
  relativi blocchi in `CLAUDE.md`/`GEMINI.md`; le istruzioni proprie del
  progetto restano.
- `npm test` funziona anche con Node 20 (`node --test test/*.test.mjs`).
- Ripristinati alcuni commenti esplicativi tolti in precedenza: regola dei
  dadi vita, protezione dai conflitti di sincronizzazione, archivio DM,
  mappa della campagna, effetti sonori.
- Nuovi test: unitari per salvataggio con quota esaurita, promemoria
  backup, Escape/tastiera, `tr()`; e2e in `e2e/robustezza.spec.js`.

## [4.47.0] – 2026-10-03

### Cambiato
- **Concentrazione e Rituale con un colore proprio**: fucsia (`#a21caf` sul
  tema chiaro, `#f0abfc` sullo scuro; contrasto ≈6,6:1 e ≈11:1), una tinta
  non usata da altri chip né dalle scuole. Prima erano grigio neutro come
  scuola e proprietà. Nuova costante `LANCIO` in `src/rules/scheda.js`.
- **Regola sulle icone, applicata a tutta l'app**: un'icona resta solo se si
  riconosce prima del testo o se manca lo spazio. Restano: i pulsanti solo
  icona della barra in alto (con `aria-label`), l'icona del tipo di danno o
  cura sui riquadri di tiro, i pallini degli slot incantesimo, il cestino
  solo dentro un menu o dietro conferma. Tolte: ⏱️/🎯 su tempo di lancio e
  gittata, le icone sui chip con etichetta (Prep., Concentrazione, Conc.,
  Evoca, Metamorfosi, Aggiungi, Catalogo), le emoji decorative dei titoli
  di sezione e dei gruppi del menu, le emoji nelle voci di menu e nelle
  opzioni dei selettori, quelle all'inizio di messaggi, avvisi e voci del
  registro (circa 100 testi in `i18n.js` e 250 righe in JSX). In una riga
  incantesimo resta al massimo un'icona: il tipo di danno.
- **Riquadri di tiro**: il tiro per colpire mostra "Attacco +9" invece di 🎯;
  il danno usa l'icona del suo tipo (🔥, ❄️, 💀…, 💚 per la cura) e perde il
  🎲 finale; il tiro salvezza perde il 🎲.
- **Titoli in maiuscoletto anziché tutto maiuscolo**: titoli dei pannelli,
  intestazioni di livello ("4° livello"), sottotitoli di Privilegi, Poteri e
  dei gruppi del menu, titoli dorati delle sottosezioni. Le piccole
  etichette dei campi (CA, PF, intestazioni di tabella) restano maiuscole.
- In Combattimento "📏 3m" diventa "Portata 3m" e "🏹 12" diventa
  "Frecce: 12".

### Corretto
- **"Conc." non compare più due volte**: se la nota di un incantesimo
  contiene solo "Conc."/"Concentrazione"/"Rituale" (anche in inglese), il
  segmento viene tolto dalla nota e l'incantesimo è trattato come
  concentrazione/rituale (chip, filtro Rituali, scheda informativa). Nuova
  funzione `separaNotaIncantesimo`.
- **Eliminare un incantesimo è più difficile per sbaglio**: il pulsante dice
  "Elimina" (o "Rimuovi" se in eccesso), è neutro e diventa rosso solo al
  passaggio/focus, è distanziato da Prep. e chiede sempre conferma con testo
  tradotto.
- `aria-label` tradotte per "Cloud Sync" e "Combat Tracker"; aggiunte
  `aria-label` ai pulsanti solo icona dell'intestazione e a Evoca/Metamorfosi.
- I campi numerici vuoti mostrano "—" invece di "-", che sembrava un segno
  meno (anche il GS vuoto nel Compendio).

## [4.46.1] – 2026-10-03

### Corretto
- **Sito di nuovo online dopo la rinomina del repository** in
  `Tavolo-Dei-Dadi`: GitHub Pages ora serve l'app da
  `/Tavolo-Dei-Dadi/` (il percorso distingue le maiuscole), ma la build
  cercava ancora i file in `/tavolo-dei-dadi/` e la pagina restava bianca.
  Ora `vite.config.js`, in GitHub Actions, ricava la base dal nome attuale
  del repo (`GITHUB_REPOSITORY`), con precedenza sul `BASE_PATH` del
  workflow: una futura rinomina non rompe più il sito. Aggiornati anche i link a
  repository e sito (README, link GitHub nel menu, documenti in `docs/`).
  Il vecchio indirizzo in minuscolo non funziona più: chi aveva installato
  la PWA da lì deve aprirla dal nuovo indirizzo e reinstallarla. I dati
  (localStorage e IndexedDB) sono legati all'origine
  `samuelenigro97-prog.github.io`, non al percorso, quindi restano.
- Test e2e riallineati alle modifiche del 02/10: il pulsante della guida
  iniziale ora si chiama "Inizia a giocare" e in Combattimento il chip del
  tempo di lancio precede quello della gittata.

## [4.46.0] – 2026-09-30

Applicate a Combattimento e Incantesimi le indicazioni del mockup
"anti-slop" (github.com/miqdadbadjuber/anti-slop).

### Cambiato
- **Palette ridotta**: il colore dice il tipo di dato, non la singola voce.
  Restano i colori funzionali (blu = dove: gittata/portata/area; verde =
  quando: tempo di lancio, durata, innesco; rosso = danno; ambra = tiro
  salvezza; verde acqua = cura; oro = tiro per colpire) più un neutro per
  le etichette descrittive (proprietà, effetto, Concentrazione, Rituale e
  scuola di magia, che si distinguono per testo o icona). Prima c'erano
  circa 13 tinte diverse, 8 solo per le scuole. Rimossi `COLORE_SCUOLA` e
  `coloreScuola`, non più usati.
- **La cura non è più rossa come il danno**: Parola di Guarigione, Cura
  Ferite ecc. usano un colore proprio e l'icona 💚 invece di 💥.
- **Filtri rapidi di Incantesimi**: angoli a 4px invece della "pillola" da
  16px, un solo stile attivo (l'accento oro) invece di 5 colori diversi,
  tolte le emoji che contraddicevano il resto (🎯 su "Tutti", che nell'app
  vuol dire gittata; ⚡/⏳/🛡️ diversi da quelli del tracker azioni).
- **Pulsanti di riga sincronizzati tra Combattimento e Incantesimi**: nuovo
  stile condiviso `buttonRiga` (11px, padding 2/7, angoli 4) usato da
  tiro per colpire, danno, tiro salvezza, Usa, Prep., Evoca, Metamorfosi,
  Ingrandisci/Riduci, Aggiungi ed elimina (× e 🗑). Misurati dal vivo: ora
  sono tutti alti 17px in entrambe le sezioni (prima il × era 25px e il 🗑
  20px), come i chip accanto. Il 🗑 ha ora il bordo rosso come il ×.
- Il chip "📏 3m" (portata) usa il colore della gittata invece di un blu
  scritto a mano.

## [4.45.0] – 2026-09-28

### Corretto
- **Icona incantesimi: libro, non bacchetta**: il simbolo per "questo è un
  incantesimo (non un trucchetto)" era stato allineato nella direzione
  sbagliata nella v4.43.0 — la richiesta era usare 📖 ovunque, non 🪄.
  Corretto in Combattimento (riga dell'incantesimo), nel filtro per
  livello e nel menu "Azione Bonus" di Combattimento; il filtro livello
  torna a 📖 com'era prima. Le 3 occorrenze di 🪄 rimaste (icona di
  "correzione automatica applicata" nel Level Up) non sono lo stesso
  concetto e restano invariate.
- **Riquadri di tiro per colpire/danno e il bottone × più squadrati dei
  chip a fianco**: `BadgeTiroColpire`, `BadgeTiroDanno` e
  `BadgeTiroSalvezza` (condivisi da Combattimento e Incantesimi)
  ereditavano `border-radius: 6` da `buttonMini`, mentre i chip (gittata,
  tempo, scuola…) usano `border-radius: 4`. Uniformati a 4 insieme al
  bottone di eliminazione (× in Combattimento, 🗑 in Incantesimi), che
  usava lo stesso 6 di base.

## [4.44.0] – 2026-09-28

### Aggiunto
- **Icona del tipo di azione in Combattimento**: ogni riga (Azione/Azione
  Bonus/Reazione) mostra ora un chip "⏱ 1 Azione/Azione Bonus/Reazione"
  (stessa icona e stesso colore verde del chip "tempo" di Incantesimi),
  subito dopo la gittata — che resta sempre il primo chip, invariato.
- **Concentrazione e Rituale scritti per intero, con un colore proprio**:
  prima un incantesimo con concentrazione mostrava solo un'abbreviazione
  "Conc." in un chip neutro senza colore (il testo libero della nota).
  Ora "Concentrazione" e "Rituale" sono due chip dedicati, con la stessa
  icona usata nei filtri rapidi (🧠/📜) e un colore proprio (categorie
  `concentrazione` e `rituale` in `COLORE_CATEGORIA_INFO`).

### Corretto
- **Colore delle scuole di magia non più fisso tra i due temi**: come già
  per `COLORE_CATEGORIA_INFO`, `COLORE_SCUOLA` ora ha una coppia
  chiaro/scuro per ogni scuola invece di un hex unico — Necromanzia (la
  più segnalata) restava troppo tenue e si perdeva nel tema chiaro perché
  lo stesso verde chiaro doveva reggere sia lo sfondo bianco sia quello
  quasi nero. Aggiornati anche gli altri 7 hex per la stessa ragione.
- **Filtri rapidi di Incantesimi di altezze diverse** ("Tutti", "Solo
  Preparati", "Azione", "Azione Bonus", "Reazione", "Concentrazione",
  "Rituali"): senza `white-space: nowrap` alcuni pill andavano a capo su
  due righe a seconda dello spazio ricevuto dal flex-wrap del contenitore,
  diventando più alti degli altri. Ora restano sempre su una riga.

## [4.43.0] – 2026-09-28

### Cambiato
- **Emoji dei filtri Incantesimi allineate al resto dell'app**: nel menu a
  tendina del livello, gli incantesimi con slot usavano 📖 mentre in
  Combattimento e ovunque altrove il simbolo per "incantesimo (non
  trucchetto)" è 🪄 — ora è lo stesso in entrambi i posti. Rimossa anche
  l'emoji 🔮 da "Tutti i livelli" e "Tutte le scuole" (era un'icona
  generica senza un vero significato lì).
- **Verificato dal vivo** (misura dei computed style, non solo lettura del
  codice) che le dimensioni dei chip/badge (gittata, scuola, tempo…) sono
  già identiche pixel per pixel tra Combattimento e Incantesimi/Trucchetti
  — la differenza percepita nei due screenshot era dovuta allo zoom/alla
  larghezza finestra diversa tra le due catture, non a un bug di stile.

## [4.42.0] – 2026-09-28

### Cambiato
- **Ordine dei chip allineato tra Incantesimi e Combattimento**: la scuola
  di magia (che non ha un equivalente in Combattimento) si spostava prima
  dei chip comuni (tempo, gittata…), rompendo l'allineamento tra le due
  sezioni. Ora la scuola sta subito prima dei bottoni di tiro
  attacco/danno, sulla destra — i chip comuni restano nello stesso ordine
  in entrambe le sezioni.

## [4.41.0] – 2026-09-28

### Aggiunto
- **Divisori per Grado di Sfida** nel catalogo "Evoca/Aggiungi Compagno o
  Famiglio" (scheda Bestie): le creature sono raggruppate in "cartelle"
  per GS crescente, in ordine alfabetico dentro ogni gruppo, come nel
  catalogo Forma Selvatica/Metamorfosi. Le altre schede (Famigli,
  Evocazioni, Tutti) restano in ordine alfabetico semplice.

### Cambiato
- **Colore Necromanzia**: era identico al colore del tempo di lancio "1
  Azione" (stesso verde), rendendo i due badge indistinguibili sulla riga
  di un incantesimo di quella scuola. Ora usa un verde-lime diverso.
- **Bottoni Riposo Breve/Lungo** ingranditi e impilati verticalmente
  (Breve sopra, Lungo sotto) invece che affiancati in piccolo.
- Rimosso il numero percentuale che spuntava fuori dal riquadro dei P.E.
  nel Profilo: la barra di progresso sotto basta da sola.

### Rimosso
- **Bottone matita (✎) accanto al cestino** di ogni incantesimo/trucchetto:
  apriva un modulo per modificare a mano nome, scuola, danno ecc. di un
  incantesimo, in contrasto con il resto dell'app dove le magie sono
  automatiche e prese dal manuale (la sezione Poteri resta l'unico posto
  per le regole personalizzate).

### Corretto
- **Test e2e "Velocità in blu" instabile**: il test confrontava il colore
  con l'hex del tema chiaro senza forzarlo, e il tema di default "auto"
  passa al tema scuro di notte (`eNotte`: 20-7) — il test falliva o meno a
  seconda dell'ora reale di esecuzione. Ora il test forza esplicitamente
  il tema chiaro.

## [4.40.0] – 2026-09-26

### Corretto
- **La sincronizzazione non sovrascrive più in silenzio una versione online
  più recente.** Il 26/09 un dispositivo con dati locali vecchi ha rimandato
  online (16:06-16:07) un roster superato, annullando correzioni e
  ricreando/cancellando personaggi. Causa: prima di scrivere l'app rileggeva
  la copia online solo per preservare le immagini, senza chiedersi se fosse
  più recente; all'avvio l'auto-salvataggio (es. dopo il caricamento delle
  immagini da IndexedDB) poteva partire prima del caricamento dal cloud, e una
  scheda rimasta aperta per ore non ricontrollava mai il cloud.

### Aggiunto
- **Rilevamento dei conflitti** (`src/utils/conflittiSync.js`), per il backup
  su GitHub (Gist) e per il codice di sincronizzazione (Worker):
  - ogni dispositivo ricorda la "base", cioè la versione online da cui partono
    le sue modifiche (revisione del Gist o `updatedAt` del Worker, più
    un'impronta del roster locale in quel momento);
  - prima di ogni invio rilegge la copia online: se nessun altro l'ha
    cambiata invia; se è cambiata e qui non ci sono modifiche la carica da
    sola; se è cambiata e ci sono modifiche anche qui **non invia** e apre la
    finestra "Versione online più recente" con: *Carica la versione online*
    (la versione locale resta in Cronologia versioni), *Mantieni la mia
    versione* (con conferma esplicita), *Scarica entrambe le versioni*,
    *Decidi più tardi* (sincronizzazione in pausa, segnalata nel pannello e
    nell'icona della barra);
  - all'avvio si legge sempre prima la copia online e gli auto-salvataggi
    aspettano la fine della verifica; al ritorno sull'app (scheda visibile,
    finestra a fuoco, connessione tornata) si ricontrolla (max 1 volta ogni
    30 s);
  - offline o con risposta illeggibile non si scrive mai: si riprova dopo;
  - niente più revisioni inutili del Gist quando il roster non è cambiato.
- **Worker `/sync`**: il PUT accetta `baseUpdatedAt` e risponde `409
  SYNC_CONFLICT` se la copia salvata è cambiata nel frattempo (compatibile con
  le versioni precedenti dell'app; va ridistribuito il Worker per attivarlo).
- Test: `test/conflitti-sync.test.mjs` (scenario del 26/09 riprodotto passo
  passo, migrazione dalla v4.39, Worker) ed `e2e/sync-conflitto.spec.js`
  (Gist e codice simulati).

## [4.39.0] – 2026-09-26

### Modificato
- **Testi dell'interfaccia più professionali (prima parte della
  proposta di revisione dei testi)**: revisione di menu, impostazioni,
  pulsanti, finestre, toast, stati vuoti e tooltip, in italiano e in
  inglese. La terminologia di regolamento D&D resta invariata (inclusa
  "Razza" per le schede 5.0).
  - **Glossario unico**: Compendio (era "Ricerca Rapida"), Combattimento
    (era "Scontro"/"Combat Tracker"), Avanzamento di livello / Sali di
    livello (era "Level Up"/"Passaggio di Livello"), Backup e
    sincronizzazione (era "Sincronizzazione Cloud"/"Backup automatico"),
    Esporta backup / Ripristina backup (erano "Esporta tutto", "Backup
    Completo (Tutti i PG)", "Scarica Archivio Completo"), Cronologia
    versioni (era "Versioni"), Archivio del Master (era "Archivio PG"),
    Avvisi e novità (era "Bacheca & Notifiche"), Atmosfera (era
    "Ambientazione"), Sessione condivisa / codice (era "Stanza
    temporanea"), I miei personaggi, Personaggio casuale, sezione
    Incantesimi (era "Magia") e Aspetto e storia (era "Background"). In
    inglese DM al posto di GM, "DM archive" al posto di "PG Archive".
  - **Maiuscole solo a inizio frase** (Title Case all'inglese rimosso:
    "Salva Scheda", "Media Fissa", "Tira Ora"…), niente maiuscolo gridato
    ("📥 IMPORTA", "👉 IN TURNO", "Tira danni RADDOPPIATI", "Backup Cloud
    NON ATTIVO"…), "e" al posto di "&", "…" al posto di "...".
  - **Tono sobrio**: niente frasi colloquiali ("Tre gesti e sei operativo",
    "Ho capito, cominciamo" → "Inizia", "Un attimo di pazienza", "Offrimi
    un caffè") né punti esclamativi nei messaggi; errori e toast della
    sincronizzazione riscritti; abbreviazioni sciolte dove c'è spazio
    ("Percezione passiva", "Bonus di competenza", "PE" al posto di "P.E.").
  - **Refusi e correzioni**: "Converti in MR/MA" → "Converti in MO";
    accenti mancanti ("ed è contrassegnato", "metà dei danni… se
    superiore"); inglese "Increase / Feat", "let us start", "Movements",
    "Overloaded" corretti; l'onboarding ora descrive il gesto principale
    (tieni premuto per tirare).
  - **Nessuna affermazione "ufficiale"**: la stampa è ora "Scheda
    stampabile in formato A4" (prima "Scheda ufficiale cartacea" e "formato
    scheda ufficiale D&D").
  - Numeri: 355 chiavi i18n modificate (314 valori IT, 302 EN su 823
    chiavi) e circa 150 stringhe inline in `App.jsx`, `PoteriSezione.jsx`,
    `componenti.jsx`, `CompendioModal.jsx`, `dati5e.js`.
  - Non inclusi (PR successive): riorganizzazione di barra/menu e
    spostamento delle stringhe inline in i18n; riscrittura delle Novità
    passate.
- Test e2e aggiornati ai nuovi testi (pulsante "Inizia", "1° livello",
  "Compagni, famigli ed evocazioni").

## [4.38.0] – 2026-09-26

### Corretto
- **Azioni Bonus vuota anche con incantesimi ad azione bonus**: un
  incantesimo salvato tra gli attacchi (es. Randello Incantato) finiva
  sempre in Combattimento, perché la sezione veniva dal campo `categoria`
  (che l'import imposta ad "Azione" di default) invece che dal tempo di
  lancio. Ora la sezione di ogni incantesimo viene dal suo **tempo di
  lancio** (voce della lista → database → descrizione), riconosciuto in
  modo tollerante (`categoriaDaTempoLancio`: maiuscole, spazi, accenti,
  "1 Azione Bonus", "AZ BONUS", "Bonus Action", "REAZ"…). Randello
  Incantato non è più duplicato in Combattimento.
- **Cure ad azione bonus**: le cure con un tiro (es. Parola di Guarigione
  2d4) compaiono in Azioni Bonus, senza un bonus per colpire finto. In
  Combattimento (Azione) le cure restano fuori come prima.
- **Gittata sempre primo chip**: in Combattimento, Azioni Bonus e Reazioni
  la gittata/portata (🎯 Tocco, 9m, 18m, gittata delle armi a distanza) è
  sempre il primo chip dopo il nome, anche quando la nota non la scrive
  (es. Inaridire mostrava solo la CD). Rimosso il chip "📏 3m" di portata
  che compariva per errore su Frusta di Spine (la portata è delle armi).
- **Velocità**: il riquadro mostrava la velocità base (10,5m) con un
  piccolo "+3m" sotto. Ora mostra il **totale vero** (base + Poteri, con lo
  Sfinimento applicato: 13,5m) in **blu** quando è modificato, con il
  dettaglio nel tooltip; 1 click modifica sempre la velocità base. Anche
  il movimento del turno (sezione Azioni) usa ora il totale.
- **Randello Incantato: stesso danno ovunque**: in Combattimento c'era
  "1d8+5" (valore salvato a mano) e in Trucchetti "1d8". Ora entrambi usano
  un'unica fonte di verità, `dannoRandelloIncantato`: dado dai dati
  dell'incantesimo + modificatore della caratteristica da incantatore (5e:
  Shillelagh usa la caratteristica da incantatore per attacco E danni), con
  attacco = competenza + mod. Un "+K" salvato vecchio viene ignorato.
- **Incantesimi a tiro salvezza senza tiro per colpire**: l'attacco salvato
  di Morsa del Gelo mostrava "+9" per colpire. Ora ogni incantesimo a TS
  (salvato o dalla lista, anche in Trucchetti/Incantesimi) mostra solo il
  badge della CD (🎲 Costituzione · CD 17, calcolata `8 + competenza + mod`),
  che sostituisce anche il chip CD ripetuto nella nota.
- **Chip proprietà pulito**: da "Trucchetto (Attacco Magico): trascina 3m"
  usciva il chip "Magico): trascina 3m". `estraiCategorieNota` ora si ferma
  a parentesi/due punti/"•" (→ "Magico"), mantenendo interi "Magico con SAG
  (Randello/Bastone)", "Versatile (1d8)", "Versatile 1d8-3", "Maestria: …".
- **Trucchetti scalati col livello anche nella lista Trucchetti**: la lista
  mostrava il danno base (Frusta di Spine 1d6) mentre Combattimento lo
  scalava (2d6 al 10°). Ora una sola funzione, `dannoTrucchettoScalato`,
  calcola il danno di tutti i trucchetti in entrambe le sezioni (e nel tiro):
  danno di base dalla voce della lista/dati dell'incantesimo
  (`dannoBaseTrucchetto`, il valore salvato nell'attacco è solo un ripiego)
  × 1/2/3/4 dadi al 1°/5°/11°/17°. Per Vaelion l'attacco salvato di Morsa del
  Gelo passa da "2d8" (dado sbagliato) a "2d6", come i dati (1d6 freddo).
- **Randello Incantato scala con le regole 2024**: `dadoRandelloIncantato`
  segue l'edizione del personaggio — 5.0 (2014): d8 fisso, come i dati
  dell'incantesimo nel repo; 5.5 (2024): d8 → d10 al 5° → d12 all'11° → 2d6
  al 17° — sempre + modificatore da incantatore, uguale in Azioni Bonus e
  Trucchetti. Vaelion è 5.0 (forzato da `migrazioneRegoleVaelion`), quindi
  resta 1d8+5.
- `categoriaAttaccoSalvato` (pura, testata su tutti gli incantesimi "Azione
  Bonus" del database): un incantesimo ad azione bonus non compare mai in
  Azione, anche se salvato con `categoria: 'Azione'`.
- **Regole per edizione del personaggio (5.0 = PHB 2014, 5.5 = PHB 2024)**
  — audit completo; ogni PG usa le regole della propria edizione:
  - **Incantesimi con varianti per edizione** (`VARIANTI_EDIZIONE_INCANTESIMI`
    + `setEdizioneIncantesimi`, sincronizzata da `setEdizioneAttuale`): il
    database mescolava le edizioni (Cura Ferite 2d8 della 2024 accanto a
    Tocco Gelido 36m della 2014). Ora dadi, tempo, gittata, concentrazione
    e testo seguono l'edizione del PG: Cura Ferite 1d8/2d8, Parola di
    Guarigione 1d4/2d4, Parola di Guarigione di Massa 1d4/2d4, Cura Ferite
    di Massa 3d8/5d8, Tocco Gelido 36m 1d8 / tocco 1d10, Produrre Fiamma
    azione 9m / azione bonus 18m, Colpo Accurato (2014: vantaggio, niente
    danni), Arma Spirituale e Interdizione alle Lame (concentrazione solo
    2024), Marchio del Cacciatore (forza nella 2024), Sonno (5d8 PF / TS
    Saggezza), Guida e Resistenza (effetto diverso; Guida è un'azione con
    concentrazione in entrambe le edizioni), Randello Incantato. Anche il
    Compendio applica le varianti.
  - **Valori salvati dell'altra edizione** (`valoreIncantesimoPerEdizione`):
    un valore salvato che coincide con quello dell'altra edizione (es.
    "Cura Ferite 2d8" rimasto su un PG 5.0) viene mostrato con il valore
    della propria edizione; un valore personalizzato resta. I dati salvati
    non vengono modificati.
  - **Cure + modificatore**: Cura Ferite, Parola di Guarigione (anche di
    Massa), Cura Ferite di Massa e Preghiera di Guarigione sommano il
    modificatore da incantatore al tiro (Vaelion: Parola di Guarigione
    1d4+5, Cura Ferite 1d8+5) — `dannoCuraConModificatore`. Nella lista
    incantesimi una cura non mostra più un tiro per colpire finto.
  - **Riposo lungo**: recuperava sempre metà dei Dadi Vita; nella 5.5 si
    recuperano tutti (`dadiVitaRecuperatiRiposoLungo`). Testi aggiornati.
  - **Sfinimento**: senza `versione` il PG era trattato come 2014, mentre
    il resto della scheda usa la 2024: ora il default è coerente.
  - **Controllo sottoclasse**: il controllo "sottoclasse prima del livello
    di sblocco" non scattava mai (argomenti sbagliati a
    `sottoclasseLivPer`); ora usa il livello dell'edizione del PG (es.
    Druido 2° nella 5.0, 3° nella 5.5).
  - **Privilegi di sottoclasse 5.0** (`SUBCLASS_PRIVILEGI_2014`): la tabella
    era solo 2024 anche per i PG 5.0 (es. Campione con "Guerriero Eroico"
    al 10° invece di "Stile di Combattimento Aggiuntivo"). Aggiunte le
    versioni 2014 di Campione, Berserker, Cacciatore, Signore delle Bestie,
    Assassino, Collegio della Sapienza, Circolo della Terra/Luna,
    Giuramento di Devozione, Stregoneria Draconica/Magia Selvaggia;
    elenco senza doppioni (privilegi ripetuti al 2°/3° livello).
  - **Invocazioni del Warlock**: il massimo usava le regole globali invece
    dell'edizione del PG.
  - **Maestria nelle armi** (solo 2024): una nota salvata "Maestria: …" su
    un PG 5.0 non diventa più un chip in Combattimento.
  - **Specie/razze per edizione** (`SPECIE_DATI_2014`): velocità e tratti
    automatici erano solo 2024 (o misti). Nella 5.0 nani, gnomi e halfling
    hanno 7,5 m (le sottorazze solo 5.0 — Halfling Piedelesto/Tozzo, Nano
    delle Colline/Montagne — ora 7,5 m sempre), il Dragonide non ha
    scurovisione, l'Elfo Alto/dei Boschi/Drow mantiene i tratti 2014
    (Addestramento nelle Armi Elfiche, trucchetto da mago…). Nella 5.5 gli
    elfi e gli gnomi ricevono il **Lignaggio** (con spiegazione) invece dei
    tratti 2014.
  - **Privilegi della Scuola di Invocazione 5.0** (Trucchetto Potente al 6°).
- **Personaggi forniti con l'app** (`src/data/esempi.js`), controllati uno a
  uno con le regole della loro edizione:
  - Vaelion: Randello e Bastone Ferrato usavano FOR 4 (+1, 1d4-3) ignorando
    i Guanti della Forza Orchesca (FOR 19): ora +8, 1d4+4 / 1d6+4 (1d8+4);
    attacco salvato di Morsa del Gelo 2d6 (era 2d8); competenza nei randelli.
  - Wendell: Arco Corto 1d6+3 (era 1d8); tolto il contatore separato "Manto
    di Ispirazione" (spende un uso di Ispirazione Bardica); Kit da Falsario
    del Ciarlatano.
  - Flyora (5.5): tratti dell'Elfo 2024 (niente Addestramento nelle Armi
    Elfiche/trucchetto da mago 2014, sì Lignaggio Elfico); la spada corta
    è un'arma da guerra senza competenza (+2, era +4); Metamagia e
    privilegi della Magia Selvaggia nel posto giusto; edizione esplicita.
  - Boddynock e Lyrian: edizione 5.0 esplicita (tratti Gnomo delle Rocce
    2014, Lama Iettatrice e Forestiero esistono solo nella 5.0; senza
    campo erano trattati come 5.5). Boddynock: +1 della Bacchetta della
    Guerra Magica ai tiri con incantesimo, privilegi di sottoclasse
    separati. Lyrian: "Colpo Ardente" (Paladino/Ranger) sostituito da
    "Colpo Irato" della lista della Lama Iettatrice; giavellotto con la
    Forza (+3, 1d6; non è accurato); privilegi di sottoclasse separati.
  - Elevorn: aggiunti i privilegi mancanti (Lancio di Incantesimi,
    Consapevolezza Primordiale, Attacco Extra, Maestria).
- **Condizioni per edizione** (`effettiCondizione(nome, versione)` in
  `condizioni.js`, usata da `riepilogoCondizioni` e dal Compendio): nella
  5.5 Afferrato dà svantaggio agli attacchi contro chi non ti afferra e ti
  permette di trascinare; Incapacitato toglie anche le azioni bonus, la
  parola e dà svantaggio all'iniziativa (ereditato da Paralizzato,
  Pietrificato, Privo di sensi e Stordito); Invisibile dà vantaggio
  all'iniziativa; Stordito non azzera più la velocità. Nella 5.0 restano gli
  effetti 2014. Nuovi effetti: vantaggio agli attacchi, niente azioni bonus,
  concentrazione interrotta, vantaggio/svantaggio all'iniziativa. I chip
  delle condizioni nella scheda mostrano nel tooltip gli effetti
  dell'edizione del PG.
- **Ranger 5.0: Sensi Primordiali (Consapevolezza Primordiale) costa uno
  slot incantesimo**: non viene più creato il contatore "Sensi Primordiali"
  (mod. SAG usi / riposo lungo) che non esiste nelle regole 2014; spiegazione
  aggiornata (1 minuto per livello dello slot, 1,5 km / 9 km nel terreno
  prescelto). Un contatore già salvato su una scheda non viene toccato: si
  può eliminare a mano.
- **Colpo Accurato 5.5**: il danno radiante extra parte dal 5° livello
  (1d6, 2d6 all'11°, 3d6 al 17°); ai livelli 1-4 non c'è danno extra
  (prima mostrava 1d6 dal 1° e 2d6 al 5°). Nella 5.0 non fa danni.
- **Testi inglesi degli incantesimi per edizione**: Cura Ferite, Parola di
  Guarigione (anche di Massa), Cura Ferite di Massa, Tocco Gelido, Produrre
  Fiamma, Colpo Accurato, Arma Spirituale, Sonno, Guida, Resistenza,
  Interdizione alle Lame e Randello Incantato hanno in inglese il testo
  2014 o 2024 secondo l'edizione del PG (`EN_VARIANTI_INCANTESIMI`), come
  già in italiano.
- **Incantesimi senza tiro per colpire**: Assorbire Elementi (il danno va
  sul tuo prossimo colpo in mischia), Marchio del Cacciatore, Maledizione e
  Dardo Incantato (colpisce sempre) non mostrano più il badge 🎯 nella
  lista Incantesimi né un bonus d'attacco in Combattimento.
- **Tabelle delle sottoclassi separate 5.0/5.5**
  (`tabellaPrivilegiSottoclasse`): le tabelle che mescolavano la riga 5.0
  (1°/2° livello) con quella 5.5 (3° livello) mostrano solo quella giusta.
  5.0: Domini (1°, 2°, 6°, 8°, 17°; Incantesimi del Dominio al 1°), Circoli
  (2°), Scuole di magia (2°), Origini stregonesche e Patroni (1°) senza il
  doppione del 3°. 5.5 (sottoclassi del Manuale 2024): solo dal 3°, e i
  Domini senza l'8°. Le sottoclassi solo 5.0 restano complete anche su un
  PG 5.5. Tabelle 2014 proprie per Collegio del Valore (Competenze Bonus),
  Guerriero della Mano Aperta (11° Tranquillità; 5.5: Passo Lesto),
  Guerriero dell'Ombra (11° Manto di Ombre, 17° Opportunista; 5.5: Passo
  d'Ombra Migliorato / Manto di Ombre), Giuramento degli Antichi (Scacciare
  l'Infedele solo 5.0) e Giuramento di Vendetta (Abiurare Nemico, 5.0).
  Anche il riepilogo del passaggio di livello usa la tabella dell'edizione.
- **Stregone con dado vita d6**: `DADO_VITA_CLASSE` dava d8 allo Stregone
  (d6 sia nella 5.0 sia nella 5.5); i dadi vita, ricalcolati a ogni
  caricamento, tornavano sempre 4d8 per Flyora.
- **Stregoneria Esplosiva è il trucchetto 1d8 (Sorcerous Burst, 5.5)**: nel
  database c'erano i dati di Onda di Caos (1° livello, 2d8+1d6); ora è un
  trucchetto da 1d8 (36m, tipo a scelta, ogni 8 fa tirare un d8 in più) che
  scala a 2d8/3d8/4d8 al 5°/11°/17°. Onda di Caos resta com'era.
- **Rimossi `public/Vaelion.json` e `public/Flyora.json`**: non erano usati
  dall'app (nessun riferimento nel codice) ed erano superati dai personaggi
  di esempio in `src/data/esempi.js`.

### Cambiato
- **Tiro per colpire e danni con gli stessi badge di Incantesimi**:
  Combattimento, Azioni Bonus e Reazioni usano ora le stesse "pillole" di
  Trucchetti/Incantesimi (🎯 +9 giallo fisso, 💥 1d6 Perforante 🎲 rosso),
  componenti condivisi `BadgeTiroColpire`/`BadgeTiroDanno`. 1 click = tiro.

## [4.37.0] – 2026-09-24

### Cambiato
- **Tiro per colpire sempre giallo**: il bottone/valore del tiro per
  colpire (Combattimento, Incantesimi, statblock Bestiario/Compagni) usava
  `C.goldDark`, tinto dal colore di classe — su un Druido diventava verde
  invece di oro/giallo, con una sfumatura diversa da personaggio a
  personaggio. Ora usa un giallo fisso, uguale per tutti i personaggi e in
  ogni sezione, distinto dal tiro salvezza (ambra) e dalla proprietà (oro).

## [4.36.0] – 2026-09-24

### Aggiunto
- **Sezione "Azioni Bonus" sempre visibile in Combattimento**, posizionata
  prima di Reazioni (era già lì nell'ordine interno, ma spariva del tutto
  se il personaggio non aveva nessun attacco/incantesimo a danno con tempo
  "Azione Bonus" equipaggiato/preparato). Ora, come Azione e Reazioni,
  mostra sempre il proprio titolo, con un messaggio chiaro quando è vuota
  invece di nascondersi.

## [4.35.0] – 2026-09-24

### Corretto
- **La vera differenza rimasta tra Combattimento e Incantesimi**: ogni riga
  di Incantesimi è una "scheda" con bordo e sfondo (`C.panelLight`) propri,
  non solo un separatore in basso — questo era sfuggito ai controlli
  precedenti (avevo verificato badge e bottoni, non il riquadro dell'intera
  riga). Ora `.attacchi-riga` ha lo stesso bordo/sfondo/padding/border-radius,
  identico in entrambe le sezioni.
- **Font del nome del personaggio**: usava il font di base invece del font
  decorativo del titolo (lo stesso usato per il badge "5.0"/"5.5" accanto).
  Ora coincidono.

## [4.34.0] – 2026-09-24

### Rimosso
- **Matita (✎) per modificare la nota di un attacco/reazione quando i badge
  la riassumono già**: Combattimento non ha campi liberi modificabili a
  mano per principio — i valori vengono dalle regole/manuali D&D, non da
  testo scritto a mano (le uniche regole personalizzate ammesse vivono
  nella sezione Poteri). Quando i badge riassumono già la nota, ora non
  c'è più alcun modo per "modificarla" a testo libero.

## [4.33.0] – 2026-09-24

### Corretto
- **Ultima differenza reale tra Combattimento e Incantesimi**: i bottoni di
  tiro per colpire/danno in Combattimento erano grigi/neutri, mentre in
  Incantesimi sono colorati (oro per il tiro d'attacco — tinto dal colore
  di classe come tutto il resto — rosso per il danno). Ora usano
  esattamente lo stesso stile in entrambe le sezioni.

## [4.32.0] – 2026-09-24

### Corretto
- **Campo "Background" nel Profilo troncato** ("BACKGR…"): la colonna della
  griglia era troppo stretta per la parola intera. Allargata.
- **Righe Reazioni troppo alte**: i badge Innesco/Effetto contenevano la
  frase intera (anche 80+ caratteri), molto più larghi dei badge brevi di
  Incantesimi ("Tocco", "1 Azione"). Ora sono troncati con "…" a una
  larghezza fissa, col testo completo nel tooltip.
- **Badge scuola di magia (Trasmutazione, Abiurazione...) di forma diversa
  dagli altri badge**: bordo semitrasparente, meno padding verticale e un
  bagliore che gli altri chip non hanno. Uniformato allo stesso stile.
- **Ordine di Bonus/Danno in Combattimento**: comparivano subito dopo il
  nome, prima delle note — in Incantesimi invece badge/note vengono prima
  e i bottoni di tiro dopo. Stesso ordine ora in entrambe le sezioni.
- **Badge "Trucchetto" ridondante in Combattimento**: la riga mostra già
  l'icona ✨ per i trucchetti (contro 🪄 per gli incantesimi con slot); il
  badge ripeteva la stessa informazione. Rimosso (restano "Magico",
  "Versatile", "Maestria" quando pertinenti).

## [4.31.0] – 2026-09-24

### Corretto
- **Combattimento/Reazioni ancora "diverse" da Incantesimi**: la conversione
  a schede di v4.28.0 aveva dato loro un formato TUTTO SUO (riquadro con
  bordo/ombra, etichette maiuscole "BONUS ATT."/"DANNO E TIPO"/"NOTE") che
  non esisteva affatto nelle righe di Incantesimi. Ora entrambe le sezioni
  usano la stessa identica riga fluida: nome + badge che scorrono in
  un'unica riga con separatore in basso, senza riquadro né etichette (le
  icone bastano). Come effetto collaterale si risolve anche il bottone "×"
  di eliminazione che sembrava incollato ai danni: ora è sempre isolato
  all'estrema destra della riga.
- **Icona 🔮 sul badge della scuola di magia** (Trasmutazione, Abiurazione,
  ecc.) rimossa: il colore e il nome bastano, l'icona era ridondante.

## [4.30.0] – 2026-09-24

### Migliorato
- **Import da PDF più completo**: il Worker ora chiede all'IA di estrarre
  l'inventario come lista di oggetti strutturati (nome, quantità, peso,
  equipaggiato, categoria, utilizzi, sintonia, effetto) invece di un unico
  blocco di testo — dopo l'import la sezione Equipaggiamento è già pronta
  invece di dover essere reinserita a mano. Estrae anche il campo "Sesso" e,
  per ogni incantesimo, se è preparato/richiede concentrazione/è un rituale.
  **Richiede un ridistribuzione manuale del Worker** (`worker/
  transcribe-worker.js`) per chi lo ha già pubblicato — vedi `worker/
  LEGGIMI.md`; l'app lato client supportava già questi dati, mancava solo
  che il Worker li chiedesse.

## [4.29.0] – 2026-09-24

### Corretto
- **Contrasto dei badge viola/blu illeggibile in tema scuro**: la palette per
  tipo di informazione introdotta in v4.27.0 usava un solo colore fisso per
  chiaro e scuro — ok per blu/rosso/ambra/oro, ma il viola (Durata/Effetto)
  era sotto la soglia di leggibilità su sfondo quasi-nero. Ora ogni colore
  ha una variante chiara e una scura scelte per il contrasto giusto in
  entrambi i temi.
- **Innesco e Gittata non condividono più lo stesso blu**: sono due concetti
  diversi (una condizione di innesco reazione contro una distanza/portata di
  incantesimo) e ora hanno colori distinti; il "Tempo di lancio" (Azione/
  Bonus/Reazione) aveva anche lui il colore di Durata per errore, ora è
  un colore a parte.
- **Reazioni senza attacco/danno reali non mostrano più "+0" o testo
  fuori posto**: "Totem Spirituale (Falco)" (concede solo Vantaggio) e
  "Assorbire Elementi" (il danno si applica al TUO prossimo attacco, non è
  un tiro proprio) mostravano un bonus attacco fittizio e/o il testo
  dell'effetto ripetuto nella colonna Danno. Corretta anche la causa nei
  dati (un incantesimo-reazione con *qualsiasi* danno associato veniva
  scambiato per un attacco).

## [4.28.0] – 2026-09-24

### Migliorato
- **Combattimento e Reazioni ora sono "schede" come Incantesimi**: ogni
  attacco/reazione è una riga autonoma con nome, badge e pulsanti che si
  dispongono liberamente (etichette Bonus Att./Danno e Tipo/Note davanti al
  valore), non più celle di tabella rigide — stesso linguaggio visivo della
  sezione Magia, su ogni dimensione di schermo.

### Corretto
- **"Forma Selvatica" in Risorse di Classe sembrava un font diverso**: era
  in realtà lo stesso carattere ma in grassetto pesante e sottolineato
  invece che nel peso normale delle altre risorse. Uniformato al peso delle
  altre voci cliccabili (spiegazioni); rimossa anche l'icona 🐾 non più
  necessaria per distinguerlo.

## [4.27.0] – 2026-09-24

### Corretto
- **Colore del badge "CD" incoerente in Combattimento**: nella colonna
  Bonus Att., gli incantesimi a tiro salvezza mostravano "CD X" con il
  colore dorato di classe (che per un Druido diventa verde) mentre la
  colonna Note mostrava la stessa informazione ("Costituzione · CD 17") in
  rosso fisso — la stessa CD appariva due volte con due colori diversi.
  Ora entrambi usano lo stesso colore fisso (ambra), non tinto dalla classe.

### Migliorato
- **Palette unica per tipo di informazione**, condivisa da Combattimento e
  Incantesimi: Gittata/Portata/Area sempre blu, Durata sempre viola, Tiro
  Salvezza/CD sempre ambra, Danno sempre rosso, Proprietà (Trucchetto,
  Magico, Versatile) sempre oro/marrone. In precedenza i badge di
  Incantesimi erano tutti neutri (nessun colore) mentre quelli di
  Combattimento usavano già dei colori, ma non condivisi.
- **Colori attacco/danno uniformati** nelle card di Bestiario/Compagni
  (Forma Selvatica, Evocazioni): bottone "Tiro per Colpire" sempre oro,
  bottone "Danni" sempre rosso, come nelle righe di Incantesimi (prima
  usavano tinte diverse tra loro: oro pieno, rosso Material, rosso Tailwind).
- **Filtri rapidi di Incantesimi** (Tutti/Solo Preparati/Azione/Bonus/
  Reazione/Concentrazione/Rituali) ora occupano tutta la larghezza
  disponibile nella riga, invece di restare compressi a sinistra.
- **Titoli delle sezioni principali più grandi** (Profilo, Combattimento,
  Magia, Azioni, Equipaggiamento...): distinti visivamente dai titoli delle
  sottosezioni interne (Trucchetti, Bonus, Reazione...), che restano più
  piccoli.

## [4.26.0] – 2026-09-24

### Sviluppo
- **`README.md` riscritto**: nome aggiornato a "Tavolo dei Dadi", rimossi i
  riferimenti a un server Express locale che non esiste più, elenco
  funzionalità allineato allo stato reale (Trasformazioni, poteri homebrew,
  temi/Luoghi, condivisione a codice stanza, test), aggiunti due screenshot
  della scheda (tema chiaro e scuro) sotto `docs/screenshots/`.

## [4.25.0] – 2026-09-24

### Sviluppo
- **`CLAUDE.md` riscritto da zero**: era rimasto fermo a una versione
  precedente del progetto (tema chiaro "foglio di carta", nome "Scheda
  Interattiva", un backend Express che non esiste più, un solo personaggio
  d'esempio). Aggiornato con lo stato reale: nome "Tavolo dei Dadi", tema
  vintage chiaro+scuro, nessun server locale (solo Worker Cloudflare per la
  trascrizione PDF), moduli estratti in `src/ui`/`src/rules`/`src/data`/
  `src/dati`/`src/utils`, roster d'esempio a 4 personaggi (Vaelion attivo di
  default), suite di test e2e, pattern "Altre opzioni"/"⋯" per la densità
  delle righe, riferimento corretto a `docs/BACKLOG.md`.

## [4.24.0] – 2026-09-24

### Migliorato
- **Equipaggiamento meno affollato**: un oggetto senza contenitore, effetto o
  utilizzi attivi ora mostra solo il cestino e un bottone "⋯" invece delle 4
  icone (🎒✨⚡🗑) sempre visibili — le azioni si aprono solo quando servono.
  Gli oggetti già attivi (contenitori, effetti attivi, con usi) continuano a
  mostrare tutte le icone come prima.

## [4.23.0] – 2026-09-24

### Verificato
- **Audit dati esteso a incantesimi, privilegi di classe e talenti Tasha/Xanathar**:
  329 incantesimi e 226 alias controllati (nessun duplicato, nessun alias
  rotto); privilegi di classe per livello (2014 e 2024) controllati per
  ripetizioni sospette — quelle trovate sono tutte legittime (features che
  scalano su più livelli, es. Indomito, Metamagia, Arcano Mistico). Non
  esiste un catalogo di oggetti magici nell'app (sono testo libero
  nell'inventario): niente da controllare lì.

### Corretto
- **Contrasto colori sotto la soglia WCAG AA**: nel tema chiaro base e in 2
  preset ambientazione (Mare, Montagna), il colore del testo secondario
  (`inkDim`, usato per etichette e note attenuate) aveva un contrasto sotto
  4.5:1 sul pannello. Scurito leggermente nei 3 casi per rientrare nella
  soglia, senza cambiare la palette generale.
- **Bottoni con la sola icona senza nome per screen reader**: 25 bottoni
  "chiudi" (✕) e alcuni bottoni di rimozione avevano un `title` (tooltip per
  il mouse) ma nessun `aria-label` — uno screen reader legge il glifo
  dell'emoji al posto del titolo. Aggiunto `aria-label` a tutti.
- Confermati già presenti gli stili `:focus-visible` su bottoni/input/select
  (contorno dorato visibile alla navigazione da tastiera): nessuna modifica
  necessaria lì.

### Nota
- Una copertura completa `aria-label` su OGNI bottone a sola icona
  dell'app (probabilmente 150+) resta lavoro più ampio, non fatto qui:
  quello coperto in questo giro sono i pattern più diffusi e ad alto
  traffico (chiudi modal, rimuovi, cancella filtro).

## [4.22.0] – 2026-09-24

### Sviluppo
- **Suite di test end-to-end** (`@playwright/test`, cartella `e2e/`, un file
  per sezione della scheda): 21 test coprono i comportamenti introdotti in
  questa sessione — pannello "Altre opzioni" in Azioni, Randello Incantato
  che nasconde l'arma non incantata, colonna Note senza testo ripetuto, slot
  incantesimo e "Preparati" nell'intestazione del 1° Livello, sparizione del
  bottone "Scegli in Level Up", sezione Poteri (titolo "regole homebrew" e
  bersaglio libero nei modificatori), filtri Equipaggiamento su una riga,
  Trasformazioni integrate (niente bottoni dedicati), tasto ℹ️ delle Abilità
  sostituito dal click sul nome, angoli decorati delle sezioni corretti a
  sezione chiusa. `npm run test:e2e` per lanciarla (vedi `e2e/README.md`).

## [4.21.0] – 2026-09-24

### Corretto
- **Talenti duplicati**: tre talenti comparivano due volte nell'elenco sotto
  nomi diversi, per lo stesso identico effetto — "Vigile"/"Allerta" (Alert),
  "Attaccante Selvaggio"/"Mente Rapida" (Savage Attacker), "Grande Maestro
  d'Armi"/"Maestro delle Armi Grandi" (Great Weapon Master). Tenuto un nome
  corretto e verificato per talento (confermati via fonti online), rimossa
  la voce duplicata; aggiornati i suggerimenti per background e i tag di
  provenienza (PHB 2014/2024) che puntavano alla voce tolta. L'automazione
  del bonus Iniziativa di "Allerta" continua a funzionare.
- Verificati tutti i tratti di specie (21 razze) contro il PHB 2024: nessuna
  voce inventata trovata, "Passo Celere" (Elfo dei Boschi) è corretto.

### Modificato
- **Scala dei font consolidata**: da 24 taglie diverse (spesso a scaglioni
  di mezzo pixel senza una vera gerarchia) a una decina di taglie fisse
  (11/12/13/14/15/16/18/20 + poche taglie grandi per numeri in evidenza).

## [4.20.0] – 2026-09-23

### Corretto
- **Angoli decorati ancora rotti a sezione chiusa (fix precedente incompleto)**:
  il `display:block !important` non bastava — quando `<details>` è chiuso il
  browser toglie dal flusso di layout tutto tranne `<summary>` a un livello
  più basso di un semplice CSS, e gli angoli "bottom" finivano posizionati
  SOPRA quelli "top" invece che sotto. Spostati fuori da `<details>` (in un
  contenitore che lo avvolge): ora seguono sempre l'altezza reale della
  sezione, aperta o chiusa.
- **Filtri Equipaggiamento su due righe con "Tutti" ripetuto due volte**:
  uniti in un'unica riga (ricerca, vista Tutti/Indossati/Zaino, tipo
  Tutti i tipi/Armi/Pozioni/Magici/Attrezzi, pulizia esauriti); le due
  "Tutti" ora hanno icone diverse (📍 vista, 🗂️ tipo) per distinguerle a
  colpo d'occhio.

### Modificato
- **Trasformazioni integrate invece di bottoni dedicati**: tolti i due
  bottoni "Forma Selvatica"/"Metamorfosi" in Azioni. Forma Selvatica si
  apre ora cliccando la sua risorsa in Risorse di Classe (dove si "spende"
  davvero un uso); Metamorfosi si apre da un bottone sulla riga
  dell'incantesimo stesso in Incantesimi.
- **Randello Incantato**: nasconde nella tabella Combattimento anche
  "Bastone Ferrato" oltre a "Randello" (arma non incantata ridondante).
- **Font minimi alzati a 10,5px**: circa 190 punti dell'app (badge, chip,
  colonna Note, filtri) usavano testo sotto i 10px, il punto più debole
  per la leggibilità segnalato. Primo passo di un lavoro più ampio sui
  font (la scala resta da consolidare in un giro successivo).

## [4.19.0] – 2026-09-23

### Aggiunto
- **Randello Incantato nasconde l'arma non incantata**: se hai il trucchetto
  Randello Incantato (Shillelagh) nella lista attacchi, "Randello" e
  "Bastone Ferrato" (le versioni non incantate della stessa arma) spariscono
  automaticamente dalla tabella Combattimento, così restano solo attacchi
  che userai davvero.

### Modificato
- **Incantesimi, slot più visibili**: gli slot del 1° Livello (e di ogni
  livello) ora mostrano anche una frazione leggibile (es. "3/4") accanto al
  titolo del livello, non solo i pallini cliccabili. Il conteggio
  "(Preparati: X/Y)", prima nell'intestazione "Incantesimi", è sceso
  nell'intestazione del 1° Livello, al posto lasciato libero dagli slot.
- **Abilità, tolto il tasto ℹ️ ridondante**: apriva un modal con guida CD e
  sinergie strumenti — contenuto diverso dal tooltip al passaggio del
  mouse (che mostra solo le istruzioni d'uso). Ora lo stesso modal si apre
  cliccando sul nome dell'abilità, senza un pulsante separato.

## [4.18.0] – 2026-09-23

### Rimosso
- **Bottone "Scegli in Level Up" nei Trucchetti**: era sempre visibile anche a
  scelte già complete. Resta solo l'avviso quando c'è ancora qualche
  trucchetto da scegliere (indica comunque il Level Up come unico posto dove
  farlo); il bottone-scorciatoia in più è sparito.

### Aggiunto
- **Sezione Poteri, bersaglio libero per i modificatori**: prima un
  modificatore poteva agire solo su Velocità/CA/Iniziativa/PF Massimi. Ora
  c'è anche "Altro (personalizzato)…", con un campo di testo libero per
  descrivere qualunque effetto homebrew (es. "Vantaggio ai TS Carisma").
  Nella scheda del potere, l'etichetta del bersaglio (es. "CA", "Velocità" o
  quella scritta a mano) ora è sempre visibile nel chip, non solo al
  passaggio del mouse.
- **Sezione Poteri, chiarito lo scopo**: il titolo ora specifica "(regole
  homebrew)" per chiarire che è il posto per le regole inventate al tavolo
  (patti, benedizioni, maledizioni...), non per contenuti ufficiali.

## [4.17.0] – 2026-09-23

### Corretto
- **Colonna Note di Combattimento/Reazioni ripetuta due volte**: i badge
  colorati (Tocco, Gittata, Tiro Salvezza, Innesco/Effetto...) riassumono già
  la nota, ma subito accanto veniva mostrato di nuovo lo stesso testo per
  esteso. Ora, quando i badge coprono già l'informazione, il testo libero si
  riduce a una sola matita ✏️ cliccabile (resta comunque modificabile con un
  click, nessun dato perso).
- **Nuvoletta che si sovrapponeva alle intestazioni vicine**: la soglia sotto
  la quale il tooltip si apre verso il basso invece che verso l'alto era
  troppo bassa (48px), causando sovrapposizioni con titoli di sezione appena
  sopra la riga; alzata a 90px.

## [4.16.0] – 2026-09-23

### Modificato
- **Sezione "Azioni" semplificata**: restano sempre visibili solo Azione,
  Azione Bonus, Reazione, Movimento e Nuovo Turno. Interazione Oggetto,
  Tattiche (Schiva/Disimpegno/Scatto/Nascondersi/Aiuto), Copertura e i
  Potenziamenti di Classe (Attacco Furtivo/Ira/Punizione Divina/Ispirazione)
  sono ora dentro un pannello "Altre opzioni" a comparsa, chiuso di default,
  con un'etichetta "attive" quando contiene qualcosa di acceso. Prima erano
  15-20 pulsanti sempre impilati prima ancora della tabella degli attacchi.
  Primo passo del redesign di semplificazione, sezione per sezione.

## [4.15.0] – 2026-09-23

### Rimosso
- **Sezione "Accessibilità" (Lettura Facilitata + Modalità Minimale + Dimensione
  Testo)** tolta del tutto, su richiesta esplicita: era percepita come un'altra
  cosa da configurare invece di una soluzione. Il lavoro di semplificazione
  prosegue ora alla radice, sezione per sezione, invece che con un'opzione a
  parte da attivare.

### Corretto
- **Titoli di sezione non sempre centrati.** Incantesimi/Trucchetti/
  Combattimento/Reazioni e le etichette di Privilegi/Sottoclasse/Talenti/Poteri
  ora sono SEMPRE centrati, anche a sezione ridotta.
- **Angoli decorati che sparivano a sezione chiusa**: erano fratelli del titolo
  dentro l'accordion e il browser li nascondeva insieme al contenuto quando la
  sezione era ridotta. Ora restano visibili anche chiusa.
- **Nuvoletta (tooltip) dei tasti che "saltava" da sopra a sotto**: quando il
  tooltip doveva comparire sotto il tasto (vicino al bordo alto dello schermo),
  l'animazione di comparsa era comunque quella pensata per "sopra", quindi per
  un istante appariva sopra e poi scattava sotto a fine animazione. Ora ci sono
  due animazioni distinte in base al lato.

## [4.14.0] – 2026-09-23

### Aggiunto
- **Trucchetti scelti nel Level Up, non più con un bottone a parte in
  Incantesimi.** Quando sali di livello e guadagni nuovi trucchetti (o ne hai
  di arretrati da scegliere), il modal Passaggio di Livello mostra ora un
  selettore con i trucchetti suggeriti per la classe: li scegli lì, si
  aggiungono confermando il livello. Il bottone "aggiungi trucchetto" nella
  sezione Incantesimi è sparito, sostituito da un rimando diretto al Level Up.

### Corretto
- **PF 0 / danno massiccio (PHB p.197) non era automatico.** Subire danno
  mentre si è già a 0 PF ora costa in automatico un fallimento ai Tiri
  Salvezza contro la Morte; se il danno in eccesso è pari o superiore ai PF
  massimi, la morte è istantanea (3 fallimenti). Prima nessuno dei due tasti
  danno (scheda e Tracker di Combattimento) lo applicava: un personaggio a
  0 PF poteva incassare colpo dopo colpo senza che i Tiri Salvezza contro la
  Morte se ne accorgessero mai.
- **TS di Concentrazione mancante nel Tracker di Combattimento**: applicare
  danno da lì (a differenza dei tasti rapidi in scheda) non proponeva mai il
  tiro salvezza per mantenere la concentrazione. Corretto.
- **"Tavolo dei Dadi vX" duplicato nel footer del Menu Iniziale**: compariva
  sia nel titolo in alto che di nuovo nel footer in basso. Tolto dal footer,
  resta solo il link alla licenza.

### Modificato
- La sezione "Trasformazioni" non è più un pannello a scomparsa (accordion):
  i due bottoni Forma Selvatica/Metamorfosi sono sempre visibili senza dover
  aprire nulla.

### Verificato
- **Audit delle automazioni di regole** (PF temporanei, Concentrazione,
  Sfinimento sui tiri, Reazioni una volta a round, Riposo Breve/Lungo
  incluso il caso speciale del Warlock, Ispirazione, vantaggio/svantaggio da
  condizioni, munizioni): tutto corretto e collegato ai bottoni giusti,
  tranne il caso PF 0/danno massiccio sopra, ora sistemato. Vantaggio/
  svantaggio da condizioni (Prono, Afferrato, ecc.) resta manuale per scelta:
  le condizioni sono tracciate ma non forzano automaticamente il tiro.

## [4.13.0] – 2026-09-23

### Aggiunto
- **Nuovo interruttore "Modalità Minimale"** (Sistema → Leggibilità, accanto
  a "Lettura facilitata"). Da provare, non ancora un cambiamento permanente:
  quando attivo, le righe di Combattimento e Incantesimi — tra le più dense
  della scheda — nascondono i dettagli tecnici secondari (gittata, tempo,
  scuola, note) dietro un click, mostrando solo nome, bonus e danno, e il
  testo delle righe si ingrandisce leggermente. Nulla viene eliminato: i
  dettagli restano raggiungibili cliccando il nome dell'incantesimo/attacco
  per aprirne la scheda completa. Come "Lettura facilitata", resta opzionale:
  chi preferisce vedere tutto a colpo d'occhio non perde nulla lasciandolo
  spento.

## [4.12.0] – 2026-09-23

### Aggiunto
- **Creature raggruppate per GS nei popup Forma Selvatica/Metamorfosi.**
  Invece di un'unica griglia piatta, le creature disponibili sono ora in
  "cartelle" apribili per Grado di Sfida crescente (GS 0, GS 1/8, GS 1/4...),
  ciascuna con le creature in ordine alfabetico al suo interno — così puoi
  saltare direttamente al GS che ti interessa invece di scorrere tutto.

### Verificato
- **Copertura del catalogo creature**: per la Forma Selvatica il GS massimo
  raggiungibile è 6 (Circolo della Luna, livello 20) — il catalogo (GS 0-8)
  la copre interamente, nessuna lacuna. Per la Metamorfosi invece il limite
  è "GS ≤ livello del personaggio", quindi ai livelli 9+ le regole
  permetterebbero GS superiori a quelli presenti in catalogo (si ferma a
  GS 8, Tirannosauro Rex): un personaggio di alto livello non troverebbe
  nuove opzioni oltre il livello 8. Segnalato all'utente, in attesa di
  decidere se/quante creature di GS alto aggiungere.

## [4.11.0] – 2026-09-23

### Aggiunto
- **Bottone "🐾 Evoca" sugli incantesimi di evocazione.** Sulla riga di ogni
  incantesimo il cui nome richiama un'evocazione (Evoca/Evocare Animali,
  Evoca Elementale, Trova Destriero, Spiriti Guardiani, ecc.) compare ora un
  bottone che apre direttamente il catalogo "Evoca/Aggiungi Compagno" già
  esistente nella sezione Compagni, Famigli & Evocazioni — pre-filtrato sulla
  categoria giusta: "Bestie" per gli incantesimi tipo Evoca/Conjure Animali
  (dove scegli tra le creature normali, come per la Forma Selvatica), oppure
  "Evocazioni" per elementali/destrieri/spiriti specifici. Riusa la stessa
  logica/dati già presenti (nessun nuovo catalogo creato): un click in meno
  per passare dall'incantesimo alla scheda della creatura da evocare.

## [4.10.0] – 2026-09-23

### Modificato
- **Trasformazioni: da griglia sempre aperta a due popup separati.** La
  sezione "Trasformazioni" mostrava sempre in scheda l'intera griglia di
  40-60 creature (con un toggle per passare da Forma Selvatica a
  Metamorfosi), occupando molto spazio verticale anche quando non serviva.
  Ora la sezione è compatta: due soli bottoni, "🐾 Forma Selvatica" e
  "🔮 Metamorfosi", ciascuno con il conteggio delle creature disponibili.
  Cliccandone uno si apre un popup dedicato con la lista filtrata secondo
  le regole di quella specifica trasformazione (GS massimo, nuoto/volo per
  la Forma Selvatica; GS ≤ livello senza restrizioni per la Metamorfosi) —
  due "schede" indipendenti invece di una sola lista condivisa. Cliccare una
  creatura nel popup apre come prima il dettaglio con le statistiche e i
  bottoni per assumerla. Il banner "Forma Attiva" (quando una trasformazione
  è in corso) non è stato toccato: resta sempre visibile come prima.

## [4.9.0] – 2026-09-23

### Aggiunto
- **Note di Combattimento in categorie**: nella tabella Combattimento, invece
  di un unico blocco di testo, le note di attacchi/incantesimi mostrano ora
  piccoli tag separati per Gittata, Durata, Tiro Salvezza e Proprietà
  (Trucchetto/Magico/Versatile/Maestria) quando riconoscibili nel testo. Le
  Reazioni con Innesco/Effetto già strutturati (es. Assorbire Elementi, Totem
  Spirituale) li mostrano come due tag distinti invece che come testo unico.
  Il testo completo resta comunque visibile e modificabile come prima:
  è un riassunto visivo aggiuntivo, non sostituisce i dati esistenti.

### Corretto
- **Metamorfosi non raggiungibile dai Druidi**: il tab per sfogliare le
  creature di Metamorfosi (Polymorph) richiedeva Bardo/Stregone/Mago —
  escludeva il Druido, che invece ha Metamorfosi nella propria lista
  incantesimi. Un Druido non poteva mai vedere/scegliere creature oltre il
  limite GS della Forma Selvatica (es. Gorilla Gigante, Tirannosauro Rex),
  pur avendo i bottoni per usarle una volta aperto il dettaglio.
- **Contatore Forma Selvatica/Metamorfosi che non calava mai**: il bottone
  "Assumi Forma Selvatica" scalava un campo (`usi`) diverso da quello letto
  altrove nell'app (`attuali`), quindi il contatore in Risorse di Classe non
  si aggiornava mai cliccandolo. Corretto; ora se hai esaurito gli utilizzi
  il bottone si disabilita e si ingrigisce invece di restare cliccabile.
- **Elenco creature Forma Selvatica/Metamorfosi ora alfabetico** invece che
  per Grado di Sfida crescente.
- **Leggibilità campi Profilo**: Sesso e Specie/Razza potevano troncarsi
  (es. "Maschio" tagliato) nella colonna più stretta della riga anagrafica;
  ora usano lo stesso meccanismo "testo compatto" già in uso per Classe/
  Sottoclasse/Allineamento, più margini minimi di colonna garantiti.

### Modificato
- Tolta la parola "Assumi" dal bottone Forma Selvatica; tolto il bottone
  "Chiudi" dal modal di dettaglio creatura (restano il tasto ✕ in alto e il
  click fuori dal modal) a favore di più spazio per i due bottoni azione.
- Uniformato l'allineamento dei titoli di sotto-sezione (es. "Combattimento",
  "Reazioni", "Incantesimi") a sinistra, come le altre etichette dell'app,
  invece di alcuni centrati e altri a sinistra senza un criterio unico.

## [4.8.0] – 2026-09-23

### Modificato
- **Il tocco "vecchio manuale" (4.7.0) non è più un'Ambientazione a scelta:
  ora è fisso, sempre presente, indipendente dai colori/scena che scegli in
  Luogo → Ambientazione.** Rimossa la voce "📜 Vintage" dal menu Ambientazione
  (tornano ad essere 13 come prima). Al suo posto, su tutta l'app, sempre:
  titoli delle sezioni e intestazione in font Cinzel (autoospitato, offline
  come sempre), pannelli con texture carta leggerissima e doppio filetto
  interno, filetto oro doppio sotto la barra superiore — indipendentemente
  da quale Ambientazione/colore hai scelto. I colori restano personalizzabili
  come prima (Taverna, Dungeon, Tempio Arcano...): quella è "atmosfera",
  questa è l'identità fissa dell'app.

## [4.7.0] – 2026-09-22

### Aggiunto
- **Nuova Ambientazione "📜 Vintage"** (Luogo → Ambientazione): palette
  ispirata ai vecchi manuali italiani ed americani di D&D (pergamena
  invecchiata, rosso bordeaux, oro), con i titoli delle sezioni e l'intestazione
  dell'app in un font serif decorativo (Cinzel) invece del sans-serif di
  sistema. Il font è autoospitato (nessun CDN) e precacheato dal service
  worker, quindi resta disponibile offline come tutto il resto; l'accessibilità
  "lettura facilitata" continua a forzare i caratteri di sistema come prima,
  Vintage compreso. Nessun impatto sugli altri 13 preset: senza un font
  dedicato continuano a usare il font di sistema di sempre.

## [4.6.3] – 2026-09-22

### Corretto
- **"Forma Bestiale" e "Forma Selvatica" erano due nomi per la stessa cosa.**
  Il tasto/banner/modale di trasformazione del Druido diceva "Forma
  Bestiale", mentre la risorsa di classe generata automaticamente (usi per
  riposo breve) si chiama "Forma Selvatica" — il termine ufficiale del
  Manuale del Giocatore 2014. Chi non lo sapeva poteva aggiungere a mano una
  seconda risorsa "Forma Bestiale" pensando fosse un'abilità diversa,
  ritrovandosi due contatori scollegati per lo stesso privilegio. Uniformato
  tutto il testo visibile (tasto, banner, titolo modale illustrazione, testo
  alternativo immagine, tooltip taglia) su "Forma Selvatica"/"Wild Shape".
  Non tocca il nome del campo dati (`scheda.formaBestiale`) né le schede
  esistenti: se avevi già creato a mano una risorsa "Forma Bestiale"
  duplicata, resta lì finché non la elimini tu da Risorse di Classe.

## [4.6.2] – 2026-09-22

### Corretto
- **Coerenza delle sagome Forma Bestiale/Metamorfosi**: le 15 icone originali
  (Orso, Lupo, Aquila, Gufo, Ragno, Cinghiale, Serpente, Pantera, Coccodrillo,
  Squalo, Polpo, Alce, Dinosauro, Pipistrello, Tasso) erano in realtà forme
  generiche quasi identiche tra loro (un "pupazzo di neve" con due occhi),
  non vere icone — molto meno dettagliate delle 12 aggiunte in 4.6.1, quindi
  visivamente incoerenti se affiancate. Sostituite tutte con icone reali
  game-icons.net (stessa fonte, stesso stile), inclusi Coccodrillo e Squalo
  che prima non avevano mai avuto un'icona vera. In più, tre sagome erano
  scambiate per errore tra loro (Pipistrello/Tasso/Dinosauro): corretto.

## [4.6.1] – 2026-09-22

### Modificato
- **Illustrazioni Forma Bestiale/Metamorfosi: sagome vere invece di categorie
  riciclate.** La correzione precedente (4.6.0) rimappava una quindicina di
  creature senza icona dedicata sulla categoria esistente più vicina (es.
  Rana → sagoma coccodrillo, Elefante → sagoma cinghiale). Ora hanno una
  silhouette propria, presa da game-icons.net (CC BY 3.0, autori lorc,
  delapouite, skoll) come le altre: Rana/Rospo, Granchio, Millepiedi, Vespa,
  Scimmia/Gorilla, Capra, Rinoceronte, Elefante, Mammut, Triceratopo, Ratto,
  Cavallo/Pony.

## [4.6.0] – 2026-09-22

### Corretto
- **In Forma Bestiale/Metamorfosi ora si vedono tutte e sei le caratteristiche.**
  Prima il pannello mostrava solo quelle sostituite dalla forma (3 per la
  Forma Bestiale); ora mostra sempre tutte e sei, con quelle non sostituite
  ("Tua") in chiaro ma leggermente attenuate, così non serve scendere alla
  scheda per controllarle mentre si è trasformati.
- Il tasto per tornare alla forma normale si chiamava "Ritorna Umanoide": per
  un elfo o uno gnomo suonava strano. Ora è "Torna alla Forma Normale".
- Icone e illustrazioni generate mancavano per una quindicina di creature del
  catalogo (Rana/Rospo, Granchio, Millepiedi, Vespa, Scimmia/Gorilla, Capra,
  Rinoceronte, Elefante, Mammut, Triceratopo...): finivano tutte con la
  sagoma del lupo. Mappate sulla categoria esistente più vicina.

### Aggiunto
- **Sezione "Trasformazioni" con due liste separate.** Forma Bestiale e
  Metamorfosi hanno regole di Grado di Sfida diverse (la prima segue la
  tabella Forma Selvatica del Druido; la seconda, per Bardo/Stregone/Mago,
  segue "GS ≤ livello del personaggio", senza limiti di nuoto/volo): ora un
  interruttore 🐾 Forma Animale / 🔮 Metamorfosi mostra la lista giusta per
  ciascuna. Compare per il Druido (Forma Animale), per Bardo/Stregone/Mago
  (Metamorfosi con Polymorph in lista), o entrambi i tab se il personaggio è
  idoneo a entrambe.
- **Gorilla Gigante (GS 7) e Tirannosauro Rex (GS 8)** aggiunti al catalogo
  creature: erano gli unici assenti nella fascia alta, raggiungibile solo con
  la Metamorfosi (la tabella Forma Selvatica del Druido non arriva così in
  alto nel gioco normale).

## [4.5.0] – 2026-09-22

### Aggiunto
- **Metamorfosi** (l'incantesimo Polymorph), come nuova trasformazione a fianco
  della Forma Bestiale già esistente. Riusa lo stesso meccanismo affidabile
  della Forma Bestiale — sostituzione diretta delle statistiche via
  `trasformazioneAttiva()` (`src/rules/scheda.js`), non un livello di badge —
  ma con due differenze chiave dettate dalle regole 2014:
  - **Tutte e sei le caratteristiche** vengono sostituite, comprese quelle
    mentali (Forma Bestiale sostituisce solo For/Des/Cos, non Int/Sag/Car).
    Ogni calcolo derivato (prove, tiri salvezza, CD, CA, iniziativa) si
    aggiorna da solo perché tutti passano dalla stessa funzione
    `punteggioCaratteristica`.
  - Un pool di PF separato per la nuova forma, con lo stesso danno in
    eccesso che torna al personaggio quando scende a 0 (regola PHB), la
    stessa barra vita, lo stesso ritratto sostituibile (illustrazione
    ufficiale, upload o link) e lo stesso pannello statistiche/azioni/tratti
    della bestia già visti per la Forma Bestiale — includono già la
    sostituzione automatica dell'immagine in base alla forma assunta.
  - Attivabile dalla stessa scheda creatura del Bestiario/Compendio (nuovo
    tasto "🔮 Metamorfosi" accanto a "🐾 Assumi Forma Bestiale"): le due
    trasformazioni sono mutuamente esclusive, attivarne una disattiva l'altra.
  - Personaggi esistenti non cambiano: senza `scheda.metamorfosi` il
    personaggio si comporta esattamente come prima.

## [4.4.0] – 2026-09-22

### Aggiunto
- **Effetti dello Sfinimento automatici sui tiri.** Prima il contatore Sfinimento
  mostrava solo un promemoria testuale nel 2014; ora applica davvero le regole,
  in `src/rules/scheda.js` (`effettiSfinimento`) e `src/rules/dadi.js`
  (`modalitaEffettiva`):
  - **5.5 (2024):** −2 ai tiri di d20 per livello (attacchi, prove, salvezze,
    iniziativa) e −1,5m di velocità per livello, entrambi applicati solo ai
    tiri/valori del personaggio (non a quelli di alleati o creature del
    bestiario, tirati con lo stesso pulsante ma per conto terzi).
  - **5.0 (2014):** soglie cumulative, come da Manuale del Giocatore — livello
    1 svantaggio alle prove di caratteristica (inclusa l'Iniziativa), livello
    2 velocità dimezzata, livello 3 svantaggio anche ad attacchi e tiri
    salvezza (compresi TS contro morte e di Concentrazione, incluso il
    vantaggio di Incantatore da Guerra: si annullano a vicenda, come da
    regola 5e), livello 4 PF massimi dimezzati, livello 5 velocità a 0.
  - Badge "Sfin." accanto a Velocità e PF Massimi quando l'effetto è attivo,
    sullo stesso modello dei badge dei Poteri personalizzati.
  - Il livello 6 (morte) resta segnalato solo a testo: non uccide il
    personaggio in automatico.

## [4.3.0] – 2026-09-21

### Corretto
- **Trucchetti/incantesimi già salvati non sparivano più.** Il filtro classe
  in cima alla sezione Incantesimi (`filtroClasseInc`) si applica in
  automatico alla classe del personaggio a ogni apertura/cambio scheda
  (`src/App.jsx`, `useEffect` righe ~4182). Se il catalogo (`src/data/incantesimi.js`)
  non elencava quella classe per un incantesimo già salvato, l'incantesimo
  spariva dalla lista pur restando conteggiato (es. Vaelion, Druido 10:
  contatore 4/4 Trucchetti ma solo 3 mostrati, mancava Morsa del Gelo). Il
  filtro ora si applica solo alle proposte del catalogo (`s.catalogo === true`),
  mai a un incantesimo già presente sul personaggio (`src/App.jsx:15406`).
- Aggiunta la classe Druido a Morsa del Gelo (Frostbite) nel catalogo
  (`src/data/incantesimi.js:23`): è un trucchetto Druido/Mago/Stregone/Warlock
  fin da Xanathar's Guide to Everything (5.0) ed è rimasto tale nel 5.5.
- Un riposo lungo ricaricava per errore qualunque risorsa con un `reset`
  diverso da vuoto, non solo `'breve'`/`'lungo'` (`risorseDopoRiposo`,
  `src/rules/regole.js`): correzione necessaria perché i contatori dei nuovi
  Poteri (reset `'manuale'`) restassero davvero manuali.

### Aggiunto
- **Nuova sottosezione "Poteri"** dentro "Privilegi, Tratti & Talenti": regole
  personalizzate del tavolo (patti, benedizioni, maledizioni...) non coperte
  da classi/talenti ufficiali. Modello dati per personaggio (`scheda.poteri`,
  vedi `src/rules/poteri.js`): un array di `{ id, nome, descrizione, attivo,
  contatori: [{ nome, attuali, max }], modificatori: [{ bersaglio, valore, fonte }] }`.
  - Una scheda per potere (`src/ui/PoteriSezione.jsx`) con chip per contatori
    e modificatori, descrizione, tasto "+" tratteggiato per aggiungere un
    effetto e clic sulla scheda per aprire dettagli/modifica (elimina, riordina).
  - Ogni contatore genera/aggiorna una voce in `scheda.risorse` con
    `reset: 'manuale'` (mai toccata da riposo breve/lungo), sincronizzata nei
    due sensi: un +/- fatto da "Risorse di Classe" si riflette sulla scheda
    del potere e viceversa (`sincronizzaRisorsePoteri`, `valoreContatore`).
  - I modificatori (bersagli: Velocità, CA, Iniziativa, PF Massimi) si sommano
    ai valori corrispondenti della scheda (`caTotale`, `calcolaMovimentoESalti`,
    `iniziativaTotale`, `pfMassimiEffettivi`) e mostrano la fonte con un badge
    accanto al valore; spariscono se il potere viene disattivato o eliminato.
  - Inclusi in export/import del roster, nella condivisione via link e nel
    codice stanza (nessun cambiamento richiesto: entrambi serializzano la
    scheda per intero); i personaggi esistenti restano invariati (`poteri`
    di default `[]`).
  - Potere di prova su Vaelion Leafwhisper: "Potere del Patrono" (contatore
    Debito 5, modificatore +3m Velocità con fonte "Maschera").

## [4.0.55] – 2026-09-03
### Aggiunto / Modificato (da v3.9.49)
- Toolbar a 3 blocchi, anagrafica proporzionale, diario in modale, Artefice/Warlock/Manuali, pozioni/movimento/reazioni/turn economy, audit D&D.
- Fix 4.0.55: rimosse emoticon da sesso/razza/taglia/allineamento e da Compagni/Famigli/Evocazioni, bordi uniformati su tutte le tendine (`src/ui/stili.js:53`), titolo Movimento/Salti dinamico 5.5/5e per PG (`src/App.jsx:8056`), combattimento solo incantesimi con danni+tiro/CD (`src/rules/regole.js:490`), monete tasti rinominati Converti in MR/MA / Converti in MP senza diamante (`src/i18n.js:469`).

## [4.0.53] – 2026-09-03 (allineamento a origin/main)
- Rebase 03/09: allineato locale (2 commit) su `origin/main` 9de633f, version bump a 4.0.55, docs allineati.

## [Unreleased]

### Aggiunto
- Pagina di recupero PWA che rimuove soltanto service worker e cache obsolete, preservando personaggi e immagini locali.
- Inventario con sintonia ed effetti meccanici degli oggetti: bonus alla Classe Armatura e ai tiri salvezza, caratteristiche impostate e oggetti magici preconfigurati.
- Campo Punti Esperienza nel Profilo e gestione degli utilizzi/ricariche degli oggetti.
- Le classi preparatrici mostrano automaticamente tutti gli incantesimi di classe lanciabili; quelli preparati sono stellinati e ordinati per primi a ogni livello.
- Condivisione temporanea di una scheda tramite codice stanza, senza account o token GitHub.
- Endpoint Cloudflare Worker `/room` con snapshot immutabili, scadenza, validazione e rate limiting.
- Licenza MIT (`LICENSE.md`).
- Template GitHub per bug report, feature request e pull request.
- Note di sviluppo spostate in `docs/`.
- Runbook release manuale in `docs/RELEASE.md`.

### Modificato
- Aggiornamenti PWA automatici una sola volta per build, con protezione anti-loop, timeout Safari e un unico banner di stato.
- Rifinitura estetica 2.93: versione integrata nel titolo, pulsanti superiori uniformi, pannelli con gerarchia più netta e inventario mobile trasformato in schede compatte senza scorrimento orizzontale.
- Il caricamento cloud e IndexedDB ora hanno un timeout: su Safari un servizio non responsivo non può più lasciare la scheda bloccata sull'overlay.
- Corretto il ciclo infinito di aggiornamento PWA: la nuova versione viene segnalata senza ricaricare automaticamente e il comando manuale esegue una sola navigazione.
- Vaelion corretto come Druido del Circolo del Pastore; competenze nelle armi con iniziale maiuscola e immagini cloud riagganciate all’archivio locale prima della sincronizzazione.
- Addestramento nelle armi mostrato in riquadri separati; menu testuali e inventario ordinati alfabeticamente.
- Profilo, risorse di classe, ritratto e disposizione mobile resi più compatti e coerenti.
- Nel pannello Monete, conversione e riepilogo sono allineati rispettivamente a sinistra e a destra sopra le valute.
- Ridotto il bagliore chiaro sopra gli sfondi giorno/notte; i sottofondi partono direttamente dal tocco su iOS; nel menu Luogo le voci diventano “Mare” e “Pioggia”.
- Ridisegnato il pannello Monete: titolo coerente, conversione centrata e moneta d'oro al posto del diamante.
- Il pin della mappa salva automaticamente la posizione anche quando Safari mobile interrompe il trascinamento, mantenendola a ogni riapertura.
- Il menu "Ambientazione" diventa "Luogo", non mostra più il preset tecnico "Classica" e attenua il bagliore del tema giorno.
- Rimossa dalla repository la cartella `scratchpad/` già ignorata da `.gitignore`.

### Da automatizzare quando il permesso `workflow` sarà attivo
- Workflow `test.yml` separato da deploy.
- Generazione changelog da commit/PR.
- Release GitHub con artifact build PWA (`dist`).
