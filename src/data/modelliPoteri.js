// Modelli di Poteri pronti da aggiungere con un tocco dalla sezione Poteri.
// Ogni potere ha la stessa forma di quelli scritti a mano (vedi
// src/rules/poteri.js): l'id viene generato all'aggiunta, i contatori creano
// da soli le risorse collegate (reset "manuale").

/** Soglie del Debito: effetto narrativo/meccanico mostrato dal pannello dedicato. */
export const SOGLIE_DEBITO_ARALDI = [
  { soglia: 5, nome: 'Voce nell\'Ombra', nomeEn: 'Voice in the Shadows', effetto: 'Messaggio a volontà come azione bonus e vantaggio alle prove di Intuizione.', effettoEn: 'Message at will as a bonus action and advantage on Insight checks.' },
  { soglia: 15, nome: 'Occhio Risvegliato', nomeEn: 'Awakened Eye', effetto: 'Vantaggio a Percezione e Indagare; +1 CA (applicato in automatico).', effettoEn: 'Advantage on Perception and Investigation; +1 AC (applied automatically).' },
  { soglia: 35, nome: 'Coraggio', nomeEn: 'Courage', effetto: 'Vantaggio ai TS contro spaventato.', effettoEn: 'Advantage on saves against being frightened.' },
  { soglia: 70, nome: 'Veglia', nomeEn: 'Vigil', effetto: 'Vista Pura 9 m per 1 ora al giorno; +1 ai tiri per colpire.', effettoEn: 'True Sight 30 ft for 1 hour a day; +1 to attack rolls.' },
  { soglia: 150, nome: 'Non questa volta', nomeEn: 'Not This Time', effetto: 'Una volta nella vita, a 0 PF resti a 1 PF; puoi riutilizzare il privilegio solo chiedendolo a Tim.', effettoEn: 'Once in your life, at 0 HP you stay at 1 HP; you can reuse it only by asking Tim.' },
];

/** Id del modello degli Araldi (campo `modello` dei poteri aggiunti da lì). */
export const ID_MODELLO_ARALDI = 'araldi-del-segreto';

/** Debito guadagnato a ogni uso di un privilegio degli Araldi (dal manuale). */
export const DEBITO_PER_USO_ARALDI = { 'Affabilità': 1, 'Inquisire': 1, 'Trasferire Empatico': 2, 'Braccare!': 1 };

/** Segreti per evocare Myrdhal (manuale Player 1.3): si possono mettere in comune fra i giocatori. */
export const SEGRETI_MYRDHAL_ARALDI = 10;

/** Segreti da spendere per recuperare un uso di un privilegio (dal manuale). */
export const RECUPERO_CON_SEGRETI_ARALDI = { 'Affabilità': 1, 'Trasferire Empatico': 2 };

/**
 * Azioni rapide legate a un privilegio, oltre a "Usa": gli effetti del manuale
 * che toccano Segreti o Debito (es. Inquisire → Cervello dà 1 Segreto).
 * `variazioni` è nel formato di patchVariaContatori.
 */
export const AZIONI_PRIVILEGI_ARALDI = {
  'Inquisire': [
    { etichetta: 'Cervello', etichettaEn: 'Brain', variazioni: [{ nome: 'Segreti', delta: 1 }], spiegazione: 'Prova superata, scegli Cervello: prendi un ricordo della creatura e ottieni 1 Segreto.', spiegazioneEn: 'Save succeeded, choose Brain: take a memory from the creature and gain 1 Secret.' },
  ],
  'Trasferire Empatico': [
    { etichetta: 'Nemico ucciso', etichettaEn: 'Enemy slain', variazioni: [{ nome: 'Segreti', delta: 1 }], spiegazione: 'Se con quest\'azione il nemico muore prendi 1 Segreto.', spiegazioneEn: 'If the enemy dies from this action you take 1 Secret.' },
  ],
  'Braccare!': [
    { etichetta: 'Ora in più', etichettaEn: 'Extra hour', variazioni: [{ nome: 'Segreti', delta: -1 }], spiegazione: 'Spendi 1 Segreto per ogni ora di durata del marchio dopo la prima (massimo 8 ore).', spiegazioneEn: 'Spend 1 Secret for each hour of the mark after the first (max 8 hours).' },
    { etichetta: 'Teletrasporto', etichettaEn: 'Teleport', variazioni: [{ nome: 'Segreti', delta: -3 }], spiegazione: 'Con un\'azione spendi 3 Segreti per teletrasportarti entro 1,5 m dalla creatura marchiata.', spiegazioneEn: 'As an action, spend 3 Secrets to teleport within 5 ft of the marked creature.' },
  ],
};

