// Mappatura unica oggetto → slot corpo (stile Baldur's Gate 3) e logica di
// equipaggiamento / scambio su slot occupato. Modulo puro senza React/DOM.
import { ARMI_5E, ARMATURE_5E } from '../data/dati5e.js';

export const SLOT_CORPO = [
  // Colonna sinistra (dalla testa ai piedi)
  { id: 'testa', colonna: 'sinistra', it: 'Testa / Elmo', en: 'Head / Helm', famiglia: 'testa' },
  { id: 'mantello', colonna: 'sinistra', it: 'Mantello', en: 'Cloak', famiglia: 'mantello' },
  { id: 'armatura', colonna: 'sinistra', it: 'Armatura', en: 'Armor', famiglia: 'armatura' },
  { id: 'guanti', colonna: 'sinistra', it: 'Bracciali / Guanti', en: 'Bracers / Gloves', famiglia: 'guanti' },
  { id: 'stivali', colonna: 'sinistra', it: 'Stivali', en: 'Boots', famiglia: 'stivali' },
  // Colonna destra
  { id: 'collana', colonna: 'destra', it: 'Collana', en: 'Necklace', famiglia: 'collana' },
  { id: 'veste', colonna: 'destra', it: 'Veste / Indumento', en: 'Robe / Clothing', famiglia: 'veste' },
  { id: 'cintura', colonna: 'destra', it: 'Cintura', en: 'Belt', famiglia: 'cintura' },
  { id: 'anello1', colonna: 'destra', it: 'Anello 1', en: 'Ring 1', famiglia: 'anello' },
  { id: 'anello2', colonna: 'destra', it: 'Anello 2', en: 'Ring 2', famiglia: 'anello' },
  // Fascia inferiore: mani e distanza
  { id: 'manoPrincipale', colonna: 'mani', it: 'Mano principale', en: 'Main Hand', famiglia: 'manoPrincipale' },
  { id: 'manoSecondaria', colonna: 'mani', it: 'Mano secondaria', en: 'Off Hand', famiglia: 'manoSecondaria' },
  { id: 'aDistanza', colonna: 'mani', it: 'A distanza', en: 'Ranged', famiglia: 'aDistanza' },
];

export const SLOT_CORPO_MAPPA = Object.fromEntries(SLOT_CORPO.map((s) => [s.id, s]));

const ARMI_ORDINATE = [...(ARMI_5E || [])].sort((a, b) => b.nome.length - a.nome.length);

