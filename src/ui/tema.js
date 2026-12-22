// Tema e palette: costanti statiche condivise da tutta l'app.
// Estratto da App.jsx per tenere il componente principale più leggero.

export const C = {
  bg: 'var(--c-bg)',
  panel: 'var(--c-panel)',
  panelLight: 'var(--c-panel-light)',
  border: 'var(--c-border)',
  ink: 'var(--c-ink)',
  inkDim: 'var(--c-ink-dim)',
  gold: 'var(--c-gold)',
  goldDark: 'var(--c-gold-dark)',
  onGold: 'var(--c-on-gold)', // testo leggibile sopra gold/goldDark (bianco o quasi nero, scelto dal contrasto)
  red: 'var(--c-red)',
  green: 'var(--c-green)',
  title: 'var(--c-title)',
  araldi: 'var(--c-araldi, #6e3612)',
  araldiBorder: 'var(--c-araldi-border, #a45a2a)',
  araldiBg: 'var(--c-araldi-bg, rgba(140, 74, 30, 0.10))',
  araldiRowBg: 'linear-gradient(var(--c-araldi-row-bg, var(--c-araldi-bg, rgba(184, 107, 51, 0.13))), var(--c-araldi-row-bg, var(--c-araldi-bg, rgba(184, 107, 51, 0.13)))), var(--c-panel-light)',
};

// Un colore per ogni tipo di dado.
export const COLORE_DADO = {
  4: '#2e8b57',
  6: '#1f6fb2',
  8: '#7d4cb0',
  10: '#c0392b',
  12: '#d97b12',
  20: '#b8860b',
  100: '#5b6770',
};

// Palette base del tema (chiaro/scuro): i preset qui sotto la sovrascrivono, e la
// tinta per classe agisce sopra. NON rimuovere: è usata per costruire il tema.
export const BASE_TEMA = {
  chiaro: { bg: '#f4f1ea', panel: '#ffffff', panelLight: '#f7f4ee', border: '#ddd5c6', ink: '#2b2620', inkDim: '#61564a', gold: '#b8860b', goldDark: '#8a6508', red: '#b03a2e', green: '#3e7d32', title: '#9e2b25' },
  scuro: { bg: '#070607', panel: '#110f13', panelLight: '#19161c', border: '#2e2634', ink: '#f5f2eb', inkDim: '#9e93a6', gold: '#e5b338', goldDark: '#f3c759', red: '#ff3b56', green: '#00e676', title: '#f7be43' },
};

