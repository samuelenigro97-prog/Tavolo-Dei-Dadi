// Mappa dati nome ufficiale italiano -> chiave icona SVG per gli incantesimi.
// Ogni voce descrive l'effetto/tema reale della singola spell (non la sola scuola
// generica), con precedenza assoluta in lista preparati, trucchetti, catalogo,
// combattimento, reazioni, compendio e dettagli.
//
// Per eventuali incantesimi personalizzati/homebrew non presenti nella mappa,
// `iconaPerIncantesimo()` applica un fallback ordinato per tipo di danno/cura
// e poi per scuola di magia (`ICONE_PER_SCUOLA`).
import { datiIncantesimo } from './incantesimi.js';

/** Tutte le chiavi icona della famiglia Cuore (riservate alle spell di guarigione). */
export const ICONE_CUORE = new Set([
  'cura',
  'curaParola',
  'curaMassa',
  'curaPreghiera',
  'curaSuprema',
  'curaRigenera',
  'curaAura',
]);

/** Fallback per scuola di magia quando uno spell non è in `ICONE_INCANTESIMI`. */
export const ICONE_PER_SCUOLA = {
  Abiurazione: 'scudo',
  Abjuration: 'scudo',
  Ammaliamento: 'fascino',
  Enchantment: 'fascino',
  Divinazione: 'sferaCristallo',
  Divination: 'sferaCristallo',
  Evocazione: 'portale',
  Conjuration: 'portale',
  Illusione: 'maschera',
  Illusion: 'maschera',
  Invocazione: 'incantesimoForza',
  Evocation: 'incantesimoForza',
  Necromanzia: 'incantesimoNecrotico',
  Necromancy: 'incantesimoNecrotico',
  Trasmutazione: 'farfalla',
  Transmutation: 'farfalla',
};

/** Palette cromatica associata a ciascuna chiave icona incantesimo. */
export const TEMI_ICONE_SPELL = {
  // Guarigione (cuori)
  cura: 'cura',
  curaParola: 'cura',
  curaMassa: 'cura',
  curaPreghiera: 'cura',
  curaSuprema: 'cura',
  curaRigenera: 'cura',
  curaAura: 'cura',

  // Ristoro, rinascita, natura e bestie
  bacche: 'natura',
  croceRistoro: 'ristoro',
  caliceSupremo: 'divino',
  caliceBanchetto: 'divino',
  gocciaPura: 'acqua',
  fenice: 'divino',
  frustaSpine: 'natura',
  fogliaNatura: 'natura',
  randelloMagico: 'terra',
  bestia: 'evocazione',
  spiritoBoschivo: 'fata',
  insetto: 'veleno',
  ragnatela: 'ombra',

  // Elementi
  trucchettoFuoco: 'fuoco',
  incantesimoFuoco: 'fuoco',
  lamaFuoco: 'fuoco',
  trucchettoGelo: 'freddo',
  incantesimoGelo: 'freddo',
  trucchettoFulmine: 'fulmine',
  incantesimoFulmine: 'fulmine',
  trucchettoTuono: 'tuono',
  incantesimoTuono: 'tuono',
  silenzio: 'tuono',
  trucchettoVeleno: 'acido',
  incantesimoVeleno: 'veleno',
  vorticeVento: 'vento',
  ondaAcqua: 'acqua',
  rocciaTerra: 'terra',

  // Luce e oscurità
  scintille: 'radioso',
  soleDiurno: 'sole',
  trucchettoRadioso: 'radioso',
  incantesimoRadioso: 'radioso',
  luna: 'lunare',
  oscurita: 'ombra',

  // Protezione, antimagia, furtività, movimento
  scudo: 'protezione',
  scudoElementale: 'protezione',
  runaSpezzata: 'antimagia',
  ormeFurtive: 'furtivo',
  cateneSpezzate: 'movimento',
  aliVolo: 'vento',
  stivaleRapido: 'movimento',
  portale: 'portale',

  // Trasmutazione, tempo, forza, armi
  farfalla: 'trasmutazione',
  clessidra: 'divino',
  ingranaggio: 'terra',
  gravita: 'forza',
  trucchettoForza: 'forza',
  incantesimoForza: 'forza',
  lamaSpirituale: 'forza',

  // Divinazione e sensi
  bussola: 'divinazione',
  stellaGuida: 'divinazione',
  sferaCristallo: 'divinazione',
  occhioArcano: 'divinazione',
  bersaglioTraccia: 'caccia',
  pergamenaAntica: 'divino',
  telepatia: 'psichico',

  // Ammaliamento, controllo, psichico, illusione, necromanzia
  fascino: 'ammaliamento',
  coronaMentale: 'controllo',
  catenaMente: 'controllo',
  trucchettoPsichico: 'psichico',
  incantesimoPsichico: 'psichico',
  sonno: 'illusione',
  maschera: 'illusione',
  invisibilita: 'illusione',
  paura: 'necrotico',
  occhioBarrato: 'necrotico',
  teschioVoce: 'necrotico',
  trucchettoNecrotico: 'necrotico',
  incantesimoNecrotico: 'necrotico',

  // Fallback generici
  trucchettoArcano: 'arcanoTrucchetto',
  libro: 'arcanoIncantesimo',
};