/**
 * Incantesimi della lista ampliata per cerchio (si lanciano spendendo Segreti).
 * Nomi come nel manuale Player 1.3; il livello del personaggio da cui ogni
 * cerchio si sblocca è in LIVELLO_LISTA_AMPLIATA_ARALDI.
 */
export const LISTA_AMPLIATA_ARALDI = {
  1: ['Charme su persone', 'Camuffare se stesso'],
  2: ['Individuazione dei pensieri', 'Cecità/Sordità'],
  3: ['Parlare con i morti', 'Chiaroveggenza'],
  4: ['Occhio arcano', 'Localizza creatura'],
  5: ['Dominare persone', 'Conoscenza delle leggende'],
};

/** Livello del personaggio da cui si sblocca ogni cerchio della lista ampliata (Player 1.3). */
export const LIVELLO_LISTA_AMPLIATA_ARALDI = { 1: 1, 2: 3, 3: 5, 4: 7, 5: 9 };

export const MODELLI_POTERI = [
  {
    id: 'araldi-del-segreto',
    manuale: 'araldi', // visibile solo con il manuale di campagna attivato (Manuali e fonti)
    nome: 'Araldi del Segreto',
    nomeEn: 'Heralds of the Secret',
    descrizione: 'Segreti, Debito e i privilegi del 1°, 6°, 10° e 14° livello: si sbloccano da soli al livello giusto, come i privilegi di classe.',
    descrizioneEn: 'Secrets, Debt and the level 1, 6, 10 and 14 features: they unlock on their own at the right level, like class features.',
    poteri: [
      {
        nome: 'Araldi del Segreto · Segreti e Debito',
        livelloMin: 1,
        descrizione: [
          'Regole generali: i privilegi si ottengono in base al livello totale del personaggio (per i multiclasse conta il totale). Tutti i poteri da Araldo usano il Carisma: CD dei Segreti = 8 + bonus di competenza + modificatore di Carisma; Attacco con i Segreti = bonus di competenza + modificatore di Carisma. Nelle prove di Carisma contrapposte, in caso di parità vince il bersaglio.',
          'I poteri da Araldo non sono incantesimi: non richiedono componenti, funzionano anche se sei imbavagliato, legato o avvolto dal silenzio e non possono essere bloccati da controincantesimo; restano magia, quindi un campo anti-magia li sopprime. A ogni uso il Segno del Patto si risveglia per un istante: chi ti sta guardando capisce che sta accadendo qualcosa di soprannaturale, anche se non sa cosa.',
          'Un Segreto è un frammento di verità strappato a qualcuno: sai da chi proviene, ma non ne conosci il contenuto finché non rompi il sigillo. Si ottiene con Inquisire e Trasferimento Empatico, o in altri modi durante il gioco a discrezione del DM. Ogni Segreto si usa una volta sola: aprirlo, sfruttarlo, venderlo o spenderlo lo consuma.',
          '',
          'Spendere i Segreti (massimo pari al doppio del bonus di competenza):',
          '• Aprire (1 Segreto): rompi il sigillo e leggi l\'informazione; il DM garantisce che sia vera e utile.',
          '• Leva (1 Segreto): usi il Segreto contro la sua fonte, o contro chi vi è coinvolto, in un\'interazione sociale: una prova di Carisma contro quella creatura ha successo automatico, se la CD non supera 20.',
          '• Incantare con i segreti (1 Segreto per livello dell\'incantesimo): lanci un incantesimo della lista ampliata senza spendere slot e guadagni 1 Debito.',
          '• Mercato (in gioco): i Segreti sono moneta: informatori, culti e nobili pagano in favori, accessi o oro un biglietto che non possono ancora leggere. Venderlo lo consuma.',
          '• Myrdhal (10 Segreti, anche di gruppo): con un\'azione evocate Myrdhal per 1d6 round. L\'Araldo che compie l\'azione è il suo evocatore. Non fa guadagnare Debito.',
          '',
          'Lista ampliata (dal livello del personaggio indicato; la caratteristica da incantatore è il Carisma):',
          '1° cerchio, dal 1° livello: charme su persone, camuffare se stesso',
          '2° cerchio, dal 3° livello: individuazione dei pensieri, cecità/sordità',
          '3° cerchio, dal 5° livello: parlare con i morti, chiaroveggenza',
          '4° cerchio, dal 7° livello: occhio arcano, localizza creatura',
          '5° cerchio, dal 9° livello: dominare persone, conoscenza delle leggende',
        ].join('\n'),
        attivo: true,
        contatori: [
          { nome: 'Segreti', attuali: 0, max: null, maxAuto: 'doppia-competenza' },
          { nome: 'Debito', attuali: 0, max: null },
        ],
        modificatori: [],
      },
      {
        nome: 'Araldi del Segreto · Soglie del Debito',
        livelloMin: 1,
        descrizione: [
          '5: Voce nell\'Ombra: Messaggio a volontà come azione bonus e vantaggio alle prove di Intuizione.',
          '15: Occhio Risvegliato: vantaggio a Percezione e Indagare; +1 CA (vedi il potere dedicato, da attivare al raggiungimento).',
          '35: Coraggio: vantaggio ai TS contro spaventato.',
          '70: Veglia: Vista Pura 9 m per 1 ora al giorno; +1 ai tiri per colpire.',
          '150: Non questa volta: 1 volta nella vita a 0 PF resti a 1 PF; puoi riutilizzare questo privilegio solo chiedendolo a Tim.',
        ].join('\n'),
        attivo: true,
        contatori: [],
        modificatori: [],
      },
      {
        nome: 'Debito 15 · Occhio Risvegliato (+1 CA)',
        descrizione: 'Scatta da solo quando il Debito arriva a 15: vantaggio a Percezione e Indagare, +1 alla CA.',
        attivo: true,
        condizione: { contatore: 'Debito', minimo: 15 },
        contatori: [],
        modificatori: [{ bersaglio: 'ca', bersaglioLibero: '', valore: 1, fonte: 'Occhio Risvegliato' }],
      },
      {
        nome: 'Debito 70 · Veglia (+1 colpire)',
        descrizione: 'Scatta da solo quando il Debito arriva a 70: Vista Pura 9 m per 1 ora al giorno e +1 ai tiri per colpire.',
        attivo: true,
        condizione: { contatore: 'Debito', minimo: 70 },
        contatori: [],
        modificatori: [{ bersaglio: 'altro', bersaglioLibero: 'Tiri per colpire', valore: 1, fonte: 'Veglia' }],
      },
      {
        nome: 'Affabilità (1° livello)',
        livelloMin: 1,
        descrizione: [
          'Usi: una volta per riposo breve o lungo. Puoi recuperare l\'uso spendendo 1 Segreto. Guadagni 1 Debito ad ogni uso.',
          'Quando effettui una prova di Carisma (Inganno, Intimidire o Persuasione), se la CD stabilita dal DM è 15 o meno ottieni un successo automatico; se è più alta, tiri con vantaggio. Non funziona su una creatura ostile in combattimento, né per ottenere qualcosa contrario alla natura del bersaglio. La discrezione del DM ha l\'ultima parola.',
          'Segno: chi è presente può notare il Segno del Patto, ma il bersaglio non si accorge di essere stato influenzato; ripensandoci a mente fredda, può sospettarlo.',
        ].join('\n'),
        attivo: true,
        contatori: [{ nome: 'Affabilità', attuali: 1, max: 1, ricarica: 'breve' }],
        modificatori: [],
      },
      {
        nome: 'Inquisire (6° livello)',
        livelloMin: 6,
        descrizione: [
          'Usi: un numero di volte pari al tuo bonus di competenza per riposo lungo. Guadagni 1 Debito ad ogni uso.',
          'Con un\'azione bonus, scegli una creatura che puoi vedere entro 18 metri e che abbia Intelligenza 4 o superiore. Effettui una prova di Carisma contrapposta a una prova di Carisma del bersaglio (in caso di parità vince il bersaglio).',
          'Se perdi: subisci 1d6 danni psichici ogni 2 livelli del personaggio.',
          'Se vinci, scegli uno di questi effetti:',
          '• Occhi: hai vantaggio ai tiri per colpire contro la creatura fino alla fine del tuo turno successivo.',
          '• Cervello: prendi un ricordo della creatura e ottieni 1 Segreto conosciuto da lei.',
          '• Cuore: recuperi punti ferita pari a 2d6 + il tuo livello del personaggio (solo se la creatura non è un costrutto né un non morto).',
          'Segno: il bersaglio avverte sempre il tentativo di intrusione nella propria mente, sia che tu vinca sia che tu perda.',
        ].join('\n'),
        attivo: true,
        contatori: [{ nome: 'Inquisire', attuali: 3, max: 3, maxAuto: 'competenza', ricarica: 'lungo' }],
        modificatori: [],
      },
      {
        nome: 'Trasferire Empatico (10° livello)',
        livelloMin: 10,
        descrizione: [
          'Usi: 1 per riposo lungo. Dopo un riposo breve puoi spendere 2 Segreti per recuperare l\'uso. Guadagni 2 Debiti ad ogni uso.',
          'Con un\'azione, scegli una creatura che puoi vedere entro 18 metri e dichiara quante ferite vuoi trasferirle: al massimo quanti punti ferita ti mancano, e mai più della metà dei tuoi punti ferita massimi. Poi effettui una prova di Carisma contrapposta a una prova di Carisma del bersaglio (in caso di parità vince il bersaglio).',
          'Se vinci: il bersaglio subisce danni necrotici pari all\'ammontare dichiarato e tu recuperi punti ferita pari alla metà di quell\'ammontare. Se il bersaglio muore per questi danni, ottieni 1 Segreto.',
          'Se perdi: il bersaglio subisce danni necrotici pari alla metà dell\'ammontare dichiarato e tu non recuperi punti ferita.',
          'Segno: l\'effetto è visibile a tutti: un filo d\'ombra e d\'inchiostro unisce l\'Araldo al bersaglio mentre le ferite passano dall\'uno all\'altro.',
        ].join('\n'),
        attivo: true,
        contatori: [{ nome: 'Trasferire Empatico', attuali: 1, max: 1, ricarica: 'lungo' }],
        modificatori: [],
      },
      {
        nome: 'Braccare! (14° livello)',
        livelloMin: 14,
        descrizione: [
          'Usi: un numero di volte pari al tuo bonus di competenza per riposo lungo. Guadagni 1 Debito ad ogni uso.',
          'Con un\'azione bonus marchi una creatura che puoi vedere entro 18 metri. Il marchio dura 1 ora; puoi spendere 1 Segreto per ogni ora in più (massimo 8 ore in totale). Finché il marchio dura:',
          '• conosci le sue resistenze, immunità e vulnerabilità ai danni;',
          '• conosci la sua posizione esatta, finché si trova sul tuo stesso piano di esistenza;',
          '• non può essere invisibile ai tuoi occhi;',
          '• con un\'azione puoi spendere 3 Segreti per teletrasportarti in uno spazio libero entro 1,5 metri dalla creatura marchiata.',
          'Segno: il bersaglio non percepisce il marchio, ma individuazione del magico o una magia simile lo rivela.',
        ].join('\n'),
        attivo: true,
        contatori: [{ nome: 'Braccare!', attuali: 5, max: 5, maxAuto: 'competenza', ricarica: 'lungo' }],
        modificatori: [],
      },
    ],
  },
];