// Preset di colori aggiuntivi (Temi di Ambientazione D&D):
// sovrascrivono i valori di palette, il meccanismo tinta-classe funziona sopra come prima.
// Ogni preset è un'AMBIENTAZIONE completa: palette colori (chiaro/scuro) +
// audio abbinato (id di AMBIENTI_AUDIO) + sfondo atmosferico per i margini
// pagina (gradienti CSS leggeri, offline). Un solo controllo li applica insieme.
export const PRESET_COLORI = [
  {
    id: 'default', nome: '🟤 Classica', audio: 'spento', sfondo: '',
    chiaro: {},
    scuro: {},
  },
  {
    id: 'taverna', nome: '🍺 Taverna', audio: 'taverna',
    sfondo: 'radial-gradient(55% 60% at 0% 20%, rgba(210,120,40,0.15), transparent 62%), radial-gradient(55% 60% at 100% 80%, rgba(180,90,20,0.13), transparent 62%)',
    chiaro: { bg: '#f7f1e8', panel: '#fdfbfa', panelLight: '#f2e8dc', border: '#d8c0a4', ink: '#321c10', inkDim: '#885c40', gold: '#b86214', goldDark: '#8c440a', title: '#8c440a' },
    scuro:  { bg: '#060505', panel: '#110e0c', panelLight: '#1a1512', border: '#302016', ink: '#ede8e3', inkDim: '#968478', gold: '#d47620', goldDark: '#f09440', title: '#f09440' },
  },
  {
    id: 'mercato', nome: '🏪 Mercato', audio: 'mercato',
    sfondo: 'radial-gradient(55% 55% at 0% 15%, rgba(220,160,50,0.16), transparent 62%), radial-gradient(55% 55% at 100% 85%, rgba(200,110,40,0.13), transparent 62%)',
    chiaro: { bg: '#f9f2e2', panel: '#fffcf4', panelLight: '#f5ead2', border: '#dcc596', ink: '#3a2810', inkDim: '#8a6a3a', gold: '#c07818', goldDark: '#94540c', title: '#94540c' },
    scuro:  { bg: '#060504', panel: '#110f0a', panelLight: '#1a1610', border: '#302614', ink: '#edeae2', inkDim: '#96896e', gold: '#e08820', goldDark: '#ffab44', title: '#ffab44' },
  },
  {
    id: 'citta', nome: '🏘️ Città', audio: 'citta',
    sfondo: 'radial-gradient(52% 55% at 0% 25%, rgba(150,120,90,0.15), transparent 62%), radial-gradient(52% 55% at 100% 75%, rgba(120,100,80,0.14), transparent 62%)',
    chiaro: { bg: '#f3efe8', panel: '#fbf9f5', panelLight: '#ebe5da', border: '#c8bca8', ink: '#2c2820', inkDim: '#726a58', gold: '#a07838', goldDark: '#785424', title: '#785424' },
    scuro:  { bg: '#060606', panel: '#10100f', panelLight: '#181815', border: '#2a2822', ink: '#eceae4', inkDim: '#8e897e', gold: '#c89848', goldDark: '#e4b464', title: '#e4b464' },
  },
  {
    id: 'dungeon', nome: '⛓️ Dungeon', audio: 'dungeon',
    sfondo: 'radial-gradient(50% 60% at 0% 30%, rgba(70,90,120,0.16), transparent 62%), radial-gradient(50% 60% at 100% 70%, rgba(45,60,90,0.16), transparent 62%)',
    chiaro: { bg: '#eef0f2', panel: '#f6f7f9', panelLight: '#e4e7ec', border: '#b0b8c4', ink: '#1c222c', inkDim: '#546070', gold: '#b87d1a', goldDark: '#8a5a0c', title: '#8a5a0c' },
    scuro:  { bg: '#050608', panel: '#0a0d13', panelLight: '#111620', border: '#1a2230', ink: '#e2e8f2', inkDim: '#687892', gold: '#d4982a', goldDark: '#f0b440', title: '#f0b440' },
  },
  {
    // Underdark (v4.141.0): grotte enormi e funghi luminosi. Non esiste
    // ciclo del sole: chiaro e scuro coincidono (notte perenne) e, mentre
    // è attiva, l'app forza il tema su «scuro» e disattiva il tasto
    // giorno/notte (vedi effetto dedicato in App.jsx).
    id: 'underdark', nome: '🍄 Underdark', audio: 'dungeon',
    sfondo: 'radial-gradient(60% 50% at 50% 45%, rgba(110,70,220,0.14), transparent 65%), radial-gradient(70% 40% at 50% -10%, rgba(40,60,140,0.14), transparent 65%)',
    chiaro: { bg: '#04050a', panel: '#0a0d16', panelLight: '#11182a', border: '#26304d', ink: '#e6e2f2', inkDim: '#8f8ab0', gold: '#9a6ae0', goldDark: '#c09aff', title: '#c09aff' },
    scuro:  { bg: '#04050a', panel: '#0a0d16', panelLight: '#11182a', border: '#26304d', ink: '#e6e2f2', inkDim: '#8f8ab0', gold: '#9a6ae0', goldDark: '#c09aff', title: '#c09aff' },
  },
  {
    id: 'foresta', nome: '🌲 Foresta', audio: 'foresta',
    sfondo: 'radial-gradient(55% 50% at 0% 0%, rgba(60,140,50,0.14), transparent 62%), radial-gradient(55% 50% at 100% 100%, rgba(40,110,40,0.14), transparent 62%)',
    chiaro: { bg: '#eef3ec', panel: '#f5faf4', panelLight: '#edf7eb', border: '#a3cba0', ink: '#182b17', inkDim: '#4e6d49', gold: '#4d7c30', goldDark: '#355c1d', title: '#355c1d' },
    scuro:  { bg: '#040604', panel: '#090e09', panelLight: '#0f180f', border: '#182c18', ink: '#dcefd8', inkDim: '#65905d', gold: '#5caa3b', goldDark: '#7dcf5a', title: '#7dcf5a' },
  },
  {
    id: 'palude', nome: '🐸 Palude', audio: 'palude',
    sfondo: 'radial-gradient(58% 55% at 0% 12%, rgba(73,120,78,0.18), transparent 62%), radial-gradient(58% 55% at 100% 88%, rgba(72,92,48,0.16), transparent 62%)',
    chiaro: { bg: '#edf1e6', panel: '#f8faf3', panelLight: '#e5ecd8', border: '#a9b88c', ink: '#24301d', inkDim: '#667451', gold: '#74852e', goldDark: '#52621d', title: '#52621d' },
    scuro:  { bg: '#040604', panel: '#0a0e08', panelLight: '#10170d', border: '#202d18', ink: '#dfebd4', inkDim: '#728660', gold: '#8ea64a', goldDark: '#b2c96b', title: '#b2c96b' },
  },
  {
    id: 'mare', nome: '🌊 Mare', audio: 'mare',
    sfondo: 'radial-gradient(55% 60% at 0% 15%, rgba(30,150,170,0.15), transparent 62%), radial-gradient(55% 60% at 100% 85%, rgba(40,170,190,0.13), transparent 62%)',
    chiaro: { bg: '#e8f5f4', panel: '#f4fcfb', panelLight: '#dcf0ee', border: '#96ccc8', ink: '#0e2c2a', inkDim: '#347068', gold: '#0e9088', goldDark: '#066660', title: '#066660' },
    scuro:  { bg: '#030606', panel: '#07100e', panelLight: '#0c1916', border: '#122e2a', ink: '#cef0ea', inkDim: '#4e948c', gold: '#20b0a4', goldDark: '#50d0c4', title: '#50d0c4' },
  },
  {
    id: 'tundra', nome: '❄️ Ghiacciaio', audio: 'tundra',
    sfondo: 'radial-gradient(55% 60% at 0% 15%, rgba(60,160,230,0.15), transparent 62%), radial-gradient(55% 60% at 100% 85%, rgba(90,190,255,0.13), transparent 62%)',
    chiaro: { bg: '#ebf4fa', panel: '#f5fbff', panelLight: '#e0f0fa', border: '#9cc4e0', ink: '#102436', inkDim: '#447294', gold: '#1474b0', goldDark: '#0a5280', title: '#0a5280' },
    scuro:  { bg: '#030508', panel: '#070d17', panelLight: '#0c1626', border: '#14243a', ink: '#d4eaf8', inkDim: '#5084aa', gold: '#2aa2f0', goldDark: '#60c0ff', title: '#60c0ff' },
  },
  {
    id: 'montagna', nome: '⛰️ Montagna', audio: 'montagna',
    sfondo: 'radial-gradient(58% 58% at 0% 18%, rgba(112,132,150,0.18), transparent 62%), radial-gradient(58% 58% at 100% 82%, rgba(72,92,108,0.16), transparent 62%)',
    chiaro: { bg: '#edf1f3', panel: '#f9fbfc', panelLight: '#e4eaee', border: '#aebdc7', ink: '#202b32', inkDim: '#5b6e79', gold: '#657f8f', goldDark: '#405c6d', title: '#405c6d' },
    scuro:  { bg: '#050608', panel: '#090d12', panelLight: '#10161e', border: '#1c2630', ink: '#dee7ec', inkDim: '#6c828e', gold: '#7899ad', goldDark: '#a2bed0', title: '#a2bed0' },
  },
  {
    id: 'tempesta', nome: '🌧️ Pioggia', audio: 'tempesta',
    sfondo: 'radial-gradient(55% 60% at 0% 15%, rgba(90,110,140,0.17), transparent 62%), radial-gradient(55% 60% at 100% 85%, rgba(70,90,120,0.15), transparent 62%)',
    chiaro: { bg: '#edeff2', panel: '#f6f8fa', panelLight: '#e2e6ec', border: '#aeb8c6', ink: '#1e242e', inkDim: '#586474', gold: '#5878a0', goldDark: '#3a5678', title: '#3a5678' },
    scuro:  { bg: '#040508', panel: '#080b11', panelLight: '#0e131d', border: '#18202d', ink: '#dbe2ec', inkDim: '#606e84', gold: '#6890c0', goldDark: '#88acd8', title: '#88acd8' },
  },
  {
    id: 'accampamento', nome: '🔥 Accampamento', audio: 'accampamento',
    sfondo: 'radial-gradient(70% 55% at 50% 115%, rgba(220,110,30,0.20), transparent 60%), radial-gradient(45% 50% at 0% 0%, rgba(230,130,40,0.12), transparent 60%)',
    chiaro: { bg: '#f9efe5', panel: '#fff8f2', panelLight: '#f4e4d4', border: '#dcb890', ink: '#3a2410', inkDim: '#8c6038', gold: '#c86818', goldDark: '#96460c', title: '#96460c' },
    scuro:  { bg: '#060403', panel: '#110b07', panelLight: '#1a110a', border: '#321d0d', ink: '#eee2d4', inkDim: '#9a7042', gold: '#e07818', goldDark: '#ff9c3c', title: '#ff9c3c' },
  },
  {
    id: 'deserto', nome: '🏜️ Deserto', audio: 'deserto',
    sfondo: 'radial-gradient(60% 55% at 0% 100%, rgba(210,170,60,0.15), transparent 62%), radial-gradient(60% 55% at 100% 0%, rgba(190,150,40,0.13), transparent 62%)',
    chiaro: { bg: '#f8f2e4', panel: '#fffdf9', panelLight: '#f2e8d4', border: '#d4be94', ink: '#342814', inkDim: '#8a7244', gold: '#b89020', goldDark: '#8a6a10', title: '#8a6a10' },
    scuro:  { bg: '#060503', panel: '#110e07', panelLight: '#1a140a', border: '#2e2310', ink: '#ede6d4', inkDim: '#928050', gold: '#d4aa30', goldDark: '#f0c850', title: '#f0c850' },
  },
  {
    id: 'tempio', nome: '🔮 Tempio Arcano', audio: 'tempio',
    sfondo: 'radial-gradient(60% 60% at 12% 8%, rgba(150,90,220,0.20), transparent 60%), radial-gradient(60% 60% at 88% 92%, rgba(110,60,180,0.18), transparent 60%)',
    chiaro: { bg: '#f0eaf8', panel: '#faf6ff', panelLight: '#f3eeff', border: '#c8b0e0', ink: '#1e1030', inkDim: '#7a5a9a', gold: '#7030b0', goldDark: '#521888', title: '#521888' },
    scuro:  { bg: '#050308', panel: '#0d0816', panelLight: '#140d22', border: '#241438', ink: '#e8dcf4', inkDim: '#8664a8', gold: '#a060e0', goldDark: '#c890ff', title: '#c890ff' },
  },
  {
    // Tema completo, non solo ambientazione: la sua palette dedicata
    // (TEMA_HELLFIRE) sostituisce la base chiaro/scuro quando è attiva.
    id: 'hellfire', nome: '😈 Hellfire Club', audio: 'accampamento',
    sfondo: 'radial-gradient(60% 55% at 50% 115%, rgba(255,84,20,0.20), transparent 60%), radial-gradient(45% 50% at 0% 0%, rgba(198,44,12,0.13), transparent 60%), radial-gradient(45% 50% at 100% 8%, rgba(122,24,60,0.12), transparent 60%)',
    chiaro: { bg: '#150d08', panel: '#f3e7c6', panelLight: '#e9d5a9', border: '#7d5a33', ink: '#2d1b0d', inkDim: '#71563a', gold: '#b3541e', goldDark: '#8c3a10', red: '#a31621', green: '#33691e', title: '#a31621' },
    scuro: { bg: '#150d08', panel: '#f3e7c6', panelLight: '#e9d5a9', border: '#7d5a33', ink: '#2d1b0d', inkDim: '#71563a', gold: '#b3541e', goldDark: '#8c3a10', red: '#a31621', green: '#33691e', title: '#a31621' },
  },
  {
    // Hellfire Club in stile «modulo TSR» (v4.141.16, scelta di Samuele:
    // «spingi tutto su tutta l'app»): variante PERGAMENA, ispirata alla
    // copertina chiara di «Against the Cult of the Reptile God» (Goodman
    // Games) — carta invecchiata oro-oliva, titoli a lastra bianchi su
    // oro, banda rossa. Tema completo fisso: chiaro e scuro coincidono
    // (palette TEMA_MODULO_PERGAMENA applicata in App.jsx), lo sfondo
    // fotografico resta hellfire.jpg (mappato in App.jsx).
    id: 'hellfire-pergamena', nome: '😈 Hellfire Club · Modulo Pergamena', audio: 'accampamento',
    sfondo: 'radial-gradient(60% 55% at 50% 115%, rgba(255,84,20,0.20), transparent 60%), radial-gradient(45% 50% at 0% 0%, rgba(198,44,12,0.13), transparent 60%), radial-gradient(45% 50% at 100% 8%, rgba(122,24,60,0.12), transparent 60%)',
    chiaro: { bg: '#3a2a10', panel: '#f5ead0', panelLight: '#ecdcb2', border: '#7d5a33', ink: '#2d1b0d', inkDim: '#6b4a2a', gold: '#a3541a', goldDark: '#8c3a10', red: '#a31621', green: '#33691e', title: '#8f1420' },
    scuro: { bg: '#3a2a10', panel: '#f5ead0', panelLight: '#ecdcb2', border: '#7d5a33', ink: '#2d1b0d', inkDim: '#6b4a2a', gold: '#a3541a', goldDark: '#8c3a10', red: '#a31621', green: '#33691e', title: '#8f1420' },
  },
  {
    // Variante NOTTE VERDE (v4.141.16): la copertina scura dello stesso
    // modulo — fondo carbone, lettering verde acido, banda rossa. Tema
    // completo fisso: chiaro e scuro coincidono (palette
    // TEMA_MODULO_NOTTE_VERDE in App.jsx), sfondo hellfire-notte.jpg.
    id: 'hellfire-notte-verde', nome: '😈 Hellfire Club · Modulo Notte Verde', audio: 'accampamento',
    sfondo: 'radial-gradient(60% 55% at 50% 115%, rgba(163,212,38,0.13), transparent 60%), radial-gradient(45% 50% at 0% 0%, rgba(198,44,12,0.10), transparent 60%), radial-gradient(45% 50% at 100% 8%, rgba(163,212,38,0.07), transparent 60%)',
    chiaro: { bg: '#0c0c0c', panel: '#1d1d1b', panelLight: '#26261f', border: '#55553e', ink: '#f2f1e3', inkDim: '#b7bfa0', gold: '#a3d426', goldDark: '#b7e33a', red: '#ff5147', green: '#3ecf6e', title: '#b7f04a' },
    scuro: { bg: '#0c0c0c', panel: '#1d1d1b', panelLight: '#26261f', border: '#55553e', ink: '#f2f1e3', inkDim: '#b7bfa0', gold: '#a3d426', goldDark: '#b7e33a', red: '#ff5147', green: '#3ecf6e', title: '#b7f04a' },
  },
];