/**
 * Mappa completa nome ufficiale italiano -> chiave icona SVG (327/327 voci di INCANTESIMI_DB).
 *
 * Priorità 1 garantita:
 * - I 16 preparati di Vaelion + i 4 trucchetti + le 10 spell della Lista ampliata Araldi
 *   hanno tutte 30 chiavi icona DISTINTE tra loro.
 * - Tutte le spell di guarigione usano icone della famiglia `ICONE_CUORE`.
 */
export const ICONE_INCANTESIMI = {
  // === PRIORITÀ 1: 16 PREPARATI DI VAELION (tutti distinti) ===
  'Parola Guaritrice': 'curaParola',
  'Bacche Benefiche': 'bacche',
  'Assorbire Elementi': 'scudoElementale',
  'Luminescenza': 'scintille',
  'Passare Senza Tracce': 'ormeFurtive',
  'Ristorare Inferiore': 'croceRistoro',
  'Luce Diurna': 'soleDiurno',
  'Evoca Animali': 'bestia',
  'Dissolvi Magie': 'runaSpezzata',
  'Libertà di Movimento': 'cateneSpezzate',
  'Evoca Creature Boschive': 'spiritoBoschivo',
  'Metamorfosi': 'farfalla',
  'Cura Ferite di Massa': 'curaMassa',
  'Ristorare Superiore': 'caliceSupremo',
  'Scopri il Percorso': 'bussola',
  'Camminare nel Vento': 'vorticeVento',

  // === PRIORITÀ 1: 4 TRUCCHETTI DI VAELION (tutti distinti) ===
  'Frusta di Spine': 'frustaSpine',
  'Guida': 'stellaGuida',
  'Morsa del Gelo': 'trucchettoGelo',
  'Randello Incantato': 'randelloMagico',

  // === PRIORITÀ 1: 10 SPELL LISTA AMPLIATA ARALDI (tutte distinte) ===
  'Charme su Persone': 'fascino',
  'Camuffare Se Stesso': 'maschera',
  'Individuazione dei Pensieri': 'telepatia',
  'Cecità/Sordità': 'occhioBarrato',
  'Parlare con i Morti': 'teschioVoce',
  'Chiaroveggenza': 'sferaCristallo',
  'Occhio Arcano': 'occhioArcano',
  'Localizza Creatura': 'bersaglioTraccia',
  'Dominare Persone': 'coronaMentale',
  'Conoscenza delle Leggende': 'pergamenaAntica',

  // === PRIORITÀ 2: RESTO DEL CATALOGO (tutte le 297 voci rimanenti) ===

  // --- Guarigione (cuori) ---
  'Cura Ferite': 'cura',
  'Salvare i Morenti': 'cura',
  'Preghiera di Guarigione': 'curaPreghiera',
  'Faro di Speranza': 'curaPreghiera',
  'Parola Guaritrice di Massa': 'curaParola',
  'Guarigione': 'curaSuprema',
  'Guarigione di Massa': 'curaMassa',
  'Rigenerazione': 'curaRigenera',
  'Aura di Vitalità': 'curaAura',
  'Aura di Vita': 'curaAura',
  'Aiuto': 'curaAura',

  // --- Rinascita, purificazione e banchetto ---
  'Rinascita': 'fenice',
  'Rianimare Morti': 'fenice',
  'Resurrezione': 'fenice',
  'Resurrezione Pura': 'fenice',
  'Reincarnazione': 'fenice',
  'Banchetto degli Eroi': 'caliceBanchetto',
  'Purificare Cibo e Bevande': 'gocciaPura',

  // --- Fuoco ---
  'Dardo di Fuoco': 'trucchettoFuoco',
  'Produrre Fiamma': 'trucchettoFuoco',
  'Creare Falò': 'trucchettoFuoco',
  'Controllare Fiamme': 'trucchettoFuoco',
  'Fiamma Perenne': 'trucchettoFuoco',
  'Mani Brucianti': 'incantesimoFuoco',
  'Intimorire Infernale': 'incantesimoFuoco',
  'Raggio Rovente': 'incantesimoFuoco',
  'Sfera Infuocata': 'incantesimoFuoco',
  'Palla di Fuoco': 'incantesimoFuoco',
  'Palla di Fuoco Ritardata': 'incantesimoFuoco',
  'Muro di Fuoco': 'incantesimoFuoco',
  'Scudo di Fuoco': 'incantesimoFuoco',
  'Colpo Infuocato': 'incantesimoFuoco',
  'Tempesta di Fuoco': 'incantesimoFuoco',
  'Nube Incendiaria': 'incantesimoFuoco',
  'Sciame di Meteore': 'incantesimoFuoco',
  'Corona di Stelle': 'incantesimoFuoco',
  'Lama Verdefiamma': 'lamaFuoco',
  'Lama Infuocata': 'lamaFuoco',
  'Punizione Incandescente': 'lamaFuoco',
  'Frecce Infuocate': 'lamaFuoco',
  'Riscaldare il Metallo': 'lamaFuoco',

  // --- Freddo / Ghiaccio ---
  'Raggio di Gelo': 'trucchettoGelo',
  'Coltello di Ghiaccio': 'trucchettoGelo',
  'Armatura di Agathys': 'incantesimoGelo',
  'Fame di Hadar': 'incantesimoGelo',
  'Tempesta di Nevischio': 'incantesimoGelo',
  'Tempesta di Ghiaccio': 'incantesimoGelo',
  'Cono di Freddo': 'incantesimoGelo',

  // --- Fulmine ---
  'Stretta Folgorante': 'trucchettoFulmine',
  'Lenza Elettrizzante': 'trucchettoFulmine',
  'Dardo Stregato': 'trucchettoFulmine',
  'Freccia Fulminante': 'trucchettoFulmine',
  'Fulmine': 'incantesimoFulmine',
  'Invocare il Fulmine': 'incantesimoFulmine',
  'Catena di Fulmini': 'incantesimoFulmine',
  'Tempesta di Vendetta': 'incantesimoFulmine',

  // --- Tuono / Suono ---
  'Rombo di Tuono': 'trucchettoTuono',
  'Lama Roboante': 'trucchettoTuono',
  'Punizione Tonante': 'trucchettoTuono',
  'Taumaturgia': 'trucchettoTuono',
  'Onda Tonante': 'incantesimoTuono',
  'Frantumare': 'incantesimoTuono',
  'Onda Distruttiva': 'incantesimoTuono',
  'Silenzio': 'silenzio',

  // --- Acido ---
  'Fiotto Acido': 'trucchettoVeleno',
  'Ferocia Primordiale': 'trucchettoVeleno',
  'Miscela Caustica di Tasha': 'trucchettoVeleno',
  'Freccia Acida di Melf': 'trucchettoVeleno',

  // --- Veleno / Malattie / Insetti ---
  'Spruzzo Velenoso': 'incantesimoVeleno',
  'Raggio di Infermità': 'incantesimoVeleno',
  'Nube Maleodorante': 'incantesimoVeleno',
  'Nube Mortale': 'incantesimoVeleno',
  'Contagio': 'incantesimoVeleno',
  'Infestazione': 'insetto',
  'Insetto Gigante': 'insetto',
  'Piaga degli Insetti': 'insetto',

  // --- Luce / Radioso / Luna / Oscurità ---
  'Luce': 'soleDiurno',
  'Bagliore Solare': 'soleDiurno',
  'Esplosione Solare': 'soleDiurno',
  'Luci Danzanti': 'scintille',
  'Prestidigitazione': 'scintille',
  'Artificio Druidico': 'scintille',
  'Globo Cromatico': 'scintille',
  'Dardo di Caos': 'scintille',
  'Stregoneria Esplosiva': 'scintille',
  'Muro Prismatico': 'scintille',
  'Desiderio': 'scintille',
  'Fiamma Sacra': 'trucchettoRadioso',
  'Parola Radiosa': 'trucchettoRadioso',
  'Dardo Tracciante': 'incantesimoRadioso',
  'Favore Divino': 'incantesimoRadioso',
  'Benedizione': 'incantesimoRadioso',
  'Punizione Marchiante': 'incantesimoRadioso',
  'Punizione Accecante': 'incantesimoRadioso',
  'Manto del Crociato': 'incantesimoRadioso',
  'Guardiani Spirituali': 'incantesimoRadioso',
  'Guardiano della Fede': 'incantesimoRadioso',
  'Evoca Celestiale': 'incantesimoRadioso',
  'Bagliore Lunare': 'luna',
  'Scurovisione': 'luna',
  'Oscurità': 'oscurita',
  "Lama d'Ombra": 'oscurita',
  "Evoca Bestia d'Ombra": 'oscurita',

  // --- Piante / Natura / Animali ---
  'Colpo Intrappolante': 'frustaSpine',
  'Rampicante Afferrante': 'frustaSpine',
  'Intralciare': 'fogliaNatura',
  'Raffica di Spine': 'fogliaNatura',
  'Crescita di Spine': 'fogliaNatura',
  'Crescita Vegetale': 'fogliaNatura',
  'Parlare con i Vegetali': 'fogliaNatura',
  'Traslazione Arborea': 'fogliaNatura',
  'Trasporto Vegetale': 'fogliaNatura',
  'Muro di Spine': 'fogliaNatura',
  'Amicizia con gli Animali': 'bestia',
  'Parlare con gli Animali': 'bestia',
  'Percezione delle Bestie': 'bestia',
  'Animale Messaggero': 'bestia',
  'Localizza Animali o Vegetali': 'bestia',
  'Trova Cavalcatura': 'bestia',
  'Dominare Bestie': 'bestia',
  'Comunione con la Natura': 'bestia',
  'Forme Animali': 'bestia',
  'Evoca Folletto': 'spiritoBoschivo',
  'Ragnatela': 'ragnatela',

  // --- Vento / Acqua / Terra ---
  'Folata': 'vorticeVento',
  'Folata di Vento': 'vorticeVento',
  'Muro di Vento': 'vorticeVento',
  'Forma Gassosa': 'vorticeVento',
  'Nube di Nebbia': 'vorticeVento',
  'Turbine': 'vorticeVento',
  'Controllare Venti': 'vorticeVento',
  'Controllare Tempo Atmosferico': 'vorticeVento',
  'Modellare Acqua': 'ondaAcqua',
  'Creare o Distruggere Acqua': 'ondaAcqua',
  "Camminare sull'Acqua": 'ondaAcqua',
  "Respirare sott'Acqua": 'ondaAcqua',
  'Controllare Acqua': 'ondaAcqua',
  'Tsunami': 'ondaAcqua',
  'Modellare Terra': 'rocciaTerra',
  'Pietra Magica': 'rocciaTerra',
  'Unto': 'rocciaTerra',
  'Pelle Coriacea': 'rocciaTerra',
  'Vincolo della Terra': 'rocciaTerra',
  'Fondersi nella Pietra': 'rocciaTerra',
  'Pelle di Pietra': 'rocciaTerra',
  'Muro di Pietra': 'rocciaTerra',
  'Trasmutare Roccia': 'rocciaTerra',
  'Investitura della Pietra': 'rocciaTerra',
  'Muovere il Terreno': 'rocciaTerra',
  'Terremoto': 'rocciaTerra',

  // --- Protezione / Abiurazione / Antimagia ---
  'Interdizione alle Lame': 'scudo',
  'Resistenza': 'scudo',
  'Allarme': 'scudo',
  'Armatura Magica': 'scudo',
  'Protezione dal Male e dal Bene': 'scudo',
  'Santuario': 'scudo',
  'Scudo': 'scudo',
  'Scudo della Fede': 'scudo',
  'Protezione dai Veleni': 'scudo',
  'Vincolo di Interdizione': 'scudo',
  "Protezione dall'Energia": 'scudo',
  'Capanna di Leomund': 'scudo',
  'Glifo di Interdizione': 'scudo',
  'Anti-Individuazione': 'scudo',
  'Interdizione alla Morte': 'scudo',
  'Cerchio di Potere': 'scudo',
  'Guscio Anti-Vita': 'scudo',
  'Globo di Invulnerabilità': 'scudo',
  'Vuoto Mentale': 'scudo',
  'Controincantesimo': 'runaSpezzata',
  'Rimuovi Maledizione': 'runaSpezzata',
  'Campo Anti-Magia': 'runaSpezzata',

  // --- Movimento / Volo / Portali / Evocazioni planari ---
  'Caduta Morbida': 'aliVolo',
  'Volare': 'aliVolo',
  'Passo Veloce': 'stivaleRapido',
  'Ritirata Rapida': 'stivaleRapido',
  'Saltare': 'stivaleRapido',
  'Passo Velato': 'portale',
  'Porta Dimensionale': 'portale',
  'Esilio': 'portale',
  'Passo Remoto': 'portale',
  'Circolo di Teletrasporto': 'portale',
  'Teletrasporto': 'portale',
  'Spostamento Planare': 'portale',
  'Forma Eterea': 'portale',
  'Labirinto': 'portale',
  'Portale': 'portale',
  'Proiezione Astrale': 'portale',
  'Servitore Inosservato': 'portale',
  'Evoca Aberrazione': 'portale',
  'Evoca Elementale': 'portale',
  'Evoca Elementali Minori': 'portale',
  'Evocare Elementale': 'portale',
  'Evocare Spirito Draconico': 'portale',
  'Evoca Immondo': 'portale',
  'Legame Planare': 'portale',

  // --- Trasmutazione / Tempo / Oggetti / Gravità / Forza ---
  'Metamorfosi Pura': 'farfalla',
  'Mutare Forma': 'farfalla',
  'Caratteristica Potenziata': 'farfalla',
  'Velocità': 'clessidra',
  'Lentezza': 'clessidra',
  'Contingenza': 'clessidra',
  'Fermare il Tempo': 'clessidra',
  'Tempo Inverso': 'clessidra',
  'Riparare': 'ingranaggio',
  'Scassinare': 'ingranaggio',
  'Arma Magica': 'ingranaggio',
  'Arma Elementale': 'ingranaggio',
  'Cordone di Frecce': 'ingranaggio',
  'Faretra Rapida': 'ingranaggio',
  'Evoca Costrutto': 'ingranaggio',
  'Animare Oggetti': 'ingranaggio',
  'Mano Magica': 'gravita',
  'Disco Fluttuante di Tenser': 'gravita',
  'Ingrandire/Ridurre': 'gravita',
  'Levitazione': 'gravita',
  'Telecinesi': 'gravita',
  'Inversione della Gravità': 'gravita',
  'Deflagrazione Occulta': 'trucchettoForza',
  'Dardo Incantato': 'incantesimoForza',
  'Dardo Incantato Superiore': 'incantesimoForza',
  'Muro di Forza': 'incantesimoForza',
  'Disintegrazione': 'incantesimoForza',
  'Gabbia di Forza': 'incantesimoForza',
  'Turbine di Spade': 'lamaSpirituale',
  'Arma Spirituale': 'lamaSpirituale',
  'Lama del Disastro': 'lamaSpirituale',

  // --- Divinazione / Conoscenza / Comunicazione ---
  'Colpo Accurato': 'stellaGuida',
  'Presagio': 'stellaGuida',
  'Previsione': 'stellaGuida',
  'Identificare': 'sferaCristallo',
  'Individuazione del Magico': 'sferaCristallo',
  'Individuazione delle Malattie e dei Veleni': 'sferaCristallo',
  'Scrutare': 'sferaCristallo',
  'Vedere Invisibilità': 'occhioArcano',
  'Visione del Vero': 'occhioArcano',
  'Localizza Oggetto': 'bersaglioTraccia',
  'Marchio del Cacciatore': 'bersaglioTraccia',
  'Messaggio': 'pergamenaAntica',
  'Comprensione dei Linguaggi': 'pergamenaAntica',
  'Loquacità': 'pergamenaAntica',
  'Inviare': 'pergamenaAntica',

  // --- Ammaliamento / Controllo / Psichico ---
  'Amicizia': 'fascino',
  'Eroismo': 'fascino',
  'Calmare Emozioni': 'fascino',
  'Suggestione': 'fascino',
  'Zona di Verità': 'fascino',
  'Antipatia/Simpatia': 'fascino',
  'Comando': 'coronaMentale',
  'Anatema': 'coronaMentale',
  'Corona di Follia': 'coronaMentale',
  'Dominare Mostri': 'coronaMentale',
  'Blocca Persone': 'catenaMente',
  'Blocca Mostri': 'catenaMente',
  'Parola del Potere Stordire': 'catenaMente',
  'Beffa Crudele': 'trucchettoPsichico',
  'Scheggia della Mente': 'trucchettoPsichico',
  'Sussurri Dissonanti': 'incantesimoPsichico',
  'Punizione Collerica': 'incantesimoPsichico',
  'Scudiscio Mentale di Tasha': 'incantesimoPsichico',
  'Punizione Demoralizzante': 'incantesimoPsichico',
  'Confusione': 'incantesimoPsichico',
  'Regressione Mentale': 'incantesimoPsichico',
  'Sonno': 'sonno',

  // --- Illusione ---
  'Illusione Minore': 'maschera',
  'Immagine Silenziosa': 'maschera',
  'Immagine Speculare': 'maschera',
  'Sfocatura': 'maschera',
  'Immagine Maggiore': 'maschera',
  'Trama Ipnotica': 'maschera',
  'Terreno Illusorio': 'maschera',
  'Fuorviare': 'maschera',
  'Creazione': 'maschera',
  'Miraggio Arcano': 'maschera',
  'Invisibilità': 'invisibilita',
  'Invisibilità Superiore': 'invisibilita',
  'Incuti Paura': 'paura',
  'Paura': 'paura',

  // --- Necromanzia / Morte ---
  'Rintocco dei Morti': 'trucchettoNecrotico',
  'Tocco Gelido': 'trucchettoNecrotico',
  'Braccia di Hadar': 'incantesimoNecrotico',
  'Infliggi Ferite': 'incantesimoNecrotico',
  'Maleficio': 'incantesimoNecrotico',
  'Vita Falsata': 'incantesimoNecrotico',
  'Raggio di Affaticamento': 'incantesimoNecrotico',
  'Riposo Inviolato': 'incantesimoNecrotico',
  'Animare Morti': 'incantesimoNecrotico',
  'Evoca Non Morto': 'incantesimoNecrotico',
  'Morte Apparente': 'incantesimoNecrotico',
  'Scagliare Maledizione': 'incantesimoNecrotico',
  'Tocco del Vampiro': 'incantesimoNecrotico',
  'Inaridire': 'incantesimoNecrotico',
  'Creare Non Morti': 'incantesimoNecrotico',
  'Ferire': 'incantesimoNecrotico',
  'Dito della Morte': 'incantesimoNecrotico',
  'Clone': 'incantesimoNecrotico',
  'Parola del Potere Uccidere': 'incantesimoNecrotico',
};