/**
 * Porta ai testi del manuale Player 1.3 i poteri degli Araldi già presenti
 * sulle schede (prove di Carisma contrapposte invece del TS contro la CD,
 * Debito anche per Affabilità, Myrdhal per 1d6 round, "Conoscenza delle
 * leggende"; nelle versioni precedenti: Veglia → "Vista Pura", nuova voce
 * Myrdhal fra le spese di Segreti). Tocca solo i testi che portano ancora le
 * vecchie diciture, così una descrizione modificata a mano resta com'è.
 * Restituisce lo stesso array se non c'è niente da aggiornare.
 */
export function aggiornaTestiAraldi(poteri) {
  if (!Array.isArray(poteri)) return poteri;
  const modello = MODELLI_POTERI.find((m) => m.id === ID_MODELLO_ARALDI);
  let cambiato = false;
  const nuovi = poteri.map((p) => {
    if (!p || p.modello !== ID_MODELLO_ARALDI || typeof p.descrizione !== 'string') return p;
    const m = (modello?.poteri || []).find((x) => x.nome === p.nome);
    if (!m || m.descrizione === p.descrizione) return p;
    const vecchia = /Truesight 9 m/.test(p.descrizione)
      || (/Mercato \(in gioco\)/.test(p.descrizione) && !/Myrdhal/.test(p.descrizione))
      // Diciture del manuale 1.1 sostituite dalla Player 1.3
      || /TS su Carisma contro la CD del nemico/.test(p.descrizione)
      || /evocate Myrdhal per 1d6 turni/.test(p.descrizione)
      || /storia leggendaria/i.test(p.descrizione)
      || /Usi: una volta per riposo breve\./.test(p.descrizione)
      || /immunità e vulnerabilità;/.test(p.descrizione);
    if (!vecchia) return p;
    cambiato = true;
    return { ...p, descrizione: m.descrizione };
  });
  return cambiato ? nuovi : poteri;
}