/**
 * Id ambientazione legacy: 'hellfire-notte' è confluito in 'hellfire'
 * (v4.139.0): un'unica ambientazione «Hellfire Club», la cui variante
 * chiara/scura segue il tema globale (chiaro/scuro/automatico), come le
 * altre ambientazioni. I valori 'hellfire-notte' salvati o sincronizzati
 * da versioni precedenti vengono ricondotti a 'hellfire'.
 */
export function normalizzaIdAmbientazione(id) {
  return id === 'hellfire-notte' ? 'hellfire' : id;
}

/**
 * Restituisce un'ambientazione casuale tra quelle scenografiche (esclude 'default').
 */
export function ambientazioneCasuale() {
  const opzioni = PRESET_COLORI.filter((p) => p.id && p.id !== 'default').map((p) => p.id);
  const idx = Math.floor(Math.random() * opzioni.length);
  return opzioni[idx] || 'foresta';
}

// Tema «Hellfire Club»: palette completa che sostituisce la base chiaro/scuro
// quando l'ambientazione hellfire è attiva. Ispirazione D&D vintage anni
// '70/'80 (scatola rossa EG/TSR, scatole Companion blu-verdi, pagine dei vecchi
// manuali) ed Hellfire Club di Stranger Things (nero, rosso fuoco, locandine
// disegnate a mano): solo stile e colori, nessun logo o disegno ufficiale.
// Pannelli pergamena e inchiostro seppia: i testi restano a contrasto pieno.
export const TEMA_HELLFIRE = {
  bg: '#150d08', panel: '#f3e7c6', panelLight: '#e9d5a9', border: '#7d5a33',
  ink: '#2d1b0d', inkDim: '#71563a', gold: '#b3541e', goldDark: '#8c3a10',
  red: '#a31621', green: '#33691e', title: '#a31621',
};