/** Indice case-insensitive precalcolato per lookup istantaneo anche con capitalizzazioni libere. */
const ICONE_INCANTESIMI_LOWER = Object.fromEntries(
  Object.entries(ICONE_INCANTESIMI).map(([nome, chiave]) => [nome.toLowerCase(), chiave]),
);

/**
 * Risolve la chiave icona e il tema cromatico per un incantesimo dato il nome
 * (ufficiale italiano, inglese o alias storico) e opzionali metadati di fallback.
 *
 * Precedenza:
 * 1. Override esplicito per-spell in `ICONE_INCANTESIMI` (nome canonico o alias).
 * 2. Tipo di guarigione/danno dichiarato (coerenza chip: cure -> cuore).
 * 3. Fallback per scuola di magia (`ICONE_PER_SCUOLA`).
 * 4. Fallback generico (`trucchettoArcano` per liv. 0, `libro` altrimenti).
 */
export function iconaPerIncantesimo(nome = '', opzioni = {}) {
  const raw = String(nome || '').trim();
  const clean = raw.replace(/\s*\(.*$/, '').trim();
  const dbData = datiIncantesimo(raw) || datiIncantesimo(clean);
  const nomeCanonico = dbData?.nome || raw;

  const isCantrip = opzioni.isCantrip !== undefined
    ? Boolean(opzioni.isCantrip)
    : opzioni.livello !== undefined
      ? Number(opzioni.livello) === 0
      : dbData?.livello !== undefined
        ? Number(dbData.livello) === 0
        : /trucchetto|cantrip/i.test(String(opzioni.tipo || opzioni.cat || raw));

  // 1. Mappa esplicita per-spell (priorità massima)
  const chiaveMappata = ICONE_INCANTESIMI[nomeCanonico]
    || ICONE_INCANTESIMI[raw]
    || ICONE_INCANTESIMI[clean]
    || ICONE_INCANTESIMI_LOWER[nomeCanonico.toLowerCase()]
    || ICONE_INCANTESIMI_LOWER[clean.toLowerCase()];

  if (chiaveMappata) {
    return {
      chiave: chiaveMappata,
      tema: TEMI_ICONE_SPELL[chiaveMappata] || (isCantrip ? 'arcanoTrucchetto' : 'arcanoIncantesimo'),
      mappata: true,
      isCantrip,
    };
  }

  // 2. Fallback per tipo di danno / guarigione (spell custom / homebrew)
  const rawTipoDanno = String(opzioni.tipoDanno || dbData?.tipoDanno || '').toLowerCase();
  let chiave = null;
  if (rawTipoDanno.includes('guarig') || rawTipoDanno.includes('cura') || rawTipoDanno.includes('heal')) {
    chiave = 'cura';
  } else if (rawTipoDanno.includes('fuoco') || rawTipoDanno.includes('fire')) {
    chiave = isCantrip ? 'trucchettoFuoco' : 'incantesimoFuoco';
  } else if (rawTipoDanno.includes('freddo') || rawTipoDanno.includes('gelo') || rawTipoDanno.includes('cold')) {
    chiave = isCantrip ? 'trucchettoGelo' : 'incantesimoGelo';
  } else if (rawTipoDanno.includes('fulmine') || rawTipoDanno.includes('lightning')) {
    chiave = isCantrip ? 'trucchettoFulmine' : 'incantesimoFulmine';
  } else if (rawTipoDanno.includes('tuono') || rawTipoDanno.includes('thunder')) {
    chiave = isCantrip ? 'trucchettoTuono' : 'incantesimoTuono';
  } else if (rawTipoDanno.includes('acido') || rawTipoDanno.includes('acid')) {
    chiave = 'trucchettoVeleno';
  } else if (rawTipoDanno.includes('veleno') || rawTipoDanno.includes('poison')) {
    chiave = 'incantesimoVeleno';
  } else if (rawTipoDanno.includes('necrot')) {
    chiave = isCantrip ? 'trucchettoNecrotico' : 'incantesimoNecrotico';
  } else if (rawTipoDanno.includes('radiant') || rawTipoDanno.includes('radios')) {
    chiave = isCantrip ? 'trucchettoRadioso' : 'incantesimoRadioso';
  } else if (rawTipoDanno.includes('forza') || rawTipoDanno.includes('force')) {
    chiave = isCantrip ? 'trucchettoForza' : 'incantesimoForza';
  } else if (rawTipoDanno.includes('psichic') || rawTipoDanno.includes('psychic')) {
    chiave = isCantrip ? 'trucchettoPsichico' : 'incantesimoPsichico';
  }

  // 3. Fallback per scuola di magia
  if (!chiave) {
    const scuola = opzioni.scuola || dbData?.scuola || '';
    chiave = ICONE_PER_SCUOLA[scuola] || (isCantrip ? 'trucchettoArcano' : 'libro');
  }

  return {
    chiave,
    tema: TEMI_ICONE_SPELL[chiave] || (isCantrip ? 'arcanoTrucchetto' : 'arcanoIncantesimo'),
    mappata: false,
    isCantrip,
  };
}
