// Novità per versione, in due lingue. Poche righe per versione: si leggono
// dal pannello Avvisi, non sono note di rilascio complete.
// La più recente va SEMPRE in cima: il pannello mostra le prime voci così
// come sono ordinate qui.

export const NOVITA = [
  {
    versione: '4.141.20',
    voci: {
      it: [
        'Leggibilita: nel tema chiaro i testi tenui sono piu scuri e si leggono meglio; anello di focus visibile anche su link e intestazioni richiudibili; link rapido «Vai alla scheda» per chi naviga da tastiera.',
        'Campi dei moduli un po piu alti (28 px), piu facili da toccare; aggiunta la descrizione della pagina per le condivisioni.',
      ],
      en: [
        'Readability: muted text in the light theme is darker and easier to read; visible focus ring on links and collapsible headings; a «Skip to the sheet» link for keyboard navigation.',
        'Slightly taller form fields (28 px), easier to tap; added the page description for sharing.',
      ],
    },
  },
  {
    versione: '4.141.19',
    voci: {
      it: [
        'Inventario: le righe dello Zaino ora entrano tutte a vista, senza scorrere a destra — nomi interi (a capo se lunghi), quantita, peso e azioni sempre dentro il pannello.',
        'Manichino dell’Equipaggiamento rifatto: figura generica in armatura completa con finitura metallica (elmo con visiera, spallacci a lame, medaglione, mantello e pedana), piu curata e presente in ogni tema.',
      ],
      en: [
        'Inventory: Backpack rows now fit fully in view, with no sideways scrolling — full item names (wrapping when long), quantity, weight and actions always inside the panel.',
        'The Equipment paper-doll mannequin has been redrawn: a generic figure in full armour with a metallic finish (visored helm, layered pauldrons, medallion, cloak and display stand), richer and more present in every theme.',
      ],
    },
  },
  {
    versione: '4.141.18',
    voci: {
      it: [
        'Hellfire «Modulo Notte Verde»: via il riquadro intorno ai titoli di sezione — resta solo il titolo pulito in verde acido, come le altre sezioni. La variante «Modulo Pergamena» non cambia.',
      ],
      en: [
        'Hellfire "Module Green Night": the frame around section titles is gone — only the clean acid-green title remains, like the other sections. The "Module Parchment" variant is unchanged.',
      ],
    },
  },
  {
    versione: '4.141.17',
    voci: {
      it: [
        'Poteri: via lo spazio vuoto sotto le «Soglie del Debito» — le due colonne ora chiudono alla stessa altezza, il riquadro Soglie riempie la sua colonna con le soglie distribuite al suo interno e il passaggio alla Panoramica e netto. Contenuti, ordine e funzioni invariati.',
      ],
      en: [
        'Powers: the empty gap under "Debt Thresholds" is gone — the two columns now end at the same height, the Thresholds box fills its column with the thresholds spread inside it, and the step down to the Overview is clean. Contents, order and functions unchanged.',
      ],
    },
  },
  {
    versione: '4.141.16',
    voci: {
      it: [
        'Hellfire Club spinto in stile modulo TSR anni \'80, su tutta l\'app: due nuove varianti selezionabili tra le ambientazioni — «Hellfire Club · Modulo Pergamena» (carta invecchiata oro-oliva, titoli bianchi su oro) e «Hellfire Club · Modulo Notte Verde» (carbone e verde acido), come le due copertine di «Against the Cult of the Reptile God». Banda rossa in alto, cornici a doppio bordo, sigillo di classe a doppio anello e bollino versione a starburst; Hellfire classico e gli altri temi non cambiano.',
        'Poteri: Segreti e Debito ora stanno sulla stessa riga in alto, in due riquadri compatti; sotto, Soglie del Debito a sinistra e «Come cresce il Debito» con «Spendere i Segreti» a destra. Il blocco «Altri poteri» non compare più nella sezione (i poteri restano nei dati del personaggio).',
      ],
      en: [
        'Hellfire Club pushed into 1980s TSR module style across the whole app: two new selectable variants among the settings — "Hellfire Club · Module Parchment" (aged olive-gold paper, white titles on gold) and "Hellfire Club · Module Green Night" (charcoal and acid green), like the two "Against the Cult of the Reptile God" covers. Red top band, double-border frames, double-ring class seal and a starburst version badge; classic Hellfire and the other themes are unchanged.',
        'Powers: Secrets and Debt now share the top row in two compact boxes; below, Debt Thresholds on the left and "How Debt grows" with "Spend Secrets" on the right. The "Other powers" block no longer appears in the section (the powers stay in the character data).',
      ],
    },
  },
  {
    versione: '4.141.15',
    voci: {
      it: [
        'Poteri: i riquadri Araldi tornano qui — Segreti, Debito e Soglie del Debito di nuovo nella sezione Poteri (lo spostamento in Privilegi era un fraintendimento: cambia solo l\'ordine dentro Poteri).',
        'Poteri in due colonne simmetriche: a sinistra Segreti, Debito e Soglie del Debito; a destra «Come cresce il Debito», «Spendere i Segreti» e l\'elenco dei poteri. La vista Privilegi torna com\'era: Privilegi di Classe, Privilegi di Sottoclasse, Tratti della Specie e Talenti.',
      ],
      en: [
        'Powers: the Heralds boxes are back here — Secrets, Debt and Debt Thresholds return to the Powers section (the move to the Features view was a misunderstanding: only the order inside Powers changes).',
        'Powers in two symmetric columns: Secrets, Debt and Debt Thresholds on the left; «How Debt grows», «Spend Secrets» and the powers list on the right. The Features view is back as it was: Class Features, Subclass Features, Species Traits and Feats.',
      ],
    },
  },
  {
    versione: '4.141.14',
    voci: {
      it: [
        'Compagni: l\'intestazione della colonna sinistra ora è speculare a quella del catalogo — titolo dorato «Compagni/famigli attivi» e conteggio tenue a destra, sempre aggiornato.',
        'Inventario: via i tasti «Bevi» e «Usa» — ora si clicca l\'icona dell\'oggetto: usa i consumabili, equipaggia/disequipaggia gli indossabili, e la Perla del Potere recupera lo slot dal click sulla sua icona.',
        'Sintonia con una sola regola: azzurro = sintonia attiva. Lo sfondo blu sta sulle righe e sugli slot dei soli oggetti sintonizzati (Perla, Guanti, Mantello Elfico); via la stellina. Gli Stivali Elfici non richiedono sintonia ed erano già registrati così: il loro slot non è più azzurro.',
        'Righe inventario ottimizzate: nomi su una riga sola, colonne compatte e allineate, via il vuoto centrale.',
        'Manichino dell\'Equipaggiamento ridisegnato: armatura da esposizione con spallacci, corazza segmentata, bracciali, cintura e schinieri — sempre generico, nessun tratto del personaggio.',
        'Privilegi: i riquadri Araldi si spostano qui — Debito accanto alla Panoramica, sotto Segreti a sinistra e Soglie a destra; in Poteri restano «Come cresce il Debito» e «Spendere i Segreti». Via anche la scritta «(regole homebrew)».',
        'Blocco info sotto il nome invertito: ora l\'etichetta sta sopra e il valore sotto (TAGLIA sopra, «Media» sotto) in tutti e 8 i campi, colori invariati.',
        'Banner del tiro: si minimizza da solo dopo 15 secondi (se lo stai guardando o toccando, il conto si ferma e riparte quando lo lasci); il suo bordo ora è quello standard delle sezioni.',
      ],
      en: [
        'Companions: the left column header now mirrors the catalog one — golden «Active companions/familiars» title with a quiet count on the right, always up to date.',
        'Inventory: the «Drink» and «Use» buttons are gone — click the item icon instead: it uses consumables, equips/unequips wearables, and the Pearl of Power recovers its slot from its icon click.',
        'Attunement with one rule: blue = actively attuned. The blue background sits on the rows and slots of attuned items only (Pearl, Gauntlets, Elven Cloak); the star is gone. Boots of Elvenkind do not require attunement and were already recorded so: their slot is no longer blue.',
        'Optimized inventory rows: names on a single line, compact aligned columns, no more empty middle gap.',
        'Redesigned Equipment mannequin: a display armor with pauldrons, segmented cuirass, bracers, belt and greaves — still generic, no character traits.',
        'Features view: the Heralds boxes move here — Debt next to the features Overview, Secrets on the left and Thresholds on the right below; Powers keeps only «How Debt grows» and «Spend Secrets». The «(homebrew rules)» label is gone too.',
        'Info block under the name inverted: the label now sits above the value (SIZE above, «Medium» below) in all 8 fields, colors unchanged.',
        'Roll banner: it minimizes itself after 15 seconds (while you hover or touch it, the countdown pauses and restarts when you let go); its border is now the standard section border.',
      ],
    },
  },
  {
    versione: '4.141.13',
    voci: {
      it: [
        'Competenze: corretto il popup delle tendine (Lingue, Strumenti, Armi, Armature) che usciva coperto dalle sezioni sotto; ora si apre sopra a tutto, leggibile.',
        'La sezione nome è ora un pannello come le altre sezioni, con lo stesso sollevamento al passaggio del cursore.',
        'Poteri: intestazione standard come le altre sezioni; Araldi senza doppioni — voci del Debito cliccabili (+1/+2 al contatore) e pannelli «Come cresce»/«Spendere» affiancati.',
        'Inventario: righe uniformi in un unico blocco più compatto, Zaino ed Equipaggiamento a pari larghezza, paper doll con i lati allineati riga per riga; via «Pulisci esauriti» e la sezione Sintonizzati, Monete sotto l\'Equipaggiamento.',
        'Compagni: attivi a sinistra e catalogo a destra in due colonne. Azioni: Movimento, tattiche e Copertura in una sola riga, senza «Altre opzioni».',
        'Sfondi a layer in tutte le ambientazioni: glow pulsante, secondo piano di particelle vicino e vignettatura, con parallasse leggero da mouse e scroll (immagine di base intatta). Risvegliate anche le particelle storiche: un refuso CSS le teneva spente dalla v4.140.5.',
      ],
      en: [
        'Proficiencies: fixed the dropdown popups (Languages, Tools, Weapons, Armor) being covered by the sections below; they now open on top, readable.',
        'The name section is now a panel like the other sections, with the same hover lift.',
        'Powers: standard section header; Heralds deduplicated — clickable Debt entries (+1/+2 to the counter) and the «How Debt grows»/«Spend Secrets» panels side by side.',
        'Inventory: uniform rows in one compact block, Backpack and Equipment at equal width, paper doll sides aligned row by row; removed «Clean empty» and the Attuned section, Coins moved under Equipment.',
        'Companions: active companions on the left, catalog on the right in two columns. Actions: Movement, tactics and Cover in a single row, no «More options».',
        'Layered animated backgrounds in every environment: pulsing glow, a nearer second particle plane and a vignette, with light mouse/scroll parallax (base image untouched). Also revived the historical particles: a CSS typo had kept them off since v4.140.5.',
      ],
    },
  },
  {
    versione: '4.141.12',
    voci: {
      it: [
        'Spell Araldi con sfondo arancione tenue su tutta la riga.',
      ],
      en: [
        'Heralds spells with subtle orange background across the whole row.',
      ],
    },
  },
  {
    versione: '4.141.11',
    voci: {
      it: [
        'Blocco info personaggio: colori di valori ed etichette scambiati.',
      ],
      en: [
        'Character info block: value and label colors swapped.',
      ],
    },
  },
  {
    versione: '4.141.10',
    voci: {
      it: [
        'Inventario stile BG3: paper doll con slot corpo + zaino.',
      ],
      en: [
        'BG3-style inventory: paper doll with body slots + backpack.',
      ],
    },
  },
  {
    versione: '4.141.9',
    voci: {
      it: [
        'Icone delle spell più varie: un simbolo per effetto, preparati di Vaelion tutti distinti.',
      ],
      en: [
        'More varied spell icons: one symbol per effect, all of Vaelion\u2019s prepared spells distinct.',
      ],
    },
  },
  {
    versione: '4.141.8',
    voci: {
      it: [
        'Preset Underdark di Vaelion: dentro Luminescenza, Dissolvi Magie, Ristorare Superiore e Camminare nel Vento; fuori Cura Ferite, Protezione dai Veleni, Reincarnazione e Guarigione. Scopri il Percorso resta.',
      ],
      en: [
        'Vaelion\u2019s Underdark preset: in Faerie Fire, Dispel Magic, Greater Restoration and Wind Walk; out Cure Wounds, Protection from Poison, Reincarnate and Heal. Find the Path stays.',
      ],
    },
  },
  {
    versione: '4.141.7',
    voci: {
      it: [
        'Colori sincronizzati nel pannello Punti Ferita: un solo rosso per danni e Fallimenti, un solo verde per cure e Successi.',
      ],
      en: [
        'Synchronized colors in the Hit Points panel: one unified red for damage and Failures, one unified green for healing and Successes.',
      ],
    },
  },
  {
    versione: '4.141.6',
    voci: {
      it: [
        'Versione rimossa dal titolo del menù principale; resta il marcatore in basso a destra.',
      ],
      en: [
        'Version removed from the main menu title; the marker in the bottom-right corner remains.',
      ],
    },
  },
  {
    versione: '4.141.5',
    voci: {
      it: [
        'Reazioni coerenti: nel pannello combattimento compaiono solo le spell di reazione davvero lanciabili (preparate o bonus), come già per Azioni e Azioni Bonus. E nel preset Underdark di Vaelion Assorbire Elementi prende il posto di Fondersi nella Pietra tra i preparati (sempre 16).',
        'Titoli tutti uguali: titoli di sezione e sottotitoli hanno ora un\u2019unica grandezza (20px Pirata One) in tutta la scheda — via il titolo «Azioni» piccolo e gli altri fuori scala (Sintonia, Monete).',
        'Pannelli di vetro smerigliato in tutti i temi: il trattamento traslucido dell\u2019Underdark notte ora vale per ogni ambientazione, giorno e notte, coi colori di ciascun tema (vetro chiaro di giorno, scuro di notte). L\u2019Underdark resta com\u2019era.',
        'Le spell degli Araldi, nella lista dei preparati, stanno sempre in fondo a ogni livello, dopo le spell normali; il catalogo resta in ordine alfabetico pieno.',
        'Guarigione mostra il cuore verde come le altre cure (prima l\u2019esplosione del danno) e la sua chip sta a destra come tutte le altre. Aggiunta al catalogo Investitura della Pietra con descrizione, Componenti e Durata; Libertà di Movimento mostra finalmente Componenti e Durata ufficiali.',
        'Guida al Debito degli Araldi: nuova testata di progressione (Debito attuale, prossima soglia e quanto manca, con barra), pannello «Come cresce il Debito» con tutte le fonti del manuale e anteprima «Debito dopo il lancio» quando incanti con i segreti.',
      ],
      en: [
        'Consistent Reactions: the combat panel now only shows reaction spells you can actually cast (prepared or bonus), like Actions and Bonus Actions already did. And in Vaelion\u2019s Underdark preset, Absorb Elements replaces Meld into Stone among the prepared spells (still 16).',
        'Uniform headings: section titles and subtitles now share one size (20px Pirata One) across the whole sheet — no more small «Actions» title or off-scale ones (Attunement, Coins).',
        'Frosted-glass panels in every theme: the translucent Underdark-night treatment now applies to all settings, day and night, in each theme\u2019s own colours (light glass by day, dark by night). The Underdark itself is unchanged.',
        'Herald spells, in the prepared list, now always sit at the bottom of each level, after the normal spells; the catalogue stays in full alphabetical order.',
        'Heal now shows the green heart like the other cures (it showed the damage burst) and its chip sits on the right like all the others. Investiture of Stone added to the catalogue with description, Components and Duration; Freedom of Movement finally shows its official Components and Duration.',
        'Herald Debt guide: new progression header (current Debt, next threshold and how much is missing, with a bar), a «How Debt grows» panel listing every source from the handbook, and a «Debt after the cast» preview when you enchant with secrets.',
      ],
    },
  },
  {
    versione: '4.141.4',
    voci: {
      it: [
        'Funghi dell\u2019Underdark un po\u2019 meno luminosi: il bagliore bioluminescente dello sfondo e stato attenuato (sia a riposo sia al picco del respiro lento), su richiesta di Samuele. Colori, posizioni e ritmo del respiro invariati; con «riduci movimento» il bagliore resta statico al nuovo livello base.',
      ],
      en: [
        'Softer Underdark mushrooms: the bioluminescent glow of the backdrop has been toned down (both at rest and at the peak of the slow breathing cycle), at Samuele\u2019s request. Colours, positions and breathing rhythm unchanged; with reduced motion the glow stays static at the new base level.',
      ],
    },
  },
  {
    versione: '4.141.3',
    voci: {
      it: [
        'Descrizioni incantesimi ripulite: rimossi i frammenti di metadati e importazione SRD/Foundry (come «ora» davanti a Libertà di Movimento e Arma Magica) da 34 incantesimi del catalogo.',
        'Esito del tiro al posto del menù in alto: quando tiri un dado il risultato scivola dall\u2019alto dentro la barra superiore sostituendo temporaneamente il menù, senza più coprire il nome del personaggio o la scheda sotto. Cliccandoci sopra (o fuori) il menù torna subito al suo posto.',
        'Funghi dell\u2019Underdark più luminosi e vivi: i gruppi di funghi dello sfondo (ai lati e lungo la riva del lago) ora brillano di più in viola e ciano e respirano lentamente — la loro luminosità sale con calma e poi torna stabile, restando fissa se hai attivo «riduci movimento».',
        'Livello di Vaelion corretto (Druido 11) e Punti Ferita massimi a 73; con l\u2019Underdark attivo la scheda resta in notte perenne anche dopo un riposo lungo.',
        'Nel catalogo incantesimi ora si aggiunge una spell toccando la sua icona (niente più tasto Aggiungi); il dettaglio mostra anche la riga Componenti quando la spell la prevede.',
        'Titolo «Poteri» grande come gli altri titoli di sezione, e simbolo dei compagni commutabile al tocco: zampa (animale) o persona (umanoide), salvato per ciascun compagno.',
        'Via il tasto «Prep.» dalle magie già in lista: se una spell è caricata si vede dalla lista stessa; il tasto resta solo su quelle da preparare.',
        'Randello Incantato è di nuovo un trucchetto fisso di Vaelion: non viene più rimosso al caricamento della scheda.',
      ],
      en: [
        'Cleaned up spell descriptions: removed leftover SRD/Foundry import fragments (such as stray duration words before Freedom of Movement and Magic Weapon) across 34 spells in the catalog.',
        'Roll results replace the top menu bar: when you roll a die, the outcome slides down from the top inside the top bar in place of the menu, without covering the character name or the sheet below. Click it (or outside) and the menu immediately returns.',
        'Brighter, breathing Underdark mushrooms: the mushroom clusters in the backdrop (on the sides and along the lake shore) now glow more strongly in violet and cyan with a slow breathing cycle — gently brightening before settling back to a steady glow, and staying static when reduced motion is enabled.',
        'Vaelion\u2019s level fixed (Druid 11) and maximum Hit Points set to 73; with the Underdark preset active the sheet stays in perpetual night even after a long rest.',
        'In the spell catalogue you now add a spell by tapping its icon (no more Add button); the detail also shows a Components line when the spell has one.',
        'The «Powers» heading is now as large as the other section titles, and companion symbols switch on tap: paw (animal) or person (humanoid), saved per companion.',
        'Removed the «Prep.» button from spells already in the list: a loaded spell is visible from the list itself; the button remains only on spells still to prepare.',
        'Shillelagh is once again a fixed Vaelion cantrip: it is no longer removed when the sheet loads.',
      ],
    },
  },
  {
    versione: '4.141.2',
    voci: {
      it: [
        'Underdark ancora più vivo: con questa ambientazione le parti colorate della scheda brillano come funghi luminosi — i bordi delle Caratteristiche nel loro colore, la barra dei Punti Ferita in verde, i pulsanti Danno e Cura, i pallini di competenza accesi e i titoli delle sezioni con un alone dorato che respira piano.',
      ],
      en: [
        'Underdark glows even more: with this setting the coloured parts of the sheet shine like luminous mushrooms — the Ability borders in their own colour, the Hit Points bar in green, the Damage and Heal buttons, lit proficiency dots and section titles with a golden halo that slowly breathes.',
      ],
    },
  },
  {
    versione: '4.141.1',
    voci: {
      it: [
        'Underdark con sfondo vero: un\u2019immagine generata con AI — sei in un corridoio di grotta che si apre su uno strapiombo, oltre il quale si vedono l\u2019enorme caverna, i funghi bioluminescenti e una città drow in lontananza sul lago. I pannelli sono più trasparenti e la grotta si intravede anche dietro la scheda.',
      ],
      en: [
        'Underdark gets a real backdrop: an AI-generated image — you stand in a cave corridor opening onto a cliff, with the huge cavern, bioluminescent mushrooms and a drow city in the distance across the lake. Panels are more translucent, so the cavern shows through the sheet too.',
      ],
    },
  },
  {
    versione: '4.141.0',
    voci: {
      it: [
        'Nuova ambientazione «Underdark»: grotte enormi, funghi luminosi e spore fluttuanti. Lì sotto non c\u2019è il sole: il tema resta sulla notte e il tasto giorno/notte si disattiva da solo finché resti nell\u2019Underdark.',
        'Esito dei tiri in overlay: il risultato appare sopra la scheda, appeso sotto la barra — la pagina non si sposta più quando tiri, e la barra è un poco più corta.',
        'Più particelle in tutte le ambientazioni.',
        'Le Competenze sotto l\u2019immagine del personaggio partono sempre chiuse quando apri la scheda.',
      ],
      en: [
        'New «Underdark» setting: huge caverns, glowing mushrooms and floating spores. There is no sun down there: the theme stays on night and the day/night button disables itself while you remain in the Underdark.',
        'Roll results as an overlay: the outcome now appears above the sheet, hanging below the bar — the page no longer shifts when you roll, and the bar is a little shorter.',
        'More particles in every setting.',
        'The Proficiencies section under the character portrait now always starts closed when you open the sheet.',
      ],
    },
  },
  {
    versione: '4.140.14',
    voci: {
      it: [
        'Tiri con i gesti ovunque: tocco singolo = tiro normale, doppio tocco = vantaggio, pressione lunga = svantaggio (su salvezze, prove, attacchi e TS contro morte).',
        'TS contro morte ridisegnati: Fallimenti a sinistra in rosso, Successi a destra in verde — via la ✘ dalla scritta e via il tasto Reset.',
      ],
      en: [
        'Gesture rolls everywhere: single tap = normal roll, double tap = advantage, long press = disadvantage (on saves, checks, attacks and death saves).',
        'Death saves redesigned: Failures on the left in red, Successes on the right in green — the ✘ on the label and the Reset button are gone.',
      ],
    },
  },
  {
    versione: '4.140.13',
    voci: {
      it: [
        'Esito dei tiri al suo posto: il risultato compare sotto il logo «Tavolo dei Dadi», in orizzontale su tutta la larghezza della barra — dado, nome del tiro ed esito sulla stessa riga, non più impilati e centrati in mezzo alla barra.',
      ],
      en: [
        'Roll results in their place: the outcome now shows under the «Tavolo dei Dadi» logo, laid out horizontally across the full width of the bar — die, roll name and result on the same line, no longer stacked and centred in the middle of the bar.',
      ],
    },
  },
  {
    versione: '4.140.12',
    voci: {
      it: [
        'La sezione degli incantesimi si chiama di nuovo «MAGIA»: testata bianca e grande come le altre («TRUCCHETTI», «AZIONI BONUS») — «INCANTESIMI» resta il titolo della lista degli incantesimi con livello, sotto.',
        'Esito dei tiri di nuovo leggibile: quando tiri, la barra in alto scende da sola e il risultato si legge dentro la barra, sotto il logo, in orizzontale; si chiude cliccandoci sopra o fuori, come prima.',
        'Incantesimi preparati di Vaelion ridistribuiti: 3 per livello dal 1° al 4°, 2 al 5° e 2 al 6°. Entrano Evoca Animali, Libertà di Movimento, Evoca Creature Boschive, Metamorfosi e Reincarnazione; escono Scurovisione (Vaelion è un elfo dei boschi: vede già al buio) e i cinque incantesimi di 6° in più.',
      ],
      en: [
        'The spell section is called «MAGIC» again: its header is now white and as large as the other section titles («CANTRIPS», «BONUS ACTIONS») — «SPELLS» remains the title of the leveled spell list below.',
        'Roll results are readable again: when you roll, the top bar comes down on its own and the result shows inside the bar, under the logo, laid out horizontally; click it (or outside) to dismiss, as before.',
        'Vaelion’s prepared spells redistributed: 3 per level from 1st to 4th, 2 at 5th and 2 at 6th. In: Conjure Animals, Freedom of Movement, Conjure Woodland Beings, Polymorph and Reincarnate; out: Darkvision (Vaelion is a wood elf: he already sees in the dark) and the five extra 6th-level spells.',
      ],
    },
  },
  {
    versione: '4.140.11',
    voci: {
      it: [
        'Randello Incantato è disattivato del tutto per Vaelion: non ha né randello né bastone ferrato, quindi il trucchetto esce dalla sua lista (non si prepara, non si lancia, non compare tra trucchi e azioni) e sparisce anche l\'attacco incantato. Resta nel catalogo per gli altri personaggi.',
      ],
      en: [
        'Shillelagh is now fully deactivated for Vaelion: he carries neither club nor quarterstaff, so the cantrip leaves his list (not preparable, not castable, shown nowhere among cantrips and actions) and the enchanted attack is gone too. It stays in the catalogue for other characters.',
      ],
    },
  },
  {
    versione: '4.140.10',
    voci: {
      it: [
        'Nomi degli incantesimi corretti uno per uno con le traduzioni ufficiali italiane D&D 2014: «Banchetto degli Eroi» (non più «Festino»), «Parola Guaritrice», «Bacche Benefiche», «Scopri il Percorso» e altre 75 correzioni, più i doppioni con nome sbagliato rimossi. Descrizioni ed effetti non cambiano: solo i nomi, quelli veri dei manuali.',
        'Vaelion è equipaggiato per l\'Underdark: i suoi 16 incantesimi preparati sono fissati alla lista scelta (nucleo guarigione completo e Scopri il Percorso sempre presenti) e restano così a ogni caricamento; gli incantesimi bonus degli Araldi non contano nel limite e non si toccano.',
      ],
      en: [
        'Spell names fixed one by one to the official Italian D&D 2014 translations: «Banchetto degli Eroi» (no longer «Festino»), «Parola Guaritrice», «Bacche Benefiche», «Scopri il Percorso» and 75 more corrections, plus wrongly-named duplicates removed. Descriptions and effects are unchanged: names only, the real ones from the books.',
        'Vaelion is equipped for the Underdark: his 16 prepared spells are locked to the chosen list (full healing core and Scopri il Percorso always in) and stay that way on every load; the Shepherd bonus spells do not count toward the limit and are untouched.',
      ],
    },
  },
  {
    versione: '4.140.9',
    voci: {
      it: [
        'La barra col nome del personaggio ha ora lo stesso colore dei pulsanti Breve e Lungo del riquadro Riposo: basta pergamena giallina, barra e pulsanti sono in tinta.',
        'Caratteri sistemati una volta per tutte: in tutta l\'app restano solo due caratteri — Pirata One per i titoli e IM Fell per testi, numeri, chip e pulsanti — e le grandezze vengono da una scala chiusa di poche misure, uguali ovunque per gli stessi elementi. Via il terzo carattere in maiuscoletto (ora è il maiuscoletto dello stesso IM Fell), via Georgia e i caratteri di sistema nascosti nelle targhette, via tutte le misure una tantum, mezzi pixel compresi.',
        'Un controllo automatico in verifica sorveglia il sistema: se in futuro compare un carattere diverso o una grandezza fuori scala, la verifica fallisce e la versione non parte.',
      ],
      en: [
        'The character name bar now has the exact same colour as the Short and Long rest buttons in the Rest panel: no more yellowish parchment, bar and buttons match.',
        'Type sorted once and for all: across the whole app only two typefaces remain — Pirata One for headings and IM Fell for text, numbers, chips and buttons — and every size comes from a small closed scale, the same for the same elements everywhere. Gone is the third small-caps typeface (small caps are now IM Fell\u2019s own), gone are Georgia and the system fonts hiding in the badges, gone are all one-off sizes, half pixels included.',
        'An automatic check in the verification suite guards the system: if a different typeface or an off-scale size ever shows up again, verification fails and the release does not ship.',
      ],
    },
  },
  {
    versione: '4.140.8',
    voci: {
      it: [
        'Di nuovo i tiri al click nelle abilità: clicca il nome o il bonus di un\'abilità (o di un tiro salvezza) e il dado parte, con l\'esito in barra; il cerchietto cambia solo la competenza, senza tirare. Il nome non apre più la guida dell\'abilità.',
        'Via il bordo rosso dalla barra dei punti ferita: a PF bassi niente più alone rosso pulsante intorno alla barra — il bordo è quello neutro degli altri pannelli e il riempimento resta rosso come prima.',
        'Tornano i cerchietti di competenza nelle carte caratteristica: il pallino è di nuovo a sinistra di abilità e tiri salvezza e si clicca per cambiare la competenza, come prima. Gli stati non cambiano: per Vaelion restano competenti solo Arcana, Medicina, Natura, Percezione e Religione.',
        'Testi e numeri della scheda uniformati: nomi e dettagli delle righe di combattimento hanno lo stesso carattere e la stessa grandezza delle righe incantesimo; i valori dei pannelli (anche Modificatore, CD e Attacco incantesimi) sono a 22px come i punteggi delle caratteristiche; i titoli come AZIONI BONUS e REAZIONI condividono un unico stile a 20px.',
      ],
      en: [
        'Ability rolls are click-to-roll again: click a skill (or saving throw) name or bonus and the die rolls, with the result in the top bar; the dot only changes proficiency, without rolling. The skill name no longer opens the ability guide.',
        'The red border around the hit point bar is gone: at low HP there is no more pulsing red halo around the bar — the border is the neutral one used by the other panels, and the fill stays red as before.',
        'Proficiency dots are back in the ability cards: the dot is again on the left of every skill and saving throw row, clickable to cycle proficiency as before. States are unchanged: Vaelion stays proficient only in Arcana, Medicine, Nature, Perception and Religion.',
        'Sheet text and numbers unified: combat row names and details now match the spell rows in font and size; panel values (including spell Modifier, DC and Attack) are 22px like ability scores and modifiers; headings such as BONUS ACTIONS and REACTIONS share a single 20px style.',
      ],
    },
  },
  {
    versione: '4.140.7',
    voci: {
      it: [
        'Competenze di Vaelion sistemate: sono competenti solo Arcano, Medicina, Natura, Percezione e Religione. Natura sale a +4 e Percezione a +9; Intuizione torna a +5 e Addestrare Animali perde competenza e stella (ora +5). Tiri salvezza e vantaggi (Voce nell\'Ombra, Affabilità) non cambiano.',
        'Via la scritta della classe dalla barra superiore: nella barra restano medaglione con l\'emblema, nome del personaggio al centro, freccia del selettore ed edizione — su computer e telefono. La classe si legge nei campi della scheda, sotto la barra.',
      ],
      en: [
        'Vaelion\'s skill proficiencies fixed: only Arcana, Medicine, Nature, Perception and Religion are proficient. Nature rises to +4 and Perception to +9; Insight drops back to +5 and Animal Handling loses both proficiency and its star (now +5). Saving throws and advantage badges (Voice in the Shadow, Affability) are unchanged.',
        'The class label is gone from the top bar: the bar keeps the medallion with the class emblem, the character name in the centre, the selector arrow and the edition badge — on desktop and mobile alike. The class still shows in the sheet fields below the bar.',
      ],
    },
  },
  {
    versione: '4.140.6',
    voci: {
      it: [
        'Barra del personaggio su mobile sistemata: sotto i 700px la scritta della classe non invade più il nome (resta l’emblema nel medaglione) e il nome sta esattamente al centro della barra.',
      ],
      en: [
        'Character bar fixed on mobile: under 700px the class label no longer overlaps the name (the class emblem stays in the medallion) and the name sits exactly in the centre of the bar.',
      ],
    },
  },
  {
    versione: '4.140.5',
    voci: {
      it: [
        'Esito del tiro tutt\'uno con la barra, per davvero: il riquadro del risultato ora è la seconda riga della barra superiore stessa — stesso sfondo, stesso bordo, niente più effetto «cartellino appeso».',
        'Contatore degli incantesimi preparati corretto: i 10 incantesimi bonus del manuale «Araldi del Segreto» non contano più nel limite (si lanciano con Segreti/Debito) — per Vaelion il contatore torna 15/15, e un massimo salvato gonfiato dai bonus si sblocca da solo.',
        'Titoli di sezione uniformati: TRUCCHETTI, INCANTESIMI, COMBATTIMENTO, AZIONI BONUS e REAZIONI hanno finalmente tutti la stessa grandezza.',
        'La card del bonus di competenza ora si chiama «BONUS COMPETENZA».',
        'Tornati i riquadri colorati nelle righe degli incantesimi: tempo, gittata, area, concentrazione, rituale e danno di nuovo nei loro badge colorati, come prima.',
        'Effetti particellari in tutte le ambientazioni: polvere in taverna, mercato, città e sotterranei; lucciole nella foresta; spore nella palude; bolle in mare; neve su ghiacciaio e montagna; pioggia nella tempesta; braci all\'accampamento; sabbia nel deserto; moti arcani nel tempio.',
        'Randello Incantato non è più attivo per Vaelion: senza randello/bastone in inventario l\'attacco incantato è stato tolto dalla scheda e non torna da solo; il trucco resta conosciuto.',
        'Spaziature della scheda uniformate: un solo valore di distanza (12px) tra card e sezioni, in verticale e in orizzontale — niente più bande vuote o distanze diverse tra le caratteristiche.',
        'Numeri delle caratteristiche uniformati: nelle card FORZA, DESTREZZA, COSTITUZIONE, INTELLIGENZA, SAGGEZZA e CARISMA il punteggio a destra ora è grande quanto il modificatore a sinistra.',
        'Via i cerchietti di competenza: nelle carte caratteristica le righe di abilità e tiri salvezza non mostrano più il pallino ○/● — bonus e nome partono più a destra, allineati col modificatore; restano le stelle di expertise (★/✦) e i badge Vant. La competenza si imposta cliccando sul bonus della riga.',
        'Nome del personaggio esattamente al centro della barra: medaglione e classe a sinistra, edizione a destra, e il nome sta nel centro vero della barra, su desktop e mobile.',
      ],
      en: [
        'Roll result truly one with the bar: the result box is now the second row of the top bar itself — same background, same border, no more «hanging tag» look.',
        'Prepared spells counter fixed: the 10 bonus spells from the «Araldi del Segreto» manual no longer count toward the limit (they are cast with Secrets/Debt) — Vaelion is back to 15/15, and a saved cap inflated by the bonus spells unlocks itself.',
        'Section titles unified: CANTRIPS, SPELLS, COMBAT, BONUS ACTIONS and REACTIONS are finally all the same size.',
        'The proficiency bonus card is now labelled «BONUS COMPETENZA».',
        'The coloured chips are back in the spell rows: time, range, area, concentration, ritual and damage are shown in their coloured badges again, as before.',
        'Particle effects in every ambience: dust in tavern, market, city and dungeon; fireflies in the forest; spores in the swamp; bubbles at sea; snow on glacier and mountain; rain in the storm; embers at the camp; sand in the desert; arcane motes in the temple.',
        'Shillelagh is no longer active for Vaelion: with no club/staff in the inventory, the enchanted attack has been removed from the sheet and will not come back on its own; the cantrip stays known.',
        'Sheet spacing unified: a single gap value (12px) between cards and sections, vertically and horizontally — no more empty bands or uneven distances between ability cards.',
        'Ability numbers unified: in the STRENGTH, DEXTERITY, CONSTITUTION, INTELLIGENCE, WISDOM and CHARISMA cards the score on the right is now the same size as the modifier on the left.',
        'Proficiency dots removed: in the ability cards, skill and saving throw rows no longer show the ○/● dot — bonus and name start further right, aligned with the modifier; the expertise stars (★/✦) and the Adv. badges stay. Proficiency is toggled by clicking the row bonus.',
        'Character name exactly in the centre of the bar: medallion and class on the left, edition badge on the right, and the name sits at the true centre of the bar, on desktop and mobile.',
      ],
    },
  },
  {
    versione: '4.140.4',
    voci: {
      it: [
        'Cronologia dei tiri riparata: ora si salva sul dispositivo e non si azzera più quando la pagina si ricarica o l\'app si riavvia — i tiri restano lì dove li hai lasciati.',
        'Il riquadro con l\'esito del tiro ora è un tutt\'uno con la barra superiore: attaccato sotto di essa, senza spazio vuoto in mezzo.',
      ],
      en: [
        'Roll history fixed: it is now saved on the device and no longer resets when the page reloads or the app restarts — your rolls stay where you left them.',
        'The roll result box is now one piece with the top bar: attached right under it, with no empty gap in between.',
      ],
    },
  },
  {
    versione: '4.140.3',
    voci: {
      it: [
        'Angoli uniformati: tutte le sezioni ora hanno lo stesso raggio arrotondato (14) dei blocchi caratteristiche e dei riquadri vitali — anche i pannelli Competenze, Risorse di Classe e Poteri, che prima restavano quasi squadrati.',
      ],
      en: [
        'Corners unified: every section now has the same rounded radius (14) as the ability blocks and vital boxes — including the Skills, Class Resources and Powers panels, which used to stay almost square.',
      ],
    },
  },
  {
    versione: '4.140.2',
    voci: {
      it: [
        'Vantaggi corretti: Affabilità non dà più un vantaggio permanente — su Inganno, Intimidire e Persuasione ora il badge dice «Vant. su uso» e il tiro resta normale finché non usi il privilegio; il badge sbagliato su Natura è sparito. Sistemati anche Percezione e Indagare: il vantaggio di Occhio Risvegliato parte solo da Debito 15, come da manuale.',
        'Font uniformati: in tutta l\'app restano solo Pirata One per i titoli e IM Fell per testi, numeri, badge e pulsanti. Cinzel e i font di sistema sono stati rimossi.',
      ],
      en: [
        'Advantages fixed: Affability no longer grants a permanent advantage — on Deception, Intimidation and Persuasion the badge now reads "Adv. on use" and the roll stays normal until you use the feature; the wrong badge on Nature is gone. Perception and Investigation fixed too: Awakened Eye advantage only starts at Debt 15, as per the manual.',
        'Fonts unified: across the whole app only Pirata One for headings and IM Fell for text, numbers, badges and buttons remain. Cinzel and system fonts have been removed.',
      ],
    },
  },
  {
    versione: '4.140.1',
    voci: {
      it: [
        'Nomi degli incantesimi allineati ai nomi ufficiali italiani 2014: «Chiamare il Fulmine» diventa «Invocare il Fulmine», corrette anche le Punizioni del paladino e vari nomi da Xanathar e Tasha. Le schede salvate con i vecchi nomi continuano a funzionare.',
        'Medaglione del personaggio in Hellfire Notte: la targa in alto con nome e classe diventa vetro scuro smerigliato come gli altri pannelli Notte, bordo dorato invariato e testi in crema (in Giorno resta la pergamena). Titoli «Trucchetti» e «Incantesimi» nella vista Magia ingranditi, da 12 a 20.',
      ],
      en: [
        'Spell names aligned to the official Italian 2014 names: "Chiamare il Fulmine" is now "Invocare il Fulmine", paladin Smites and several Xanathar/Tasha names fixed too. Saved sheets with the old names keep working.',
        'Character medallion in Hellfire Night: the top plaque with name and class becomes dark frosted glass like the other Night panels, gold border unchanged and cream text (in Day it stays parchment). "Trucchetti" and "Incantesimi" headings in the Magic view enlarged, from 12 to 20.',
      ],
    },
  },
  {
    versione: '4.140.0',
    voci: {
      it: [
        'Pannelli Hellfire in vetro smerigliato: di giorno pergamena traslucida, di notte vetro scuro con bordo chiaro — niente più effetto latte, lo sfondo si vede attraverso come su iPhone.',
      ],
      en: [
        'Hellfire panels are now frosted glass: translucent parchment by day, dark glass with a light edge by night — no more milky effect, the backdrop shows through like on iPhone.',
      ],
    },
  },
  {
    versione: '4.139.1',
    voci: {
      it: [
        'Vaelion parte con i «Sempre pronti» anche su un dispositivo nuovo, senza salvataggi precedenti.',
      ],
      en: [
        'Vaelion starts with the Sempre pronti set even on a brand-new device with no previous saves.',
      ],
    },
  },
  {
    versione: '4.139.0',
    voci: {
      it: [
        'Catalogo oggetti magici completo (SRD 2014): quasi 200 nuovi oggetti riconosciuti per nome, con effetto, sintonia e utilizzi.',
        'Su Vaelion è caricato il preset base «Sempre pronti»: i 15 incantesimi scelti sono ora i suoi preparati.',
        'La barra in alto è il selettore del personaggio: stemma e classe nel medaglione, nome del PG ed edizione nella barra (niente più riga nome separata).',
        '«Hellfire Club» è un’unica ambientazione: giorno o notte segue il tema globale; i pannelli sugli sfondi sono più trasparenti e il tema si sincronizza tra dispositivi.',
      ],
      en: [
        'Complete magic item catalog (SRD 2014): nearly 200 new items recognized by name, with effect, attunement and uses.',
        'Vaelion now has the base "Always Ready" preset loaded: the 15 chosen spells are his prepared spells.',
        'The top bar is now the character selector: crest and class in the medallion, character name and edition in the bar (no more separate name row).',
        '"Hellfire Club" is a single ambience: day or night follows the global theme; panels over backdrops are more transparent and the theme syncs across devices.',
      ],
    },
  },
  {
    versione: '4.138.0',
    voci: {
      it: [
        'Nuova variante «😈 Hellfire Club Notte»: pannelli scuri e testo pergamena, con braci animate sullo sfondo; lo stemma della classe ora si vede in tutti i temi.',
        'Incantesimi e Azioni più compatti: i dati chiave stanno in una riga sola sotto il nome; il pallino di sincronizzazione è verde solo quando è tutto sincronizzato.',
      ],
      en: [
        'New "😈 Hellfire Club Night" variant: dark panels and parchment text, with animated embers over the backdrop; the class crest now shows in every theme.',
        'Spells and Actions are more compact: the key data fits in a single line under the name; the sync dot is green only when everything is fully synced.',
      ],
    },
  },
  {
    versione: '4.137.0',
    voci: {
      it: [
        'Nuovo tema «Hellfire Club» (in Ambientazione, dal pannello ambiente/audio): la scheda diventa in stile D&D vintage — pannelli pergamena, caratteri da vecchio manuale e da locandina, sfondo cameretta anni \'80 con draghi — con lo stemma e il colore della tua classe nell\'intestazione.',
      ],
      en: [
        'New "Hellfire Club" theme (under Ambience, from the ambience/audio panel): the sheet turns vintage D&D — parchment panels, old-manual and poster typefaces, an 80s bedroom backdrop with dragons — with your class crest and color in the header.',
      ],
    },
  },
  {
    versione: '4.136.10',
    voci: {
      it: [
        'Catalogo incantesimi corretto: «Storia Leggendaria» non mostra più la descrizione della Capanna di Leomund (ed è segnata come rituale); corrette anche Folata ed Evoca Elementale.',
      ],
      en: [
        'Spell catalog fixed: "Legend Lore" no longer shows the Tiny Hut description (and is marked as a ritual); Gust and Summon Elemental fixed too.',
      ],
    },
  },
  {
    versione: '4.136.9',
    voci: {
      it: [
        'Manuale di campagna «Araldi del Segreto» aggiornato alla Player 1.3: Inquisire e Trasferimento Empatico ora usano la prova di Carisma contrapposta, Affabilità fa guadagnare 1 Debito a uso, la scheda di Myrdhal è corretta (Lama del Vuoto +12, incantesimi innati 3/giorno in totale, Dito della Morte). I poteri già sulla scheda si aggiornano da soli.',
      ],
      en: [
        'Campaign handbook "Heralds of the Secret" updated to Player 1.3: Inquire and Empathic Transfer now use an opposed Charisma check, Affability grants 1 Debt per use, Myrdhal\'s stat block is corrected (Void Blade +12, innate spells 3/day in total, Finger of Death). Powers already on your sheet update on their own.',
      ],
    },
  },
  {
    versione: '4.136.8',
    voci: {
      it: [
        'Note legali: aggiunta la sezione «Privacy e servizi terzi» — quali servizi esterni usa l’app (codici QR, avatar, import PDF) e quando; nessun cookie di tracciamento.',
      ],
      en: [
        'Legal notice: added a "Privacy and third-party services" section — which external services the app uses (QR codes, avatars, PDF import) and when; no tracking cookies.',
      ],
    },
  },
  {
    versione: '4.136.7',
    voci: {
      it: [
        'Pubblicazione di servizio: vanno online insieme la correzione del numerino dei Punti Ferita e le scritte Danno/Cura leggibili nel tema chiaro.',
      ],
      en: [
        'Service release: the floating Hit Points indicator fix and the readable Damage/Heal labels in the light theme go live together.',
      ],
    },
  },
  {
    versione: '4.136.6',
    voci: {
      it: [
        'Pulsanti Danno e Cura: nel tema chiaro le scritte ora sono scure e ben leggibili (prima erano chiare su fondo chiaro).',
      ],
      en: [
        'Damage and Heal buttons: in the light theme the labels are now dark and clearly readable (they were light text on a light background).',
      ],
    },
  },
  {
    versione: '4.136.5',
    voci: {
      it: [
        'Numerino flottante dei Punti Ferita: i valori +Cura e -Danno ora restano completamente visibili sopra la scheda per tutta l’animazione di salita, senza più venire tagliati dal bordo superiore.',
      ],
      en: [
        'Floating Hit Points indicator: +Heal and -Damage numbers now stay fully visible above the Hit Points card throughout their upward animation instead of being clipped by the top edge.',
      ],
    },
  },
  {
    versione: '4.136.4',
    voci: {
      it: [
        'Preset degli incantesimi preparati: salva i tuoi incantesimi preparati con un nome (es. Combattimento o Esplorazione), applicali con un tocco per cambiare preparazione al volo ed eliminali quando non servono più. I preset si sincronizzano insieme alla scheda.',
        'Oggetti e pozioni completi: ogni oggetto del catalogo con un effetto di gioco ora mostra la riga «Effetto» in italiano (comprese armature, scudi, focus druidici, Borsa da Erborista, Antitossina e unguenti), e tutte le pozioni e i consumabili hanno icona pozione, tasto «Bevi» e riga «Utilizzi» coerenti.',
        'Banner del tiro più compatto: largo quanto basta per il risultato, senza il tasto X (si chiude cliccando sul banner stesso o con un nuovo tiro) e senza più riquadri vuoti sotto il risultato.',
      ],
      en: [
        'Prepared spell presets: save your current prepared spells under a custom name, apply any preset with one tap to switch loadouts, and delete presets anytime. Presets sync automatically with your character sheet.',
        'Complete item effects and potions: every catalog item with a game effect now shows its Effect row (including armor, shields, druidic focuses, Herbalism Kit, Antitoxin, and ointments), and all potions and consumables consistently share the potion icon, Drink button, and Uses row.',
        'Compact roll banner: sized to fit its content, no close X button (click the banner itself or roll again to dismiss), and no empty box below the roll result.',
      ],
    },
  },
  {
    versione: '4.136.3',
    voci: {
      it: [
        'Trucchetti più ordinati: la sezione ora mostra sempre solo i trucchetti conosciuti dal personaggio, proprio come gli incantesimi preparati; il catalogo degli altri trucchetti resta nascosto e si apre cliccando la freccia in testa quando vuoi aggiungerne o cambiarne uno.',
      ],
      en: [
        'Cleaner Cantrips section: it now always shows only your character\'s known cantrips, just like prepared spells; the catalog of other cantrips stays hidden and expands via the header arrow whenever you want to add one.',
      ],
    },
  },
  {
    versione: '4.136.2',
    voci: {
      it: [
        'Oggetti magici e incantesimi: corrette le etichette in italiano nel menu «Effetto» dell\'inventario (terminologia D&D 5e completa e senza abbreviazioni) e sistemato il contrasto delle righe degli incantesimi non preparati in tema chiaro, scuro e in tutte le ambientazioni, mantenendole discrete in grigio.',
      ],
      en: [
        'Magic items & spells: polished the Italian labels in the inventory "Effect" menu (full D&D 5e terminology with no abbreviations) and fixed contrast on unprepared spell rows across light/dark themes and all ambiences while keeping them subtly greyed out.',
      ],
    },
  },
  {
    versione: '4.136.1',
    voci: {
      it: [
        'Oggetti magici: corrette e uniformate le etichette in italiano nel menu «Effetto» dell\'inventario (terminologia D&D 5e completa e senza abbreviazioni; nessun cambio a funzionamento o dati salvati).',
      ],
      en: [
        'Magic items: polished and standardized the Italian labels in the inventory "Effect" menu (full D&D 5e terminology with no abbreviations; no change to mechanics or saved data).',
      ],
    },
  },
  {
    versione: '4.136.0',
    voci: {
      it: [
        'Quattro ritocchi: il Mantello Elfico ora applica davvero il suo effetto (vantaggio a Furtività per nascondersi, con la riga «Effetto:» nell\'inventario come gli altri oggetti); la preparazione degli incantesimi si fa dentro il gruppo di ogni livello — espandi il livello, vedi anche gli incantesimi non attivi e li prepari cliccando la loro icona, niente più sezione separata «Da preparare»; barra in alto e risultato del tiro sono una sola sezione senza linea di divisione, e con la barra a scomparsa è lei che scende quando tiri il dado; passando il mouse sul nome di un incantesimo compare l\'anteprima con l\'effetto completo.',
      ],
      en: [
        'Four touches: the Cloak of Elvenkind now truly applies its effect (advantage on Stealth to hide, with its «Effect:» line in the inventory like the other items); spell preparation now happens inside each level group — expand the level, see the inactive spells too and prepare them by clicking their icon, no more separate «Available to prepare» section; the top bar and the roll result are now a single section with no dividing line, and with the auto-hiding bar it is the bar itself that comes down when you roll; hovering a spell\'s name shows a preview with its full effect.',
      ],
    },
  },
  {
    versione: '4.135.0',
    voci: {
      it: [
        'Incantesimi: via il grande riquadro verde «Verifica» e via i menu a tendina sotto i livelli. Le scelte si fanno solo dalla lista «Da preparare» (righe complete con pulsante «Aggiungi», raggruppate per livello) e i posti liberi tra i preparati si riempiono da qualsiasi livello: il totale è unico. Niente più verde sulle righe da scegliere: l\'unico segnale resta il contatore rosso che pulsa. Il badge della versione ora copia in silenzio, senza riquadro verde né scritta «copiato».',
      ],
      en: [
        'Spells: the big green "Spell list check" box and the drop-down menus under each level are gone. Choices now happen only in the "Available to prepare" list (full rows with an "Add" button, grouped by level), and free prepared slots can be filled from any level: the count is a single total. No more green on choosable rows: the only signal left is the red pulsing counter. The version badge now copies silently, with no green box and no "copied" text.',
      ],
    },
  },
  {
    versione: '4.134.0',
    voci: {
      it: [
        'Incantesimi: il menu «Aggiungi» sotto ogni livello ora mostra solo gli incantesimi di quel livello della tua classe (lista completa, in ordine alfabetico), e il blocco «Da preparare» è raggruppato per livello. Il selettore non è più verde, e il contatore «Preparati» non è più un riquadro: se ti manca un incantesimo diventa rosso e pulsa, al completo torna normale.',
      ],
      en: [
        'Spells: the "Add" menu under each level now lists only spells of that level for your class (the full list, in alphabetical order), and the "Available to prepare" block is grouped by level. The selector is no longer green, and the "Prepared" counter is no longer a box: when you are one spell short it turns red and pulses, and goes back to normal at the cap.',
      ],
    },
  },
  {
    versione: '4.133.0',
    voci: {
      it: [
        'Incantesimi: quando hai un posto libero tra i preparati, sotto i livelli si apre da solo il blocco «Da preparare»: una sola lista alfabetica (A-Z) di tutti gli incantesimi sceglibili della tua classe, con il livello indicato su ogni riga, pronti da preparare con un tocco.',
      ],
      en: [
        'Spells: when you have a free prepared slot, an "Available to prepare" block now opens by itself below the levels: a single alphabetical (A-Z) list of every spell your class can choose, with the level shown on each row, ready to prepare with one tap.',
      ],
    },
  },
  {
    versione: '4.132.0',
    voci: {
      it: [
        'Incantesimi: quando i preparati sono al massimo, la lista mostra solo i tuoi. Se ne disprepari uno, sotto compaiono in grigio tutti gli altri incantesimi sceglibili di quel livello per la tua classe, pronti da preparare con un tocco; appena torni al massimo, la lista dei candidati si nasconde da sola.',
      ],
      en: [
        'Spells: when your prepared spells are at the cap, the list shows only yours. Unprepare one and every other spell you could choose for that level appears below in grey, ready to prepare with one tap; once you are back at the cap, the candidate list hides itself again.',
      ],
    },
  },
  {
    versione: '4.131.0',
    voci: {
      it: [
        'Sincronizzazione: se chiudi l’app o blocchi il telefono pochi secondi dopo una modifica, ora il salvataggio online parte subito invece di aspettare il timer — le ultime modifiche non restano più indietro su un solo dispositivo.',
      ],
      en: [
        'Sync: if you close the app or lock your phone a few seconds after an edit, the online save now starts right away instead of waiting for the timer — your latest changes no longer stay behind on a single device.',
      ],
    },
  },
  {
    versione: '4.130.4',
    voci: {
      it: [
        'Tiri: il risultato non compare più in un riquadro a parte: scende dalla barra in alto, come se si abbassasse.',
        'Incantesimi: ora sono in grigio tutte le righe non attive, anche quelle del catalogo.',
        'Vaelion: ora indossa il Mantello Elfico (vantaggio a Furtività); il Mantello della Protezione resta in inventario, non indossato.',
      ],
      en: [
        'Rolls: the result no longer appears in a separate box: it drops down from the top bar, as if the bar lowered.',
        'Spells: every inactive row is now grey, catalog rows included.',
        'Vaelion: he now wears the Cloak of Elvenkind (advantage on Stealth); the Cloak of Protection stays in his inventory, unworn.',
      ],
    },
  },
  {
    versione: '4.130.3',
    voci: {
      it: [
        'Incantesimi: ora puoi preparare o depreparare un incantesimo toccando la sua icona a sinistra (a colori pieni = preparato, in grigio = disattivo).',
        'Incantesimi: quelli non preparati non spariscono più dal loro livello: restano visibili in grigio sotto i preparati e sopra il catalogo.',
      ],
      en: [
        'Spells: you can now prepare or unprepare a spell by tapping its icon on the left (full colour = prepared, grey = inactive).',
        'Spells: unprepared spells no longer vanish from their level group: they stay visible, dimmed, below the prepared ones and above the catalog.',
      ],
    },
  },
  {
    versione: '4.130.2',
    voci: {
      it: [
        'Caratteristiche: i riquadri ✨ +1 e ✨ Vant. ora hanno lo sfondo trasparente per lasciare visibili le illustrazioni sottostanti.',
      ],
      en: [
        'Abilities: ✨ +1 and ✨ Vant. badges now have a transparent background so the underlying illustrations remain visible.',
      ],
    },
  },
  {
    versione: '4.130.1',
    voci: {
      it: [
        'Caratteristiche: il numero grande del modificatore è ora allineato esattamente sopra i bonus (+4, +2…) dei tiri sottostanti.',
      ],
      en: [
        'Abilities: the large ability modifier is now aligned directly above the saving throw and skill bonuses below it.',
      ],
    },
  },
  {
    versione: '4.130.0',
    voci: {
      it: [
        'Inventario: aggiunti Mantello Elfico (vantaggio su Furtività e svantaggio su Percezione agli altri per vederti), Stivali Elfici, Mantello della Protezione, Borsa Conservante e altri oggetti magici 5e nel catalogo.',
      ],
      en: [
        'Inventory: added Cloak of Elvenkind (advantage on Stealth and disadvantage on Perception checks to see you), Boots of Elvenkind, Cloak of Protection, Bag of Holding, and more 5e magic items to the catalog.',
      ],
    },
  },
  {
    versione: '4.129.9',
    voci: {
      it: [
        'Barra del tiro: con barra superiore minimizzata ora scende direttamente da sotto la barra senza stacco.',
      ],
      en: [
        'Roll bar: with auto-hiding top bar enabled, the roll result now slides seamlessly down from the minimized bar.',
      ],
    },
  },
  {
    versione: '4.129.8',
    voci: {
      it: [
        'Incantesimi: le voci di catalogo e non preparate ora compaiono attenuate in grigio sotto agli incantesimi selezionati.',
      ],
      en: [
        'Spells: catalog and unprepared spells now appear dimmed in grey below your selected spells.',
      ],
    },
  },
  {
    versione: '4.129.7',
    voci: {
      it: [
        'Araldi del Segreto: i badge ✨ Vant. su Tiri Salvezza e Abilità ora usano il font arancione del manuale.',
      ],
      en: [
        'Heralds of the Secret: ✨ Vant. badges on Saving Throws and Skills now use the handbook’s orange font.',
      ],
    },
  },
  {
    versione: '4.129.6',
    voci: {
      it: [
        'Layout Profilo: il riquadro Poteri ora si allinea perfettamente in basso con i riquadri vitali.',
      ],
      en: [
        'Profile Layout: the Powers panel now aligns cleanly at the bottom with the vital boxes.',
      ],
    },
  },
  {
    versione: '4.129.5',
    voci: {
      it: [
        'Competenze: pallini e stelle (●, ★, ✦) ora usano il giallo/oro della scheda.',
      ],
      en: [
        'Proficiencies: proficiency dots and stars (●, ★, ✦) now use the sheet’s gold color.',
      ],
    },
  },
  {
    versione: '4.129.4',
    voci: {
      it: [
        'Sincronizzazione immagini: i nuovi ritratti e mappe caricati dal dispositivo ora vengono sempre inviati online agli altri dispositivi collegati.',
      ],
      en: [
        'Image sync: newly uploaded portraits and maps are now always pushed online to linked devices.',
      ],
    },
  },
  {
    versione: '4.129.3',
    voci: {
      it: [
        'Badge Vantaggio: uniformato allo stile ✨ Vant. dei bonus oggetti (+1).',
      ],
      en: [
        'Advantage Badges: unified to the ✨ Vant. style matching item bonus badges (+1).',
      ],
    },
  },
  {
    versione: '4.129.2',
    voci: {
      it: [
        'Badge CD Tiri Salvezza: il testo ora ha esattamente lo stesso colore del bordo.',
      ],
      en: [
        'Saving Throw DC Badges: text now matches the exact border color.',
      ],
    },
  },
  {
    versione: '4.129.1',
    voci: {
      it: [
        'Versione: quando l’app si aggiorna a una nuova versione, il numero in basso a destra resta verde luminoso finché non lo clicchi.',
      ],
      en: [
        'Version indicator: when the app updates to a new version, the bottom-right version badge glows green until clicked.',
      ],
    },
  },
  {
    versione: '4.129.0',
    voci: {
      it: [
        'Rosa dei Venti: nuovo pulsante bussola visibile accanto alla Mappa (e in sovraimpressione sulla mappa) con selezione 8 direzioni e tiro casuale 1d8.',
      ],
      en: [
        'Compass Rose: new visible compass button next to the Map (and optional map overlay) with 8-way heading selector and random 1d8 roll.',
      ],
    },
  },
  {
    versione: '4.128.1',
    voci: {
      it: [
        'Incantesimi: ogni livello (Trucchetti e 1°–9°) mostra ora sempre sia gli incantesimi del personaggio (in alto, A–Z) sia l’intero catalogo della classe (sotto, A–Z), anche con ricerca e filtri attivi.',
      ],
      en: [
        'Spells: every level (Cantrips and 1st–9th) now always shows both your character’s spells (top, A–Z) and the full class catalog (below, A–Z), including during search and filtering.',
      ],
    },
  },
  {
    versione: '4.128.0',
    voci: {
      it: [
        'Grafica & Atmosfera: aggiunte animazioni fluide all’apertura delle sezioni, riflessi luminosi su ritratto, caratteristiche e barra della vita, e aura di classe più viva su pannelli e sfondo.',
      ],
      en: [
        'UI & Atmosphere: added smooth section expand animations, light sweeps on portrait, ability cards and HP bar, and richer class aura glow across panels and backdrop.',
      ],
    },
  },
  {
    versione: '4.127.0',
    voci: {
      it: [
        'Accessibilità & Test: conformità completa contrasti tema chiaro e sincronizzazione test e2e di accessibilità e azioni di combattimento.',
      ],
      en: [
        'Accessibility & Tests: full WCAG contrast compliance for light theme and aligned e2e suite for accessibility and combat actions.',
      ],
    },
  },
  {
    versione: '4.126.0',
    voci: {
      it: [
        'Grafica & Layout: eliminato lo spazio vuoto collassando la sezione Azioni per default e sincronizzato il motore colori runtime JS con il tema fantasy deluxe.',
        'Vitali: pulsante di aggiunta per Resistenze e Visione perfettamente allineato e stilizzato con la stessa accuratezza di Condizioni.',
      ],
      en: [
        'UI & Layout: resolved empty gap by collapsing Actions section by default and fully synced runtime JS theme colors with deluxe fantasy tome palette.',
        'Vitals: add button on Resistances and Senses now perfectly styled and matching Conditions.',
      ],
    },
  },
  {
    versione: '4.125.0',
    voci: {
      it: [
        'Grafica: restyling Deluxe Tomo & Grimorio D&D con pergamena scura calda, font Cinzel scolpito nei vitali, cornici cesellate e pulsanti PF a gemma.',
      ],
      en: [
        'UI: Deluxe D&D Tome & Grimoire restyling with warm dark parchment, carved Cinzel typography on vitals, chiseled borders, and gem-like HP buttons.',
      ],
    },
  },
  {
    versione: '4.124.0',
    voci: {
      it: [
        'Animazioni: micro-interazioni tattiche RPG con sweep di luce e glow sui dadi, reattività su righe e chip, e pulsazione dinamica in combattimento.',
      ],
      en: [
        'Animations: tactile RPG micro-interactions with light sweep and glow on dice badges, snappy rows and chips, and dynamic pulse in combat.',
      ],
    },
  },
  {
    versione: '4.123.1',
    voci: {
      it: [
        'Profilo: risolto lo spazio vuoto sotto i riquadri vitali centrali quando il box Poteri è aperto a sinistra.',
      ],
      en: [
        'Profile: fixed empty space gap beneath central vitals when the Powers box is active on the left.',
      ],
    },
  },
  {
    versione: '4.123.0',
    voci: {
      it: [
        'Interfaccia: restyling grafico Tactical HUD con angoli tecnici affilati, palette scura profonda ad alto contrasto e micro-illuminazione reattiva al passaggio del mouse.',
      ],
      en: [
        'UI: Tactical HUD graphic restyling with sharp technical radii, deep high-contrast dark palette, and responsive hover glow lighting.',
      ],
    },
  },
  {
    versione: '4.122.1',
    voci: {
      it: [
        'Forma Animale: grafica delle regole di magia e concentrazione rifinita con card a tinta tematica uniforme.',
      ],
      en: [
        'Wild Shape: magic and concentration rules styling refined with unified thematic cards.',
      ],
    },
  },
  {
    versione: '4.122.0',
    voci: {
      it: [
        'Vitali: chip tematici e colorati per Resistenze e Visione con stile e pulsanti coerenti con il riquadro Condizioni.',
      ],
      en: [
        'Vitals: thematic colored chips for Resistances and Vision with styling and add buttons matching the Conditions box.',
      ],
    },
  },
  {
    versione: '4.121.2',
    voci: {
      it: [
        'Punti Ferita: posizionato il campo Danni/Cura subito dopo il pulsante Danno e prima di Cura per un flusso più naturale.',
      ],
      en: [
        'Hit Points: placed the Damage/Heal input right after the Damage button and before Heal for a more intuitive flow.',
      ],
    },
  },
  {
    versione: '4.121.1',
    voci: {
      it: [
        'Inventario: rimosso il manichino slot per ripristinare il design lineare e compatto della sezione.',
      ],
      en: [
        'Inventory: removed the slot mannequin to restore the clean and compact section layout.',
      ],
    },
  },
  {
    versione: '4.121.0',
    voci: {
      it: [
        'Albero delle Abilità & Progressione: mappa nodi 1-20 stile videogioco RPG per visualizzare privilegi, talenti e traguardi di classe.',
        'Manichino Equipaggiamento RPG: griglia slot classica (testa, anelli, armatura, armi) per equipaggiare o togliere al volo gli oggetti.',
        'Game Feel di combattimento: numeri fluttuanti di danno/cura sulla vita, barra ghost di ritardo del colpo e animazione d\'impatto per il 20 naturale.',
      ],
      en: [
        'Skill Tree & Progression: interactive 1-20 constellation map showing features, feats and class milestones.',
        'Paper Doll Equipment: classic RPG slot grid (head, rings, armor, weapons) for instant equipping and un-equipping.',
        'Combat Game Feel: floating damage/healing numbers on HP bar, ghost hit delay trail, and dynamic screen shake on natural 20.',
      ],
    },
  },
  {
    versione: '4.120.0',
    voci: {
      it: [
        'Pallino Combat Tracker: l\'icona delle spade resta pulita e spenta a riposo, verde a combattimento aperto e oro se minimizzato.',
        'Pallino Backup Online: stato verde stabile con backup attivo, passando all\'arancione unicamente durante la trasmissione online effettiva.',
      ],
      en: [
        'Combat Tracker dot: swords icon stays clean and off when inactive, green when open, and gold when minimized.',
        'Online Backup dot: steady green status when backup is active, turning orange only during actual online transmission.',
      ],
    },
  },
  {
    versione: '4.119.3',
    voci: {
      it: [
        'Pulsante "Supporta" nel menu: etichetta semplificata per un aspetto ancora più pulito e compatto.',
        'Combat Tracker e menu iniziale: bloccata l\'espansione accidentale dal basso quando il menu principale è aperto.',
      ],
      en: [
        'Support button in menu: simplified label for a cleaner, compact layout.',
        'Combat Tracker & main menu: prevented accidental opening from the bottom while the main menu is active.',
      ],
    },
  },
  {
    versione: '4.119.2',
    voci: {
      it: ['Allineamento test e verifiche CI sul nome fisso del file di backup.'],
      en: ['CI test alignment for the fixed backup filename.'],
    },
  },
  {
    versione: '4.119.1',
    voci: {
      it: ['Backup con nome fisso: ogni backup (manuale o automatico) si chiama ora "Backup Tavolo dei Dadi.json", così resta un\'unica copia offline sempre aggiornata.'],
      en: ['Fixed backup filename: every backup (manual or automatic) is now named "Backup Tavolo dei Dadi.json", keeping a single always up-to-date offline copy.'],
    },
  },
  {
    versione: '4.119.0',
    voci: {
      it: [
        'Cure Automatiche ai Tiri e Input Diretto PF: tirare qualsiasi incantesimo o effetto di guarigione (es. Parola di Guarigione, Cura Ferite) cura ora automaticamente i Punti Ferita del personaggio, ed è stato aggiunto un campo diretto per scrivere subito i danni subiti o le cure.',
        'CD visibile su tutti gli Incantesimi a Tiro Salvezza e Metamorfosi PHB: tutti gli incantesimi che richiedono un Tiro Salvezza (es. Intralciare, Ammaliare Persone, Cecità/Sordità) mostrano subito il badge CD in riga; in Metamorfosi gli oggetti magici fusi (es. Mantello della Protezione) non sommano più bonus.',
        'Rifiniture Interfaccia: finestra "Avvisi e novità" centrata e ripulita, regole di magia in Forma Selvatica disposte su 4 colonne in un\'unica riga, rimosso il pulsante Combat Tracker ridondante dalla sezione Combattimento e ottimizzati gli spazi nell\'anagrafica e nei Punti Ferita.',
      ],
      en: [
        'Automatic Healing Rolls & Direct HP Input: rolling any healing spell or effect (e.g. Healing Word, Cure Wounds) now automatically heals the character\'s Hit Points, and a direct input field lets you type damage or healing amounts directly.',
        'Save DC Badge on All Saving Throw Spells & PHB Polymorph Rules: all spells requiring a Saving Throw (e.g. Entangle, Charm Person, Blindness/Deafness) now display their Save DC badge right on the spell row; during Polymorph, merged magic items (e.g. Cloak of Protection) no longer grant bonuses.',
        'UI Refinements: centered and cleaned up "Alerts & News" modal, arranged Wild Shape spellcasting rules into 4 single-row cards, removed redundant inline Combat Tracker toggle in Combat, and refined spacing in the profile header and Hit Points box.',
      ],
    },
  },
  {
    versione: '4.118.17',
    voci: {
      it: [
        'Protezione Sync da Telefono: risolto il problema per cui aprire l\'app o premere "Riprendi" su un secondo dispositivo rimasto indietro faceva apparire la copia locale come appena modificata e sovrascriveva la scheda online più recente.',
      ],
      en: [
        'Phone Sync Protection: fixed the issue where opening the app or tapping "Resume" on an older secondary device marked the local copy as newly edited and overwrote the newer online sheet.',
      ],
    },
  },
  {
    versione: '4.118.16',
    voci: {
      it: [
        'Ripristino Trasformazione in Aquila Gigante e Sync Cloud: ripristinata per Vaelion la Forma Selvatica attiva in Aquila gigante (22/26 PF, ritratto ad acquerello e 16/64 PF preservati) e corretto il bug per cui la sincronizzazione Cloud o l\'importazione JSON rimuovevano le trasformazioni attive.',
      ],
      en: [
        'Giant Eagle Transformation Restore & Cloud Sync Fix: restored Vaelion\'s active Wild Shape into Giant Eagle (22/26 HP, watercolor portrait, and 16/64 preserved HP) and fixed the bug where Cloud Sync or JSON import stripped active transformations.',
      ],
    },
  },
  {
    versione: '4.118.15',
    voci: {
      it: [
        'Sfondi Caratteristiche: ripristinate le emoticon emoji a sfondo (⚔️ Forza, 🏹 Destrezza, 🛡️ Costituzione, 📚 Intelligenza, 🔮 Saggezza, 🎭 Carisma) per una resa più vivace e riconoscibile.',
      ],
      en: [
        'Ability Backgrounds: restored background emoji watermarks (⚔️ Strength, 🏹 Dexterity, 🛡️ Constitution, 📚 Intelligence, 🔮 Wisdom, 🎭 Charisma) for a more vivid and recognizable feel.',
      ],
    },
  },
  {
    versione: '4.118.14',
    voci: {
      it: [
        'Aggiornamenti e Deploy Automatico: allineati i test end-to-end con la nuova dicitura "Supporta il progetto ❤️", sbloccando la pipeline di CI e il rilascio continuo dell\'applicazione.',
      ],
      en: [
        'Updates and Automated Deployment: aligned end-to-end test suites with the new label "Support the project ❤️", unblocking CI pipelines and continuous app deployment.',
      ],
    },
  },
  {
    versione: '4.118.13',
    voci: {
      it: [
        'Backup Automatico Giornaliero: la prima volta che apri l\'app dopo la mezzanotte viene scaricato in automatico il file di backup completo del tuo roster ("Backup Tavolo dei Dadi (GG-MM).json"), proteggendo ogni giorno i tuoi personaggi senza interruzioni.',
      ],
      en: [
        'Daily Automatic Backup: the first time you open the app after midnight, a complete backup file of your roster ("Backup Tavolo dei Dadi (DD-MM).json") is automatically downloaded, protecting your characters daily without interruptions.',
      ],
    },
  },
  {
    versione: '4.118.12',
    voci: {
      it: [
        'Nome File di Backup più Compatto: rimosso l\'anno dalla data del file di backup ("Backup Tavolo dei Dadi (GG-MM).json"), evitando che il Finder lo tronchi con puntini di sospensione.',
      ],
      en: [
        'More Compact Backup Filename: removed the year from the backup date ("Backup Tavolo dei Dadi (DD-MM).json"), preventing file managers from truncating the name with ellipsis.',
      ],
    },
  },
  {
    versione: '4.118.11',
    voci: {
      it: [
        'Forma Selvatica: rimosso il contorno grigio dal riquadro della trasformazione animale, rendendo la testata del personaggio più pulita ed elegante.',
      ],
      en: [
        'Wild Shape: removed the grey border from the beast transformation card, creating a cleaner and more elegant header layout.',
      ],
    },
  },
  {
    versione: '4.118.10',
    voci: {
      it: [
        'Auto-apertura Combat Tracker: passando con il mouse sopra la barra/linguetta in basso quando il tracker è minimizzato, si auto-apre immediatamente, e si richiude cliccando all\'esterno.',
      ],
      en: [
        'Combat Tracker Hover Auto-open: passing the mouse cursor over the bottom bar when minimized automatically opens the tracker, and clicking outside closes it.',
      ],
    },
  },
  {
    versione: '4.118.9',
    voci: {
      it: [
        'Supporta il progetto: aggiornata la dicitura del pulsante nel menu di gestione e della modale in "Supporta il progetto ❤️".',
      ],
      en: [
        'Support the project: updated the button label in the management menu and modal to "Support the project ❤️".',
      ],
    },
  },
  {
    versione: '4.118.8',
    voci: {
      it: [
        'Combat Tracker Fluttuante con Minimizzazione al Click Esterno: il tracker aperto assume ora la forma identica alla barra in alto (bordi arrotondati su tutti e 4 i lati a 12px, contorno completo e ombra elevata), fluttuando sopra la scheda a 14px dal fondo. Cliccando in qualsiasi punto esterno della pagina, il tracker si minimizza dolcemente in automatico.',
      ],
      en: [
        'Floating Combat Tracker with Click-Outside Minimization: when open, the combat tracker matches the top bar\'s island shape (full 12px border radius on all 4 corners, complete border and elevation shadow), floating above the sheet 14px off the bottom. Clicking anywhere outside smoothly minimizes it automatically.',
      ],
    },
  },
  {
    versione: '4.118.7',
    voci: {
      it: [
        'Perfezionamento Riquadro Poteri e Test E2E: racchiuso il nome dei contatori in elemento dedicato e allineata la visualizzazione della soglia del Debito in assenza del modello Araldi, garantendo stabilità assoluta nei test di integrazione e nel deploy continuo.',
      ],
      en: [
        'Power Counter Box Refinement and E2E Alignment: isolated counter labels and aligned Debt threshold visibility when the Heralds model is inactive, ensuring full integration test pass and stable continuous deployment.',
      ],
    },
  },
  {
    versione: '4.118.6',
    voci: {
      it: [
        'Risoluzione Persistenza e Azzeramento Debito: risolto il problema per cui il contatore del Debito (Araldi del Segreto e Potere del Patrono) veniva erroneamente limitato con un tetto massimo di 0 ("/ 0") e azzerato a ogni salvataggio o modifica della scheda. Il Debito è ora privo di massimale (senza limite), non viene più sovrascritto da istanze duplicate, e per Vaelion il valore originale di 6 viene automaticamente ripristinato.',
      ],
      en: [
        'Fix Debt Reset and Counter Persistence: resolved an issue where the Debt counter (Heralds of the Secret and Patron Power) was incorrectly assigned a max of 0 ("/ 0") and clamped to 0 after sheet modifications. Debt is now properly uncapped, protected against duplicate power overrides, and Vaelion\'s previous Debt value of 6 is automatically restored.',
      ],
    },
  },
  {
    versione: '4.118.5',
    voci: {
      it: [
        'Bollino di Stato Combat Tracker Intuitivo: l\'icona delle spade incrociate (⚔️) mostra ora un bollino dinamico: verde se il combat tracker è aperto, oro se il combattimento è in corso ma ridotto a icona, e rosso se disattivo (non in combattimento).',
      ],
      en: [
        'Intuitive Combat Tracker Status Dot: the crossed swords icon (⚔️) now features a dynamic status dot: green when the combat tracker is open, gold when combat is in progress but minimized, and red when inactive (not in fight).',
      ],
    },
  },
  {
    versione: '4.118.4',
    voci: {
      it: [
        'Riferimento Chiaro per Attacco Multiplo: quando una bestia o creatura possiede "Attacco multiplo", la riga compare evidenziata come promemoria di riferimento con badge "📋 Riferimento" e indicatore "👇 Usa entrambi gli attacchi sotto", indicando che con 1 Azione si eseguono entrambi gli attacchi elencati.',
      ],
      en: [
        'Clear Reference for Multiattack: when a beast or creature has "Multiattack", its entry is highlighted as an action reference with a "📋 Reference" badge and "👇 Use both attacks below" guide, clarifying that 1 Action grants both attacks listed below.',
      ],
    },
  },
  {
    versione: '4.118.3',
    voci: {
      it: [
        'Minimizzazione Automatica Combat Tracker: toccando o cliccando in qualsiasi punto fuori dal Combat Tracker aperto, questo si richiude e minimizza dolcemente in automatico senza intralciare la lettura della scheda.',
        'Animazioni Fluide Finestre a Scomparsa e Modali: Combat Tracker, menu personaggi, hub mobile e tutte le finestre di dialogo ora si aprono con animazioni scorrevoli ed ergonomiche con curve cubic-bezier hardware-accelerated.',
      ],
      en: [
        'Automatic Combat Tracker Minimization: clicking or tapping anywhere outside the open Combat Tracker automatically and smoothly minimizes it back to the bottom dock.',
        'Fluid Opening Animations for Panels & Modals: Combat Tracker, characters menu, mobile hub and all modal dialogs now open with smooth, hardware-accelerated cubic-bezier transitions.',
      ],
    },
  },
  {
    versione: '4.118.2',
    voci: {
      it: [
        'Nome File di Backup Roster Chiaro: il file scaricato dal backup completo si chiama ora "Backup Tavolo dei Dadi (AAAA-MM-GG).json", immediatamente riconoscibile ed esplicito in qualsiasi cartella.',
      ],
      en: [
        'Clear Roster Backup Filename: the exported full backup file is now named "Backup Tavolo dei Dadi (YYYY-MM-DD).json", immediately clear and readable in any folder.',
      ],
    },
  },
  {
    versione: '4.118.1',
    voci: {
      it: [
        'Bordi Uniformati: le sezioni aperte (banner Forma Selvatica e Metamorfosi, Combat Tracker fisso, popup trasformazioni e barra tiro) hanno ora bordi, raggio (12px), sfocatura e ombre perfettamente allineati alla barra di navigazione superiore.',
      ],
      en: [
        'Unified Borders: open sections (active Wild Shape / Polymorph banner, fixed Combat Tracker, transformations popup and roll bar) now feature borders, radius (12px), blur and shadows perfectly matching the top navigation bar.',
      ],
    },
  },
  {
    versione: '4.118.0',
    voci: {
      it: [
        'Ira Barbarica e Schivata collegate: vantaggio automatico su prove di Forza, Atletica e TS Forza in Ira, e vantaggio su TS Destrezza con l\'azione di Schivata.',
        'Condizioni Attive in Attacco e TS: vantaggio con Invisibile, svantaggio con Avvelenato, Spaventato, Prono, Accecato, Trattenuto, e svantaggio su TS Destrezza da Trattenuto.',
        'Oggetti Magici Equipaggiati: riconoscimento automatico di Stivali/Mantello Elfico (Furtività), Occhi dell\'Aquila (Percezione) e note oggetto.',
        'Guida Abilità e Concentrazione: modali aggiornate con banner di svantaggio, elisione 5e, e tiro TS concentrazione corretto con sfinimento e Incantatore da Guerra.',
      ],
      en: [
        'Barbarian Rage & Dodge wired: automatic advantage on Strength checks, Athletics and Strength saves during Rage, and advantage on Dex saves with Dodge.',
        'Active Conditions on Attacks & Saves: advantage when Invisible, disadvantage when Poisoned, Frightened, Prone, Blinded, Restrained, and Dex save disadvantage from Restrained.',
        'Equipped Magic Items: automatic detection of Boots/Cloak of Elvenkind (Stealth), Eyes of the Eagle (Perception) and item notes.',
        'Skill Guide & Concentration: modals updated with disadvantage banner, 5e cancellation, and concentration save accounting for exhaustion and War Caster.',
      ],
    },
  },
  {
    versione: '4.117.0',
    voci: {
      it: [
        'Percezione, Indagare e Intuizione Passivi: calcolo completo da regole 5e (bonus +5 con Vantaggio, -5 con Svantaggio, +5 Talento Osservatore) visibili nel riquadro Sensi.',
        'Svantaggi Automatici Furtività e Condizioni: badge "▼ Svant." automatico per armature pesanti/medie rumorose o condizioni Avvelenato/Spaventato, con elisione automatica quando coesistono vantaggio e svantaggio.',
        'Attacchi Bestiali con Vantaggio Rapido: pulsanti "▲ Tattiche di Branco" e "▲ Fiuto del Sangue" sugli attacchi delle bestie trasformate per lanciare subito il tiro con vantaggio.',
        'Iniziativa Automatica e Tiri Salvezza Cliccabili: rilevamento vantaggio all\'Iniziativa nel riquadro parametri vitali e click diretto sul badge dei Tiri Salvezza per tirare subito con vantaggio.',
      ],
      en: [
        'Passive Perception, Investigation & Insight: full 5e rules calculation (+5 bonus with Advantage, -5 with Disadvantage, +5 Observant feat) visible in Senses box.',
        'Automatic Disadvantage on Stealth & Conditions: automatic "▼ Svant." badge for noisy armor or Poisoned/Frightened conditions, with proper 5e cancellation when both advantage and disadvantage are present.',
        'Fast Advantage for Beast Attacks: "▲ Pack Tactics" and "▲ Blood Frenzy" quick buttons on transformed beast attacks to attack with advantage in one tap.',
        'Automatic Initiative & Interactive Save Badges: initiative advantage detection in vital boxes and direct click on Saving Throw advantage badges to roll immediately with advantage.',
      ],
    },
  },
  {
    versione: '4.116.0',
    voci: {
      it: [
        'Vantaggio Automatico Abilità e Forme: rilevamento automatico del vantaggio alle prove di abilità e tiri salvezza concesso da tratti di Forma Selvatica/Metamorfosi (es. Vista acuta, Udito/Olfatto acuto, Mimetismo), debito Araldi, poteri o privilegi di classe.',
        'Tiro con Vantaggio Immediato: badge "▲ Vant." contestuale nell\'elenco abilità con tooltip della fonte, forzatura automatica del tiro a 2d20 prendendo il più alto, ed evidenziazione guidata nella finestra dettagli abilità.',
      ],
      en: [
        'Automatic Advantage for Skills & Forms: automatic detection of advantage on skill checks and saving throws from Wild Shape/Polymorph traits (e.g. Keen Sight, Keen Hearing/Smell, Mimicry), Araldi debt, active powers, or class features.',
        'Instant Advantage Roll: contextual "▲ Vant." badge in skill list with source tooltip, automatic 2d20 keep highest roll enforcement, and guided highlight in skill details modal.',
      ],
    },
  },
  {
    versione: '4.115.3',
    voci: {
      it: [
        'Incantesimi: rimossa l\'etichetta della scuola di magia dalle righe della lista per una visualizzazione più pulita (la scuola resta consultabile aprendo i dettagli dell\'incantesimo).',
      ],
      en: [
        'Spells: removed magic school tag from list rows for a cleaner view (school remains available when opening spell details).',
      ],
    },
  },
  {
    versione: '4.115.2',
    voci: {
      it: [
        'Forma Selvatica: rimosso il pulsante "Cambia Immagine" dal banner superiore.',
        'Regole dal Manuale: la scheda delle regole ufficiali nel catalogo trasformazioni è ora sempre in vista di default, senza bisogno di premere pulsanti.',
      ],
      en: [
        'Wild Shape: removed "Change Art" button from top banner.',
        'Manual Rules: the official rules card in the transformation catalog is now always in view by default, no click required.',
      ],
    },
  },
  {
    versione: '4.115.1',
    voci: {
      it: [
        'Deploy Automatico Immediato: abilitata la pubblicazione diretta su GitHub Pages a ogni rilascio e stabilizzato il test CI del rate limiter.',
      ],
      en: [
        'Immediate Auto-Deploy: enabled direct GitHub Pages deploy on every release and stabilized CI rate limiter test.',
      ],
    },
  },
  {
    versione: '4.115.0',
    voci: {
      it: [
        'Temi di Classe Bilanciati: introdotto un misto armonico tra il colore della classe e l\'oro neutrale classico D&D per bottoni e accenti (65% oro / 35% classe).',
        'Pannelli e Bordi Puliti: rimossa la tinta colorata invasiva dai pannelli per preservare la leggibilità naturale di carta e ardesia, con bordi e auree più discreti ed eleganti.',
      ],
      en: [
        'Balanced Class Themes: introduced a harmonious blend of class color and classic D&D neutral gold for buttons and accents (65% gold / 35% class).',
        'Clean Panels & Borders: removed invasive tinting from panels to preserve parchment and slate readability, with subtle borders and ambient auras.',
      ],
    },
  },
  {
    versione: '4.114.1',
    voci: {
      it: [
        'Ritratto Forma: rimosso il badge "Arte" sovrapposto in alto a sinistra sul ritratto della forma animale.',
        'Banner Forma: rimossi gli attacchi e tiri di danno duplicati dal banner in alto, ora gestiti esclusivamente nella sezione Combattimento / Azioni.',
      ],
      en: [
        'Form Portrait: removed overlapping "Art" badge on top left of beast portrait.',
        'Form Banner: removed duplicate attack cards and damage rolls from top banner, now exclusively managed in Combat / Actions below.',
      ],
    },
  },
  {
    versione: '4.114.0',
    voci: {
      it: [
        'Regole Magia e Forma Selvatica: riscritta la sezione incantesimi con spiegazioni ufficiali esaustive tratte dal Manuale del Giocatore 5e (lancio, concentrazione, azioni attive e Incantesimi Bestiali al 18° liv.).',
        'Pannello Regole Ufficiali nel Catalogo: pulsante apribile con le regole complete di Forma Selvatica e Metamorfosi (durata, GS, equipaggiamento, PF).',
      ],
      en: [
        'Magic & Wild Shape Rules: rewrote spellcasting notice with exhaustive official rules from PHB 5e (casting, concentration, active magic actions, and Beast Spells at 18th level).',
        'Official Rules Panel in Catalog: toggleable panel with complete Wild Shape and Polymorph rules (duration, CR, equipment, HP).',
      ],
    },
  },
  {
    versione: '4.113.4',
    voci: {
      it: [
        'Indicatore versione: resa di poco più visibile e leggibile la scritta di versione in basso a destra, con verifica aggiornamenti al tocco.',
      ],
      en: [
        'Version watermark: made bottom-right version text slightly more visible and readable, with update check on click.',
      ],
    },
  },
  {
    versione: '4.113.3',
    voci: {
      it: [
        'Contatori e Risorse: allineamento e sincronizzazione completa tra Combattimento, Riposi e Risorse di classe (Ira, Ispirazione Bardica, Punizione Divina).',
        'Riposo Breve: estesa la ricarica degli slot di Magia del Patto anche a personaggi multiclasse Warlock.',
      ],
      en: [
        'Counters and Resources: complete sync and alignment between Combat, Rests and Class resources (Rage, Bardic Inspiration, Divine Smite).',
        'Short Rest: extended Pact Magic slot recovery to multiclass Warlock characters.',
      ],
    },
  },
  {
    versione: '4.113.2',
    voci: {
      it: [
        'Barra superiore: ripristinate le emoticon classiche sui pulsanti di navigazione e gestione scheda.',
        'Forma Selvatica: rimosse le statistiche dal banner superiore in favore della colonna caratteristiche aggiornata.',
      ],
      en: [
        'Top bar: restored classic emojis on navigation and sheet management buttons.',
        'Wild Shape: removed ability stats from top banner in favor of the updated characteristics column.',
      ],
    },
  },
  {
    versione: '4.113.1',
    voci: {
      it: [
        'Forma Selvatica: rimossa la barra PF duplicata dal banner superiore, ora gestita unicamente nel riquadro Punti Ferita.',
        'Banner Trasformazione: visualizzazione dedicata a bonus caratteristiche, sensi, tratti speciali e azioni/attacchi della bestia.',
      ],
      en: [
        'Wild Shape: removed duplicate HP bar from the top banner, now managed exclusively in the Hit Points box.',
        'Transformation Banner: dedicated display for ability bonuses, senses, traits, and beast actions/attacks.',
      ],
    },
  },
  {
    versione: '4.113.0',
    voci: {
      it: [
        'Forma Selvatica: statistiche integrate direttamente nelle sezioni native della scheda (PF, Caratteristiche, Combattimento).',
        'Punti Ferita: gestione PF forma separata dai PF base del PG con auto-ritrasformazione al raggiungimento di 0 PF e riporto danni in eccesso.',
        'Combattimento: azioni adattate alla forma animale (attacchi e attacco di opportunità della bestia, incantesimi disabilitati).',
      ],
      en: [
        'Wild Shape: statistics integrated directly into the sheet native sections (HP, Ability Scores, Combat).',
        'Hit Points: form HP tracked distinctly from PC base HP with auto-revert upon reaching 0 HP and carryover damage.',
        'Combat: actions adapted to animal form (beast attacks and opportunity attacks, spells disabled).',
      ],
    },
  },
  {
    versione: '4.112.6',
    voci: {
      it: [
        'Incantesimi: testi integrali e completi al 100% dal manuale ufficiale D&D nelle nuvolette di dettaglio.',
        'Nuvolette: rimossa la troncatura a 2 frasi per gli incantesimi e finestra di lettura allargata.',
      ],
      en: [
        'Spells: 100% unabridged official D&D manual rules texts in the info tooltips.',
        'Tooltips: removed 2-sentence truncation on spells and widened modal view.',
      ],
    },
  },
  {
    versione: '4.112.5',
    voci: {
      it: [
        'Forma Selvatica: rimosso il pulsante "?" dalle Risorse di Classe.',
        'Catalogo Evocazioni: i nomi delle creature non sono più tagliati da puntini di sospensione.',
      ],
      en: [
        'Wild Shape: removed the "?" button from Class Resources.',
        'Summons Catalog: creature names are no longer truncated with ellipsis.',
      ],
    },
  },
  {
    versione: '4.112.4',
    voci: {
      it: [
        'Forma Selvatica: azioni su due colonne con azioni generiche a piena larghezza.',
        'Badge Tiro Salvezza (CD) spostato sulla riga delle azioni di attacco e rimosso badge bestia superfluo.',
        'Allineamento pulito per le reazioni in tabella combattimento, correzione a capo anagrafica e pulizia Araldi.',
      ],
      en: [
        'Wild Shape: actions arranged in 2 columns with generic actions full-width.',
        'Saving throw (DC) badge moved to attack action buttons row and removed redundant beast badge.',
        'Clean alignment for reactions in combat table, fixed mid-word wrapping in profile, cleaned Heralds buttons.',
      ],
    },
  },
  {
    versione: '4.112.3',
    voci: {
      it: ['Barra in alto e combat tracker con i colori del personaggio, non più il tema generico.', 'Combat tracker ridotto largo come la barra; tolto il tasto ▲.', 'Tiro con vantaggio: dadi tra parentesi tonde e senza il punto iniziale.', 'Menu iniziale: "Ripristina" ed "Esporta".'],
      en: ['Top bar and combat tracker use the character colors instead of the generic theme.', 'Minimized combat tracker as wide as the bar; the ▲ button is gone.', 'Advantage rolls: dice in round brackets, no leading dot.', 'Start menu: "Restore" and "Export".'],
    },
  },
  {
    versione: '4.112.2',
    voci: {
      it: ['"I miei personaggi" è l\'ultima voce del menu a tendina del personaggio; tolto il pulsante dal menu iniziale.'],
      en: ['"My characters" is now the last entry of the character dropdown; the button is gone from the start menu.'],
    },
  },
  {
    versione: '4.112.1',
    voci: {
      it: [
        'Sblocco overlay cloud con pulsante di chiusura rapida e timeout di sicurezza automatico.',
        'Risolti i controlli CI/CD per sbloccare il rilascio automatico su GitHub Pages.',
      ],
      en: [
        'Unblocked cloud loading overlay with quick close button and automatic safety timeout.',
        'Fixed CI/CD checks to restore automated GitHub Pages deployment.',
      ],
    },
  },
  {
    versione: '4.112.0',
    voci: {
      it: [
        'Scala tipografica unificata (sezioni a 16px, sottocategorie a 12px maiuscoletto, nomi a 13px grassetto) e icone uniformi a 22px in tutta la scheda.',
        'Apertura e chiusura del Combat Tracker e delle barre a scomparsa istantanee senza delay.',
      ],
      en: [
        'Unified typography scale (sections 16px, subcategories 12px uppercase, item names 13px bold) and 22px uniform icons across all sheet sections.',
        'Instantaneous Combat Tracker and drawer slide-in with zero delay.',
      ],
    },
  },
  {
    versione: '4.111.2',
    voci: {
      it: ['Scritta della versione in basso a destra ora copiabile con un clic/tocco, e ripristinato il deploy automatico su GitHub Pages.'],
      en: ['Version text in the bottom right corner is now clickable/copyable with feedback, and GitHub Pages auto-deploy restored.'],
    },
  },
  {
    versione: '4.111.1',
    voci: {
      it: ['La sezione Equipaggiamento della scheda è ora rinominata in Inventario.'],
      en: ['The Equipment section of the sheet is now renamed to Inventory.'],
    },
  },
  {
    versione: '4.111.0',
    voci: {
      it: ['Manuali e fonti ora apribili a tendina direttamente nel menu iniziale con attivazione/spegnimento rapido, e rimossa la cronologia versioni dalla home.'],
      en: ['Collapsible sourcebooks accordion directly in the home menu with instant toggles, and removed version history from home.'],
    },
  },
  {
    versione: '4.110.5',
    voci: {
      it: ['Watermark versione invisibile a tono con lo sfondo senza bordi, e pannello Araldi integrato nel tema della classe con pallini e rombi arancioni luminosi.'],
      en: ['Frameless stealth version watermark blending seamlessly into backgrounds, plus Heralds panel aligned with class theme and glowing orange pips.'],
    },
  },
  {
    versione: '4.110.4',
    voci: {
      it: ['Righe incantesimi pulite e sobrie: eliminato il bordo arancione invasivo per i poteri del Patrono, risalta ora solo l\'Occhio Runico luminoso e brillante.'],
      en: ['Clean and sleek spell rows: removed invasive orange borders for Patron spells, highlighting only the glowing, vibrant Runic Eye icon.'],
    },
  },
  {
    versione: '4.110.3',
    voci: {
      it: ['Icone differenziate per Trucchetti e Incantesimi di livello, con colorazione ed effetti dedicati in base all\'elemento (fuoco, gelo, fulmine, necrotico, radioso, ecc.).'],
      en: ['Differentiated icons for Cantrips and Leveled Spells, with distinct dynamic colors based on damage type (fire, cold, lightning, necrotic, radiant, etc.).'],
    },
  },
  {
    versione: '4.110.2',
    voci: {
      it: ['Apertura ultra-rapida di Combat Tracker, menu e barre: azzerato ogni delay per una transizione istantanea e fluida.'],
      en: ['Ultra-fast opening for Combat Tracker, menus, and bars: zero delay for instant, silky-smooth transitions.'],
    },
  },
  {
    versione: '4.110.1',
    voci: {
      it: ['Dimensioni icone perfettamente uniformi (22px) in tutte le sezioni: cure con il Cuore, poteri del Patrono con l\'Occhio runico e magie per elemento.'],
      en: ['Uniform icon badge sizing (22px) across all sections: heals with Heart, Patron powers with the Runic Eye, and spells by element.'],
    },
  },
  {
    versione: '4.110.0',
    voci: {
      it: ['Addio emoji generiche: tutte le icone di popup, menu, combattimento e scheda sono ora eleganti icone fantasy vettoriali a tema.'],
      en: ['No more generic emojis: all popup, menu, combat, and sheet icons are now sleek themed vector fantasy icons.'],
    },
  },
  {
    versione: '4.109.4',
    voci: {
      it: ['Combat tracker: si auto-apre in automatico da sotto con il bordo luminoso quando lo clicchi, sia dalla barra in alto che dalla sezione Combattimento.'],
      en: ['Combat tracker: automatically slides open from the bottom with radiant glow when clicked, from top bar or Combat section.'],
    },
  },
  {
    versione: '4.109.3',
    voci: {
      it: ['Badge di versione: contrasto e leggibilità ottimizzati per gli standard WCAG su ogni sfondo.'],
      en: ['Version badge: optimized contrast and readability matching WCAG standards on any background.'],
    },
  },
  {
    versione: '4.109.2',
    voci: {
      it: ['Indicatore della versione corrente visibile in modo discreto in basso a destra per verificare l\'allineamento con un colpo d\'occhio.'],
      en: ['Discreet current version badge visible at the bottom right corner to quickly check client alignment.'],
    },
  },
  {
    versione: '4.109.1',
    voci: {
      it: ['Icone fantasy (formula ibrida): armi, attacchi, incantesimi e inventario con icone vettoriali Game-Icons ad alta definizione; poteri del patrono, debiti e araldi con glifi runici e bagliore arcano.'],
      en: ['Fantasy icons (hybrid system): weapons, attacks, spells and inventory with crisp Game-Icons vector badges; patron powers, debts and araldi with runic arcane glyphs and neon glow.'],
    },
  },
  {
    versione: '4.108.3',
    voci: {
      it: ['Combat tracker: ▲ per ridurlo quando è aperto, ▼ sulla pillola quando è ridotto.'],
      en: ['Combat tracker: ▲ to minimize it when open, ▼ on the pill when minimized.'],
    },
  },
  {
    versione: '4.108.2',
    voci: {
      it: ['Barra a scomparsa: ora scorre davvero, e le icone non si vedono mai mentre si apre o si chiude.'],
      en: ['Auto-hiding bar: it now really slides, and the icons are never visible while it opens or closes.'],
    },
  },
  {
    versione: '4.108.1',
    voci: {
      it: ['Barra in alto e combat tracker sul fondo della scheda del personaggio; la barra a scomparsa non mostra più pezzi di icone mentre si chiude.', 'Combat tracker ridotto più corto, accanto alla scheda e non sopra.'],
      en: ['Top bar and combat tracker use the character sheet background; the auto-hiding bar no longer shows bits of icons while closing.', 'Shorter minimized combat tracker, beside the sheet instead of over it.'],
    },
  },
  {
    versione: '4.108.0',
    voci: {
      it: ['Barra in alto a scomparsa sul computer: avvicina il cursore alla cima dello schermo per farla scendere.', 'Sfondi con più movimento e una luce morbida che scorre.', 'Tasti della barra tutti dello stesso stile; sincronizzazione e combattimento indicati da un pallino.'],
      en: ['Auto-hiding top bar on computers: move the cursor to the top of the screen to bring it down.', 'Backgrounds with more movement and a soft drifting light.', 'Top bar buttons share one style; sync and combat are shown by a small dot.'],
    },
  },
  {
    versione: '4.107.4',
    voci: {
      it: ['Import con Gemini: il Worker usa subito il modello giusto (le schede si leggono in circa 20 secondi).'],
      en: ['Gemini import: the Worker picks the right model straight away (a sheet is read in about 20 seconds).'],
    },
  },
  {
    versione: '4.107.3',
    voci: {
      it: ['Menu iniziale: tutti i tasti con lo stesso bordo del tema; etichette più corte (Backup, Avvisi, Manuali e fonti con il solo numero).'],
      en: ['Start menu: every button has the same theme border; shorter labels (Backup, Notices, Sourcebooks with just the number).'],
    },
  },
  {
    versione: '4.107.2',
    voci: {
      it: ['Menu iniziale, barra in alto e combat tracker con lo stesso grigio e lo stesso bordo del tema generico.', 'Il menu iniziale sta tutto nello schermo, senza barra per scorrere.'],
      en: ['Start menu, top bar and combat tracker share the same gray and border of the generic theme.', 'The start menu fits the screen, with no scrollbar.'],
    },
  },
  {
    versione: '4.107.1',
    voci: {
      it: ['Import schede con Google Gemini (gratis): serve solo una chiave gratuita nel Worker. Legge immagini e PDF a più pagine meglio dei modelli gratuiti di prima.'],
      en: ['Sheet import with Google Gemini (free): only needs a free key in the Worker. It reads images and multi-page PDFs better than the free models used before.'],
    },
  },
  {
    versione: '4.107.0',
    voci: {
      it: [
        'Import da PDF e immagini più affidabile: le competenze si ricavano dai totali della scheda, non dalle stelle; la Maestria non si perde più; "Fighter 1 / Ranger 6 / Rogue 3" si legge da solo. A fine import un avviso dice cosa è stato corretto.',
        'Combat tracker: minimizza e chiudi hanno la stessa forma tonda della pillola.',
      ],
      en: [
        'More reliable PDF and image import: proficiencies come from the sheet totals, not the stars; Expertise is no longer lost; "Fighter 1 / Ranger 6 / Rogue 3" is read on its own. A notice lists what was fixed.',
        'Combat tracker: minimise and close share the pill\'s round shape.',
      ],
    },
  },
  {
    versione: '4.106.1',
    voci: {
      it: ['Lo sfondo ha un leggero movimento lento (si ferma con "riduci movimento"). Classe Armatura: Copertura larga come il menu sotto e riga base/scudo più spaziata.'],
      en: ['The background has a slow, gentle motion (it stops with "reduce motion"). Armor Class: Cover as wide as the menu below and a roomier base/shield row.'],
    },
  },
  {
    versione: '4.106.0',
    voci: {
      it: [
        'Manuale Araldi del Segreto: si attiva solo con una password (Manuali e fonti). Senza manuale il riquadro Poteri non c\'è.',
        'Aprendo un personaggio Competenze e Risorse di classe sono aperte; Poteri parte chiusa e poi ricorda la scelta.',
        'Classe Armatura: Copertura sopra, poi il tipo di armatura, poi la base; tolta la CA a mano dal menu.',
        'Combat tracker: iniziativa e nome del personaggio nel colore della sua classe. La CA degli oggetti si scrive sempre "CA +valore".',
      ],
      en: [
        'Heralds of the Secret sourcebook: it turns on only with a password (Sourcebooks). Without it there is no Powers box.',
        'Opening a character, Training and Class resources are open; Powers starts closed and then remembers your choice.',
        'Armor Class: Cover on top, then armor type, then base; manual AC removed from the menu.',
        'Combat tracker: initiative and the character name in the class colour. Item AC is always written "AC +value".',
      ],
    },
  },
  {
    versione: '4.105.7',
    voci: {
      it: ['Creazione personaggio: "Artefice" non compare più due volte, e solo col manuale Tasha attivo.'],
      en: ['Character creation: "Artificer" no longer shows twice, and only with the Tasha book on.'],
    },
  },
  {
    versione: '4.105.6',
    voci: {
      it: ['Classe Armatura: il numero è centrato e il menu Copertura è più stretto e centrato.'],
      en: ['Armor Class: the number is centered and the Cover menu is narrower and centered.'],
    },
  },
  {
    versione: '4.105.5',
    voci: {
      it: [
        'Combat tracker ridotto: ✕ per chiudere il combattimento (chiede conferma) e sempre sul tema base.',
        'Attacchi: niente più ✕, spariscono da soli quando disequipaggi l\'arma o cambi gli incantesimi.',
        'Oggetti magici con sfondo blu nell\'inventario e negli slot di sintonia.',
        'Barra in alto grigio scuro nel tema scuro; anagrafica leggibile per intero a ogni larghezza; tolto il titolo doppio "I miei personaggi".',
      ],
      en: [
        'Minimised combat tracker: ✕ to end the fight (asks for confirmation) and always on the base theme.',
        'Attacks: no more ✕, they disappear by themselves when you unequip the weapon or change your spells.',
        'Magic items with a blue background in the inventory and in the attunement slots.',
        'Dark-grey top bar in the dark theme; profile fields readable in full at every width; duplicate "My characters" heading removed.',
      ],
    },
  },
  {
    versione: '4.105.4',
    voci: {
      it: ['La barra in alto usa il tema base dell\'app. Il modificatore e il punteggio di ogni caratteristica hanno il colore del suo bordo.'],
      en: ['The top bar uses the app\'s base theme. Each ability\'s modifier and score use its border colour.'],
    },
  },
  {
    versione: '4.105.3',
    voci: {
      it: ['Combat tracker sul tema base dell\'app: i colori della classe restano solo sulla scheda del tuo personaggio e sulla pillola nel suo turno.'],
      en: ['Combat tracker on the app\'s base theme: class colours only stay on your character\'s card and on the pill during its turn.'],
    },
  },
  {
    versione: '4.105.2',
    voci: {
      it: ['Menu iniziale: ogni personaggio della lista ha il colore della sua classe.'],
      en: ['Start menu: every character in the list has its class colour.'],
    },
  },
  {
    versione: '4.105.1',
    voci: {
      it: ['Menu iniziale: la card "Ultimo usato" ha i colori della classe del personaggio, il resto del menu resta sul tema base.'],
      en: ['Start menu: the "Last used" card uses the character\'s class colours, the rest of the menu stays on the base theme.'],
    },
  },
  {
    versione: '4.105.0',
    voci: {
      it: ['Il menu iniziale ha il tema base dell\'app, non i colori del personaggio. Bordi delle caratteristiche più marcati e i TS (es. "Costituzione · CD 17") nel colore della loro caratteristica, anche nelle creature e nella concentrazione.'],
      en: ['The start menu uses the app\'s base theme, not the character colours. Stronger ability borders and saves (e.g. "Constitution · DC 17") in their ability colour, in creatures and concentration too.'],
    },
  },
  {
    versione: '4.104.0',
    voci: {
      it: ['Caratteri uniformati in tutta l\'app: solo Cinzel per titoli ed etichette e Georgia per il testo, con poche dimensioni fisse. Menu iniziale con tutti i pulsanti uguali.'],
      en: ['Fonts unified across the app: only Cinzel for titles and labels and Georgia for text, with a few fixed sizes. Start menu with matching buttons.'],
    },
  },
  {
    versione: '4.103.1',
    voci: {
      it: ['Ogni caratteristica ha il suo colore sul bordo (Forza rosso, Destrezza verde, Costituzione ocra, Intelligenza blu, Saggezza viola, Carisma rosato). Tolta la matita della velocità: la calcola l\'app. Anagrafica in colonne allineate (Razza sopra Classe, Allineamento sopra i PE). Il modificatore delle caratteristiche non ha più il "+" e non tira: i TS dalla riga Tiro salvezza.'],
      en: ['Each ability has its own border colour (Strength red, Dexterity green, Constitution ochre, Intelligence blue, Wisdom purple, Charisma rose). The speed pencil is gone: the app calculates it. Profile fields in aligned columns (Species above Class, Alignment above XP). Ability modifiers lose the "+" and no longer roll: saves from the Saving throw row.'],
    },
  },
  {
    versione: '4.103.0',
    voci: {
      it: [
        'Il Debito degli Araldi non sparisce più dai Poteri: se mancava, torna da solo con l\'ultimo valore.',
        'Equipaggiamento: la CA tra parentesi accanto ad armature, scudi e oggetti magici; nuovo Scudo in Legnoferro nel catalogo.',
        'Profilo: riquadri di sinistra allineati a quelli centrali, Taglia allineata a Sottoclasse, PE a filo destro, luce al passaggio del cursore anche su PF, CA e caselle. Tolti "Recupera i Poteri dalla cronologia" e il "+ 0" della CA.',
        'Creature: Forma Selvatica e Metamorfosi solo per le bestie ammesse al tuo livello; Myrdhal e le altre evocazioni si possono solo evocare. Il tasto si chiama "Evoca".',
      ],
      en: [
        'The Heralds\' Debt no longer disappears from Powers: if it was missing, it comes back by itself with its last value.',
        'Equipment: AC in brackets next to armour, shields and magic items; new Ironwood Shield in the catalogue.',
        'Profile: left boxes aligned with the central ones, Size aligned with Subclass, XP flush right, hover glow on HP, AC and boxes too. "Restore powers from history" and the AC "+ 0" removed.',
        'Creatures: Wild Shape and Polymorph only for beasts allowed at your level; Myrdhal and the other summons can only be summoned. The button is now "Summon".',
      ],
    },
  },
  {
    versione: '4.102.2',
    voci: {
      it: ['Il valore della velocità è direttamente cliccabile per aprire il calcolatore di movimento e salti, con interfaccia più pulita.', 'Semplificata la dicitura dell\'Archivio delle schede.'],
      en: ['Speed value is directly clickable to open movement and jumping calculator, with a cleaner interface.', 'Simplified Archive naming across the app.'],
    },
  },
  {
    versione: '4.102.1',
    voci: {
      it: ['Menu: la versione è accanto alla "i" finale di Tavolo dei Dadi, allineata in basso con le lettere.'],
      en: ['Menu: the version sits right after the final "i" of Tavolo dei Dadi, aligned with the bottom of the letters.'],
    },
  },
  {
    versione: '4.102.0',
    voci: {
      it: [
        'Combat tracker: il danno ad area si applica a più bersagli insieme, nemici, te e i tuoi alleati, contando resistenze, immunità, vulnerabilità e TS superato.',
        'Il tasto per ridurre il combat tracker è un "−".',
      ],
      en: [
        'Combat tracker: area damage hits several targets at once, enemies, you and your allies, counting resistances, immunities, vulnerabilities and passed saves.',
        'The button that minimizes the combat tracker is a "−".',
      ],
    },
  },
  {
    versione: '4.101.1',
    voci: {
      it: ['Combat tracker ridotto: si legge "Turno di Vaelion" invece di "Di turno: Vaelion".'],
      en: ['Minimized combat tracker: it now reads "Vaelion\'s turn".'],
    },
  },
  {
    versione: '4.101.0',
    voci: {
      it: [
        'Le nuvolette delle descrizioni non partono più a metà frase (es. Chiaroveggenza): corretti tutti i testi del progetto.',
        'Talenti di Xanathar con la descrizione completa. Negli Avvisi la versione è accanto alla X.',
      ],
      en: [
        'Description bubbles no longer start mid-sentence (e.g. Clairvoyance): all the project texts are fixed.',
        'Xanathar feats have their full description. In Notices the version sits next to the X.',
      ],
    },
  },
  {
    versione: '4.100.0',
    voci: {
      it: ['Combat tracker ridotto: l\'iniziativa di chi è di turno è in bella vista accanto al nome.'],
      en: ['Minimized combat tracker: the initiative of whoever\'s turn it is is shown prominently next to the name.'],
    },
  },
  {
    versione: '4.99.0',
    voci: {
      it: ['Vaelion: tolto il +3 m di velocità della Maschera del Patrono; la velocità è 10,5 m (Elfo dei Boschi).'],
      en: ['Vaelion: removed the Patron\'s Mask +3 m speed; speed is 35 ft (Wood Elf).'],
    },
  },
  {
    versione: '4.98.0',
    voci: {
      it: ['Equipaggiamento: le icone di ogni oggetto si aprono e chiudono dai "⋯", e c\'è il tasto ✎ per rinominare l\'oggetto.'],
      en: ['Equipment: each item\'s icons open and close from "⋯", and there is a ✎ button to rename the item.'],
    },
  },
  {
    versione: '4.97.0',
    voci: {
      it: [
        'Vaelion: velocità base di nuovo 10,5 m (Elfo dei Boschi); con la Maschera del Patrono il totale è 13,5 m.',
        'Menu iniziale: titoletti nello stile della barra, versione allineata al titolo, tolta la scelta delle cornici (seguono la classe).',
      ],
      en: [
        'Vaelion: base speed back to 35 ft (Wood Elf); with the Patron\'s Mask the total is 13.5 m.',
        'Start menu: section labels styled like the toolbar, version aligned with the title, frame choice removed (frames follow the class).',
      ],
    },
  },
  {
    versione: '4.96.0',
    voci: {
      it: [
        'A 0 PF il personaggio diventa Privo di sensi e perde la concentrazione da solo; recuperando PF torna in piedi e i TS contro morte si azzerano.',
        'Concentrazione: nella 5.5 la CD arriva al massimo a 30. Sfinimento 6 indica la morte anche con le regole 2024.',
      ],
      en: [
        'At 0 HP the character becomes Unconscious and loses concentration automatically; regaining HP brings them back up and resets death saves.',
        'Concentration: in 5.5 the DC is capped at 30. Exhaustion 6 now shows death with the 2024 rules too.',
      ],
    },
  },
  {
    versione: '4.95.4',
    voci: {
      it: ['Corretto l\'errore "startsWith is not a function" che impediva di aprire le schede con incantesimi salvati da versioni vecchie.'],
      en: ['Fixed the "startsWith is not a function" error that prevented opening sheets with spells saved by older versions.'],
    },
  },
  {
    versione: '4.95.3',
    voci: {
      it: ['Versione dell\'app rimossa dall\'intestazione superiore e mostrata esclusivamente nel menu iniziale (Home) con font coerente.', 'Manuale Araldi del Segreto: tema cuoio antico, ritratto ufficiale di Myrdhal e anteprima token evocazioni nel Combat Tracker.'],
      en: ['App version removed from top header and shown exclusively in the main menu (Home) with matching typography.', 'Heralds of the Secret manual: antique leather theme, official Myrdhal artwork and summon tokens in Combat Tracker.'],
    },
  },
  {
    versione: '4.95.2',
    voci: {
      it: ['Nel tema scuro le sezioni tornano quasi nere. Il colore della classe resta su titoli, bordi e controlli; il tema chiaro non cambia.'],
      en: ['Dark theme sections return to near-black backgrounds. Class color stays on headings, borders and controls; the light theme is unchanged.'],
    },
  },
  {
    versione: '4.95.1',
    voci: {
      it: ['Nelle Azioni il tipo di azione e la distanza sono visibili sotto il nome, anche su mobile.', 'Forma Bestiale e Forma Selvatica usano un solo contatore del Druido, conservando gli utilizzi già spesi.'],
      en: ['Actions show the action type and range below the name, including on mobile.', 'Beast Form and Wild Shape share one Druid resource counter, preserving spent uses.'],
    },
  },
  {
    versione: '4.95.0',
    voci: {
      it: ['Il colore della classe è più visibile anche sui fondi dei riquadri, nei titoli delle sezioni e nelle statistiche, sia nel tema giorno sia nel tema notte.'],
      en: ['The class color is more visible on panel backgrounds, section headings and stat labels in both day and night themes.'],
    },
  },
  {
    versione: '4.94.1',
    voci: {
      it: ['Il colore della classe è ora più riconoscibile: guida titoli, controlli principali e cornici senza cambiare i fondi.', 'Nel menu iniziale, l\'ultimo personaggio usato compare subito in cima con ritratto, classe e livello.'],
      en: ['The class color is now easier to spot: it guides titles, primary controls, and frames without changing the backgrounds.', 'In the start menu, the last character used appears first with portrait, class, and level.'],
    },
  },
  {
    versione: '4.94.0',
    voci: {
      it: ['Il menu iniziale si distingue bene dalla scheda: pannello più chiaro, bordo marcato e sfondo scurito e sfocato.'],
      en: ['The start menu now stands out clearly from the sheet: lighter panel, stronger border and a darkened, blurred backdrop.'],
    },
  },
  {
    versione: '4.93.0',
    voci: {
      it: ['La versione accanto al titolo poggia ora sulla stessa linea della scritta "Tavolo dei Dadi".'],
      en: ['The version next to the title now rests on the same line as "Tavolo dei Dadi".'],
    },
  },
  {
    versione: '4.92.0',
    voci: {
      it: [
        'Incantesimi: tornano i chip colorati (tempo, distanza, area, Concentrazione, Rituale) e la scuola di magia, come nelle Azioni.',
        'All\'apertura si mostra il menu col selettore dei personaggi invece dell\'ultima scheda (si può cambiare nel menu).',
        'La versione accanto al titolo ha le cifre allineate ed è più vicina alla scritta.',
      ],
      en: [
        'Spells: the colored chips (time, range, area, Concentration, Ritual) and the school of magic are back, like in Actions.',
        'On opening, the menu with the character picker shows instead of the last sheet (changeable in the menu).',
        'The version next to the title has aligned digits and sits closer to the name.',
      ],
    },
  },
  {
    versione: '4.91.0',
    voci: {
      it: [
        'Tolti i bordi gialli da nome, ritratto, PF, Riposo Lungo e bonus ai tiri salvezza.',
        'Incantesimi: tornano tempo, distanza, durata e Conc./Rit. accanto al nome, come testo semplice senza riquadri.',
      ],
      en: [
        'Removed the yellow borders from name, portrait, HP, Long Rest and saving throw bonuses.',
        'Spells: casting time, range, duration and Conc./Rit. are back next to the name, as plain text without boxes.',
      ],
    },
  },
  {
    versione: '4.90.0',
    voci: {
      it: ['Myrdhal compare anche nel catalogo rapido della sezione Compagni, per primo, quando il manuale Araldi del Segreto è attivo.'],
      en: ['Myrdhal also shows in the quick catalog of the Companions section, first in the list, when the Heralds of the Secret handbook is on.'],
    },
  },
  {
    versione: '4.89.0',
    voci: {
      it: ['Myrdhal ha sempre il suo blocco (210 PF): l\'Evocatore Possente e gli altri bonus di classe dell\'evocatore non lo modificano. Le altre evocazioni li ricevono come prima.'],
      en: ['Myrdhal always keeps its own stat block (210 HP): Mighty Summoner and other summoner class bonuses do not change it. Other summons get them as before.'],
    },
  },
  {
    versione: '4.88.0',
    voci: {
      it: [
        'Sincronizzazione: nuovo pulsante "Questa è la versione giusta" per sostituire la copia online con quella del dispositivo che hai in mano (la copia online va in Cronologia versioni).',
        'Gli incantesimi della lista ampliata degli Araldi del Segreto entrano fra i conosciuti (cerchi già sbloccati), senza contare nei limiti di classe. Il manuale si accende da solo dove lo usi.',
      ],
      en: [
        'Sync: new "This is the right version" button to replace the online copy with the one on the device in your hands (the online copy goes to Version history).',
        'The Heralds of the Secret expanded spell list is added to known spells (unlocked circles only), without counting against class limits. The handbook turns itself on where you use it.',
      ],
    },
  },
  {
    versione: '4.87.0',
    voci: {
      it: ['Myrdhal è una creatura evocabile (Evoca / Aggiungi Compagno → Evocazioni) con il suo blocco completo. Fa parte del manuale Araldi del Segreto: compare solo con il manuale attivo.'],
      en: ['Myrdhal is now a summonable creature (Summon / Add Companion → Summons) with its full stat block. It belongs to the Heralds of the Secret handbook: it only shows up while the handbook is on.'],
    },
  },
  {
    versione: '4.86.0',
    voci: {
      it: ['Manuale Araldi del Segreto aggiornato alla versione Player 1.1: Veglia con "Vista Pura", nuova spesa di Segreti "Myrdhal" (10 Segreti, anche di gruppo) con pulsanti nel pannello Araldi. I poteri già sulla scheda si aggiornano da soli.'],
      en: ['Heralds of the Secret handbook updated to Player 1.1: Vigil with "True Sight", new Secrets expense "Myrdhal" (10 Secrets, pooled by the group) with buttons in the Heralds panel. Powers already on your sheet update on their own.'],
    },
  },
  {
    versione: '4.85.0',
    voci: {
      it: ['Il tasto della sincronizzazione diventa arancione appena modifichi la scheda e torna verde quando le modifiche sono online (dopo una decina di secondi).'],
      en: ['The sync button turns orange as soon as you change the sheet and goes back to green once the changes are online (after about ten seconds).'],
    },
  },
  {
    versione: '4.84.0',
    voci: {
      it: [
        'Sincronizzazione: ora vince la modifica più recente. Un dispositivo rimasto indietro non può più riportare PF, slot e risorse di giorni prima.',
        'Cronologia versioni più lunga (fino a due settimane) con PF e slot di ogni versione, e le copie online precedenti salvate dal servizio.',
        'Poteri con il solo Debito? "Ripristina i Poteri della campagna" rimette gli Araldi del Segreto tenendo il Debito attuale.',
      ],
      en: [
        'Sync: the most recent change now wins. A device left behind can no longer bring back HP, slots and resources from days before.',
        'Longer Version history (up to two weeks) showing HP and slots of each version, plus the previous online copies kept by the service.',
        'Powers with only Debt? "Restore the campaign powers" brings back the Heralds of the Secret, keeping the current Debt.',
      ],
    },
  },
  {
    versione: '4.83.0',
    voci: {
      it: ['Poteri spariti? Nel riquadro Poteri e nella sezione Poteri c\'è "Ripristina i Poteri della campagna": rimette il Potere del Patrono (Debito, Maschera +3 m) e tutti i privilegi degli Araldi del Segreto, e attiva il manuale.'],
      en: ['Powers gone? The Powers box and section now have "Restore the campaign powers": it brings back the Patron\'s Power (Debt, Mask +3 m) and all the Heralds of the Secret features, and turns the sourcebook on.'],
    },
  },
  {
    versione: '4.81.0',
    voci: {
      it: [
        'Risorse di classe: tocca il nome per una nuvoletta con usi, ricarica e cosa fa (anche per le risorse personalizzate, prese dai tratti o dagli incantesimi con lo stesso nome).',
        'Il riquadro Poteri resta sempre sotto Risorse di classe; se i Poteri sono spariti (es. collegando un altro dispositivo) un pulsante li recupera dalla Cronologia versioni. Collegando un dispositivo i Poteri non vengono più cancellati.',
        'Tolti i menu bianchi "Aggiungi…" sotto ogni livello di incantesimi (resta quello verde quando mancano incantesimi da scegliere).',
        'La sezione Compagni, famigli ed evocazioni compare solo ai personaggi che possono averne.',
      ],
      en: [
        'Class resources: tap the name for a bubble with uses, recharge and what it does (custom resources too, taken from traits or same-named spells).',
        'The Powers box always stays under Class resources; if powers disappeared (e.g. when linking another device) a button restores them from Version history. Linking a device no longer deletes them.',
        'Removed the white "Add…" menus under every spell level (the green one stays when spells are left to choose).',
        'The Companions, familiars and summons section only appears for characters who can have them.',
      ],
    },
  },
  {
    versione: '4.80.0',
    voci: {
      it: ['Personaggi con una "classe" non standard (es. un mostro trasformato in PG): i Dadi Vita restano quelli della scheda e le azioni senza tiro né danno non mostrano più "Attacco +0".'],
      en: ['Characters with a non-standard "class" (e.g. a monster turned into a PC): Hit Dice stay as written on the sheet and actions with no roll or damage no longer show "Attack +0".'],
    },
  },
  {
    versione: '4.79.0',
    voci: {
      it: [
        'Nuvoletta unica: in Combattimento (Azioni, Azioni Bonus, Reazioni) e negli Incantesimi le righe mostrano solo nome e tiri. Tocca il nome per l\'essenziale: tipo di azione, distanza, durata, concentrazione, danno, poi due frasi di spiegazione.',
        'Riposi: la finestra del riposo breve elenca davvero cosa si ricarica (con "+1 uso" per Forma Selvatica e simili nelle regole 2024).',
        'Aggiunti i privilegi a usi limitati che mancavano: Senso Divino (2014), Astuzia Magica, Metabolismo Prodigioso, Ripristino Stregonesco, Intervento Divino, Instancabile e Velo della Natura (2024).',
      ],
      en: [
        'One details bubble: in Combat (Actions, Bonus Actions, Reactions) and Spells the rows show only name and rolls. Tap the name for the essentials: action type, range, duration, concentration, damage, then two sentences of explanation.',
        'Rests: the short rest window now lists what actually recharges (with "+1 use" for Wild Shape and similar under the 2024 rules).',
        'Added the missing limited-use features: Divine Sense (2014), Magical Cunning, Uncanny Metabolism, Sorcerous Restoration, Divine Intervention, Tireless and Nature\'s Veil (2024).',
      ],
    },
  },
  {
    versione: '4.78.0',
    voci: {
      it: [
        'Reazioni più pulite: niente riquadri colorati di innesco ed effetto. Tocca il nome per una nuvoletta con l\'essenziale: tipo di azione, distanza, innesco, effetto, attacco e danno.',
        'I nomi di attacchi, reazioni, oggetti e risorse non si rinominano più: li decide il sistema.',
      ],
      en: [
        'Cleaner Reactions: no more coloured trigger and effect boxes. Tap the name for a bubble with the essentials: action type, range, trigger, effect, attack and damage.',
        'Attack, reaction, item and resource names can no longer be renamed: the system sets them.',
      ],
    },
  },
  {
    versione: '4.77.0',
    voci: {
      it: [
        'Sincronizzazione senza domande: se due dispositivi cambiano la stessa cosa, vince l\'ultima versione salvata online. Le altre modifiche di questo dispositivo restano e la copia precedente va in Cronologia versioni.',
        'Con l\'app aperta, ogni 45 secondi controlla se un altro dispositivo ha salvato, così le sue modifiche compaiono da sole.',
      ],
      en: [
        'Sync without questions: if two devices change the same thing, the latest version saved online wins. This device\'s other changes are kept and the previous copy goes to Version history.',
        'While the app is open it checks every 45 seconds whether another device has saved, so its changes appear on their own.',
      ],
    },
  },
  {
    versione: '4.76.0',
    voci: {
      it: ['Aggiornamenti più affidabili, soprattutto su iPhone: l\'app aspetta che la versione nuova sia installata prima di ricaricarsi, e se resta bloccata sulla vecchia svuota da sola la cache del programma (personaggi e immagini restano).'],
      en: ['More reliable updates, especially on iPhone: the app waits for the new version to be installed before reloading, and if it stays stuck on the old one it clears its own program cache (characters and images are kept).'],
    },
  },
  {
    versione: '4.75.0',
    voci: {
      it: [
        'Sincronizzazione: un ritratto o una mappa cambiati ora arrivano anche sull\'altro dispositivo (prima contavano solo i dati della scheda).',
        'Se i due dispositivi cambiano parti diverse della stessa scheda (es. il ritratto su uno e i PF sull\'altro), le modifiche si uniscono da sole invece di mettere in pausa la sincronizzazione.',
      ],
      en: [
        'Sync: a changed portrait or map now reaches the other device too (before, only the sheet data counted).',
        'If the two devices change different parts of the same sheet (e.g. the portrait on one and HP on the other), the changes are merged automatically instead of pausing sync.',
      ],
    },
  },
  {
    versione: '4.74.0',
    voci: {
      it: [
        'Sincronizzazione tra dispositivi: ora c\'è il pulsante "Crea un codice" (mancava). Crealo sul dispositivo con la scheda giusta e inseriscilo sull\'altro.',
        'Su telefono la nuvola nella barra in alto mostra se la sincronizzazione è attiva (bordo rosso = personaggi solo su questo dispositivo).',
      ],
      en: [
        'Sync between devices: the "Create a code" button is now there (it was missing). Create it on the device with the right sheet and enter it on the other.',
        'On phones the cloud in the top bar shows whether sync is on (red border = characters on this device only).',
      ],
    },
  },
  {
    versione: '4.73.0',
    voci: {
      it: ['Colori: base generica (oro e neutri) con tocchi del colore della classe su titoli, nome del personaggio, angoli delle sezioni e un alone leggero (es. il verde per un Druido).'],
      en: ['Colours: a generic base (gold and neutrals) with touches of the class colour on headings, the character name, section corners and a light glow (e.g. green for a Druid).'],
    },
  },
  {
    versione: '4.72.0',
    voci: {
      it: [
        'Torna il riquadro Poteri sotto Risorse di classe: Segreti, Debito e usi dei privilegi da spendere al volo, una riga ciascuno.',
        'Un solo tema per tutta l\'app: la classe e l\'ambientazione non ricolorano più testi, bordi e pulsanti (l\'ambientazione cambia scena e audio). Tolta la linea sotto la barra in alto.',
        'Araldi del Segreto: soglie del Debito con il loro effetto, barra verso la prossima soglia, Segreti e Debito scrivibili a mano e pulsanti per Cervello, Nemico ucciso, Ora in più e Teletrasporto.',
      ],
      en: [
        'The Powers box is back under Class resources: Secrets, Debt and feature uses to spend on the fly, one row each.',
        'One theme for the whole app: class and setting no longer recolour text, borders and buttons (the setting changes scene and audio). Removed the line under the top bar.',
        'Heralds of the Secret: Debt thresholds with their effects, a bar toward the next threshold, Secrets and Debt editable by hand, and buttons for Brain, Enemy slain, Extra hour and Teleport.',
      ],
    },
  },
  {
    versione: '4.68.0',
    voci: {
      it: ['Testi più leggibili in tema chiaro e scuro: etichette, chip e righe degli incantesimi hanno ora un contrasto adeguato in ogni ambientazione.'],
      en: ['More legible text in light and dark themes: labels, chips and spell rows now have adequate contrast in every setting.'],
    },
  },
  {
    versione: '4.64.0',
    voci: {
      it: [
        'Il colore della classe è più discreto: sfondi, bordi e aloni meno intensi, titoli più morbidi.',
        'Regole 2024: il riposo breve restituisce un solo uso di Ira, Recuperare Energie e Incanalare Divinità (il riposo lungo tutti).',
      ],
      en: [
        'The class colour is more subtle: softer backgrounds, borders and glows, gentler headings.',
        '2024 rules: a short rest restores a single use of Rage, Second Wind and Channel Divinity (a long rest restores all).',
      ],
    },
  },
  {
    versione: '4.63.0',
    voci: {
      it: ['Araldi del Segreto ora ha lo stesso formato della Panoramica dei privilegi: righe per livello, usi con le perle e livelli futuri sbiaditi.', 'Segreti e Debito accettano qualsiasi numero senza dover impostare un totale.'],
      en: ['Heralds of the Secret now uses the same layout as the Features overview: rows by level, uses as pearls and future levels greyed out.', 'Secrets and Debt accept any number without setting a total.'],
    },
  },
  {
    versione: '4.62.0',
    voci: {
      it: ['Il chip Rituale ha un colore tutto suo (viola), diverso dalla Concentrazione.', 'Riquadri CA, Competenza, Iniziativa e gli altri: un solo bordo invece del doppio.'],
      en: ['The Ritual chip has its own colour (purple), different from Concentration.', 'AC, Proficiency, Initiative and the other boxes: a single border instead of a double one.'],
    },
  },
  {
    versione: '4.61.0',
    voci: {
      it: [
        'I Poteri stanno nella loro sezione, separati dalle Risorse di classe.',
        'Verdi e rossi dei testi uniformati: ora seguono il tema in tutta l\'app.',
      ],
      en: [
        'Powers now live in their own section, separate from Class resources.',
        'Green and red text colours unified: they now follow the theme across the app.',
      ],
    },
  },
  {
    versione: '4.60.0',
    voci: {
      it: [
        'Araldi del Segreto ha un pannello tutto suo: Segreti e Debito, soglie che si accendono da sole (+1 CA a Debito 15), spese dei Segreti e privilegi per livello con perle cliccabili per gli usi.',
        'I Poteri possono avere massimo legato alla competenza, ricarica con i riposi e condizioni automatiche.',
        'Colori delle Reazioni uniformati alla palette dei chip.',
      ],
      en: [
        'Heralds of the Secret now has its own panel: Secrets and Debt, thresholds that light up on their own (+1 AC at Debt 15), Secret spending and level features with clickable pearls for uses.',
        'Powers can have a proficiency-based maximum, rest recharge and automatic conditions.',
        'Reaction colours now follow the chip palette.',
      ],
    },
  },
  {
    versione: '4.59.0',
    voci: {
      it: [
        'Nuovo manuale "Araldi del Segreto" (campagna del tavolo) in Manuali e fonti: spento di base, si attiva a mano per usare il modello nei Poteri.',
        'La sezione Poteri si può rimpicciolire con un clic sul titolo.',
      ],
      en: [
        'New "Heralds of the Secret" sourcebook (table campaign) in Sourcebooks: off by default, turn it on to use the Powers template.',
        'The Powers section can be collapsed with a click on its title.',
      ],
    },
  },
  {
    versione: '4.58.0',
    voci: {
      it: [
        'Forma Selvatica: aggiunte 24 bestie (Cervo, Aquila, Ragno lupo gigante, Pteranodonte, Gufo gigante e altre) fino a GS 1/2.',
        'I Poteri si sbloccano per livello come i privilegi di classe: gli Araldi del Segreto compaiono con il lucchetto e si attivano da soli al livello giusto.',
        'Passando il mouse su una risorsa di un Potere (Inquisire, Affabilità...) si legge cosa fa.',
      ],
      en: [
        'Wild Shape: 24 more beasts (Deer, Eagle, Giant Wolf Spider, Pteranodon, Giant Owl and more) up to CR 1/2.',
        'Powers now unlock by level like class features: Heralds of the Secret show with a lock and switch on at the right level.',
        'Hover a Power resource (Inquire, Affability...) to read what it does.',
      ],
    },
  },
  {
    versione: '4.57.0',
    voci: {
      it: ['Forma Selvatica corretta per le regole 2024: il riposo breve restituisce un solo uso, il riposo lungo tutti (nelle regole 2014 resta tutto con entrambi i riposi).'],
      en: ['Wild Shape fixed for the 2024 rules: a short rest restores one use, a long rest restores all (2014 rules unchanged: either rest restores all).'],
    },
  },
  {
    versione: '4.56.0',
    voci: {
      it: ['Riquadri CA, Competenza, Iniziativa, Velocità, Sfinimento e gli altri: titoli sempre dentro il riquadro, valori allineati alla stessa altezza e bordo luminoso come le sezioni.'],
      en: ['AC, Proficiency, Initiative, Speed, Exhaustion and the other boxes: titles always inside the box, values on the same line and a glowing border like the sections.'],
    },
  },
  {
    versione: '4.55.0',
    voci: {
      it: ['I riquadri delle caratteristiche (Forza, Destrezza...) hanno ora lo stesso bordo luminoso e più marcato delle altre sezioni.'],
      en: ['The ability boxes (Strength, Dexterity...) now have the same brighter, bolder border as the other sections.'],
    },
  },
  {
    versione: '4.54.0',
    voci: {
      it: ['TS contro morte più larghi e ordinati: Successi e Fallimenti sono allineati, le caselle sono più grandi e i pulsanti Reset e Tira stanno accanto.'],
      en: ['Wider, tidier death saves: Successes and Failures line up, the boxes are bigger and the Reset and Roll buttons sit alongside.'],
    },
  },
  {
    versione: '4.53.0',
    voci: {
      it: ['Nei Poteri c\'è il nuovo pulsante "Da modello": con un tocco aggiungi i poteri degli Araldi del Segreto (Segreti, Debito e i privilegi al 1°, 6°, 10° e 14° livello).'],
      en: ['Powers now has a "From template" button: add the Heralds of the Secret powers (Secrets, Debt and the level 1, 6, 10 and 14 features) in one tap.'],
    },
  },
  {
    versione: '4.52.0',
    voci: {
      it: ['Tema, ambientazione, audio, lingua e ordine delle sezioni ora si sincronizzano tra i tuoi dispositivi insieme ai personaggi: Mac, iPad e iPhone mostrano lo stesso aspetto.'],
      en: ['Theme, setting, audio, language and section order now sync across your devices together with your characters: Mac, iPad and iPhone show the same look.'],
    },
  },
  {
    versione: '4.51.0',
    voci: {
      it: ['Tolto il dado dal logo in alto: il titolo "Tavolo dei Dadi" parte ora dal bordo sinistro della barra.'],
      en: ['Removed the die from the logo at the top: the "Tavolo dei Dadi" title now starts at the left edge of the bar.'],
    },
  },
  {
    versione: '4.50.0',
    voci: {
      it: ['Tolta la scritta "Profilo" in cima alla prima sezione, che occupava una riga senza aggiungere informazioni.'],
      en: ['Removed the "Profile" heading at the top of the first section: it took a line without adding information.'],
    },
  },
  {
    versione: '4.48.0',
    voci: {
      it: [
        'Se la sincronizzazione è spenta, un promemoria in alto ti ricorda di scaricare un backup dei personaggi ogni 7 giorni. Se il browser esaurisce lo spazio, l\'app libera prima le copie di emergenza più vecchie e, se non basta, ti avvisa subito con il pulsante "Scarica backup".',
        'L\'app pesa molto meno da installare: musiche e sfondi delle ambientazioni si scaricano solo quando li usi, poi restano disponibili anche offline.',
        'In inglese ora è tradotto anche quello che restava in italiano: "1 Action", gittata, area, tipo di danno, messaggi e stati della sincronizzazione.',
        'Combattimento su telefono: i pulsanti delle reazioni non coprono più il titolo e i testi di innesco ed effetto si leggono per intero.',
        'Pulsanti più grandi sulle righe degli incantesimi, Escape chiude menu e finestre, e il menu iniziale compare solo al primo avvio.',
      ],
      en: [
        'When sync is off, a reminder at the top asks you to download a backup of your characters every 7 days. If the browser runs out of space, the app first frees the oldest emergency copies and, if that is not enough, warns you right away with a "Download backup" button.',
        'The app is much lighter to install: ambience music and backgrounds download only when you use them, then stay available offline.',
        'The English version now also translates what was still in Italian: "1 Action", range, area, damage type, messages and sync statuses.',
        'Combat on phones: the reaction buttons no longer cover the title, and trigger and effect texts are shown in full.',
        'Bigger buttons on spell rows, Escape closes menus and dialogs, and the start menu shows up only on first launch.',
      ],
    },
  },
  {
    versione: '4.47.0',
    voci: {
      it: [
        'Concentrazione e Rituale hanno ora un colore proprio (fucsia), così si riconoscono a colpo d\'occhio nelle righe degli incantesimi. Se la nota dice già "Conc.", l\'etichetta non compare più due volte.',
        'Meno icone: restano solo dove aiutano davvero (pulsanti della barra in alto, tipo di danno sui riquadri di tiro, slot incantesimo). Tempo di lancio, gittata, Prep., titoli di sezione, voci di menu e messaggi ora sono solo testo, distinti dal colore.',
        'Titoli di sezione non più tutti in maiuscolo, più facili da leggere.',
        'Il pulsante per eliminare un incantesimo ora dice "Elimina", è neutro (diventa rosso solo al passaggio) e chiede sempre conferma.',
        'Il riquadro del tiro per colpire mostra "Attacco +9" invece di un\'icona.',
      ],
      en: [
        'Concentration and Ritual now have their own color (fuchsia), so you can spot them at a glance in spell rows. If the note already says "Conc.", the label no longer shows up twice.',
        'Fewer icons: they stay only where they really help (top bar buttons, damage type on roll badges, spell slots). Casting time, range, Prep., section titles, menu items and messages are now plain text, told apart by color.',
        'Section titles are no longer all caps, so they are easier to read.',
        'The button to delete a spell now says "Delete", is neutral (it turns red only on hover) and always asks for confirmation.',
        'The attack roll badge shows "Attack +9" instead of an icon.',
      ],
    },
  },
  {
    versione: '4.46.1',
    voci: {
      it: [
        'Nuovo indirizzo dell\'app: https://samuelenigro97-prog.github.io/Tavolo-Dei-Dadi/ (con le maiuscole). Il vecchio indirizzo in minuscolo non funziona più: se avevi installato l\'app da lì, aprila dal nuovo indirizzo e reinstallala. Personaggi e impostazioni restano gli stessi.',
      ],
      en: [
        'New app address: https://samuelenigro97-prog.github.io/Tavolo-Dei-Dadi/ (capitalized). The old lowercase address no longer works: if you installed the app from there, open it from the new address and install it again. Characters and settings stay the same.',
      ],
    },
  },
  {
    versione: '4.46.0',
    voci: {
      it: [
        'Colori più sobri in Combattimento e Incantesimi: ogni colore indica un tipo di dato (dove, quando, danno, tiro salvezza, cura); scuole di magia e proprietà ora sono etichette neutre.',
        'Le cure (es. Parola di Guarigione) hanno un colore e un\'icona propri, non più il rosso del danno.',
        'Tutti i pulsanti nelle righe (tiro, danno, Usa, Prep., elimina…) hanno la stessa altezza in Combattimento e in Incantesimi, e i filtri rapidi non sono più a forma di pillola.',
      ],
      en: [
        'Calmer colors in Combat and Spells: each color marks a type of data (where, when, damage, saving throw, healing); spell schools and properties are now neutral labels.',
        'Healing (e.g. Healing Word) has its own color and icon, no longer the damage red.',
        'All row buttons (roll, damage, Use, Prep., delete…) now share the same height in Combat and Spells, and the quick filters are no longer pill-shaped.',
      ],
    },
  },
  {
    versione: '4.45.0',
    voci: {
      it: [
        'Corretta l\'icona degli incantesimi (di livello, non trucchetti): ora è il libro 📖 ovunque, non più la bacchetta.',
        'I riquadri di tiro per colpire/danno e il bottone di eliminazione ora hanno gli stessi angoli arrotondati dei chip a fianco (gittata, tempo, scuola…).',
      ],
      en: [
        'Fixed the spell icon (leveled spells, not cantrips): it\'s now the book 📖 everywhere, no longer the wand.',
        'The attack/damage roll badges and the delete button now have the same rounded corners as the chips next to them (range, time, school…).',
      ],
    },
  },
  {
    versione: '4.44.0',
    voci: {
      it: [
        'In Combattimento ogni riga mostra ora un chip col tipo di azione (1 Azione / Azione Bonus / Reazione), come in Incantesimi, subito dopo la gittata.',
        '"Concentrazione" e "Rituale" ora sono scritti per intero con un colore tutto loro, non più abbreviati in un "Conc." senza colore.',
        'Il colore della scuola di Necromanzia (e delle altre 7 scuole) ora cambia tra tema chiaro e scuro come le altre categorie, così non si perde più sullo sfondo chiaro.',
        'I filtri rapidi degli Incantesimi (Tutti, Azione, Concentrazione…) avevano altezze diverse quando il testo andava a capo: ora restano tutti su una riga.',
      ],
      en: [
        'In Combat every row now shows a chip with the action type (1 Action / Bonus Action / Reaction), like in Spells, right after range.',
        '"Concentration" and "Ritual" are now spelled out in full with their own color, no longer abbreviated as a colorless "Conc.".',
        'The Necromancy school color (and the other 7 schools) now changes between light and dark theme like other categories, so it no longer washes out on a light background.',
        'The Spells quick filters (All, Action, Concentration…) had different heights when their text wrapped: they now all stay on one line.',
      ],
    },
  },
  {
    versione: '4.43.0',
    voci: {
      it: [
        'Nel filtro Incantesimi per livello, gli incantesimi con slot usavano un\'icona diversa (📖) da quella usata ovunque nell\'app per lo stesso concetto (🪄): ora sono uguali. Tolta anche l\'emoji senza significato da "Tutti i livelli" e "Tutte le scuole".',
      ],
      en: [
        'In the Spells level filter, leveled spells used a different icon (📖) from the one used everywhere else in the app for the same concept (🪄): now they match. Also removed the meaningless emoji from "All levels" and "All schools".',
      ],
    },
  },
  {
    versione: '4.42.0',
    voci: {
      it: [
        'La scuola di magia sulla riga di un incantesimo ora sta subito prima dei bottoni di tiro attacco/danno, sulla destra, non più all\'inizio: i chip comuni (tempo, gittata…) sono ora nello stesso ordine sia in Incantesimi/Trucchetti sia in Combattimento.',
      ],
      en: [
        'A spell\'s school badge now sits right before the attack/damage roll buttons, on the right, instead of at the start of the row: the common chips (time, range…) are now in the same order in both Spells/Cantrips and Combat.',
      ],
    },
  },
  {
    versione: '4.41.0',
    voci: {
      it: [
        'Nel catalogo Evoca/Aggiungi Compagno, la scheda "Bestie" ora raggruppa le creature per Grado di Sfida con un divisore tra un gruppo e il successivo, in ordine alfabetico dentro ogni gruppo.',
        'Il colore della scuola Necromanzia era identico a quello del tempo di lancio "1 Azione": ora è un verde diverso e i due badge si distinguono.',
        'Rimosso il bottone matita accanto al cestino di incantesimi/trucchetti: apriva un modulo per modificarli a mano, ma le magie sono automatiche e prese dal manuale.',
        'I bottoni Riposo Breve/Lungo sono più grandi e impilati (Breve sopra, Lungo sotto).',
        'Tolto il numero percentuale che spuntava dal riquadro dei P.E. nel Profilo.',
      ],
      en: [
        'In the Summon/Add Companion catalog, the "Beasts" tab now groups creatures by Challenge Rating with a divider between groups, alphabetical within each group.',
        'The Necromancy school color was identical to the "1 Action" casting-time color: it\'s now a different green so the two badges are distinguishable.',
        'Removed the pencil button next to the trash icon on spells/cantrips: it opened a form to hand-edit them, but spells are automatic and pulled from the rulebook.',
        'Short/Long Rest buttons are bigger and stacked (Short on top, Long below).',
        'Removed the percentage number peeking out of the XP box in Profile.',
      ],
    },
  },
  {
    versione: '4.40.0',
    voci: {
      it: [
        'Sincronizzazione più sicura: se un altro dispositivo ha salvato i personaggi online dopo di te, l’app non sovrascrive più la sua versione. Se qui non hai modifiche carica da sola quella più recente, altrimenti ti chiede quale versione tenere.',
        'Nella finestra di scelta puoi caricare la versione online (la tua resta in Cronologia versioni), mantenere la tua dopo una conferma, oppure scaricare entrambe come backup.',
        'All’apertura dell’app e quando ci torni sopra, i personaggi online vengono controllati prima di salvare. Senza connessione non viene salvato nulla online finché la connessione non torna.',
      ],
      en: [
        'Safer sync: if another device saved your characters online after you, the app no longer overwrites that version. If you have no changes here it loads the newer one automatically, otherwise it asks which version to keep.',
        'In the choice window you can load the online version (yours stays in Version history), keep yours after a confirmation, or download both as a backup.',
        'When you open the app or return to it, the online characters are checked before saving. Without a connection nothing is saved online until you are back online.',
      ],
    },
  },
  {
    versione: '4.39.0',
    voci: {
      it: [
        'Testi dell’interfaccia rivisti: stessi nomi per le stesse funzioni (Compendio, Combattimento, Avanzamento di livello, Backup e sincronizzazione, Avvisi e novità, Archivio del Master, Atmosfera), maiuscole solo a inizio frase, niente più "&" e maiuscolo gridato.',
        'Messaggi, conferme e tooltip più chiari e sobri; corretti alcuni refusi (es. "Converti in MO", accenti mancanti) e la descrizione della stampa, ora "Scheda stampabile in formato A4".',
        'Traduzione inglese allineata agli stessi termini.',
      ],
      en: [
        'Interface text revised: the same names for the same features (Compendium, Combat, Level up, Backup & sync, Alerts & what\'s new, DM archive, Atmosphere), consistent capitalization, no more shouted all-caps labels.',
        'Clearer, more consistent messages, confirmations and tooltips; fixed a few typos (e.g. "Convert to GP") and the print description, now "Printable A4 sheet".',
        'Italian and English now use the same terminology.',
      ],
    },
  },
  {
    versione: '4.38.0',
    voci: {
      it: [
        'Azioni Bonus si riempie da sola: trucchetti e incantesimi con tempo di lancio "Azione Bonus" (es. Randello Incantato, Parola di Guarigione) compaiono lì e non più in Combattimento.',
        'In Combattimento, Azioni Bonus e Reazioni la gittata (Tocco, 9m, 18m…) è sempre il primo chip dopo il nome, e tiro per colpire e danni usano gli stessi badge di Trucchetti/Incantesimi.',
        'Velocità mostra direttamente il totale (con i Poteri) in blu, senza il piccolo "+3m" sotto.',
        'Randello Incantato ha lo stesso danno ovunque (1d8 + modificatore da incantatore); gli incantesimi a tiro salvezza (es. Morsa del Gelo) mostrano solo la CD, senza tiro per colpire; chip delle proprietà ripuliti (es. "Magico").',
        'La lista Trucchetti mostra il danno scalato col livello, uguale a Combattimento (es. Frusta di Spine 2d6 al 10°); con le regole 5.5 (2024) il dado di Randello Incantato cresce (d10 al 5°, d12 all\'11°, 2d6 al 17°).',
        'Regole per edizione: ogni personaggio usa le regole della sua edizione (5.0 = 2014, 5.5 = 2024). Cure con i dadi giusti (Cura Ferite 1d8 nella 5.0, 2d8 nella 5.5) e con il modificatore da incantatore sommato; Tocco Gelido, Produrre Fiamma, Colpo Accurato, Sonno, Guida, Resistenza e altri seguono l\'edizione; riposo lungo con tutti i Dadi Vita nella 5.5; privilegi di sottoclasse 5.0 corretti (es. Campione).',
        'Specie per edizione (nella 5.0 nani, gnomi e halfling hanno 7,5 m; gli elfi 5.5 hanno il Lignaggio Elfico) e personaggi d\'esempio ricontrollati: attacchi di Vaelion con i Guanti della Forza Orchesca, arco corto di Wendell 1d6, tratti 2024 di Flyora, incantesimo di Lyrian dalla lista giusta.',
        'Altre regole per edizione: condizioni 5.0/5.5 (Afferrato, Incapacitato, Invisibile, Stordito…, con gli effetti nel tooltip dei chip), Sensi Primordiali del Ranger 5.0 costa uno slot (niente contatore), Colpo Accurato 5.5 fa danni extra solo dal 5° livello, testi inglesi degli incantesimi per edizione, tabelle delle sottoclassi 5.0/5.5 separate.',
        'Assorbire Elementi, Marchio del Cacciatore, Maledizione e Dardo Incantato non mostrano più un tiro per colpire che non fanno.',
        'Stregone con dado vita d6 (era d8) e Stregoneria Esplosiva come trucchetto da 1d8 (prima aveva i dati di Dardo di Caos).',
      ],
      en: [
        'Bonus Actions fills itself: cantrips and spells with a "Bonus Action" casting time (e.g. Shillelagh, Healing Word) appear there instead of in Combat.',
        'In Combat, Bonus Actions and Reactions the range (Touch, 9m, 18m…) is always the first chip after the name, and attack/damage rolls use the same badges as Cantrips/Spells.',
        'Speed now shows the total (including Powers) directly in blue, without the small "+3m" below.',
        'Shillelagh has the same damage everywhere (1d8 + spellcasting modifier); saving-throw spells (e.g. Frostbite) show only the save DC, no attack roll; property chips cleaned up (e.g. "Magic").',
        'The Cantrips list shows level-scaled damage, the same as Combat (e.g. Thorn Whip 2d6 at level 10); with 5.5 (2024) rules the Shillelagh die grows (d10 at 5th, d12 at 11th, 2d6 at 17th).',
        'Rules by edition: every character uses its own edition\'s rules (5.0 = 2014, 5.5 = 2024). Healing spells roll the right dice (Cure Wounds 1d8 in 5.0, 2d8 in 5.5) plus the spellcasting modifier; Chill Touch, Produce Flame, True Strike, Sleep, Guidance, Resistance and others follow the edition; a long rest restores all Hit Dice in 5.5; 5.0 subclass features fixed (e.g. Champion).',
        'Species by edition (in 5.0 dwarves, gnomes and halflings move 7.5 m; 5.5 elves get Elven Lineage) and the sample characters re-checked: Vaelion\'s attacks with the Gauntlets of Ogre Power, Wendell\'s shortbow 1d6, Flyora\'s 2024 traits, Lyrian\'s spell from the right list.',
        'More rules by edition: 5.0/5.5 conditions (Grappled, Incapacitated, Invisible, Stunned…, with the effects in the chip tooltip), the 5.0 Ranger\'s Primeval Awareness costs a spell slot (no counter), 5.5 True Strike deals extra damage only from level 5, English spell texts by edition, separate 5.0/5.5 subclass tables.',
        'Absorb Elements, Hunter\'s Mark, Hex and Magic Missile no longer show an attack roll they don\'t make.',
        'Sorcerers use a d6 hit die (was d8) and Sorcerous Burst is a 1d8 cantrip (it had Chaos Bolt\'s data).',
      ],
    },
  },
  {
    versione: '4.37.0',
    voci: {
      it: [
        'Il tiro per colpire ora è sempre giallo fisso (prima seguiva il colore di classe: su un Druido diventava verde), in ogni sezione (Combattimento, Incantesimi, Bestiario/Compagni).',
      ],
      en: [
        'The attack roll is now always a fixed yellow (it used to follow the class color: green on a Druid), consistent everywhere (Combat, Spells, Bestiary/Companions).',
      ],
    },
  },
  {
    versione: '4.36.0',
    voci: {
      it: [
        'Aggiunta la sezione "Azioni Bonus" in Combattimento, sempre visibile prima di Reazioni: prima appariva solo se c\'era già qualcosa dentro, ora mostra sempre il suo titolo (con un messaggio quando è vuota).',
      ],
      en: [
        'Added the "Bonus Actions" section in Combat, always visible before Reactions: it used to appear only when something was already in it, now it always shows its title (with a message when empty).',
      ],
    },
  },
  {
    versione: '4.35.0',
    voci: {
      it: [
        'Fix vero: ogni riga di Combattimento ora ha lo stesso riquadro (bordo + sfondo) delle righe di Incantesimi, non solo un separatore in basso.',
        'Il nome del personaggio ora usa lo stesso font decorativo del badge versione regole (5.0/5.5) accanto.',
      ],
      en: [
        'Real fix: every Combat row now has the same box (border + background) as Spell rows, not just a bottom divider.',
        'The character name now uses the same decorative font as the ruleset badge (5.0/5.5) next to it.',
      ],
    },
  },
  {
    versione: '4.34.0',
    voci: {
      it: [
        'Tolta la matita per modificare la nota di un attacco/reazione quando i badge la riassumono già: Combattimento non ha campi da modificare a mano, i valori vengono dalle regole D&D.',
      ],
      en: [
        'Removed the pencil to edit an attack/reaction note when badges already summarize it: Combat has no manually-editable fields, values come from D&D rules.',
      ],
    },
  },
  {
    versione: '4.33.0',
    voci: {
      it: [
        'Fix: i bottoni per tirare colpire/danno in Combattimento erano grigi mentre in Incantesimi sono colorati (oro/rosso) — ora sono identici in entrambe le sezioni.',
      ],
      en: [
        'Fix: the attack/damage roll buttons in Combat were plain gray while Spells\' are colored (gold/red) — now identical in both sections.',
      ],
    },
  },
  {
    versione: '4.32.0',
    voci: {
      it: [
        'Fix: la scritta "Background" nel Profilo era troncata ("BACKGR…") — colonna allargata.',
        'Le righe delle Reazioni erano diventate enormi per via del testo intero di Innesco/Effetto: ora sono troncate con "…" (testo completo al passaggio del mouse), come i badge brevi di Incantesimi.',
        'I badge delle scuole di magia avevano una forma diversa dagli altri badge (bordo, spessore) — uniformati.',
        'Bonus/Danno in Combattimento ora compaiono nello stesso ordine di Incantesimi: prima i badge, poi i tiri.',
        'Tolto il badge "Trucchetto" in Combattimento: già indicato dall\'icona ✨ della riga, era ripetuto.',
      ],
      en: [
        'Fix: the "Background" label in Profile was truncated ("BACKGR…") — column widened.',
        'Reaction rows had become huge because Trigger/Effect showed the full sentence: now truncated with "…" (full text on hover), matching Spells\' short badges.',
        'Spell school badges had a different shape from other badges (border, thickness) — made consistent.',
        'Attack Bonus/Damage in Combat now appear in the same order as Spells: badges first, then rolls.',
        'Removed the redundant "Cantrip" badge in Combat: already shown by the row\'s ✨ icon.',
      ],
    },
  },
  {
    versione: '4.31.0',
    voci: {
      it: [
        'Fix: Combattimento/Reazioni avevano un formato diverso da Incantesimi (riquadro, etichette maiuscole) nonostante il cambio precedente — ora sono davvero identiche: righe fluide senza riquadro né etichette.',
        'Tolta l\'icona 🔮 dal badge della scuola di magia (Trasmutazione, Abiurazione...): basta il colore.',
      ],
      en: [
        'Fix: Combat/Reactions still looked different from Spells (boxed rows, uppercase labels) despite the earlier change — now they truly match: flowing rows, no box, no labels.',
        'Removed the 🔮 icon from the spell school badge (Transmutation, Abjuration...): the color alone is enough.',
      ],
    },
  },
  {
    versione: '4.30.0',
    voci: {
      it: [
        'Import da PDF più completo: ora estrae l\'inventario come oggetti singoli (non più un blocco di testo), il Sesso e i flag Concentrazione/Rituale degli incantesimi. Serve ripubblicare il Worker (vedi worker/LEGGIMI.md) perché il miglioramento sia attivo.',
      ],
      en: [
        'More complete PDF import: it now extracts the inventory as individual items (not a single text block), Gender, and the Concentration/Ritual flags for spells. The Worker needs to be redeployed (see worker/LEGGIMI.md) for the improvement to take effect.',
      ],
    },
  },
  {
    versione: '4.29.0',
    voci: {
      it: [
        'Fix: i badge viola (Durata/Effetto) in tema scuro erano quasi illeggibili — ogni colore ora ha una variante chiara e una scura pensate per il contrasto giusto.',
        'Innesco e Gittata ora hanno colori diversi (prima condividevano lo stesso blu pur essendo due informazioni diverse); anche il Tempo di lancio ha un colore tutto suo.',
        'Fix: "Totem Spirituale" e "Assorbire Elementi" in Reazioni non mostrano più un bonus attacco o un danno inventati quando non fanno davvero un tiro per colpire.',
      ],
      en: [
        'Fix: purple badges (Duration/Effect) were nearly unreadable in dark theme — every color now has a light and a dark variant tuned for contrast.',
        'Trigger and Range now have different colors (they used to share the same blue despite being different information); Casting Time also got its own color.',
        'Fix: "Spirit Totem" and "Absorb Elements" in Reactions no longer show a made-up attack bonus or damage when they don\'t actually make an attack roll.',
      ],
    },
  },
  {
    versione: '4.28.0',
    voci: {
      it: [
        'Combattimento e Reazioni ora hanno lo stesso stile "a schede" di Incantesimi: ogni riga si legge come una card, non più come una tabella stretta.',
        'Fix: "Forma Selvatica" in Risorse di Classe non aveva un font diverso, era solo troppo in grassetto — uniformato alle altre risorse.',
      ],
      en: [
        'Combat and Reactions now share the same "card" style as Spells: each row reads as a card instead of a cramped table.',
        'Fix: "Wild Shape" in Class Resources didn\'t actually use a different font, it was just too bold — made consistent with the other resources.',
      ],
    },
  },
  {
    versione: '4.27.0',
    voci: {
      it: [
        'Colori standardizzati per tipo di informazione in Combattimento e Incantesimi: Gittata sempre blu, Durata viola, Tiro Salvezza/CD ambra, Danno rosso, Proprietà oro — stessa info, stesso colore ovunque.',
        'Fix: il badge "CD" nella tabella Combattimento a volte appariva verde invece che coerente con la colonna Note (dipendeva dal colore della classe).',
        'I filtri di Incantesimi (Tutti, Solo Preparati, Azione...) ora riempiono tutta la riga.',
        'Titoli delle sezioni principali (Combattimento, Magia, Azioni...) più grandi e distinti dai sottotitoli.',
      ],
      en: [
        'Standardized colors by information type in Combat and Spells: Range always blue, Duration purple, Saving Throw/DC amber, Damage red, Properties gold — same info, same color everywhere.',
        'Fix: the "DC" badge in the Combat table sometimes appeared green instead of matching the Notes column (it depended on the class color).',
        'Spell filters (All, Prepared only, Action...) now fill the whole row.',
        'Main section titles (Combat, Spells, Actions...) are bigger and visually distinct from sub-section titles.',
      ],
    },
  },
  {
    versione: '4.24.0',
    voci: {
      it: [
        'Equipaggiamento meno affollato: un oggetto senza contenitore/effetto/utilizzi attivi mostra solo il cestino e un bottone "⋯" per aprire le altre azioni, invece delle 4 icone sempre visibili.',
      ],
      en: [
        'Less cluttered Equipment: an item with no active container/effect/uses now shows just the trash icon and an "⋯" button to reveal the other actions, instead of all 4 icons always on.',
      ],
    },
  },
  {
    versione: '4.23.0',
    voci: {
      it: [
        'Fix leggibilità: il colore del testo secondario nel tema chiaro (e nei preset Mare/Montagna) era troppo chiaro rispetto alle linee guida di accessibilità; scurito leggermente.',
        'Aggiunte etichette per screen reader ai bottoni "chiudi" e "rimuovi" che avevano solo un\'icona.',
        'Verificati incantesimi, alias e privilegi di classe: nessun errore trovato oltre ai talenti già corretti.',
      ],
      en: [
        'Readability fix: secondary text color in the light theme (and Sea/Mountain presets) was too light per accessibility guidelines; darkened slightly.',
        'Added screen reader labels to icon-only "close" and "remove" buttons.',
        'Verified spells, aliases and class features: no errors found beyond the feats already fixed.',
      ],
    },
  },
  {
    versione: '4.21.0',
    voci: {
      it: [
        'Tolti 3 talenti duplicati (stesso talento sotto due nomi diversi): Allerta/Vigile, Attaccante Selvaggio/Mente Rapida, Grande Maestro d\'Armi/Maestro delle Armi Grandi. Verificati tutti i tratti di specie: nessuna voce inventata.',
        'Scala dei font consolidata: da 24 taglie diverse a una decina di taglie fisse coerenti.',
      ],
      en: [
        'Removed 3 duplicate feats (same feat under two names): Alert (two Italian names), Savage Attacker (two Italian names), Great Weapon Master (two Italian names). Verified all species traits: no fabricated entries found.',
        'Consolidated font scale: from 24 different sizes down to about ten consistent fixed sizes.',
      ],
    },
  },
  {
    versione: '4.20.0',
    voci: {
      it: [
        'Angoli decorati: fix definitivo, restano visibili E nella posizione giusta anche a sezione chiusa (il fix precedente li spostava male).',
        'Trasformazioni integrate: niente più bottoni dedicati in Azioni. Forma Selvatica si apre dalla sua risorsa in Risorse di Classe, Metamorfosi da un bottone sulla riga dell\'incantesimo in Incantesimi.',
        'Equipaggiamento: filtri uniti in una sola riga, le due "Tutti" (vista/tipo) ora hanno icone diverse.',
        'Font minimi alzati a 10,5px in tutta l\'app: primo passo sulla leggibilità.',
      ],
      en: [
        'Corner decorations: proper fix — they now stay visible AND correctly positioned when a section is collapsed (the earlier fix mispositioned them).',
        'Transformations are now integrated instead of dedicated buttons: Wild Shape opens from its resource in Class Resources, Polymorph from a button on the spell\'s own row in Spells.',
        'Equipment: filters merged into a single row; the two "All" filters (view/type) now use different icons.',
        'Minimum font size raised to 10.5px app-wide: first step on readability.',
      ],
    },
  },
  {
    versione: '4.19.0',
    voci: {
      it: [
        'Randello Incantato ora nasconde automaticamente Randello e Bastone Ferrato dalla tabella Combattimento (arma non incantata ridondante).',
        'Incantesimi: gli slot di livello mostrano una frazione leggibile (es. "3/4") accanto al titolo del livello; il conteggio Preparati è sceso nell\'intestazione del 1° Livello.',
        'Abilità: tolto il tasto ℹ️ separato, ora basta cliccare sul nome dell\'abilità per aprire la guida (CD, sinergie strumenti).',
      ],
      en: [
        'Shillelagh (Randello Incantato) now automatically hides the un-enchanted Club/Quarterstaff from the Combat table.',
        'Spells: level slots now show a readable fraction (e.g. "3/4") next to the level title; the Prepared count moved down into the 1st Level header.',
        'Skills: removed the separate ℹ️ button — click the skill name to open the guide (DCs, tool synergies).',
      ],
    },
  },
  {
    versione: '4.18.0',
    voci: {
      it: [
        'Tolto il bottone "Scegli in Level Up" sempre visibile nei Trucchetti: resta solo l\'avviso quando c\'è ancora qualcosa da scegliere.',
        'Poteri: i modificatori ora possono avere un bersaglio libero (es. "Vantaggio ai TS Carisma"), non solo Velocità/CA/Iniziativa/PF Massimi. L\'etichetta del bersaglio è sempre visibile nel chip.',
        'Poteri: il titolo della sezione ora specifica "(regole homebrew)" per chiarire a cosa serve.',
      ],
      en: [
        'Removed the always-visible "Choose in Level Up" button in Cantrips: only the warning remains when something is still missing.',
        'Powers: modifiers can now target anything (e.g. "Advantage on CHA saves"), not just Speed/AC/Initiative/Max HP. The target label is always visible on the chip.',
        'Powers: the section title now says "(homebrew rules)" to clarify its purpose.',
      ],
    },
  },
  {
    versione: '4.17.0',
    voci: {
      it: [
        'Fix: la colonna Note di Combattimento/Reazioni non ripete più due volte la stessa informazione (badge + testo per esteso). Quando i badge bastano, resta solo una matita ✏️ per modificare la nota.',
        'Fix: il tooltip dei tasti non si sovrappone più ai titoli di sezione appena sopra.',
      ],
      en: [
        'Fix: the Combat/Reactions Note column no longer repeats the same info twice (badges + full text). When badges already cover it, only an ✏️ pencil remains to edit the note.',
        'Fix: button tooltips no longer overlap section titles right above them.',
      ],
    },
  },
  {
    versione: '4.16.0',
    voci: {
      it: [
        'Sezione Azioni semplificata: restano sempre visibili solo Azione, Azione Bonus, Reazione, Movimento e Nuovo Turno. Tattiche, Copertura, Interazione Oggetto e Potenziamenti di Classe sono ora in un pannello "Altre opzioni" a comparsa (chiuso di default). Primo passo del redesign sezione per sezione.',
      ],
      en: [
        'Simplified Actions section: only Action, Bonus Action, Reaction, Movement and New Turn stay always visible. Tactics, Cover, Object Interaction and Class Powers now live in a collapsible "More options" panel (closed by default). First step of the section-by-section redesign.',
      ],
    },
  },
  {
    versione: '4.15.0',
    voci: {
      it: [
        'Tolta la sezione "Accessibilità" (Lettura Facilitata, Modalità Minimale, Dimensione Testo): la semplificazione dell\'app riparte dalla radice, sezione per sezione, non da un\'opzione a parte.',
        'Titoli di sezione (Incantesimi, Trucchetti, Combattimento, Privilegi, Poteri...) ora SEMPRE centrati, anche a sezione ridotta.',
        'Fix: gli angoli decorati delle sezioni non sparivano più quando una sezione è chiusa.',
        'Fix: il tooltip dei tasti non "salta" più da sopra a sotto quando compare vicino al bordo alto dello schermo.',
      ],
      en: [
        'Removed the "Accessibility" section (Easy Reading, Minimal Mode, Text Size): app simplification now happens at the root, section by section, not as a separate toggle.',
        'Section titles (Spells, Cantrips, Combat, Features, Powers...) are now ALWAYS centered, even when collapsed.',
        'Fix: section corner decorations no longer disappear when a section is collapsed.',
        'Fix: button tooltips no longer jump from above to below when appearing near the top edge of the screen.',
      ],
    },
  },
  {
    versione: '4.14.0',
    voci: {
      it: [
        'I trucchetti si scelgono ora nel Level Up (non più con un bottone a parte in Incantesimi).',
        'Fix regole: danno subito a 0 PF ora fa scattare davvero il fallimento automatico ai TS Morte (e la morte istantanea se il danno in eccesso è troppo alto) — prima non succedeva mai.',
        'Fix: il TS di Concentrazione ora scatta anche applicando danno dal Tracker di Combattimento, non solo dai tasti rapidi in scheda.',
        'Trasformazioni sempre visibili (non più un pannello da aprire); tolta la scritta "Tavolo dei Dadi" duplicata nel Menu Iniziale.',
      ],
      en: [
        'Cantrips are now chosen in Level Up (no longer a separate button in Spells).',
        'Rules fix: taking damage at 0 HP now actually triggers the automatic death save failure (and instant death on massive overkill) — it never did before.',
        'Fix: the Concentration save now also triggers when applying damage from the Combat Tracker, not just the quick buttons on the sheet.',
        'Transformations always visible (no longer a panel to open); removed the duplicate "Tavolo dei Dadi" text in the Main Menu.',
      ],
    },
  },
  {
    versione: '4.13.0',
    voci: {
      it: [
        'Nuovo interruttore "Modalità Minimale" (Sistema → Leggibilità): nasconde i dettagli tecnici secondari nelle righe di Combattimento/Incantesimi e ingrandisce leggermente il testo. Opzionale, da provare.',
      ],
      en: [
        'New "Minimal Mode" toggle (System → Readability): hides secondary technical details on Combat/Spell rows and slightly enlarges text. Optional, give it a try.',
      ],
    },
  },
  {
    versione: '4.12.0',
    voci: {
      it: [
        'Nei popup Forma Selvatica/Metamorfosi le creature sono ora raggruppate in cartelle per GS crescente (alfabetiche dentro ogni gruppo), invece di un\'unica griglia lunga.',
      ],
      en: [
        'In the Wild Shape/Metamorphosis popups, creatures are now grouped into folders by increasing CR (alphabetical within each group) instead of one long grid.',
      ],
    },
  },
  {
    versione: '4.11.0',
    voci: {
      it: [
        'Nuovo bottone "🐾 Evoca" sugli incantesimi di evocazione: apre subito il catalogo giusto (Bestie o Evocazioni) per scegliere la creatura, senza dover cercare la sezione Compagni a mano.',
      ],
      en: [
        'New "🐾 Summon" button on summoning spells: opens the right catalog (Beasts or Summons) straight away to pick the creature, no more hunting for the Companions section.',
      ],
    },
  },
  {
    versione: '4.10.0',
    voci: {
      it: [
        'Trasformazioni più snelle: niente più griglia di 40-60 creature sempre aperta in scheda. Ora "Forma Selvatica" e "Metamorfosi" sono due bottoni compatti, ciascuno apre il proprio popup con la lista e le regole giuste.',
      ],
      en: [
        'Leaner Transformations: no more a 40-60 creature grid always open on the sheet. "Wild Shape" and "Metamorphosis" are now two compact buttons, each opening its own popup with the right list and rules.',
      ],
    },
  },
  {
    versione: '4.9.0',
    voci: {
      it: [
        'Fix: i Druidi ora possono sfogliare la Metamorfosi (prima potevano solo la Forma Selvatica, con GS max molto più basso) — Gorilla Gigante e Tirannosauro Rex ora raggiungibili.',
        'Fix: il contatore Forma Selvatica/Metamorfosi ora scala davvero quando la usi; se hai finito gli utilizzi il bottone si disabilita.',
        'Creature di Forma Selvatica/Metamorfosi in ordine alfabetico; campi Sesso/Razza nel Profilo non si troncano più.',
        'Note della tabella Combattimento divise in tag (Gittata, Durata, Tiro Salvezza, Proprietà) invece di un unico blocco di testo; le Reazioni mostrano Innesco/Effetto separati.',
      ],
      en: [
        'Fix: Druids can now browse Metamorphosis too (previously only Wild Shape, with a much lower CR cap) — Giant Ape and Tyrannosaurus Rex now reachable.',
        'Fix: the Wild Shape/Metamorphosis counter now actually decreases on use; the button disables once uses run out.',
        'Wild Shape/Metamorphosis creatures now sorted alphabetically; Sex/Race fields on the Profile no longer get clipped.',
        'Combat table notes split into tags (Range, Duration, Saving Throw, Property) instead of one text block; Reactions show Trigger/Effect separately.',
      ],
    },
  },
  {
    versione: '4.8.0',
    voci: {
      it: [
        'Il tocco "vecchio manuale" ora è fisso su tutta l\'app (non più un\'Ambientazione a scelta): titoli in font Cinzel, pannelli con texture carta e doppio filetto, sempre presenti qualunque colore/Ambientazione tu scelga.',
      ],
      en: [
        'The "old rulebook" touch is now fixed across the whole app (no longer a selectable Setting): Cinzel titles, paper-textured panels with a double frame, always present whatever color/Setting you pick.',
      ],
    },
  },
  {
    versione: '4.7.0',
    voci: {
      it: [
        'Nuova Ambientazione "📜 Vintage" (Luogo → Ambientazione): palette ispirata ai vecchi manuali D&D e titoli con font decorativo Cinzel, autoospitato e disponibile offline come il resto dell\'app.',
      ],
      en: [
        'New "📜 Vintage" Setting (Place → Setting): palette inspired by old D&D rulebooks, with section titles in the decorative Cinzel font — self-hosted and available offline like the rest of the app.',
      ],
    },
  },
  {
    versione: '4.6.3',
    voci: {
      it: [
        'Uniformato il nome della trasformazione del Druido: era "Forma Bestiale" nel tasto/banner ma "Forma Selvatica" nella risorsa di classe automatica, facendo sembrare due abilità diverse. Ora dice sempre "Forma Selvatica" (il termine ufficiale).',
      ],
      en: [
        'Unified the Druid transformation name: it said "Beast Form" in the button/banner but "Wild Shape" in the auto-generated class resource, looking like two different features. Now it always says "Wild Shape" (the official term).',
      ],
    },
  },
  {
    versione: '4.6.2',
    voci: {
      it: [
        'Tutte le sagome Forma Bestiale/Metamorfosi ora sono vere icone coerenti tra loro (prima le 15 originali erano forme generiche quasi identiche): sistemate anche Coccodrillo e Squalo, che non ne avevano mai avuta una vera.',
      ],
      en: [
        'All Wild Shape/Polymorph silhouettes are now real, consistent icons (the original 15 were near-identical generic shapes): also fixed Crocodile and Shark, which never had a proper icon before.',
      ],
    },
  },
  {
    versione: '4.6.1',
    voci: {
      it: [
        'Illustrazioni Forma Bestiale/Metamorfosi migliorate: una quindicina di creature (Rana, Granchio, Elefante, Gorilla, Triceratopo...) ora hanno una sagoma propria invece di una categoria riciclata.',
      ],
      en: [
        'Improved Wild Shape/Polymorph artwork: about fifteen creatures (Frog, Crab, Elephant, Gorilla, Triceratops...) now have their own silhouette instead of a reused category.',
      ],
    },
  },
  {
    versione: '4.6.0',
    voci: {
      it: [
        'Sezione "Trasformazioni" migliorata: Forma Bestiale e Metamorfosi ora hanno liste creature separate (GS diversi tra le due), con un interruttore 🐾/🔮 per passare dall\'una all\'altra. Aggiunte Gorilla Gigante e Tirannosauro Rex, prima assenti dal catalogo.',
        'In Forma Bestiale/Metamorfosi ora si vedono tutte e sei le caratteristiche (non solo quelle sostituite). Il tasto per tornare in sé si chiama "Torna alla Forma Normale" invece di "Ritorna Umanoide". Corrette una quindicina di illustrazioni generate che mostravano la sagoma sbagliata.',
      ],
      en: [
        'Improved "Transformations" section: Wild Shape and Polymorph now have separate creature lists (different CR rules), with a 🐾/🔮 switch between them. Added Giant Ape and Tyrannosaurus Rex, missing from the catalog before.',
        'While Wild Shaped/Polymorphed you now see all six characteristics, not just the replaced ones. The revert button is now "Revert to Normal Form" instead of "Revert to Humanoid". Fixed about fifteen generated artworks that showed the wrong silhouette.',
      ],
    },
  },
  {
    versione: '4.5.0',
    voci: {
      it: [
        'Aggiunta la Metamorfosi (Polymorph) accanto alla Forma Bestiale: dalla scheda di una creatura nel Bestiario/Compendio, il tasto "🔮 Metamorfosi" sostituisce tutte e sei le caratteristiche (comprese quelle mentali) invece delle sole Forza/Destrezza/Costituzione. PF separati, ritratto sostituibile e pannello statistiche/azioni identici alla Forma Bestiale; le due trasformazioni sono mutuamente esclusive.',
      ],
      en: [
        'Added Polymorph (Metamorphosis) alongside Wild Shape: from a creature\'s card in the Bestiary/Compendium, the "🔮 Polymorph" button replaces all six characteristics (including mental ones) instead of just Strength/Dexterity/Constitution. Separate HP pool, swappable portrait, and the same stats/actions panel as Wild Shape; the two transformations are mutually exclusive.',
      ],
    },
  },
  {
    versione: '4.4.0',
    voci: {
      it: [
        'Lo Sfinimento ora applica davvero le sue regole ai tiri, non solo a testo: nel 2024 −2 fisso per livello a ogni tiro di d20 e −1,5m di velocità; nel 2014 svantaggio alle prove dal livello 1, velocità dimezzata dal 2, svantaggio anche ad attacchi/salvezze dal 3, PF massimi dimezzati dal 4, velocità a 0 dal 5. Un badge "Sfin." avvisa su Velocità e PF Massimi quando è in corso.',
      ],
      en: [
        'Exhaustion now actually applies its effects to rolls, not just as text: in 2024 a flat −2 per level on every d20 roll and −5ft of speed; in 2014 disadvantage on ability checks from level 1, speed halved from level 2, disadvantage on attacks/saves too from level 3, max HP halved from level 4, speed 0 from level 5. A "Exh." badge flags Speed and Max HP when it applies.',
      ],
    },
  },
  {
    versione: '4.3.0',
    voci: {
      it: [
        'Fix trucchetti nascosti: un incantesimo già salvato sul personaggio ora compare sempre nella sezione Trucchetti/Incantesimi, anche se il catalogo non lo associa alla classe del filtro attivo (es. Morsa del Gelo per i Druidi).',
        'Aggiunta la nuova sezione "Poteri" dentro Privilegi, Tratti & Talenti: regole personalizzate del tavolo con contatori (collegati alle Risorse) e modificatori su Velocità/CA/Iniziativa/PF Massimi, con la fonte visibile su ogni bonus attivo.',
      ],
      en: [
        'Fixed hidden cantrips: a spell already saved on the character now always shows in the Cantrips/Spells section, even if the catalog does not list it for the active class filter (e.g. Frostbite for Druids).',
        'Added a new "Powers" section inside Features, Traits & Feats: custom table rules with counters (linked to Resources) and modifiers on Speed/AC/Initiative/Max HP, with the source shown on every active bonus.',
      ],
    },
  },
  {
    versione: '4.2.0',
    voci: {
      it: [
        'Aggiunto ESLint al progetto: la prima scansione ha stanato tre tiri di dado rotti (Ispirazione Bardica, una prova di abilita con vantaggio/svantaggio, il TS Concentrazione con Incantatore da Guerra chiamavano funzioni che non esistevano piu\' e non facevano nulla al click) e un pulsante "Backup su GitHub Token" che andava in errore silenzioso: tutti corretti.',
        'Rimossa una funzione di import PDF ormai morta e senza uso (il flusso vero passa da un\'altra funzione, ancora attiva).',
        'Ripulite decine di voci duplicate nei dizionari di traduzione e nelle descrizioni di incantesimi/privilegi: restavano da una passata precedente e rendevano il file piu\' pesante da mantenere senza cambiare nulla per chi gioca.',
      ],
      en: [
        'Added ESLint to the project: the first scan caught three broken dice rolls (Bardic Inspiration, an advantage/disadvantage skill check, the Concentration save with War Caster were calling functions that no longer existed and silently did nothing on click) and a "Backup to GitHub Token" button that failed silently: all fixed.',
        'Removed a dead, unused PDF-import function (the real flow goes through a different, still-active one).',
        'Cleaned up dozens of duplicate entries in the translation dictionaries and spell/feature descriptions: leftovers from an earlier pass that made the file heavier to maintain without changing anything for players.',
      ],
    },
  },
  {
    versione: '4.1.1',
    voci: {
      it: [
        'Fix Ricerca Rapida/Compendio: da tablet in su le 11 categorie non stavano tutte in riga ed erano irraggiungibili al mouse (nessuna barra di scorrimento visibile). Ora vanno a capo su schermi larghi; su telefono restano a scorrimento con il dito.',
      ],
      en: [
        'Fix Quick Search/Compendium: from tablet width up, the 11 categories did not all fit on one row and were unreachable with a mouse (no visible scrollbar). They now wrap on wide screens; on phone they still scroll by touch.',
      ],
    },
  },
  {
    versione: '4.1.0',
    voci: {
      it: [
        'Punti Ferita massimi finalmente modificabili: bastava un clic sul numero dopo la barra. Prima si poteva correggere solo il valore attuale.',
        'Nuova sezione Leggibilità nel menù: "Lettura facilitata" (carattere senza grazie, lettere e righe più distanziate, niente ombre né cornici) e tre misure di testo. Restano opzioni: chi vuole l\'aspetto da manoscritto non cambia nulla.',
      ],
      en: [
        'Maximum Hit Points are editable at last: just click the number after the bar. Only the current value could be corrected before.',
        'New Readability section in the menu: "Easy reading" (sans-serif type, wider letter and line spacing, no shadows or frames) and three text sizes. Both are options: the manuscript look stays the default.',
      ],
    },
  },
  {
    versione: '4.0.80',
    voci: {
      it: [
        'Fix Guanti/Immagini/Sistema: nome Guanti stabile (niente più oscillazione Forza/Potere, FOR 19 garantito), recupero immagini orfane funzionante, rimosso il doppione ☁️ vicino alle notifiche.',
      ],
      en: [
        'Fix Gauntlets/Images/System: stable Gauntlets name (no more Forza/Potere flip-flop, STR 19 guaranteed), working orphan portrait recovery, removed duplicate ☁️ next to notifications.',
      ],
    },
  },
  {
    versione: '4.0.79',
    voci: {
      it: [
        'Fix Guanti Sintonia Verde: lo slot sintonia ora verde anche con Guanti Potere/Forza e freccia FOR 19 corretta.',
      ],
      en: [
        'Fix Gauntlets Attunement Green: attunement slot now green for Gauntlets Potere/Forza and arrow STR 19 fixed.',
      ],
    },
  },
  {
    versione: '4.0.78',
    voci: {
      it: [
        'Sync Semplificato: un solo tasto per sync (ultimo), animazione cloud al posto della spunta e Home standalone.',
      ],
      en: [
        'Sync Simplified: single sync button (last), cloud animation instead of checkmark and standalone Home.',
      ],
    },
  },
  {
    versione: '4.0.77',
    voci: {
      it: [
        'Fix Cloud Click: il badge ☁️ apre subito la sezione Cloud, non il menu iniziale.',
      ],
      en: [
        'Fix Cloud Click: ☁️ badge now opens Cloud section directly, not the main menu.',
      ],
    },
  },
  {
    versione: '4.0.76',
    voci: {
      it: [
        'Sintonia Auto-Allineata: gli oggetti magici equipaggiati con sintonia appaiono subito nei 3 slot con bordo verde, senza scrittura manuale.',
      ],
      en: [
        'Attunement Auto-Aligned: equipped magic items requiring attunement now auto-appear in the 3 slots with green border.',
      ],
    },
  },
  {
    versione: '4.0.75',
    voci: {
      it: [
        'Fix Guanti Equip: equipaggiare i Guanti ora aggiunge automaticamente la sintonia e la freccia FOR → 19 appare subito.',
      ],
      en: [
        'Fix Gauntlets Equip: equipping Gauntlets now auto-adds attunement and arrow STR → 19 shows immediately.',
      ],
    },
  },
  {
    versione: '4.0.74',
    voci: {
      it: [
        'Aggiornamento Automatico Universale: su Chrome, Safari e Firefox la nuova versione si installa e ricarica da sola entro ~20s senza tap su Aggiorna.',
      ],
      en: [
        'Universal Auto-Update: on Chrome, Safari and Firefox the new version installs and reloads automatically within ~20s without tapping Update.',
      ],
    },
  },
  {
    versione: '4.0.73',
    voci: {
      it: [
        'Bundle Ottimizzato: split chunk vendor/data5e/bestiario/regole per caricamento più rapido.',
      ],
      en: [
        'Bundle Optimized: split vendor/data5e/bestiary/rules chunks for faster loading.',
      ],
    },
  },
  {
    versione: '4.0.72',
    voci: {
      it: [
        'Sync Cloud Icona Colorata: rimosso testo Locale, resta solo ☁️ con bordo colorato (verde In tempo reale, giallo Locale, rosso Offline) come campanello notifiche.',
      ],
      en: [
        'Sync Cloud Colored Icon: removed Locale text, only ☁️ with colored border (green Live, yellow Local, red Offline) like notification bell.',
      ],
    },
  },
  {
    versione: '4.0.71',
    voci: {
      it: [
        'Fix P.E. Teorico & Immagini Orfane: livello teorico mai sotto attuale, recupero immagini perse anche da IndexedDB orfano per qualsiasi PG.',
      ],
      en: [
        'Fix XP Theoretical & Orphan Images: theoretical level never below actual, recovery of orphaned portraits from IndexedDB for any character.',
      ],
    },
  },
  {
    versione: '4.0.70',
    voci: {
      it: [
        'Nuvoletta Header Fissa: tooltip sezioni sempre sotto il tasto, senza salto sopra→sotto.',
      ],
      en: [
        'Header Tooltip Fixed: section tooltips always below button, no jump above→below.',
      ],
    },
  },
  {
    versione: '4.0.69',
    voci: {
      it: [
        'Fix Guanti FOR 19 & Immagini: Guanti ora riconosciuti anche come Potere Orchesco con freccia → 19 sempre visibile, recupero immagini orfane per qualsiasi PG.',
      ],
      en: [
        'Fix Gauntlets STR 19 & Images: Gauntlets now recognized as Potere Orchesco with arrow → 19, recovery of orphaned portraits for any character.',
      ],
    },
  },
  {
    versione: '4.0.68',
    voci: {
      it: [
        'Sesso/Allineamento + Sync + Incantesimi + Monete + P.E./Immagini: sesso allargato e allineamento stretto, badge sync stile notifiche (verde/giallo/rosso), costo slot in punti accanto agli slot e toggle Rituale, monete solo peso totale, P.E. allineati al livello e immagini recuperate.',
      ],
      en: [
        'Sex/Alignment + Sync + Spells + Coins + XP/Images: wider Sex and narrower Alignment, sync badge like notifications (green/yellow/red), slot cost in points next to slots and Ritual toggle, coins weight only, XP aligned and images recovered.',
      ],
    },
  },
  {
    versione: '4.0.67',
    voci: {
      it: [
        'Vaelion P.E. & Immagini: P.E. corretti per livello 10 (64000) e Wendell 6 (14000), recupero automatico immagini perse da snapshot e garanzia equip Guanti FOR 19 con freccia → 19 sempre visibile.',
      ],
      en: [
        'Vaelion XP & Images: XP fixed for level 10 (64000) and Wendell 6 (14000), auto-recovery of lost portraits from snapshots and guaranteed Gauntlets STR 19 arrow.',
      ],
    },
  },
  {
    versione: '4.0.66',
    voci: {
      it: [
        'Ordine Alfabetico Completo: tutti i sottomenu ora in ordine A-Z, incluse le sottoclassi nella sezione multiclasse.',
      ],
      en: [
        'Full Alphabetical Order: all dropdowns now A-Z, including subclasses in multiclass section.',
      ],
    },
  },
  {
    versione: '4.0.65',
    voci: {
      it: [
        'Fix Wendell Allineamento: "Buono Caotico" corretto in "Caotico Buono" + normalizzazione automatica per tutte le schede esistenti.',
      ],
      en: [
        'Fix Wendell Alignment: "Buono Caotico" corrected to "Caotico Buono" with auto-normalization for existing sheets.',
      ],
    },
  },
  {
    versione: '4.0.64',
    voci: {
      it: [
        'Colori Classe Ridisegnati: Guerriero rosso/bronzo, Ladro nero, Monaco zafferano/bianco, Stregone viola, Warlock nero/viola, Artefice rame/bronzo, Druido verde-marrone e Ranger verde foresta.',
      ],
      en: [
        'Class Colors Redesigned: Fighter red/bronze, Rogue black, Monk saffron/white, Sorcerer purple, Warlock black/purple, Artificer copper/bronze, Druid green-brown and Ranger forest green.',
      ],
    },
  },
  {
    versione: '4.0.63',
    voci: {
      it: [
        'Animazioni diffuse: Level Up pronto e turno in combattimento ora pulsano come la campanella delle notifiche.',
      ],
      en: [
        'Animations extended: Level Up ready and combat turn now pulse like notification bell.',
      ],
    },
  },
  {
    versione: '4.0.62',
    voci: {
      it: [
        'Notifiche solo Campanello & Fix Vaelion Trucchetti: rimosso numero dalle notifiche (resta solo 🔔 animata), Vaelion ora 5 trucchetti senza alert.',
      ],
      en: [
        'Notifications Bell Only & Vaelion Cantrips Fix: removed count from notifications (only 🔔 animated), Vaelion now 5 cantrips without alert.',
      ],
    },
  },
  {
    versione: '4.0.61',
    voci: {
      it: [
        'Vaelion 5.0 & Fix Equip: Vaelion ora in 5.0 (2014), Guanti della Forza Orchesca sempre equipaggiati e in sintonia, rimosso omino che corre dai salti.',
      ],
      en: [
        'Vaelion 5.0 & Equip Fix: Vaelion now on 5.0 (2014), Gauntlets always equipped/attuned, removed runner emoji from jumps.',
      ],
    },
  },
  {
    versione: '4.0.60',
    voci: {
      it: [
        'Fix Immagine Vaelion & Campanello: deduplica intelligente che conserva ritratto e mappa del PG più completo; campanello notifiche resta animato finché ci sono modifiche.',
      ],
      en: [
        'Fix Vaelion Image & Bell: smart deduplication keeps portrait/map of most complete character; notification bell stays animated while changes pending.',
      ],
    },
  },
  {
    versione: '4.0.59',
    voci: {
      it: [
        'Deduplica Automatica PG: al caricamento rimuove i doppioni con stesso nome (es. import ripetuto), mantenendo solo il primo.',
      ],
      en: [
        'Auto-Deduplicate Characters: on load removes duplicates with same name, keeping only the first.',
      ],
    },
  },
  {
    versione: '4.0.58',
    voci: {
      it: [
        'Tracciatore P.E.: sezione informazioni allineata e centrata con il Livello Attuale per simmetria perfetta.',
      ],
      en: [
        'XP Tracker: info section aligned and centered with Current Level for perfect symmetry.',
      ],
    },
  },
  {
    versione: '4.0.57',
    voci: {
      it: [
        'Profilo: Allineamento stretto per dare più spazio alla Razza/Specie + Combattimento: solo incantesimi con danni via TS o tiro per colpire (TS con danni + attacchi con danni).',
      ],
      en: [
        'Profile: narrowed Alignment for Species/Race + Combat: only damage spells via save or attack roll (TS + attack with damage).',
      ],
    },
  },
  {
    versione: '4.0.56',
    voci: {
      it: [
        'Tracciatore P.E. Allineato: livello attuale centrato nel riquadro di riepilogo per simmetria con il prossimo livello.',
      ],
      en: [
        'XP Tracker Aligned: current level centered in summary card for symmetry with next level.',
      ],
    },
  },
  {
    versione: '4.0.55',
    voci: {
      it: [
        'Pulizia Anagrafica & Combattimento Mirato: rimosse emoticon da sesso/razza/taglia/allineamento e da Compagni/Famigli, bordi uniformati su tutte le tendine, titolo Movimento/Salti dinamico 5.5/5e, incantesimi in combattimento solo con danni via tiro o CD, tasti Monete rinominati Converti in MR/MA e Converti in MP.',
      ],
      en: [
        'Clean Profile & Focused Combat: removed emojis from sex/species/size/alignment and Companions, unified dropdown borders, Movement/Jumps title dynamic 5.5/5e, combat spells only with damage via roll or save, coin buttons renamed Convert to CP/SP and Convert to PP.',
      ],
    },
  },
  {
    versione: '4.0.54',
    voci: {
      it: [
        'Scaling Trucchetti & Combattimento Rifinito: scaling automatico dei danni dei trucchetti con il livello del PG (5/11/17), tiro rapido danni e critici con raddoppio dadi, forme bestiali preferite (⭐) con gestione corretta dell\'overflow danni, Combat Tracker pulito e filtri rapidi a pillole per l\'inventario.',
      ],
      en: [
        'Cantrip Level Scaling & Combat Refinements: automatic cantrip damage dice scaling with character level (5/11/17), quick damage and critical hit rolling, favorite beast forms (⭐) with PHB damage overflow handling, cleaner Combat Tracker, and pill category filters for inventory.',
      ],
    },
  },
  {
    versione: '4.0.53',
    voci: {
      it: [
        'Tavolo dei Dadi su Richiesta & Versione in Vista: rimossa la barra fissa dei dadi per dare massimo spazio alla scheda. I dadi (d4–d100, formule e cronologia) sono ora accessibili dal tasto 🎲 nella sezione Sessione. La versione dell\'app è ora sempre visibile nel riquadro Profilo.',
      ],
      en: [
        'On-Demand Dice Roller & Always Visible Version: persistent top dice bar converted to a dedicated 🎲 button in the Session toolbar. App version is now always in plain sight in the Profile panel header.',
      ],
    },
  },
  {
    versione: '4.0.52',
    voci: {
      it: [
        'Nuovo Design Toolbar & Anagrafica Flessibile: micro-badge satinati con icone per i 3 blocchi della barra superiore e proporzioni dinamiche dei campi anagrafica (più spazio a Sottoclasse e Background, campi compatti per Taglia e P.E.).',
      ],
      en: [
        'New Toolbar Design & Dynamic Character Info: satin micro-badges with icons for toolbar blocks and proportional responsive layout for character info fields.',
      ],
    },
  },
  {
    versione: '4.0.51',
    voci: {
      it: [
        'Risoluzione Errore di Caricamento: corretto il riferimento anticipato all\'inizializzazione dei filtri e delle etichette incantesimo all\'avvio dell\'applicazione.',
      ],
      en: [
        'Loading Error Fix: resolved initialization timing for spell filters and spell tags on application startup.',
      ],
    },
  },
  {
    versione: '4.0.50',
    voci: {
      it: [
        'Diario di Sessione nella Toolbar: la sezione Diario non è più in fondo alla scheda ma è ora accessibile direttamente dal tasto 📜 nel blocco "SESSIONE" della toolbar, aprendo un pannello modale dedicato e lasciando la scheda più pulita e ordinata.',
      ],
      en: [
        'Session Journal in Toolbar: the Journal section is no longer at the bottom of the sheet but now opens directly via the 📜 button in the "SESSION" toolbar block in a dedicated modal panel, keeping the sheet clean and organized.',
      ],
    },
  },
  {
    versione: '4.0.49',
    voci: {
      it: [
        'Design Tiri Morte & Filigrana Carisma: caselle Successi/Fallimenti ridisegnate, pulsanti e testi ingranditi e meglio spaziati per sfruttare l\'intero riquadro; incrementata la visibilità dell\'icona teatrale 🎭 di sfondo per la caratteristica Carisma.',
      ],
      en: [
        'Death Saves Layout & Charisma Watermark: redesigned Success/Failure boxes, larger and well-spaced typography/buttons to fully leverage the box space; enhanced visibility of the 🎭 theatrical mask background watermark for Charisma.',
      ],
    },
  },
  {
    versione: '4.0.48',
    voci: {
      it: [
        'Organizzazione Toolbar & Combattimento: 3 blocchi con etichette (Gestione Scheda, Sistema, Sessione), filtri incantesimi riorganizzati, toggle per mostrare/nascondere le armi in combattimento, effetto Perla del Potere con recupero slot interattivo e diciture effetti semplificate.',
      ],
      en: [
        'Toolbar & Combat Layout: 3 labeled blocks (Sheet Management, System, Session), reorganized spell filters, toggle for weapons visibility in combat table, Pearl of Power effect with interactive spell slot recovery, and simplified effect labels.',
      ],
    },
  },
  {
    versione: '3.9.91',
    voci: {
      it: [
        'Nomi PG con Iniziale Maiuscola & Raggruppamento Archivio DM: forzatura automatica della prima lettera maiuscola per tutti i personaggi (creazione, import e modifica) e raggruppamento intelligente delle versioni dello stesso personaggio per nome nell\'Archivio DM.',
      ],
      en: [
        'Capitalized Character Names & DM Archive Grouping: automatic initial capitalization for character names across creation, import, and editing; robust name-based grouping of character versions in DM Archive.',
      ],
    },
  },
  {
    versione: '3.9.90',
    voci: {
      it: [
        'Pulsante "⚡ Correggi tutto" nelle Notifiche: aggiunto a fine riquadro delle notifiche il pulsante dedicato per applicare con un solo click tutte le correzioni disponibili (competenze mancanti, tiri salvezza, rimozione abilità extra e bonus competenza).',
      ],
      en: [
        '"⚡ Fix all" Button in Notifications: added a dedicated button at the bottom of the notification box to apply all available character fixes with a single click (missing skills, saving throws, removing extra skills, and proficiency bonus).',
      ],
    },
  },
  {
    versione: '3.9.89',
    voci: {
      it: [
        'Sistema di Validazione Regole D&D 2014/2024 Potenziato: verifica rigorosa del budget competenze (inclusi bonus multiclasse per Ladro, Bardo e Ranger), allineamento automatico del Bonus Competenza al livello totale del PG e controllo del tetto massimo di incantesimi preparati/conosciuti.',
      ],
      en: [
        'Enhanced D&D 2014/2024 Rulebook Validation Engine: strict skill proficiency budget check (including multiclass bonuses for Rogue, Bard, and Ranger), total level proficiency bonus alignment, and prepared/known spell limit enforcement.',
      ],
    },
  },
  {
    versione: '3.9.88',
    voci: {
      it: [
        'Modificatori Rapidi PF Potenziati: aggiunti pulsanti veloci -20, -10, -5, -1 per il danno e +1, +5, +10, +20 per la cura sotto la barra della vita del personaggio.',
      ],
      en: [
        'Expanded Quick HP Modifiers: added fast -20, -10, -5, -1 damage buttons and +1, +5, +10, +20 healing buttons right under the character health bar.',
      ],
    },
  },
  {
    versione: '3.9.87',
    voci: {
      it: [
        'Pulsante "Correggi" anche per Avvisi Gialli: ora è possibile correggere/rimuovere con un click sia le competenze mancanti (avvisi rossi) sia le abilità segnate prive di fonte o in eccesso (avvisi gialli).',
      ],
      en: [
        '"Fix" Button on Yellow Warnings: you can now one-click fix/remove extra or unsourced skill proficiencies (yellow warnings) as well as apply missing ones (red warnings).',
      ],
    },
  },
  {
    versione: '3.9.86',
    voci: {
      it: [
        'Miglioramento Import da Fantasy Grounds: istruzioni AI rafforzate per distinguere con precisione le abilità con stella dorata (competenza/maestria) da quelle con stella grigia (non competenti), evitando importazioni di competenze non possedute.',
      ],
      en: [
        'Fantasy Grounds Import Enhancement: reinforced AI vision instructions to strictly identify gold star proficiencies/expertise vs gray unproficient stars, preventing false skills from being imported.',
      ],
    },
  },
  {
    versione: '3.9.85',
    voci: {
      it: [
        'Uniformazione Completa Menu e Barra di Navigazione: nomi, icone e ordine delle azioni rapide nel menu principale (Cloud, Annulla, Importa, Esporta, Notifiche, Lingua) ora rispecchiano perfettamente i tasti della barra superiore.',
      ],
      en: [
        'Full Menu & Header Actions Uniformity: action labels, icons, and order in the main menu (Cloud, Undo, Import, Export, Notifications, Language) now perfectly mirror the top header buttons.',
      ],
    },
  },
  {
    versione: '3.9.84',
    voci: {
      it: [
        'Nuovo Menu Esporta & Stampa / Salva PDF Ufficiale: cliccando su "Esporta" si apre un menu con opzioni rapide per salvare in JSON, scaricare il backup completo, condividere il link o stampare/salvare in PDF con layout cartaceo D&D pulito a 2-3 pagine (formato A4 senza barre o elementi UI superflui).',
      ],
      en: [
        'New Export Menu & Print / Official PDF Sheet: clicking "Export" now opens a dropdown menu with quick options to save JSON, download full backup, share link, or print/save as a clean 2-3 page D&D official character sheet PDF (A4 format with no clutter).',
      ],
    },
  },
  {
    versione: '3.9.83',
    voci: {
      it: [
        'Evidenziazione e Correzione Rapida Competenze: le abilità e i tiri salvezza mancanti sono ora cerchiati in rosso direttamente sulla scheda con badge "⚠️ Manca", e il pannello Notifiche include i pulsanti "✓ Correggi" e "⚡ Correggi tutte" per applicarle istantaneamente.',
      ],
      en: [
        'Missing Proficiencies Highlighting & Quick Fix: missing skills and saving throws are now outlined in red on the sheet with a "⚠️ Manca" badge, and the Notifications panel features "✓ Fix" and "⚡ Fix all" buttons to apply them with one tap.',
      ],
    },
  },
  {
    versione: '3.9.82',
    voci: {
      it: [
        'Inventario Potenziato & Pozioni Rapide: filtri per tipo (Armi/Armature, Pozioni, Magici, Attrezzi) e tasto "Bevi" per consumare pozioni e curarsi automaticamente con tiro dadi integrato.',
        'Divisione Bottino Party: calcolatore per spartire equamente le monete tra i membri del gruppo mantenendo la propria quota.',
        'Soundboard Effetti Rapidi (SFX): pannello audio arricchito con effetti istantanei (Spada, Arco, Magia, Cura, Tuono, Monete, Campana, Porta).',
      ],
      en: [
        'Enhanced Inventory & Quick Potions: category filters (Weapons/Armor, Potions, Magic, Tools) and instant "Drink" button for potions with automated healing rolls.',
        'Party Loot Splitter: easy calculator to divide coins equally among party members and keep your share.',
        'Quick SFX Soundboard: instant sound effects panel (Sword, Bow, Magic, Heal, Thunder, Coins, Bell, Stone Door).',
      ],
    },
  },
  {
    versione: '3.9.81',
    voci: {
      it: [
        'Supporto Sottoclassi e Multiclasse: il riquadro Privilegi Sottoclasse e la relativa Panoramica ora mostrano e gestiscono automaticamente i privilegi per tutte le classi del personaggio con livello 3 o superiore (es. Ranger 6 / Ladro 3).',
      ],
      en: [
        'Multiclass Subclass Features Support: the Subclass Features panel and overview modal now automatically display and manage features for all character classes with level 3 or higher.',
      ],
    },
  },
  {
    versione: '3.9.80',
    voci: {
      it: [
        'Restyling Sezione Magia & Incantesimi: riprogettata la visualizzazione di Trucchetti e Incantesimi con card più pulite e ordinate, badge di preparazione chiari (⭐ Prep.) e pulsanti di tiro rapido integrati.',
      ],
      en: [
        'Magic & Spells Section Redesign: refined layout for Cantrips and Spelled levels with cleaner cards, clear preparation badges (⭐ Prep.), and integrated roll triggers.',
      ],
    },
  },
  {
    versione: '3.9.79',
    voci: {
      it: [
        'Auto-Compilazione Competenze e Addestramento all\'Import: quando si importa un personaggio, se l\'addestramento in armature/armi non è specificato nel file, l\'app lo deduce e compila automaticamente in base alla classe principale.',
      ],
      en: [
        'Automatic Proficiency & Training on Import: when importing a character without explicit training data, the app automatically populates armor and weapon proficiencies based on the character\'s class.',
      ],
    },
  },
  {
    versione: '3.9.78',
    voci: {
      it: [
        'Unione Intelligente Schermate Fantasy Grounds: caricando contemporaneamente più schermate (Main + Skills + Inventory), l\'app fonde automaticamente tutti i dati dando priorità alla scheda anagrafica e aggregando tutte le competenze e tiri salvezza.',
      ],
      en: [
        'Smart Fantasy Grounds Multi-Image Merge: importing multiple screenshots (Main + Skills + Inventory) automatically merges character data, prioritizing main stats and aggregating all skill proficiencies and saving throws.',
      ],
    },
  },
  {
    versione: '3.9.77',
    voci: {
      it: [
        'Apertura Automatica Scheda Importata: quando importi un personaggio (da JSON, PDF o immagine), l\'app lo seleziona e apre immediatamente a schermo la sua scheda aggiornata.',
      ],
      en: [
        'Auto-Open Imported Character: importing a character (JSON, PDF, or image) now immediately switches to and displays the newly imported sheet.',
      ],
    },
  },
  {
    versione: '3.9.76',
    voci: {
      it: [
        'Formattazione Selettore Personaggi: rimosso completamente il suffisso tra parentesi con il livello totale, lasciando la dicitura pulita con le sole classi e livelli (es. "Elevorn — Guerriero 1 / Ranger 6 / Ladro 3").',
      ],
      en: [
        'Character Selector Formatting: completely removed the parenthesized total level suffix, displaying only clean class names and levels.',
      ],
    },
  },
  {
    versione: '3.9.75',
    voci: {
      it: [
        'Pulizia Dicitura Livello nel Selettore: rimossa la ripetizione ridondante del livello "(Liv. X)" nei personaggi monoclasse, mostrandola solo nei multiclasse come livello totale.',
      ],
      en: [
        'Character Selector Level Label Cleanup: removed redundant "(Lvl X)" label for single-class characters, displaying it only for multiclass characters as total level.',
      ],
    },
  },
  {
    versione: '3.9.74',
    voci: {
      it: [
        'Esportazione Backup Consolidato Roster: "Esporta tutto" ora scarica unicamente il file completo del roster contenente tutti i personaggi insieme, evitando download multipli ridondanti.',
      ],
      en: [
        'Consolidated Roster Backup Export: "Export All" now exports solely the unified roster backup file containing all characters together, preventing redundant multiple downloads.',
      ],
    },
  },
  {
    versione: '3.9.73',
    voci: {
      it: [
        'Divisore Barra Azioni Personaggio: reso ben visibile e dorato il separatore verticale tra i tasti di gestione scheda (elimina, rinomina, aggiungi) e i tasti di utilità e mappa.',
      ],
      en: [
        'Character Toolbar Divider: enhanced visibility and styling for the vertical separator between character management buttons and utility/map tools.',
      ],
    },
  },
  {
    versione: '3.9.72',
    voci: {
      it: [
        'Miglioramento Gestione Ingombro e Borsa Conservante: risolto il falso avviso di ingombro quando è equipaggiata la Borsa Conservante o quando il carico rientra ampiamente nella capacità del personaggio.',
      ],
      en: [
        'Improved Encumbrance and Bag of Holding: fixed false encumbrance warnings when Bag of Holding is equipped or when weight is well within capacity.',
      ],
    },
  },
  {
    versione: '3.9.71',
    voci: {
      it: [
        'Auto-Equip Focus alla Creazione: quando crei un nuovo personaggio, il focus arcano, focus druidico, simbolo sacro o borsa componenti presente nella dotazione viene equipaggiato automaticamente nell\'inventario.',
      ],
      en: [
        'Auto-Equip Spell Focus on Creation: newly created characters will automatically have their starting arcane/druidic focus, holy symbol, or component pouch equipped.',
      ],
    },
  },
  {
    versione: '3.9.70',
    voci: {
      it: [
        'Correzione Colori Barra Ingombro: la barra e la scritta sono verdi se il peso è normale, arancioni quando si entra nello stato di ingombro (regola opzionale 5e), e rosse solo in caso di grave ingombro o sovraccarico.',
      ],
      en: [
        'Encumbrance Bar Color Fix: bar and label display green under normal load, orange when encumbered (optional 5e rule), and red only when heavily encumbered or overloaded.',
      ],
    },
  },
  {
    versione: '3.9.69',
    voci: {
      it: [
        'Esportazione Backup Completo Roster: "Esporta tutto" scarica un unico file consolidato contenente tutti i personaggi del roster e genera i singoli file di backup con intervalli temporizzati per evitare blocchi del browser.',
      ],
      en: [
        'Full Roster Backup Export: "Export all" now downloads a single consolidated file with all roster characters plus timed individual backup downloads.',
      ],
    },
  },
  {
    versione: '3.9.68',
    voci: {
      it: [
        'Risoluzione Spaziatura Anagrafica a Ritratto Chiuso: corretto il comportamento della griglia del Profilo quando il ritratto è collassato, eliminando l\'eccessivo spazio vuoto verticale tra i campi anagrafici.',
      ],
      en: [
        'Profile Grid Spacing Fix when Minimized: resolved excessive vertical gaps in character details when the portrait is collapsed.',
      ],
    },
  },
  {
    versione: '3.9.67',
    voci: {
      it: [
        'Grimorio Più Pulito: rimosso il simbolo ⓘ accanto al nome degli incantesimi; la spiegazione completa resta consultabile al passaggio del cursore o cliccando sul nome.',
      ],
      en: [
        'Cleaner Spellbook: removed ⓘ icon next to spell names; full spell text remains accessible via hover tooltip and direct click.',
      ],
    },
  },
  {
    versione: '3.9.66',
    voci: {
      it: [
        'Allineamento Competenze Vaelion: sincronizzate tutte le competenze in abilità (Addestrare Animali, Arcano, Intuizione, Medicina, Natura, Percezione, Sopravvivenza), tiri salvezza (Intelligenza, Saggezza), armature, armi e lingue con il formato numerico dell\'app.',
      ],
      en: [
        'Vaelion Proficiencies Synchronization: synchronized all skill proficiencies (Animal Handling, Arcana, Insight, Medicine, Nature, Perception, Survival), saving throws, armors, weapons and languages with the app format.',
      ],
    },
  },
  {
    versione: '3.9.65',
    voci: {
      it: [
        'Stile Uniforme Pulsante Cestino: rimosso il bordo colorato dal pulsante di eliminazione nell\'intestazione, uniformato agli altri pulsanti dell\'interfaccia.',
      ],
      en: [
        'Uniform Trash Button Style: removed colored border from the header delete button to match all other interface controls.',
      ],
    },
  },
  {
    versione: '3.9.64',
    voci: {
      it: [
        'Colori Dinamici Barra Ingombro: la barra dell\'ingombro è verde brillante se il PG non è ingombrato (<50%), arancione a metà/verso il limite, e rossa se ingombrato o sovraccarico.',
      ],
      en: [
        'Dynamic Encumbrance Bar Colors: the encumbrance gauge displays vivid green when unencumbered (<50%), orange at mid/threshold load, and red when encumbered or overloaded.',
      ],
    },
  },
  {
    versione: '3.9.63',
    voci: {
      it: [
        'Spiegazioni Incantesimi al Passaggio del Cursore: passando il mouse sul nome di qualsiasi incantesimo compare subito il tooltip con il testo integrale e l\'icona ⓘ cliccabile.',
      ],
      en: [
        'Spell Hover Explanations: hovering over any spell name now instantly shows a tooltip preview with the full rules text and a clickable ⓘ icon.',
      ],
    },
  },
  {
    versione: '3.9.62',
    voci: {
      it: [
        'Dicitura "Nessuna armatura" nella CA: uniformata la voce di selezione della Classe Armatura in conformità con la sezione Competenze.',
        'Pulizia Automatica Risorse Duplicate: unificate automaticamente le voci storiche (es. Punti Stregoneria Metamagia) nella risorsa ufficiale di classe.',
      ],
      en: [
        '“No Armor” AC Label: standardized the Armor Class selection label to match the Proficiencies section.',
        'Automatic Resource Deduplication: automatically merged legacy duplicate entries (e.g. Sorcery Points Metamagic) into official class resources.',
      ],
    },
  },
  {
    versione: '3.9.61',
    voci: {
      it: [
        'Risoluzione Schermata Bianca: corretto un errore nella valutazione della soglia d\'ingombro che bloccava il caricamento della scheda su dispositivi con personaggi esistenti.',
      ],
      en: [
        'White Screen Fix: fixed an encumbrance threshold reference error that caused sheet crashes on existing character loads.',
      ],
    },
  },
  {
    versione: '3.9.60',
    voci: {
      it: [
        'Risoluzione Crash Segnalino Mappa: corretto il controllo di sicurezza sul segnalino mappa che causava un errore di caricamento in assenza di personaggi.',
      ],
      en: [
        'Map Marker Crash Fix: resolved safe-navigation check on the map marker component preventing launch errors on empty storage.',
      ],
    },
  },
  {
    versione: '3.9.59',
    voci: {
      it: [
        'Robustezza Avvio senza Personaggi: protette tutte le derivazioni di stato (incantesimi, abilità, caratteristiche) per consentire un rendering fluido della schermata iniziale anche con archivio locale azzerato.',
      ],
      en: [
        'Storage-Safe Startup: protected all derived state calculations (spells, skills, attributes) to ensure smooth rendering on clean browsers with no local characters.',
      ],
    },
  },
  {
    versione: '3.9.58',
    voci: {
      it: [
        'Risoluzione Schermata Bianca all\'Avvio: corretto un controllo sullo stato del personaggio attivo che causava schermata bianca quando il browser non aveva ancora personaggi salvati in memoria.',
      ],
      en: [
        'Fix White Screen on Launch: resolved a state check error that caused a blank screen when the browser had no characters saved in storage yet.',
      ],
    },
  },
  {
    versione: '3.9.57',
    voci: {
      it: [
        'Indicatore Cloud con Allerta Rosso: quando i dati non sono sincronizzati sul Cloud o sono salvati solo localmente, il pulsante Cloud mostra il punto esclamativo rosso (❗).',
      ],
      en: [
        'Red Cloud Alert Indicator: when data is unsynced or only stored locally, the Cloud button displays a red exclamation mark (❗).',
      ],
    },
  },
  {
    versione: '3.9.56',
    voci: {
      it: [
        'Filtro Sezione Famigli & Evocazioni: il menu delle creature evocate compare solo per i personaggi che hanno effettivamente incantesimi di evocazione nel grimorio o sono Warlock del Patto della Catena, e la Forma Selvatica rimane dedicata al Druido.',
      ],
      en: [
        'Filtered Familiars & Summons Section: the summoned creatures panel now only appears for characters that actually know conjuration/familiar spells or are Pact of the Chain Warlocks, keeping Wild Shape strictly dedicated to Druids.',
      ],
    },
  },
  {
    versione: '3.9.55',
    voci: {
      it: [
        'Colori Dinamici Barra di Ingombro: la barra dell\'ingombro è verde sotto il 50% di carico, diventa arancione quando raggiunge la metà/carico moderato, e rossa solo quando si è ingombrati o sovraccarichi.',
      ],
      en: [
        'Dynamic Encumbrance Bar Colors: the weight capacity bar is green under 50% load, turns orange around half/moderate load, and turns red only when encumbered or overloaded.',
      ],
    },
  },
  {
    versione: '3.9.54',
    voci: {
      it: [
        'Nuovo Design Sezione Diario di Sessione: interfaccia completamente ridisegnata con schede cronaca eleganti, testata moderna, tag rapidi D&D (👤 PNG, 📜 Quest, 🗺️ Luoghi, 💰 Bottino, ⚔️ Scontri) e anteprima rapida ad apertura fluida.',
      ],
      en: [
        'New Session Journal Design: completely revamped UI featuring elegant chronicle cards, modern header, rapid D&D tags (👤 NPC, 📜 Quest, 🗺️ Locations, 💰 Loot, ⚔️ Combats) and smooth expanding preview.',
      ],
    },
  },
  {
    versione: '3.9.53',
    voci: {
      it: [
        'Indicatore Cloud con Spunta e Avviso: il pulsante Cloud mostra ora una spunta verde (✓) quando la sincronizzazione automatica è attiva e un avviso (⚠️) se i dati sono salvati solo localmente.',
      ],
      en: [
        'Cloud Indicator with Checkmark and Warning: the Cloud button now shows a green checkmark (✓) when auto-sync is active and a warning (⚠️) if data is only stored locally.',
      ],
    },
  },
  {
    versione: '3.9.52',
    voci: {
      it: [
        'Famigli & Creature Evocate: aggiunta sezione dedicata con statblock completi per famigli (Gufo, Pseudodrago, Imp, Quasit) ed evocazioni magiche (Elementale del Fuoco, Spirito Guardiano), consultabili con un tocco.',
      ],
      en: [
        'Familiars & Summons: added dedicated section with full statblocks for familiars (Owl, Pseudodragon, Imp, Quasit) and magical summons (Fire Elemental, Spirit Guardian), accessible with one tap.',
      ],
    },
  },
  {
    versione: '3.9.51',
    voci: {
      it: [
        'Creazione Guidata con Anteprima Tiri Salvezza: nella creazione del personaggio viene ora mostrato il riepilogo in tempo reale dei Tiri Salvezza e delle competenze in armi/armature associate alla classe scelta.',
      ],
      en: [
        'Character Creation Saving Throws Preview: the creation wizard now displays a live preview of class saving throws and weapon/armor proficiencies as soon as a class is selected.',
      ],
    },
  },
  {
    versione: '3.9.50',
    voci: {
      it: [
        'Sincronizzazione Tiri Salvezza contro Morte e PF: le modifiche a PF, PF temporanei e successi/fallimenti contro morte effettuate nel Combat Tracker si riflettono all\'istante in tempo reale sulla scheda del personaggio attivo.',
      ],
      en: [
        'Death Saves & HP Real-Time Sync: changes to HP, temp HP, and death save successes/failures inside the Combat Tracker now immediately reflect on the active character sheet.',
      ],
    },
  },
  {
    versione: '3.9.49',
    voci: {
      it: [
        'Condivisione con QR Code: nella finestra Stanza per la condivisione tra giocatori compare ora un QR Code inquadrabile con la fotocamera dello smartphone per entrare e caricare il personaggio al volo senza digitare.',
      ],
      en: [
        'QR Code Room Sharing: the temporary Room share window now displays a scannable QR Code to instantly join and import character sheets on mobile without typing.',
      ],
    },
  },
  {
    versione: '3.9.48',
    voci: {
      it: [
        'Generazione Rapida Mostri nel Combat Tracker: aggiunta la possibilità di inserire all\'istante creature e mostri dal bestiario (es. Lupi, Orsi, Coccodrilli, Ragnatele giganti) con CA, PF e iniziativa già calcolati per round di combattimento immediati.',
      ],
      en: [
        'Quick Monster Spawn in Combat Tracker: instantly add beasts and monsters from the bestiary (e.g. Wolves, Bears, Giant Spiders) with pre-calculated AC, HP, and initiative for rapid battle setup.',
      ],
    },
  },
  {
    versione: '3.9.47',
    voci: {
      it: [
        'Forma Selvatica & Bestiario Druido: sezione dedicata per Druidi (dal 2° livello) con catalogo interattivo di tutte le forme bestiali disponibili in base a livello e sottoclasse, statblock completo (CA, PF, caratteristiche, velocità, tratti e attacchi) e trasformazione con PF temporanei.',
      ],
      en: [
        'Wild Shape & Druid Bestiary: dedicated section for Druids (level 2+) with interactive beast catalogue filtered by level and subclass, full statblock display (AC, HP, abilities, speed, traits, attacks), and one-click transform with temporary HP.',
      ],
    },
  },
  {
    versione: '3.9.46',
    voci: {
      it: [
        'Inventario Zaino vs Equipaggiato: aggiunti filtri rapidi di visualizzazione (📦 Tutti, 🛡️ Indossati, 🎒 Nello Zaino) e conteggio dettagliato del peso indossato rispetto a quello stipato nello zaino.',
      ],
      en: [
        'Inventory Backpack vs Equipped: quick view filters (📦 All, 🛡️ Equipped, 🎒 In Backpack) and detailed weight breakdown for worn gear vs items stowed in backpack.',
      ],
    },
  },
  {
    versione: '3.9.45',
    voci: {
      it: [
        'Mobile Card View per Attacchi & Combattimento: su smartphone le tabelle di Azioni, Azioni Bonus e Reazioni diventano schede responsive touch-friendly con tiri dado immediati senza scorrimenti orizzontali.',
      ],
      en: [
        'Mobile Card View for Attacks & Combat: on mobile screens, Action, Bonus Action, and Reaction tables transform into touch-friendly cards with instant dice rolls and zero horizontal scroll.',
      ],
    },
  },
  {
    versione: '3.9.44',
    voci: {
      it: [
        'Filtri Rapidi Grimorio: aggiunte pillole di filtro rapido per incantesimi in combattimento (🎯 Tutti, ⭐ Solo Preparati, ⚡ Azione, ⏳ Azione Bonus, 🛡️ Reazione, 🧠 Concentrazione, 📜 Rituali).',
        'Interfaccia pulita: rimossi i banner persistenti di aggiornamento e archiviazione.',
      ],
      en: [
        'Spellbook Fast Combat Filters: quick filter pill buttons for combat spells (🎯 All, ⭐ Prepared, ⚡ Action, ⏳ Bonus Action, 🛡️ Reaction, 🧠 Concentration, 📜 Rituals).',
        'Clean UI: removed sticky update and storage banners.',
      ],
    },
  },
  {
    versione: '3.9.43',
    voci: {
      it: [
        'Miglioramento notifiche: aggiunto pulsante di chiusura ✕ sia al banner di aggiornamento versione che all\'avviso di persistenza; rimosso l\'allarme falso positivo di persistenza immagini su browser restrittivi.',
      ],
      en: [
        'Banner improvements: added dismiss ✕ button to both version update and storage warning banners; removed false-positive image persistence error in restrictive browser environments.',
      ],
    },
  },
  {
    versione: '3.9.42',
    voci: {
      it: [
        'Quality of Life: Modale interattiva per Riposo Breve (spesa Dadi Vita con tiro e ricarica risorse) e Riposo Lungo completo, badge colorati e luminosi per le Condizioni di stato con spiegazione effetti, e indicatore di sincronizzazione Cloud in tempo reale (🟢/🟠/🔄).',
      ],
      en: [
        'Quality of Life: Interactive Rest dialogs for Short Rest (spend Hit Dice with animated roll & recharge) and Long Rest, vibrant status condition badges with detailed effect tooltips, and real-time Cloud sync status indicator (🟢/🟠/🔄).',
      ],
    },
  },
  {
    versione: '3.9.41',
    voci: {
      it: [
        'Sezione Diario potenziata: barra di tag rapidi D&D (👤 PNG, 📜 Obiettivo, 🗺️ Luogo, 💰 Bottino, ⚔️ Scontro, 💡 Indizio), pulsante per esportare e scaricare il diario in formato Markdown (.md), ricerca istantanea migliorata e grafica a schede evidenziate.',
      ],
      en: [
        'Upgraded Session Journal: quick D&D tag toolbar (👤 NPC, 📜 Quest, 🗺️ Location, 💰 Loot, ⚔️ Combat, 💡 Clue), export & download journal as Markdown (.md), enhanced search bar, and highlighted session card design.',
      ],
    },
  },
  {
    versione: '3.9.40',
    voci: {
      it: [
        'Nomi puliti in italiano: rimossi i termini inglesi tra parentesi da armi (es. "Ascia" anziché "Ascia (Handaxe)"), reazioni e azioni bonus.',
      ],
      en: [
        'Clean naming: removed parenthetical English terms from Italian weapon names, reactions, and bonus actions.',
      ],
    },
  },
  {
    versione: '3.9.39',
    voci: {
      it: [
        'Competenze: anteprime dei menù aggiornate con l’elenco effettivo delle voci possedute separate da virgola e spazio (senza diciture generiche o contatori +N), e rimossa la voce ridondante "nessuna categoria" dal selettore Categorie Armi.',
      ],
      en: [
        'Proficiencies: dropdown previews now display the actual comma-separated list of proficiencies, and removed redundant "no category" option from Weapon Categories.',
      ],
    },
  },
  {
    versione: '3.9.38',
    voci: {
      it: [
        'Sezione Competenze potenziata: grafica con testata oro e contrasto nitido (sia in tema scuro che chiaro), suddivisione in gruppi tematici (armi semplici/guerra, strumenti musicali/artigianali, lingue standard/esotiche), barra di ricerca rapida 🔍 e possibilità di aggiungere voci personalizzate.',
      ],
      en: [
        'Upgraded Proficiencies section: gold header design with crisp contrast (dark and light themes), thematic groupings (simple/martial weapons, musical/artisan tools, standard/exotic languages), quick search bar 🔍, and custom entries support.',
      ],
    },
  },
  {
    versione: '3.9.37',
    voci: {
      it: [
        'Sezione Reazioni: il menù rapido e i suggerimenti propongono ora incantesimi di reazione (Scudo, Controincantesimo, Caduta Morbida...) e reazioni tattiche (Attacco di opportunità, Schivata prodigiosa...) anziché le normali armi.',
      ],
      en: [
        'Reactions section: quick menu and suggestions now offer reaction spells (Shield, Counterspell, Feather Fall...) and tactical reactions (Opportunity Attack, Uncanny Dodge...) instead of weapons.',
      ],
    },
  },
  {
    versione: '3.9.36',
    voci: {
      it: [
        'Pannello Notifiche: dicitura della versione in uso aggiornata a "Versione Attuale".',
      ],
      en: [
        'Notifications panel: active version label updated to "Current Version".',
      ],
    },
  },
  {
    versione: '3.9.35',
    voci: {
      it: [
        'Sezione Competenze: aggiunto menù Categorie Armi (Semplici, Guerra, Entrambe) e catalogo completo delle singole armi con evidenziazione in nero scuro per le competenze possedute.',
        'Menù a tendina interattivi per Armature, Categorie Armi, Armi, Strumenti e Lingue: tutte le opzioni sono visibili con spunta ✓ e colore nero intenso solo per le competenze possedute.',
      ],
      en: [
        'Proficiencies section: added Weapon Categories dropdown (Simple, Martial, Both) and complete weapon catalog with dark bold highlight for owned proficiencies.',
        'Interactive dropdowns for Armor, Weapon Categories, Weapons, Tools, and Languages: all options visible with checkmark ✓ and deep dark black only for owned proficiencies.',
      ],
    },
  },
  {
    versione: '3.9.34',
    voci: {
      it: [
        'Layout e simmetria: Competenze allineata perfettamente a Riposo e Sfinimento (riga 3); Risorse di classe allineata da Percezione Passiva a Ispirazione (righe 4-5).',
      ],
      en: [
        'Layout symmetry: Proficiencies perfectly aligned with Rest & Exhaustion (row 3); Class Resources aligned from Passive Perception to Inspiration (rows 4-5).',
      ],
    },
  },
  {
    versione: '3.9.33',
    voci: {
      it: [
        'Sezione "Addestramento" rinominata in "Competenze".',
      ],
      en: [
        'Section "Training" renamed to "Proficiencies".',
      ],
    },
  },
  {
    versione: '3.9.32',
    voci: {
      it: [
        'Sezione rinominata in "Notifiche" e rimossa la voce ridondante "Nessun avviso: è tutto a posto".',
      ],
      en: [
        'Section renamed to "Notifications" and removed the redundant "No alerts: all clear" item.',
      ],
    },
  },
  {
    versione: '3.9.31',
    voci: {
      it: [
        'Addestramento: rimossi trattini e frecce doppie, diciture pulite ed essenziali.',
        'Armi: aprendo il menù a tendina vengono dettagliate tutte le singole armi semplici o da guerra.',
        'Lingue: da chiusa la tendina mostra solo la lingua principale senza conteggi o testi ridondanti.',
      ],
      en: [
        'Proficiencies: removed dashes and double arrows, clean and essential look.',
        'Weapons: opening the dropdown lists all individual simple or martial weapons.',
        'Languages: closed dropdown shows only the primary language without extra voice counts.',
      ],
    },
  },
  {
    versione: '3.9.30',
    voci: {
      it: [
        'Ambientazione: rimossi i pulsanti ridondanti "Passa alla notte" e "Audio personalizzato" per un menù più rapido e compatto.',
      ],
      en: [
        'Atmosphere panel: removed redundant "Switch to night" and "Custom audio" buttons for a cleaner, faster menu.',
      ],
    },
  },
  {
    versione: '3.9.29',
    voci: {
      it: [
        'Addestramento compatto: solo menù a tendina di consultazione (armi, strumenti, lingue, armature) senza ingombri.',
        'Azioni PG su mobile: gli 8 pulsanti ora sono distribuiti a tutta larghezza in una singola riga uniforme.',
        'Tiri D20 su mobile: griglia simmetrica a 4 colonne per Normale, Vantaggio, Svantaggio e Cronologia.',
        'Incantesimi: livelli collassabili singolarmente e tasto globale "⇕ Riduci/Espandi livelli".',
        'Diario di Avventura: ricerca in tempo reale, sessioni comprimibili con anteprima, tag #sessione, data "Oggi" e copia.',
        'Header mobile: i 7 pulsanti in alto si dispongono perfettamente su 1 singola riga.',
      ],
      en: [
        'Proficiencies: compact read-only dropdowns for armors, weapons, tools, and languages.',
        'Character actions on mobile: 8 action buttons evenly distributed on 1 full-width row.',
        'D20 roll buttons on mobile: balanced 4-column grid for Normal, Advantage, Disadvantage, and History.',
        'Spells: collapsible spell levels and global "⇕ Collapse/Expand all levels" toggle.',
        'Adventure Journal: instant search filter, collapsible entries with preview, #tags, "Today" button, and copy.',
        'Mobile header: all 7 top action buttons fit cleanly on a single row.',
      ],
    },
  },
  {
    versione: '3.9.22',
    voci: {
      it: [
        'Backup non distruttivo: il sync non sovrascrive più un roster più grande con uno più piccolo.',
        'Import Frost/Elevorn ora prende correttamente razza e abilità di background.',
        'Taglia Media di default alla creazione, modificabile.',
      ],
      en: [
        'Non-destructive backup: sync no longer overwrites a larger roster with a smaller one.',
        'Frost/Elevorn import now correctly picks race and background skills.',
        'Size Medium by default at creation, editable.',
      ],
    },
  },
  {
    versione: '3.9.21',
    voci: {
      it: [
        'Tasto Lingua mostra la bandiera della lingua caricata (🇮🇹/🇬🇧).',
      ],
      en: [
        'Language button now shows the flag of the loaded language.',
      ],
    },
  },
  {
    versione: '3.9.20',
    voci: {
      it: [
        'Sincronizzazione fallback URL per Worker e backup più robusto.',
      ],
      en: [
        'Sync fallback URL for Worker and more robust backup.',
      ],
    },
  },
  {
    versione: '3.9.19',
    voci: {
      it: [
        'Fix sync 409 per roster più piccolo con timestamp vecchio.',
      ],
      en: [
        'Fix sync 409 for smaller roster with old timestamp.',
      ],
    },
  },
  {
    versione: '3.9.18',
    voci: {
      it: [
        'Elevorn triclasse ora mostra totale 10 (1+6+3) nel selettore PG.',
        'Menu Carica ora collassabile.',
      ],
      en: [
        'Elevorn triclass now shows total 10 (1+6+3) in PG selector.',
        'Load menu now collapsible.',
      ],
    },
  },
  {
    versione: '3.9.17',
    voci: {
      it: [
        'Import versione 5.0 a sinistra, 5.5 a destra.',
      ],
      en: [
        'Import version 5.0 left, 5.5 right.',
      ],
    },
  },
  {
    versione: '3.9.16',
    voci: {
      it: [
        'Menu: ora specchio dei tasti in alto (Nuovo → Carica → Cloud/Annulla/Esporta/Importa/Avvisi/Lingua) + PG Casuale sotto Carica.',
        'Import: dopo la scelta dei file chiedi subito 5e (2014) a sinistra / 5.5 (2024) a destra.',
        'Sottotitolo D&D 5e/5.5 rimosso; tasto Lingua ora mostra la bandiera della lingua caricata.',
      ],
      en: [
        'Menu now mirrors top buttons (New → Load → Cloud/Undo/Export/Import/Alerts/Language) + Random PG under Load.',
        'Import: after picking files, choose 5e (2014) left / 5.5 (2024) right.',
        'Subtitle removed; Language button now shows the loaded flag.',
      ],
    },
  },
  {
    versione: '3.9.15',
    voci: {
      it: [
        'PG Casuale sotto Carica, rimossi Link/Import/IA duplicati dal menu.',
        'Backup: Archivio DM ora dentro Backup dopo Versioni.',
      ],
      en: [
        'Random PG under Load, removed duplicate Link/Import/AI from menu.',
        'Backup: DM Archive now inside Backup after Versions.',
      ],
    },
  },
  {
    versione: '3.9.14',
    voci: {
      it: [
        'Menu: titolo con versione vX e bottone Carica dedicato.',
        'Import con scelta edizione già attivo dalla 3.9.10.',
      ],
      en: [
        'Menu: title with version and dedicated Load button.',
        'Import with edition choice already active since 3.9.10.',
      ],
    },
  },
  {
    versione: '3.8.6',
    voci: {
      it: [
        'Importa ora accetta anche JPG/PNG/WebP (oltre a JSON/PDF) — il Finder mostra le immagini e la trascrizione IA è gratis via Cloudflare.',
        'Su telefono i 10 tasti in alto sono ordinati in 2 file da 5, solo icone, tutti uguali.',
        'Versione allineata con tabular-nums e "Addestramento" in una riga sola.',
        'Archivio DM: cancellando un PG sparisce anche per il DM; ultimo PG → Menu, niente Avventuriero fantoccio.',
      ],
      en: [
        'Import now also accepts JPG/PNG/WebP (besides JSON/PDF) — Finder shows images and AI transcription is free via Cloudflare.',
        'On phone the 10 top buttons are ordered in 2 rows of 5, icons only, all equal.',
        'Version aligned with tabular-nums and "Addestramento" in one line.',
        'DM archive: deleting a character also removes it for the DM; last character → Menu, no dummy Adventurer.',
      ],
    },
  },
  {
    versione: '3.7.0',
    voci: {
      it: [
        'Borsa Conservante: gli oggetti dentro non pesano più sull’ingombro (spazio extradimensionale).',
        'Sincronizzazione via codice e stanze temporanee stabilizzate (Worker aggiornato).',
      ],
      en: [
        'Bag of Holding: items inside no longer count toward encumbrance (extradimensional space).',
        'Code sync and temporary rooms stabilized (Worker updated).',
      ],
    },
  },
  {
    versione: '3.6.0',
    voci: {
      it: [
        'Nuovo pulsante 🔔 Avvisi: promemoria e novità in un pannello, con un puntino che avvisa quando c\u2019è qualcosa da vedere.',
        'Spariti i due riquadri a tutta larghezza in cima alla pagina.',
        'Il titolo si è spostato al centro della barra dei dadi: una riga in meno.',
      ],
      en: [
        'New 🔔 Alerts button: reminders and news in one panel, with a dot when something needs your attention.',
        'The two full-width banners at the top of the page are gone.',
        'The title moved into the middle of the dice bar: one row less.',
      ],
    },
  },
  {
    versione: '3.5.3',
    voci: {
      it: [
        'Titolo leggibile anche sopra la foto del luogo, in tema chiaro.',
      ],
      en: [
        'The title stays readable over the location photo in light theme.',
      ],
    },
  },
  {
    versione: '3.5.0',
    voci: {
      it: [
        'Le condizioni ora spiegano cosa comportano, sommate fra loro.',
        'Diario di sessione per ogni personaggio, con voci datate.',
        'Fonte di Magia: converti slot in Punti Stregoneria e viceversa.',
        'Stampa della scheda o salvataggio in PDF dal Menu.',
      ],
      en: [
        'Conditions now explain what they do, combined together.',
        'Session journal for each character, with dated entries.',
        'Font of Magic: convert spell slots into Sorcery Points and back.',
        'Print the sheet or save it as PDF from the Menu.',
      ],
    },
  },
  {
    versione: '3.2.0',
    voci: {
      it: [
        'Corretto: il riposo ricarica le risorse di classe invece di azzerarle.',
      ],
      en: [
        'Fixed: resting now refills class resources instead of emptying them.',
      ],
    },
  },
  {
    versione: '3.0.0',
    voci: {
      it: [
        'Archivio DM: un personaggio per riga, le copie vecchie si aprono a parte.',
        'Sincronizzazione fra dispositivi con un codice, senza account.',
        'Corretto: le immagini non spariscono più quando la rete è lenta.',
      ],
      en: [
        'DM archive: one character per row, older copies open separately.',
        'Sync between devices with a code, no account needed.',
        'Fixed: portraits no longer disappear when the network is slow.',
      ],
    },
  },
];

/** Le novità da mostrare: le più recenti, al massimo `quante` versioni. */
export function novitaRecenti(quante = 3) {
  return NOVITA.slice(0, quante);
}

/** Versione più recente presente nell'elenco (per capire se ci sono novità non lette). */
export function ultimaVersioneNovita() {
  return NOVITA[0]?.versione || '';
}