// Palette della variante Notte: pannelli marrone quasi nero, testo
// pergamena. Contrasti verificati sul pannello (#1d130c): ink #f3e7c6
// ≈ 14,9:1; inkDim #c8ab7e ≈ 8,4:1; rosso/titoli #ff5a4d ≈ 5,9:1;
// verde #8bd450 ≈ 10,2:1; oro #f09440 ≈ 7,9:1 — tutti sopra 4,5:1.
export const TEMA_HELLFIRE_NOTTE = {
  bg: '#0d0705', panel: '#1d130c', panelLight: '#2a1a10', border: '#7d5a33',
  ink: '#f3e7c6', inkDim: '#c8ab7e', gold: '#d97b2f', goldDark: '#f09440',
  red: '#ff5a4d', green: '#8bd450', title: '#ff5a4d',
};

// Palette «modulo TSR» (v4.141.16): le due copertine Goodman Games di
// «Against the Cult of the Reptile God» come riferimento. Sono temi
// completi e FISSI (non seguono il modo chiaro/scuro globale): App.jsx
// li applica DOPO la tinta di classe, cosi l'identita da copertina
// (pergamena oro-oliva / carbone e verde acido) resta intatta.
// Contrasti Pergamena (pannello #f5ead0): ink #2d1b0d ≈ 13,9:1;
// inkDim #6b4a2a ≈ 6,9:1; rosso #a31621 ≈ 7,4:1; oro scuro #8c3a10
// ≈ 6,6:1; verde #33691e ≈ 6,0:1 — tutti sopra 4,5:1. Titoli a lastra:
// bianco #fff8ea su banda oro #8a6d3b ≈ 4,9:1 (testo grande).
export const TEMA_MODULO_PERGAMENA = {
  bg: '#3a2a10', panel: '#f5ead0', panelLight: '#ecdcb2', border: '#7d5a33',
  ink: '#2d1b0d', inkDim: '#6b4a2a', gold: '#a3541a', goldDark: '#8c3a10',
  red: '#a31621', green: '#33691e', title: '#8f1420',
};