function eConsumabileLocale(nome, categoria, ricarica) {
  const c = String(categoria || '').trim().toLowerCase();
  if (c === 'consumabile' || c === 'pozione' || String(ricarica || '').toLowerCase() === 'consumabile') return true;
  const n = String(nome || '').trim().toLowerCase();
  if (!n) return false;
  return /\b(pozion[ei]|potion|elisir|elixir|antitossin[ae]|antitoxin|unguent[oi]|ointment|filtro|philter|salve|fiala)\b/i.test(n)
    || /\bolio\s+(?:di|della|del|dell['’]|etereo|scivolos)/i.test(n)
    || /\b(?:acqua\s+santa|fuoco\s+dell['’]alchimista)\b/i.test(n);
}

function eContenitoreOAttrezzoEsplicito(nome, categoria) {
  const c = String(categoria || '').trim().toLowerCase();
  if (c === 'strumenti' || c === 'attrezzi' || c === 'contenitore' || c === 'pergamena') return true;
  const n = String(nome || '').trim().toLowerCase();
  if (!n) return false;
  return /^(borsa|zaino|sacco|baule|cesta|cassa|dotazione|faretra|custodia|buco portatile|pozzo dei molti mondi|tappeto volante|scopa volante|perla del potere|pietra\b|gemma\b|sfera\b|cubo\b|mazzo\b|pergamena|libro\b|tomo\b|manuale\b|arnesi|attrezzi|strumenti|kit\b|corda|catena|torcia|lanterna|candela|campana|corno\b|flaut|specchio|fiaschetta|bottiglia|caraffa|apparato|fortezza|barca\b|ferri di cavallo|manette|bande di ferro|ventaglio|colla\b|statuina|gettone|piede di porco|rampino|acciarino|razioni|otre\b|coperta|tenda\b|giaciglio|munizion[ei]|frecci[ae]|quadrell[oi]|dardi\b)/i.test(n);
}

function trovaArmaCatalogo(nomeLower) {
  if (!nomeLower) return null;
  for (const w of ARMI_ORDINATE) {
    const wn = w.nome.toLowerCase();
    if (nomeLower === wn) return w;
    // Evita falsi positivi: "Dardo" non deve scattare su "Dardi" (munizioni) o "Dardo Incantato" (bacchetta/incantesimo),
    // "Ascia" non deve scattare su parole non correlate, "Arco" non su "Arcano".
    const re = new RegExp(`(?:^|[\\s'’(/\\-])${wn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|[\\s'’)/\\-+0-9])`, 'i');
    if (re.test(nomeLower)) return w;
  }
  return null;
}

/**
 * Restituisce la famiglia di slot corpo per un oggetto dell'inventario:
 * 'testa' | 'collana' | 'mantello' | 'armatura' | 'veste' | 'guanti' |
 * 'cintura' | 'stivali' | 'anello' | 'manoPrincipale' | 'manoSecondaria' | 'aDistanza'
 * oppure `null` se l'oggetto non ha un punto corpo (resta nello zaino).
 */
export function slotPerOggetto(oggetto) {
  const o = typeof oggetto === 'string' ? { nome: oggetto } : (oggetto || {});
  const nome = String(o.nome || '').trim();
  const n = nome.toLowerCase();
  const cat = String(o.categoria || '').trim().toLowerCase();
  const eff = String(o.effettoMeccanico || '').trim().toLowerCase();

  if (!nome && !cat && !eff) return null;

  // 1) Consumabili, pozioni, unguenti, munizioni, contenitori, strumenti e oggetti meravigliosi non indossabili → zaino
  if (eConsumabileLocale(nome, cat, o.ricarica)) return null;
  if (eContenitoreOAttrezzoEsplicito(nome, cat)) return null;

  // 2) Scudo → manoSecondaria
  if (cat === 'scudo' || (/\b(scudo|shield|brocchiere|buckler)\b/i.test(n) && !/\bspilla\b/i.test(n)) || /^scudo_/.test(eff)) {
    return 'manoSecondaria';
  }

  // 3) Mantello → mantello
  if (cat === 'mantello' || /\b(mantell[oa]|manto|cappa|cloak|cape|mantle|ali del volo|wings of flying)\b/i.test(n) || /^mantello_|^ali_volo$|^vantaggio_furtivita$/.test(eff)) {
    return 'mantello';
  }

  // 4) Testa / Elmo → testa
  if (
    cat === 'testa' || cat === 'elmo'
    || /\b(elm[oi]|cappuccio|cappello|corona|diadema|fascia|tiara|maschera|occhiali|occhi dell|helm|hat|hood|crown|circlet|headband|goggles|eyes of|mask)\b/i.test(n)
    || /^(elmo_|intelligenza_impostata_19|scurovisione_18m|vantaggio_percezione_vista)$/.test(eff)
  ) {
    return 'testa';
  }

  // 5) Collana / Amuleto → collana
  if (
    cat === 'collana' || cat === 'amuleto'
    || /\b(collan[ae]|amulet[oi]|medaglion[ei]|pendent[ei]|ciondol[oi]|talisman[oi]|spilla dello schermo|necklace|amulet|medallion|periapt|pendant|brooch|scarab)\b/i.test(n)
    || /^(amuleto_|costituzione_impostata_19)$/.test(eff)
  ) {
    return 'collana';
  }

  // 6) Bracciali / Guanti → guanti
  if (
    cat === 'guanti' || cat === 'bracciali'
    || /\b(guant[oi]|manopol[ae]|braccial[ei]|polsier[ae]|gauntlets?|gloves?|bracers?)\b/i.test(n)
    || /^forza_impostata_19$/.test(eff)
  ) {
    return 'guanti';
  }

  // 7) Cintura → cintura
  if (
    cat === 'cintura'
    || (/\b(cintur[ae]|cinta|belt|girdle|sash)\b/i.test(n) && !/\bborsa\b/i.test(n))
    || /^forza_impostata_21$/.test(eff)
  ) {
    return 'cintura';
  }

  // 8) Stivali / Calzari → stivali
  if (
    cat === 'stivali'
    || /\b(stival[ei]|calzar[ei]|pantofol[ae]|sandal[oi]|scarp[ae]|boots?|slippers?|shoes?)\b/i.test(n)
    || /^stivali_/.test(eff)
  ) {
    return 'stivali';
  }

  // 9) Anello → anello (occupa anello1 o anello2; esclude "Armatura ad Anelli")
  if (
    cat === 'anello'
    || (/\b(anell[oi]|fede|sigillo|ring)\b/i.test(n) && !/\b(armatura|corazza|cotta|chain|mail)\b/i.test(n))
    || /^anello_/.test(eff)
  ) {
    return 'anello';
  }

  // 10) Armatura → armatura
  const matchArmaturaDb = (ARMATURE_5E || []).some((a) => a.tipo !== 'scudo' && (
    n === a.nome.toLowerCase()
    || (a.match || []).some((k) => {
      const re = new RegExp(`(?:^|[\\s'’(/\\-])${k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
      return re.test(n);
    })
  ));
  if (
    cat === 'armatura'
    || matchArmaturaDb
    || /\b(armatur[ae]|corazz[ae]|cotta|giaco|piastre|mezza armatura|mezza piastra|cuoio borchiato|breastplate|plate armor|chain mail|chain shirt|scale mail|half plate|studded leather|hide armor|leather armor|padded armor|ring mail|splint)\b/i.test(n)
    || /^(armatura_|cotta_|piastre_)/.test(eff)
  ) {
    return 'armatura';
  }

  // 11) Veste / Indumento → veste
  if (
    cat === 'veste' || cat === 'abiti' || cat === 'indumento'
    || /\b(vest[ei]|tunica|abiti|abito|indument[oi]|tonaca|paramenti|costum[ei]|robe|garment|clothes?|outfit|tunic)\b/i.test(n)
    || /^veste_/.test(eff)
  ) {
    return 'veste';
  }

  // 12) Focus da incantatore (prima delle armi per evitare falsi match su parole come "bacchetta dei dardi") → manoPrincipale
  if (
    cat === 'focus'
    || /\b(focus|simbolo sacro|bacchetta|verga|bastone|sonaglio|wand|rod|staff|holy symbol)\b/i.test(n)
    || /^(focus_|simbolo_sacro|bacchetta_|bastone_|verga_)/.test(eff)
  ) {
    return 'manoPrincipale';
  }

  // 13) Armi a distanza → aDistanza
  const armaDb = trovaArmaCatalogo(n);
  if (
    (armaDb && armaDb.ranged)
    || /\b(arco|balestra|fionda|cerbottana|bow|crossbow|sling|blowgun)\b/i.test(n)
    || /^arco_/.test(eff)
  ) {
    return 'aDistanza';
  }

  // 14) Armi da mischia → manoPrincipale
  if (
    cat === 'arma'
    || (armaDb && !armaDb.ranged)
    || /\b(spad[ae]|spadone|stocco|scimitarra|pugnal[ei]|daga|asci[ae]|mazz[ae]|martello da guerra|martello leggero|martello dei fulmini|martello nanico|lanci[ae]|alabarda|falcion[ei]|falcett[oi]|frusta|giavellott[oi]|clava|randello|picca|piccone da guerra|tridente|lama|ammazzadraghi|ammazzagiganti|vendicatore sacro|arma \+|arma crudele|sword|dagger|axe|mace|warhammer|spear|halberd|glaive|rapier|scimitar|club|quarterstaff|trident|javelin)\b/i.test(n)
    || /^(arma_|spada_|ascia_|mazza_|martello_|giavellotto_|tridente_|pugnale_|lama_|vendicatore_|ammazza)/.test(eff)
  ) {
    return 'manoPrincipale';
  }

  return null;
}

/** Vero se l'oggetto può essere equipaggiato nello slot indicato. */
export function slotCompatibileConOggetto(oggetto, slotId) {
  if (!SLOT_CORPO_MAPPA[slotId]) return false;
  const fam = slotPerOggetto(oggetto);
  if (!fam) return false;
  if (fam === 'anello') return slotId === 'anello1' || slotId === 'anello2';
  // Armi da mischia o focus possono andare anche in mano secondaria se scelto esplicitamente
  if (fam === 'manoPrincipale') return slotId === 'manoPrincipale' || slotId === 'manoSecondaria';
  return fam === slotId;
}

/**
 * Risolve la disposizione corrente degli oggetti equipaggiati nei 13 slot della paper doll.
 * Garantisce l'invariante: al massimo UN oggetto per slot (due per gli anelli: anello1, anello2).
 * Gli oggetti senza punto corpo (es. Perla del Potere, Borsa Conservante, pozioni, strumenti)
 * restano sempre in `inZaino`, mantenendo il proprio flag `equip` e la sintonia invariati.
 */
export function risolviSlotEquipaggiati(inventario = []) {
  const lista = Array.isArray(inventario) ? inventario : [];
  const perSlot = Object.fromEntries(SLOT_CORPO.map((s) => [s.id, null]));
  const assegnati = new Set();
  const slotPerOggettoRef = new Map();

  // Passo 1: rispetta un eventuale slotEquip esplicito valido e ancora libero
  for (const o of lista) {
    if (!o?.equip) continue;
    if (o.slotEquip && slotCompatibileConOggetto(o, o.slotEquip) && !perSlot[o.slotEquip]) {
      perSlot[o.slotEquip] = o;
      assegnati.add(o);
      slotPerOggettoRef.set(o, o.slotEquip);
    }
  }

  // Passo 2: colloca i restanti oggetti indossati nel loro slot canonico libero
  for (const o of lista) {
    if (!o?.equip || assegnati.has(o)) continue;
    const fam = slotPerOggetto(o);
    if (!fam) continue;
    if (fam === 'anello') {
      const libero = !perSlot.anello1 ? 'anello1' : (!perSlot.anello2 ? 'anello2' : null);
      if (libero) {
        perSlot[libero] = o;
        assegnati.add(o);
        slotPerOggettoRef.set(o, libero);
      }
    } else if (SLOT_CORPO_MAPPA[fam] && !perSlot[fam]) {
      perSlot[fam] = o;
      assegnati.add(o);
      slotPerOggettoRef.set(o, fam);
    }
  }

  const inZaino = lista.filter((o) => !assegnati.has(o));
  return { perSlot, assegnati, slotPerOggettoRef, inZaino };
}

/**
 * Equipaggia un oggetto nel suo slot corpo (o in `slotTarget` se specificato e compatibile).
 * Se lo slot è già occupato, SCAMBIA: l'oggetto presente torna nello zaino (`equip: false`).
 * Per gli anelli occupa Anello 1 poi Anello 2; se entrambi sono pieni scambia con Anello 1 (o `slotTarget`).
 * Per oggetti senza slot corpo imposta solo `equip: true` senza toccare la paper doll.
 */
export function applicaEquipaggiaInSlot(inventario = [], itemId, slotTarget = null) {
  const lista = Array.isArray(inventario) ? inventario : [];
  const target = lista.find((o) => o && o.id === itemId);
  if (!target) return { inventario: lista, slotAssegnato: null, rimossoDaSlot: null };

  const fam = slotPerOggetto(target);
  if (!fam) {
    return {
      inventario: lista.map((o) => (o.id === itemId ? { ...o, equip: true } : o)),
      slotAssegnato: null,
      rimossoDaSlot: null,
    };
  }

  const { perSlot } = risolviSlotEquipaggiati(lista);
  let destSlot = null;
  if (slotTarget && slotCompatibileConOggetto(target, slotTarget)) {
    destSlot = slotTarget;
  } else if (fam === 'anello') {
    if (perSlot.anello1?.id === target.id) destSlot = 'anello1';
    else if (perSlot.anello2?.id === target.id) destSlot = 'anello2';
    else if (!perSlot.anello1) destSlot = 'anello1';
    else if (!perSlot.anello2) destSlot = 'anello2';
    else destSlot = 'anello1';
  } else {
    destSlot = fam;
  }

  const occupante = perSlot[destSlot];
  const rimossoDaSlot = (occupante && occupante.id !== target.id) ? occupante : null;

  const nuovoInventario = lista.map((o) => {
    if (o.id === target.id) {
      return { ...o, equip: true, slotEquip: destSlot };
    }
    if (rimossoDaSlot && o.id === rimossoDaSlot.id) {
      const copia = { ...o, equip: false };
      delete copia.slotEquip;
      return copia;
    }
    // Difesa extra contro eventuali duplicati legacy nello stesso slot singolo
    if (fam !== 'anello' && o.equip && slotPerOggetto(o) === fam && (o.slotEquip || fam) === destSlot) {
      const copia = { ...o, equip: false };
      delete copia.slotEquip;
      return copia;
    }
    return o;
  });

  return { inventario: nuovoInventario, slotAssegnato: destSlot, rimossoDaSlot };
}

/** Disequipaggia un oggetto dal suo slot riportandolo nello zaino (`equip: false`). */
export function applicaDisequipaggia(inventario = [], itemId) {
  const lista = Array.isArray(inventario) ? inventario : [];
  let rimosso = null;
  const nuovoInventario = lista.map((o) => {
    if (o && o.id === itemId) {
      rimosso = o;
      const copia = { ...o, equip: false };
      delete copia.slotEquip;
      return copia;
    }
    return o;
  });
  return { inventario: nuovoInventario, rimosso };
}