// Contrasti Notte Verde (pannello #1d1d1b): ink #f2f1e3 ≈ 14,6:1;
// inkDim #b7bfa0 ≈ 7,9:1; oro/titoli verde acido #a3d426/#b7f04a
// ≈ 9,4:1; rosso #ff5147 ≈ 5,7:1; verde cura #3ecf6e ≈ 8,3:1.
export const TEMA_MODULO_NOTTE_VERDE = {
  bg: '#0c0c0c', panel: '#1d1d1b', panelLight: '#26261f', border: '#55553e',
  ink: '#f2f1e3', inkDim: '#b7bfa0', gold: '#a3d426', goldDark: '#b7e33a',
  red: '#ff5147', green: '#3ecf6e', title: '#b7f04a',
};

// Famiglia Hellfire: il preset storico piu le due varianti «modulo».
// Font, braci, stemma e regole CSS di famiglia valgono per tutti e tre.
export const FAMIGLIA_HELLFIRE = ['hellfire', 'hellfire-pergamena', 'hellfire-notte-verde'];

export function eHellfire(id) {
  return FAMIGLIA_HELLFIRE.includes(id);
}

/** Variante «modulo» attiva: 'pergamena' | 'notte-verde' | null. */
export function varianteHellfire(id) {
  if (id === 'hellfire-pergamena') return 'pergamena';
  if (id === 'hellfire-notte-verde') return 'notte-verde';
  return null;
}

// Accenti di classe per lo stemma Hellfire nell'intestazione della scheda:
// colori da stampa vintage, scelti per restare leggibili sulla pergamena.
// Il simbolo è l'emblema di classe dei ritratti (ICONE_CLASSE in ritratti.js).
// Chiavi = primo alias di CLASSI (dati5e.js); la ricerca accetta anche gli
// alias inglesi e 'patto' per il warlock.
export const ACCENTI_CLASSE_HELLFIRE = {
  barbaro: '#a52a12',   // rosso furia
  bardo: '#8e2a6e',     // magenta scuro
  chierico: '#96690a',  // oro antico
  druido: '#33691e',    // verde foresta (il drago verde)
  guerriero: '#7c3f21', // bronzo scuro
  ladro: '#3a3532',     // nero fumo
  mago: '#1d4e9e',      // blu Companion
  monaco: '#a86e0c',    // zafferano scuro
  paladino: '#b06a00',  // oro bruciato
  ranger: '#3d6216',    // verde bosco
  stregone: '#5e2a84',  // viola scuro
  warlock: '#3a1f4d',   // viola notte
  artefice: '#86592a',  // rame
};

const ALIAS_ACCENTI_HELLFIRE = [
  ['barbarian', 'barbaro'], ['bard', 'bardo'], ['cleric', 'chierico'],
  ['druid', 'druido'], ['fighter', 'guerriero'], ['rogue', 'ladro'],
  ['wizard', 'mago'], ['monk', 'monaco'], ['paladin', 'paladino'],
  ['sorcerer', 'stregone'], ['patto', 'warlock'], ['artificer', 'artefice'],
];

/** Colore-stemma Hellfire per una classe (nome italiano o inglese). */
export function accentoClasseHellfire(classe) {
  const c = (classe || '').toLowerCase();
  for (const k of Object.keys(ACCENTI_CLASSE_HELLFIRE)) if (c.includes(k)) return ACCENTI_CLASSE_HELLFIRE[k];
  const hit = ALIAS_ACCENTI_HELLFIRE.find(([alias]) => c.includes(alias));
  return hit ? ACCENTI_CLASSE_HELLFIRE[hit[1]] : '#8c2b1d';
}

/**
 * Particelle ambientali per ambientazione (v4.140.5): tipo di effetto
 * particellare da mostrare sullo sfondo, coerente con la scena. Stesso
 * principio leggero delle braci Hellfire (che restano a parte, storiche):
 * un solo livello CSS animato in background-position/opacity.
 * 'default' (Classica) e 'hellfire' non compaiono: la prima e' la base
 * neutra, la seconda ha gia' le sue braci (.hellfire-braci). Il sotterraneo
 * (dungeon) e' la «grotta»: pulviscolo lento come taverna e citta'.
 */
export const PARTICELLE_AMBIENTAZIONI = {
  taverna: 'polvere',
  mercato: 'polvere',
  citta: 'polvere',
  dungeon: 'polvere',
  underdark: 'spore-luminose',
  foresta: 'lucciole',
  palude: 'spore',
  mare: 'bolle',
  tundra: 'neve',
  montagna: 'neve',
  tempesta: 'pioggia',
  accampamento: 'braci',
  deserto: 'sabbia',
  tempio: 'arcane',
};
