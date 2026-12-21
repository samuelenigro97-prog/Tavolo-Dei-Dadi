import { CLASSI, CLASSI_FULL_CASTER, CLASSI_MEZZO_CASTER, SLOT_FULL_CASTER, SLOT_MEZZO_CASTER, SLOT_WARLOCK, SLOT_ARTEFICE,
  TRUCCHETTI_NOTI, INC_MAX_2024, INC_MAX_2014_NOTI, SOTTOCLASSE_LIV, SOTTOCLASSE_LIV_2014,
  PRIVILEGI_CLASSE_L1, PRIVILEGI_CLASSE_L1_2014, PRIVILEGI_CLASSE_LIV,
  PRIVILEGI_CLASSE_LIV_2014, ASI_LIV, PESI_OGGETTI, PESO_ARMATURA_TIPO,
  INCANTESIMI_CLASSE, CARATT_INCANTATORE, SOTTOCLASSE_TERZO_CASTER,
  SCUOLE_TERZO_CASTER_2014, SLOT_TERZO_CASTER, INC_MAX_TERZO, TRUCCHETTI_TERZO_CASTER,
  TS_CLASSE, COMPETENZE_CLASSE, COMPETENZE_SPECIE, BACKGROUND_COMPETENZE,
  MULTICLASSE_REQUISITI_5E, MULTICLASSE_COMPETENZE_5E, PE_PER_LIVELLO, REAZIONI_5E, ARMI_5E, ARMATURE_5E } from '../data/dati5e.js';
import { modificatore, conSegno, bonusCompetenzaDaLivello } from './dadi.js';
import { punteggioCaratteristica, oggettiConEffettoAttivo, effettiSfinimento, trasformazioneAttiva, estraiCategorieNota, parseAzioneBestia } from './scheda.js';
import { bonusPotereBersaglio, soglieDebitoAttive } from './poteri.js';
import { spiegaIncantesimo } from '../data/spiegazioni.js';
import { INCANTESIMI_DB, datiIncantesimo, valoreIncantesimoPerEdizione } from '../data/incantesimi.js';
import { INCANTESIMI_ARALDI } from '../data/incantesimiAraldi.js';
import { ABILITA, CARATTERISTICHE } from '../data/caratteristiche.js';
import { EFFETTI_CONDIZIONI, ETICHETTE_EFFETTI, effettiCondizione } from '../data/condizioni.js';
import { GUIDA_ABILITA_5E } from '../data/guidaAbilita5e.js';

/** Restituisce 'guerriero'/'ladro' se la scheda è un "terzo incantatore" (la
 *  sottoclasse specifica, non l'intera classe: un Campione o un Assassino non
 *  lanciano incantesimi). null altrimenti. */
export function sottoclasseTerzoIncantatore(classe, sottoclasse) {
  const k = chiaveClasse(classe);
  if (k && SOTTOCLASSE_TERZO_CASTER[k] && String(sottoclasse || '').trim() === SOTTOCLASSE_TERZO_CASTER[k]) return k;
  return null;
}

/** Lista incantesimi (per livello) selezionabile da un terzo incantatore:
 *  quella del Mago, ristretta alle due scuole previste solo nella 5.0 (2014).
 *  I trucchetti (livello 0) non hanno mai restrizione di scuola. */
export function listeIncantesimiTerzoCaster(terzo, versione = '2024') {
  const base = INCANTESIMI_CLASSE.mago;
  if (!base) return null;
  if (versione !== '2014') return base;
  const scuole = SCUOLE_TERZO_CASTER_2014[terzo];
  if (!scuole || !scuole.length) return base;
  const filtrata = {};
  for (const [liv, nomi] of Object.entries(base)) {
    filtrata[liv] = Number(liv) === 0 ? nomi : nomi.filter((n) => scuole.includes(datiIncantesimo(n)?.scuola));
  }
  return filtrata;
}

/** Incantesimi del Mago selezionabili da un terzo incantatore a un dato
 *  livello, per il selettore "aggiungi incantesimo" della UI. */
export function incantesimiTerzoCasterLivello(classe, sottoclasse, livello, versione = '2024') {
  const terzo = sottoclasseTerzoIncantatore(classe, sottoclasse);
  if (!terzo) return [];
  const liste = listeIncantesimiTerzoCaster(terzo, versione);
  return (liste && liste[livello]) || [];
}

export function trucchettiMax(classe, livello, sottoclasse) {
  const lv = Math.max(1, Math.floor(livello) || 1);
  const terzo = sottoclasseTerzoIncantatore(classe, sottoclasse);
  if (terzo) {
    if (lv < 3) return null; // niente magia prima di scegliere la sottoclasse
    return TRUCCHETTI_TERZO_CASTER[terzo][lv >= 10 ? 1 : 0];
  }
  const k = chiaveClasse(classe);
  if (k === 'artefice') {
    if (lv >= 14) return 4;
    if (lv >= 10) return 3;
    return 2;
  }
  const base = TRUCCHETTI_NOTI[k];
  if (!base) return null;
  return lv >= 10 ? base[2] : lv >= 4 ? base[1] : base[0];
}

export function incantesimiMaxAuto(scheda, versione = '2024') {
  const lv = Math.max(1, Math.floor(scheda?.livello) || 1);
  const terzo = sottoclasseTerzoIncantatore(scheda?.classe, scheda?.sottoclasse);
  if (terzo) return lv < 3 ? null : INC_MAX_TERZO[Math.min(19, lv - 1)];
  const k = chiaveClasse(scheda?.classe);
  if (!k) return null;
  const idx = Math.min(19, lv - 1);
  const carKey = caratteristicaIncantatoreEffettiva(scheda);
  const punteggioBase = carKey ? (Number(scheda.caratteristiche?.[carKey]) || 0) : 0;
  const valoriOggetti = carKey
    ? oggettiConEffettoAttivo(scheda)
        .map((o) => new RegExp(`^${carKey}_impostata_(\\d+)$`).exec(o.effettoMeccanico || ''))
        .filter(Boolean)
        .map((m) => Number(m[1]))
    : [];
  const punteggioEff = valoriOggetti.length ? Math.max(punteggioBase, ...valoriOggetti) : punteggioBase;
  const mod = carKey ? modificatore(punteggioEff) : 0;
  if (k === 'artefice') {
    return Math.max(1, Math.floor(lv / 2) + mod);
  }
  if (versione === '2014') {
    if (['chierico', 'druido', 'mago'].includes(k)) return Math.max(1, mod + lv);
    if (k === 'paladino') return Math.max(1, mod + Math.floor(lv / 2));
    const noti = INC_MAX_2014_NOTI[k];
    return noti ? noti[idx] : null;
  }
  const t = INC_MAX_2024[k];
  return t ? t[idx] : null;
}

export function sottoclasseLivPer(versione) {
  return versione === '2014' ? SOTTOCLASSE_LIV_2014 : SOTTOCLASSE_LIV;
}

export function chiaveClasse(classe) {
  const c = coloreClasse(classe);
  return c ? c.match[0] : null;
}

/** Una classe incantatrice prevale sul valore sbagliato di una scheda importata. */
export function caratteristicaIncantatoreEffettiva(scheda) {
  const automatica = CARATT_INCANTATORE[chiaveClasse(scheda?.classe)] || '';
  if (automatica) return automatica;
  // Se la classe principale non è incantatrice, controlla le classi multiclasse
  if (Array.isArray(scheda?.multiclasse)) {
    for (const m of scheda.multiclasse) {
      const mcAuto = CARATT_INCANTATORE[chiaveClasse(m?.classe)];
      if (mcAuto) return mcAuto;
    }
  }
  if (sottoclasseTerzoIncantatore(scheda?.classe, scheda?.sottoclasse)) return 'intelligenza';
  const salvata = scheda?.incantatore?.caratteristica;
  return ['forza', 'destrezza', 'costituzione', 'intelligenza', 'saggezza', 'carisma'].includes(salvata) ? salvata : '';
}

/** Classi che scelgono ogni giorno gli incantesimi preparati da una lista ampia. */
export function classePreparaIncantesimi(classe) {
  return ['mago', 'chierico', 'druido', 'paladino', 'artefice'].includes(chiaveClasse(classe));
}

/**
 * Catalogo completo disponibile per una classe preparatrice. Unisce il database
 * dettagliato alle liste curate, così eventuali voci presenti in una sola fonte
 * non spariscono. I trucchetti restano esclusi: si conoscono, non si preparano.
 */
export function catalogoIncantesimiPreparabili(classe) {
  const chiave = chiaveClasse(classe);
  if (!classePreparaIncantesimi(classe)) return [];
  const catalogo = new Map();
  for (const [nome, dati] of Object.entries(INCANTESIMI_DB)) {
    if (!(dati.livello >= 1) || !(dati.classi || []).some((c) => chiaveClasse(c) === chiave)) continue;
    catalogo.set(`${dati.livello}:${nome.toLocaleLowerCase('it')}`, { nome, ...dati });
  }
  for (const [livello, nomi] of Object.entries(INCANTESIMI_CLASSE[chiave] || {})) {
    if (Number(livello) < 1) continue;
    for (const nome of nomi) {
      const key = `${Number(livello)}:${nome.toLocaleLowerCase('it')}`;
      if (!catalogo.has(key)) catalogo.set(key, { nome, livello: Number(livello), ...(datiIncantesimo(nome) || {}) });
    }
  }
  return [...catalogo.values()].sort((a, b) => a.livello - b.livello || a.nome.localeCompare(b.nome, 'it'));
}

/**
 * Restituisce tutte le voci di catalogo (livelli 0-9) per la classe indicata,
 * escludendo quelle già presenti in incLista.
 */
export function catalogoIncantesimiPerClasse(incLista = [], classeFiltro = '', db = INCANTESIMI_DB) {
  const chiaviSalvate = new Set(
    (incLista || []).map((s) => `${Number(s?.livello || 0)}:${String(s?.nome || '').trim().toLocaleLowerCase('it')}`)
  );
  const filtroNorm = String(classeFiltro || '').trim().toLowerCase();
  const res = [];
  for (const [nome, d] of Object.entries(db || {})) {
    const liv = Number(d.livello) || 0;
    if (chiaviSalvate.has(`${liv}:${nome.trim().toLocaleLowerCase('it')}`)) continue;
    if (filtroNorm && !(d.classi || []).some((c) => String(c).toLowerCase() === filtroNorm)) continue;
    res.push({
      ...d,
      nome,
      id: `catalogo-${liv}-${nome}`,
      catalogo: true,
      preparato: false,
    });
  }
  return res;
}

/**
 * Ordina un gruppo di incantesimi in tre blocchi, ciascuno in ordine
 * alfabetico italiano: prima i preparati del personaggio (trucchetti e
 * bonus contano come sempre pronti), poi i suoi non preparati ("disattivi",
 * che restano visibili nel gruppo), infine le voci di catalogo.
 */
export function ordinaIncantesimiGruppo(lista = []) {
  const blocco = (s) => {
    if (s?.catalogo) return 2;
    return Number(s?.livello || 0) === 0 || s?.preparato !== false || s?.bonus ? 0 : 1;
  };
  // Eccezione voluta da Samuele (v4.141.5): nella vista dei preparati le
  // spell degli Araldi del Segreto (tag «Araldi» in lista) stanno SEMPRE in
  // fondo al blocco dei preparati, dopo l'ultima spell normale; dentro il
  // loro gruppo restano in ordine alfabetico. Il blocco catalogo (2) e i
  // non preparati (1) non cambiano: alfabetico pieno.
  const eAraldi = (s) => String(s?.id ?? '').startsWith('araldi-')
    || /araldi/i.test(s?.note || '')
    || (s?.bonus && INCANTESIMI_ARALDI.some(([n]) => n.toLowerCase() === String(s?.nome || '').trim().toLowerCase()));
  const codaAraldi = (s) => (blocco(s) === 0 && eAraldi(s) ? 1 : 0);
  return [...(lista || [])].sort(
    (a, b) =>
      blocco(a) - blocco(b) ||
      codaAraldi(a) - codaAraldi(b) ||
      String(a?.nome || '').localeCompare(String(b?.nome || ''), 'it')
  );
}

export function privilegiClasseLivello(classe, livello, versione = '2024') {
  const k = chiaveClasse(classe);
  if (!k) return '';
  const tabella = versione === '2014' ? PRIVILEGI_CLASSE_LIV_2014 : PRIVILEGI_CLASSE_LIV;
  let extra = (tabella[k] && tabella[k][livello]) || '';
  if (k === 'ladro' && livello % 2 === 1) {
    // Attacco furtivo del ladro: +1d6 a ogni livello dispari (uguale in 5.0 e 5.5).
    extra = (extra ? extra + '\n' : '') + `Attacco furtivo ${Math.ceil(livello / 2)}d6`;
  }
  return extra;
}

/** Tutti i privilegi di classe ottenuti fino al livello indicato, senza duplicati. */
export function privilegiClasseFinoA(classe, livello, versione = '2024') {
  const k = chiaveClasse(classe);
  if (!k) return '';
  const iniziali = versione === '2014' ? PRIVILEGI_CLASSE_L1_2014 : PRIVILEGI_CLASSE_L1;
  const righe = String(iniziali[k] || '').split('\n').filter(Boolean);
  const massimo = Math.max(1, Math.min(20, Math.floor(livello) || 1));
  for (let lv = 2; lv <= massimo; lv += 1) {
    righe.push(...String(privilegiClasseLivello(classe, lv, versione) || '').split('\n').filter(Boolean));
  }
  return [...new Set(righe)].join('\n');
}

export function asiAlLivello(classe, livello) {
  const k = chiaveClasse(classe);
  return ((k && ASI_LIV[k]) || ASI_LIV._default).includes(livello);
}

export { MULTICLASSE_REQUISITI_5E, MULTICLASSE_COMPETENZE_5E };

/**
 * Restituisce i dettagli specifici di progressione e potenziamenti di risorsa
 * per un passaggio di livello in una classe (da vecchioLivello a nuovoLivello).
 */
export function dettagliProgressioneLivello(classe, vecchioLivello, nuovoLivello, versione = '2024') {
  const k = chiaveClasse(classe);
  if (!k) return [];
  const v24 = String(versione) !== '2014';
  const out = [];

  switch (k) {
    case 'barbaro': {
      const rageOld = vecchioLivello >= 17 ? 6 : vecchioLivello >= 12 ? 5 : vecchioLivello >= 6 ? 4 : vecchioLivello >= 3 ? 3 : vecchioLivello >= 1 ? 2 : 0;
      const rageNew = nuovoLivello >= 17 ? 6 : nuovoLivello >= 12 ? 5 : nuovoLivello >= 6 ? 4 : nuovoLivello >= 3 ? 3 : 2;
      if (rageNew > rageOld) {
        out.push({ icon: '🔥', nome: 'Ira', desc: `Usi aumentati a ${rageNew} per riposo` });
      }
      const rageDmgOld = vecchioLivello >= 16 ? 4 : vecchioLivello >= 9 ? 3 : vecchioLivello >= 1 ? 2 : 0;
      const rageDmgNew = nuovoLivello >= 16 ? 4 : nuovoLivello >= 9 ? 3 : 2;
      if (rageDmgNew > rageDmgOld) {
        out.push({ icon: '⚔️', nome: 'Danno d’Ira', desc: `Bonus danno aumentato a +${rageDmgNew}` });
      }
      break;
    }
    case 'bardo': {
      if (nuovoLivello === 5) {
        out.push({ icon: '🎲', nome: 'Ispirazione Bardica', desc: 'Dado aumentato a d8 e recupero con Riposo Breve' });
      } else if (nuovoLivello === 10) {
        out.push({ icon: '🎲', nome: 'Ispirazione Bardica', desc: 'Dado aumentato a d10' });
      } else if (nuovoLivello === 15) {
        out.push({ icon: '🎲', nome: 'Ispirazione Bardica', desc: 'Dado aumentato a d12' });
      }
      if (nuovoLivello === 10 || nuovoLivello === 14 || nuovoLivello === 18) {
        out.push({ icon: '✨', nome: 'Segreti Magici', desc: 'Sblocchi 2 incantesimi da qualsiasi lista di classe' });
      }
      break;
    }
    case 'chierico': {
      if (nuovoLivello === 6) {
        out.push({ icon: '✨', nome: 'Incanalare Divinità', desc: 'Usi aumentati a 2 per riposo' });
      } else if (nuovoLivello === 18) {
        out.push({ icon: '✨', nome: 'Incanalare Divinità', desc: 'Usi aumentati a 3 per riposo' });
      }
      break;
    }
    case 'druido': {
      if (nuovoLivello === 2) {
        out.push({ icon: '🐾', nome: 'Forma Selvatica', desc: '2 utilizzi. Riposo lungo: tutti; riposo breve: 1 uso (regole 2024) o tutti (2014)' });
      } else if (nuovoLivello === 4) {
        out.push({ icon: '🐟', nome: 'Forma Selvatica (Nuoto)', desc: 'Puoi trasformarti in bestie con velocità di nuoto' });
      } else if (nuovoLivello === 8) {
        out.push({ icon: '🦅', nome: 'Forma Selvatica (Volo)', desc: 'Puoi trasformarti in bestie con velocità di volo' });
      }
      break;
    }
    case 'guerriero': {
      if (nuovoLivello === 2) {
        out.push({ icon: '⚡', nome: 'Azione Impetuosa', desc: '1 azione aggiuntiva nel tuo turno per riposo' });
      } else if (nuovoLivello === 5) {
        out.push({ icon: '⚔️', nome: 'Attacco Extra', desc: 'Attacchi 2 volte per azione di Attacco' });
      } else if (nuovoLivello === 11) {
        out.push({ icon: '⚔️', nome: 'Attacco Extra (3 attacchi)', desc: 'Attacchi 3 volte per azione di Attacco' });
      } else if (nuovoLivello === 20) {
        out.push({ icon: '⚔️', nome: 'Attacco Extra Supremo', desc: 'Attacchi 4 volte per azione di Attacco' });
      }
      if (nuovoLivello === 9) {
        out.push({ icon: '🛡️', nome: 'Indomito', desc: 'Ritira un tiro salvezza fallito (1 uso per riposo lungo)' });
      } else if (nuovoLivello === 13) {
        out.push({ icon: '🛡️', nome: 'Indomito', desc: 'Usi aumentati a 2 per riposo lungo' });
      } else if (nuovoLivello === 17) {
        out.push({ icon: '🛡️', nome: 'Indomito & Azione Impetuosa', desc: 'Indomito 3 usi, Azione Impetuosa 2 usi' });
      }
      break;
    }
    case 'ladro': {
      const sneakOld = Math.ceil(vecchioLivello / 2);
      const sneakNew = Math.ceil(nuovoLivello / 2);
      if (sneakNew > sneakOld || vecchioLivello === 0) {
        out.push({ icon: '🗡️', nome: 'Attacco Furtivo', desc: `Danno furtivo: ${sneakNew}d6` });
      }
      if (nuovoLivello === 5) {
        out.push({ icon: '💨', nome: 'Schivata Prodigiosa', desc: 'Reazione: dimezza il danno di un attacco subito' });
      } else if (nuovoLivello === 7) {
        out.push({ icon: '🤸', nome: 'Elusione', desc: 'TS Destrezza: 0 danni se superato, metà se fallito' });
      }
      break;
    }
    case 'monaco': {
      const maDie = nuovoLivello >= 17 ? '1d10' : nuovoLivello >= 11 ? '1d8' : nuovoLivello >= 5 ? '1d6' : '1d4';
      const maDie24 = nuovoLivello >= 17 ? '1d12' : nuovoLivello >= 11 ? '1d10' : nuovoLivello >= 5 ? '1d8' : '1d6';
      if (nuovoLivello === 1 || nuovoLivello === 5 || nuovoLivello === 11 || nuovoLivello === 17) {
        out.push({ icon: '👊', nome: 'Arti Marziali', desc: `Dado arti marziali: ${v24 ? maDie24 : maDie}` });
      }
      out.push({ icon: '☯️', nome: v24 ? 'Punti Focus' : 'Punti Ki', desc: `Riserva totale: ${nuovoLivello} punti` });
      if (nuovoLivello === 5) {
        out.push({ icon: '⚔️', nome: 'Attacco Extra & Colpo Stordente', desc: 'Attacchi 2 volte + Colpo Stordente' });
      }
      break;
    }
    case 'paladino': {
      out.push({ icon: '✋', nome: 'Imposizione delle Mani', desc: `Riserva curativa aumentata a ${nuovoLivello * 5} PF (+5 PF)` });
      if (nuovoLivello === 2) {
        out.push({ icon: '⚡', nome: 'Punizione Divina', desc: 'Spendi slot incantesimo per infliggere danni radiosi extra' });
      }
      if (nuovoLivello === 5) {
        out.push({ icon: '⚔️', nome: 'Attacco Extra', desc: 'Attacchi 2 volte per azione di Attacco' });
      } else if (nuovoLivello === 6) {
        out.push({ icon: '🛡️', nome: 'Aura di Protezione', desc: 'Aggiungi il mod. Carisma a tutti i tuoi TS e a quelli degli alleati vicini' });
      }
      break;
    }
    case 'ranger': {
      if (nuovoLivello === 5) {
        out.push({ icon: '⚔️', nome: 'Attacco Extra', desc: 'Attacchi 2 volte per azione di Attacco' });
      }
      break;
    }
    case 'stregone': {
      if (nuovoLivello >= 2) {
        out.push({ icon: '🔮', nome: 'Punti Stregoneria', desc: `Riserva magica aumentata a ${nuovoLivello} punti` });
      }
      break;
    }
    case 'warlock': {
      if (nuovoLivello === 2 || nuovoLivello === 3 || nuovoLivello === 5 || nuovoLivello === 7 || nuovoLivello === 9 || nuovoLivello === 11 || nuovoLivello === 17) {
        const numSlot = nuovoLivello >= 17 ? 4 : nuovoLivello >= 11 ? 3 : 2;
        const livSlot = Math.min(5, Math.ceil(nuovoLivello / 2));
        out.push({ icon: '📜', nome: 'Magia del Patto', desc: `${numSlot} slot di ${livSlot}° livello (recupero su riposo breve)` });
      }
      break;
    }
    case 'mago': {
      out.push({ icon: '📖', nome: 'Recupero Arcano', desc: `Recuperi fino a ${Math.ceil(nuovoLivello / 2)} livelli di slot su riposo breve` });
      break;
    }
  }

  return out;
}

export function maxInvocazioniWarlock(livello, versione = '2024') {
  const lv = Math.max(0, Math.min(20, Math.floor(livello) || 0));
  if (lv <= 0) return 0;
  if (versione === '2024') {
    if (lv >= 18) return 10;
    if (lv >= 15) return 9;
    if (lv >= 12) return 8;
    if (lv >= 9) return 7;
    if (lv >= 7) return 6;
    if (lv >= 5) return 5;
    if (lv >= 2) return 3;
    if (lv >= 1) return 1;
    return 0;
  }
  if (lv >= 18) return 8;
  if (lv >= 15) return 7;
  if (lv >= 12) return 6;
  if (lv >= 9) return 5;
  if (lv >= 7) return 4;
  if (lv >= 5) return 3;
  if (lv >= 2) return 2;
  return 0;
}

export function maxInfusioniNote(livello) {
  const lv = Math.max(0, Math.min(20, Math.floor(livello) || 0));
  if (lv < 2) return 0;
  if (lv >= 18) return 12;
  if (lv >= 14) return 10;
  if (lv >= 10) return 8;
  if (lv >= 6) return 6;
  return 4;
}

export function maxOggettiInfusi(livello) {
  const lv = Math.max(0, Math.min(20, Math.floor(livello) || 0));
  if (lv < 2) return 0;
  if (lv >= 18) return 6;
  if (lv >= 14) return 5;
  if (lv >= 10) return 4;
  if (lv >= 6) return 3;
  return 2;
}

export function slotDaClasseLivello(classe, livello, sottoclasse) {
  const lv = Math.max(1, Math.min(20, Math.floor(livello) || 1));
  let tabella = null;
  if (sottoclasseTerzoIncantatore(classe, sottoclasse)) {
    tabella = SLOT_TERZO_CASTER[lv];
  } else {
    const c = coloreClasse(classe);
    if (!c) return null;
    const k = c.match[0];
    if (CLASSI_FULL_CASTER.includes(k)) tabella = SLOT_FULL_CASTER[lv];
    else if (CLASSI_MEZZO_CASTER.includes(k)) tabella = SLOT_MEZZO_CASTER[lv];
    else if (k === 'warlock') tabella = SLOT_WARLOCK[lv];
    else if (k === 'artefice') tabella = SLOT_ARTEFICE[lv];
  }
  if (!tabella) return null;
  const slot = {};
  for (let i = 1; i <= 9; i++) slot[i] = { totale: tabella[i - 1] || 0, spesi: 0 };
  return slot;
}

export function livelloIncantatoreCombinato(classi) {
  let lv = 0;
  for (const { classe, livello } of classi) {
    const c = coloreClasse(classe);
    if (!c) continue;
    const k = c.match[0];
    if (CLASSI_FULL_CASTER.includes(k)) lv += Math.floor(livello) || 0;
    else if (CLASSI_MEZZO_CASTER.includes(k)) lv += Math.floor((Math.floor(livello) || 0) / 2);
    else if (k === 'artefice') lv += Math.ceil((Math.floor(livello) || 0) / 2);
  }
  return lv;
}

export function slotMulticlasse(classi) {
  const lv = livelloIncantatoreCombinato(classi);
  const slot = {};
  for (let i = 1; i <= 9; i++) slot[i] = { totale: 0, spesi: 0 };

  if (lv >= 1) {
    const tabella = SLOT_FULL_CASTER[Math.min(20, lv)];
    if (tabella) {
      for (let i = 1; i <= 9; i++) slot[i].totale += tabella[i - 1] || 0;
    }
  }

  // Aggiungi gli slot di Magia del Patto (Warlock) se presenti
  for (const { classe, livello } of (Array.isArray(classi) ? classi : [])) {
    const k = chiaveClasse(classe);
    if (k === 'warlock') {
      const lvW = Math.max(1, Math.min(20, Math.floor(livello) || 1));
      const tabW = SLOT_WARLOCK[lvW];
      if (tabW) {
        for (let i = 1; i <= 9; i++) slot[i].totale += tabW[i - 1] || 0;
      }
    }
  }

  const haSlot = Object.values(slot).some((v) => v.totale > 0);
  return haSlot ? slot : null;
}

export function coloreClasse(classe) {
  if (typeof classe !== 'string' || !classe) return null;
  const c = classe.toLowerCase();
  return CLASSI.find((x) => x.match.some((m) => c.includes(m))) || null;
}

export function dettagliIncantesimo(nome) {
  const db = datiIncantesimo(nome) || {};
  const desc = db.desc || spiegaIncantesimo(nome) || '';
  if (!desc && !db.scuola && !db.tempo) return null;
  let tempo = db.tempo || 'AZ';
  if (/reazione/i.test(desc) || /reaz/i.test(tempo)) tempo = 'REAZ';
  else if (/azione bonus/i.test(desc) || /bonus/i.test(tempo)) tempo = 'AZ BONUS';
  let gittata = db.gittata || '';
  if (!gittata) {
    const mG = desc.match(/gittata\s*(\d+(?:[.,]\d+)?)\s*m/i);
    const mR = desc.match(/raggio\s*(\d+(?:[.,]\d+)?)\s*m/i);
    const mC = desc.match(/cono\s*(?:di\s*)?(\d+(?:[.,]\d+)?)\s*m/i);
    if (mG) gittata = `${mG[1]}m`;
    else if (/tocc|contatto/i.test(desc)) gittata = 'contatto';
    else if (/personale|te stesso|su di te|intorno a te/i.test(desc)) gittata = 'personale';
    else if (mR) gittata = `raggio ${mR[1]}m`;
    else if (mC) gittata = `cono ${mC[1]}m`;
  }
  const note = [/\brituale\b/i.test(desc) && 'Rituale', /concentrazione/i.test(desc) && 'Conc.'].filter(Boolean).join(', ');
  return {
    tempo,
    gittata,
    note,
    scuola: db.scuola || '',
    area: db.area || '',
    danno: db.danno || '',
    tipoDanno: db.tipoDanno || '',
  };
}

/** Calcola il moltiplicatore di dadi per i trucchetti offensivi 5e al salire di livello (5, 11, 17). */
export function moltiplicatoreTrucchetto(livello = 1) {
  const liv = Math.max(1, Math.min(20, Number(livello) || 1));
  if (liv >= 17) return 4;
  if (liv >= 11) return 3;
  if (liv >= 5) return 2;
  return 1;
}

/** Scala la formula di danno di un trucchetto 5e in base al livello del personaggio. */
export function scalaDannoTrucchetto(danno, livello = 1, nome = '') {
  if (!danno || typeof danno !== 'string') return danno;
  const n = String(nome || '').toLowerCase().trim();
  // Randello Incantato (Shillelagh) usa sempre 1d8 fisso
  if (n.includes('randello incantato') || n.includes('shillelagh') || n.includes('bastone incantato')) {
    return danno;
  }
  const mult = moltiplicatoreTrucchetto(livello);
  const match = danno.trim().match(/^(\d+)?d(\d+)(.*)$/i);
  if (!match) return danno;
  const facce = match[2];
  const resto = match[3] || '';
  return `${mult}d${facce}${resto}`;
}

/**
 * Un incantesimo va mostrato nella tabella "Combattimento" solo se richiede
 * un tiro per colpire o un tiro salvezza — una cura non è un attacco, non ha
 * senso mostrarla con un bonus di attacco finto. `isTS` distingue i due casi:
 * true → mostra la CD dell'incantesimo, false → mostra il bonus di attacco.
 *
 * datiIncantesimo() non riporta la descrizione (per non duplicare il testo),
 * quindi per riconoscere "tiro salvezza" nel testo serve spiegaIncantesimo().
 */
/**
 * Incantesimi con un danno ma SENZA un proprio tiro per colpire: il danno si
 * aggiunge ai tuoi colpi (Assorbire Elementi, Marchio del Cacciatore,
 * Maledizione) oppure colpisce in automatico (Dardo Incantato). Niente badge 🎯.
 */
export const INCANTESIMI_SENZA_TIRO_PER_COLPIRE = new Set([
  'assorbire elementi', 'absorb elements',
  'marchio del cacciatore', "hunter's mark", 'hunter’s mark',
  'maledizione', 'hex',
  'dardo incantato', 'magic missile',
]);

export function incantesimoSenzaTiroPerColpire(nome) {
  const n = String(nome || '').replace(/^✨\s*/, '').replace(/\s*\(.*$/, '').trim().toLowerCase();
  return INCANTESIMI_SENZA_TIRO_PER_COLPIRE.has(n);
}

export function classificaIncantesimoCombattimento(s) {
  const db = datiIncantesimo(s?.nome) || {};
  const tipoDanno = s?.tipoDanno || db.tipoDanno || '';
  const d = dettagliIncantesimo(s?.nome) || {};
  // Cura: non è un attacco (niente bonus per colpire finto) e non va nella
  // sezione Azione; `isCura` + `haTiroCura` servono però ad Azioni Bonus,
  // dove una cura con tiro (es. Parola Guaritrice 2d4) resta utile.
  if (tipoDanno === 'Guarigione') {
    const dannoCura = s?.danno || d.danno || db.danno || '';
    return { mostraInCombattimento: false, isTS: false, isCura: true, haTiroCura: Boolean(dannoCura) };
  }
  const desc = (s?.note || '') + ' ' + (spiegaIncantesimo(s?.nome) || '') + ' ' + (db.desc || '');
  const danno = s?.danno || d.danno || db.danno || '';
  const isTS = /\bts\s+(forza|destrezza|costituzione|intelligenza|saggezza|carisma)\b|tiro salvezza|saving throw|\bcd\s*\d+/i.test(desc);
  const haAttacco = /attacco|attack|mischia|distanza|tocco/i.test(desc) || Boolean(db.danno || d.danno);
  // TS con danni + attacchi con danni (o spell con danno es. Dardo Incantato, Randello Incantato)
  const mostraInCombattimento = Boolean(danno && (isTS || haAttacco || /dardo incantato|magic missile|randello incantato|shillelagh/i.test(s?.nome || '')));
  return { mostraInCombattimento, isTS, senzaTiroPerColpire: !isTS && incantesimoSenzaTiroPerColpire(s?.nome) };
}

/**
 * Sezione di Combattimento (Azione / Azioni Bonus / Reazioni) a partire dal
 * TEMPO DI LANCIO di un incantesimo, tollerante alle varianti che compaiono
 * nei dati e nelle schede importate: maiuscole/minuscole, spazi multipli,
 * accenti, abbreviazioni ("AZ BONUS", "REAZ", "1 bonus") e forme inglesi
 * ("Bonus Action", "Reaction"). Restituisce null se il testo non indica
 * nessuna delle tre (es. "1 min", "10 min", "1 ora": incantesimi fuori
 * combattimento).
 */
export function categoriaDaTempoLancio(tempo) {
  const t = String(tempo || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return null;
  if (/\bbonus\b/.test(t)) return 'Bonus';
  if (/\breaz|\breaction\b/.test(t)) return 'Reazione';
  if (/\baz\b|\bazione\b|\baction\b/.test(t)) return 'Azione';
  return null;
}

/**
 * Tempo di lancio "vero" di un incantesimo: prima quello scritto sulla voce
 * della lista incantesimi del PG (se c'è), poi quello del database, infine
 * quello dedotto dalla descrizione (dettagliIncantesimo).
 */
export function tempoLancioIncantesimo(nome, voceLista = null) {
  const pulito = String(nome || '').replace(/^✨\s*/, '').trim();
  // Tempo per l'edizione attiva: un valore salvato dell'altra edizione (es.
  // Produrre Fiamma "1 Azione" su un PG 5.5) non sposta la categoria.
  return valoreIncantesimoPerEdizione({ ...(voceLista || {}), nome: pulito }, 'tempo') || dettagliIncantesimo(pulito)?.tempo || '';
}

/**
 * Gittata/portata da mostrare come PRIMO chip di una riga di Combattimento.
 * Ordine: campo esplicito `gittata` dell'attacco → "gittata ..." scritta
 * nella nota → (incantesimi) voce della lista / database / descrizione →
 * (armi a distanza o da lancio) la gittata "(6/18 m)" nelle note dell'arma.
 * Stringa vuota se non si ricava nulla (es. arma da mischia senza portata).
 */
export function gittataAttacco(attacco, voceLista = null, armaDb = null) {
  if (!attacco) return '';
  if (attacco.gittata) return String(attacco.gittata).trim();
  const daNota = estraiCategorieNota(attacco.note).find((c) => c.categoria === 'gittata');
  if (daNota?.testo) return daNota.testo;
  if (attacco.isSpell) {
    const pulito = String(attacco.nome || '').replace(/^✨\s*/, '').trim();
    return String(voceLista?.gittata || datiIncantesimo(pulito)?.gittata || dettagliIncantesimo(pulito)?.gittata || '').trim();
  }
  const m = String(armaDb?.note || '').match(/\((\d+(?:[.,]\d+)?\s*\/\s*\d+(?:[.,]\d+)?\s*m)\)/i);
  return m ? m[1].replace(/\s+/g, '') : '';
}

/** Il nome indica Randello Incantato (Shillelagh), anche nelle varianti storiche. */
export function isRandelloIncantato(nome) {
  return /randello incantato|shillelagh|bastone incantato/i.test(String(nome || ''));
}

/** Verifica se l'arma può essere incantata da Randello Incantato (randello o bastone ferrato). */
export function isArmaPerRandello(nome) {
  return /randello|bastone ferrato|bastone|club|quarterstaff/i.test(String(nome || ''));
}

/**
 * Danno di Randello Incantato (Shillelagh), UNICA fonte di verità usata sia
 * dalla lista Trucchetti sia da Combattimento/Azioni Bonus: il dado
 * dell'arma incantata (1d8 dai dati dell'incantesimo) + il modificatore
 * della caratteristica da incantatore (5e: l'incantesimo usa la
 * caratteristica da incantatore al posto della Forza per attacco e danni).
 * Un eventuale "+K" già scritto nel dado di partenza viene ignorato, così un
 * valore salvato vecchio (es. "1d8+5" con SAG cambiata) non resta indietro.
 */
export function dannoRandelloIncantato(dannoBase, modIncantatore) {
  const m = String(dannoBase || '').trim().match(/^(\d*d\d+)/i);
  const dado = m ? m[1] : '1d8';
  const mod = Number(modIncantatore) || 0;
  return mod ? `${dado}${mod > 0 ? '+' : ''}${mod}` : dado;
}

/**
 * Dado di danno di Randello Incantato per edizione e livello del personaggio.
 * 2014 (PHB 2014 / dati dell'incantesimo nel repo): d8 fisso.
 * 2024 (PHB 2024, "Cantrip Upgrade"): d8 → d10 al 5°, d12 all'11°, 2d6 al 17°.
 */
export function dadoRandelloIncantato(livello = 1, versione = '2024') {
  if (versione === '2014') return '1d8';
  const liv = Math.max(1, Math.min(20, Number(livello) || 1));
  if (liv >= 17) return '2d6';
  if (liv >= 11) return '1d12';
  if (liv >= 5) return '1d10';
  return '1d8';
}

/**
 * Danno di base di un trucchetto: voce della lista del PG → database →
 * descrizione → eventuale valore salvato nell'attacco (solo come ripiego).
 */
export function dannoBaseTrucchetto(nome, voceLista = null, dannoSalvato = '') {
  const pulito = String(nome || '').replace(/^✨\s*/, '').trim();
  return voceLista?.danno || datiIncantesimo(pulito)?.danno || dettagliIncantesimo(pulito)?.danno || dannoSalvato || '';
}

/**
 * UNICA fonte di verità per il danno mostrato/tirato di un TRUCCHETTO, usata
 * sia dalla lista Trucchetti sia da Combattimento/Azioni Bonus/Reazioni:
 * - Randello Incantato: dado per edizione/livello (dadoRandelloIncantato) +
 *   modificatore da incantatore;
 * - tutti gli altri: numero di dadi scalato col livello (1/2/3/4 al
 *   1°/5°/11°/17°, scalaDannoTrucchetto) sul danno di base.
 */
// Incantesimi di cura che (in entrambe le edizioni) sommano il modificatore
// da incantatore ai dadi: "Cura Ferite: 1d8 + mod." (5.0) / "2d8 + mod." (5.5).
export const CURE_CON_MODIFICATORE = new Set([
  'cura ferite', 'parola guaritrice', 'cura ferite di massa',
  'parola guaritrice di massa', 'preghiera di guarigione',
]);

/**
 * Tiro di cura completo: per le cure che sommano il modificatore da
 * incantatore restituisce "dadi+mod" (es. "1d4+5"). Se il danno salvato
 * contiene già un modificatore, o l'incantesimo non lo prevede, resta com'è.
 */
export function dannoCuraConModificatore(nome, danno, modIncantatore = 0) {
  const d = String(danno || '').trim();
  const chiave = String(datiIncantesimo(nome)?.nome || nome || '').trim().toLowerCase();
  const mod = Number(modIncantatore) || 0;
  if (!d || !mod || !CURE_CON_MODIFICATORE.has(chiave) || !/^\d*d\d+$/i.test(d)) return d;
  return `${d}${mod > 0 ? '+' : ''}${mod}`;
}

/** Colpo Accurato (True Strike) — accetta anche gli alias inglesi/vecchi. */
export function isColpoAccurato(nome) {
  const n = String(nome || '').replace(/^✨\s*/, '').toLowerCase().trim();
  return n === 'colpo accurato' || n === 'true strike' || n === 'colpo sicuro';
}

/**
 * Danno EXTRA di Colpo Accurato, oltre a quello dell'arma.
 * 5.5 (2024): nessun extra ai livelli 1-4; +1d6 radianti al 5°, 2d6 all'11°, 3d6 al 17°.
 * 5.0 (2014): non infligge danni (dà solo vantaggio al prossimo attacco) → ''.
 */
export function dannoExtraColpoAccurato(livello = 1, versione = '2024') {
  if (versione === '2014') return '';
  const n = moltiplicatoreTrucchetto(livello) - 1;
  return n > 0 ? `${n}d6` : '';
}

export function dannoTrucchettoScalato(nome, dannoBase, { livello = 1, versione = '2024', modIncantatore = 0 } = {}) {
  if (isRandelloIncantato(nome)) return dannoRandelloIncantato(dadoRandelloIncantato(livello, versione), modIncantatore);
  if (isColpoAccurato(nome)) return dannoExtraColpoAccurato(livello, versione);
  return scalaDannoTrucchetto(dannoBase, livello, nome);
}

/**
 * Caratteristica del tiro salvezza richiesto da un incantesimo (es.
 * "Costituzione"), letta da nota + spiegazione + descrizione del database.
 * Stringa vuota se non è indicata.
 */
export function caratteristicaTiroSalvezzaIncantesimo(nome, note = '') {
  const db = datiIncantesimo(nome) || {};
  const testo = `${note || ''} ${spiegaIncantesimo(nome) || ''} ${db.desc || ''}`;
  const m = testo.match(/\b(?:ts|tiro salvezza)(?:\s+(?:su|di))?\s+(forza|destrezza|costituzione|intelligenza|saggezza|carisma)/i);
  return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() : '';
}

/**
 * Sezione di Combattimento ('Azione' | 'Bonus' | 'Reazione') di un attacco
 * SALVATO: per un incantesimo vince sempre il tempo di lancio (voce della
 * lista del PG → database → descrizione), così un incantesimo ad azione
 * bonus non finisce mai in Azione anche se il campo `categoria` dice
 * 'Azione' (default dell'import). Per armi/altro resta `categoria`.
 */
export function categoriaAttaccoSalvato(attacco, incantesimiLista = []) {
  const catSalvata = ['Azione', 'Bonus', 'Reazione'].includes(attacco?.categoria) ? attacco.categoria : 'Azione';
  if (!attacco?.isSpell) return catSalvata;
  const nomePulito = String(attacco.nome || '').replace(/^✨\s*/, '').replace(/\s*\((shillelagh|bastone incantato)\)/gi, '').trim();
  const voce = (incantesimiLista || []).find((s) => String(s?.nome || '').trim().toLowerCase() === nomePulito.toLowerCase());
  return categoriaDaTempoLancio(tempoLancioIncantesimo(nomePulito, voce)) || catSalvata;
}

export function pesoStimato(nome) {
  if (!nome) return 0;
  if (PESI_OGGETTI[nome] != null) return PESI_OGGETTI[nome];
  const n = nome.trim().toLowerCase();
  for (const k of Object.keys(PESI_OGGETTI)) {
    const kk = k.toLowerCase();
    if (n.includes(kk) || kk.includes(n)) return PESI_OGGETTI[k];
  }
  return 0;
}

export function pesoArmatura(armatura) {
  if (!armatura || armatura.tipo === 'nessuna') return armatura?.scudo ? PESI_OGGETTI['Scudo'] : 0;
  let p = pesoStimato(armatura.nome);
  if (!p) p = PESO_ARMATURA_TIPO[armatura.tipo] || 0;
  if (armatura.scudo) p += PESI_OGGETTI['Scudo'];
  return p;
}

/** Vero se l'oggetto è una pozione o un consumabile analogo (fiale, elisir, unguenti, antitossine). */
export function ePozioneOConsumabile(nome, categoria = '') {
  const n = String(nome || '').trim().toLowerCase();
  const c = String(categoria || '').trim().toLowerCase();
  if (c === 'pozione') return true;
  if (!n) return false;
  return /^(?:poz\.\s*)/i.test(n)
    || /\b(?:pozione|potion|elisir|elixir|filtro|philter|unguento|ointment|salve|antitossina|antidoto|antitoxin)\b/i.test(n)
    || /\bolio\s+(?:di|della|del|dell['’]|etereo|scivolos)/i.test(n)
    || /\b(?:acqua\s+santa|fuoco\s+dell['’]alchimista)\b/i.test(n);
}

export function determinaIconaOggetto(nome) {
  if (!nome) return '📦';
  const n = String(nome).trim().toLowerCase();
  if (/scudo|shield/i.test(n) || (ARMATURE_5E || []).some((a) => (a.match || []).some((m) => n.includes(m.toLowerCase())) || a.nome.toLowerCase() === n)) return '🛡️';
  if ((ARMI_5E || []).some((w) => w.nome.toLowerCase() === n || n.includes(w.nome.toLowerCase()))) return '⚔️';
  if (ePozioneOConsumabile(n)) return '🧪';
  if (/borsa|zaino|sacco|baule|cesta|contenitor|pouch|backpack|bag|custodia|faretra/i.test(n)) return '🎒';
  if (/pergamena|libro|tomo|mappa|scroll|book|grimorio/i.test(n)) return '📜';
  if (/anello|amuleto|mantello|stivali|bacchetta|bastone|verga|sfera|pietra|focus|cristallo|perla/i.test(n)) return '✨';
  if (/arnesi|attrezzi|strumento|set|kit/i.test(n)) return '🔧';
  if (/torcia|lanterna|lampada|candela/i.test(n)) return '🕯️';
  if (/corda|rampino|catena/i.test(n)) return '🪢';
  if (/monet|denar|oro|gemm|rubin|diamant|monete/i.test(n)) return '💰';
  if (/abiti|veste|mantello|stivali|guanti|cintura|cappello/i.test(n)) return '🥋';
  return '📦';
}

/** Contenuto standard 5e dei pacchetti di dotazione e contenitori comuni */
export const CONTENUTO_DOTAZIONI_5E = {
  'dotazione da avventuriero': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-sacco-pelo', nome: 'Sacco a pelo', qta: 1, peso: 3.2, icona: '⛺' },
    { id: 'sub-gavetta', nome: 'Gavetta e borraccia', qta: 1, peso: 2.7, icona: '🥣' },
    { id: 'sub-acciarino', nome: 'Acciarino ed esca', qta: 1, peso: 0.5, icona: '🪔' },
    { id: 'sub-torce', nome: 'Torce', qta: 10, peso: 0.5, icona: '🕯️' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 10, peso: 0.9, icona: '🥩' },
    { id: 'sub-corda', nome: 'Corda di canapa (15m)', qta: 1, peso: 4.5, icona: '🪢' },
  ],
  'dotazione da esploratore': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-sacco-pelo', nome: 'Sacco a pelo', qta: 1, peso: 3.2, icona: '⛺' },
    { id: 'sub-gavetta', nome: 'Gavetta e borraccia', qta: 1, peso: 2.7, icona: '🥣' },
    { id: 'sub-acciarino', nome: 'Acciarino ed esca', qta: 1, peso: 0.5, icona: '🪔' },
    { id: 'sub-torce', nome: 'Torce', qta: 10, peso: 0.5, icona: '🕯️' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 10, peso: 0.9, icona: '🥩' },
    { id: 'sub-corda', nome: 'Corda di canapa (15m)', qta: 1, peso: 4.5, icona: '🪢' },
  ],
  'dotazione da studioso': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-libro', nome: 'Libro di studio', qta: 1, peso: 2.3, icona: '📖' },
    { id: 'sub-inchiostro', nome: "Boccetta d'inchiostro e penna", qta: 1, peso: 0.1, icona: '✒️' },
    { id: 'sub-pergamena', nome: 'Fogli di pergamena', qta: 10, peso: 0.1, icona: '📜' },
    { id: 'sub-sabbia', nome: 'Sacchetto di sabbia', qta: 1, peso: 0.5, icona: '⏳' },
    { id: 'sub-coltello', nome: 'Coltellino multiuso', qta: 1, peso: 0.2, icona: '🔪' },
  ],
  'dotazione da scassinatore': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-biglie', nome: 'Biglie di metallo (1.000)', qta: 1, peso: 0.9, icona: '⚪' },
    { id: 'sub-spago', nome: 'Spago e campanella', qta: 1, peso: 0.2, icona: '🔔' },
    { id: 'sub-candele', nome: 'Candele', qta: 5, peso: 0.1, icona: '🕯️' },
    { id: 'sub-piede-porco', nome: 'Piede di porco', qta: 1, peso: 2.3, icona: '🔨' },
    { id: 'sub-martello-chiodi', nome: 'Martello e 10 chiodi da roccia', qta: 1, peso: 2.7, icona: '⚒️' },
    { id: 'sub-lanterna', nome: 'Lanterna schermabile e 2 ampolle d’olio', qta: 1, peso: 2.7, icona: '🏮' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 5, peso: 0.9, icona: '🥩' },
    { id: 'sub-acciarino', nome: 'Acciarino ed esca', qta: 1, peso: 0.5, icona: '🪔' },
    { id: 'sub-borraccia', nome: 'Borraccia', qta: 1, peso: 2.3, icona: '🍶' },
    { id: 'sub-corda', nome: 'Corda di canapa (15m)', qta: 1, peso: 4.5, icona: '🪢' },
  ],
  'dotazione da sacerdote': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-coperta', nome: 'Coperta di lana', qta: 1, peso: 1.4, icona: '🛌' },
    { id: 'sub-candele', nome: 'Candele', qta: 10, peso: 0.1, icona: '🕯️' },
    { id: 'sub-acciarino', nome: 'Acciarino ed esca', qta: 1, peso: 0.5, icona: '🪔' },
    { id: 'sub-elemosina', nome: 'Cassetta delle elemosine', qta: 1, peso: 1.0, icona: '📦' },
    { id: 'sub-incenso', nome: 'Incenso e turibolo', qta: 2, peso: 1.0, icona: '💨' },
    { id: 'sub-paramenti', nome: 'Paramenti sacerdotali', qta: 1, peso: 1.8, icona: '👘' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 2, peso: 0.9, icona: '🥩' },
    { id: 'sub-borraccia', nome: 'Borraccia', qta: 1, peso: 2.3, icona: '🍶' },
  ],
  'dotazione da intrattenitore': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-sacco-pelo', nome: 'Sacco a pelo', qta: 1, peso: 3.2, icona: '⛺' },
    { id: 'sub-costumi', nome: 'Costumi di scena (x2)', qta: 2, peso: 1.8, icona: '🎭' },
    { id: 'sub-candele', nome: 'Candele', qta: 5, peso: 0.1, icona: '🕯️' },
    { id: 'sub-trucco', nome: 'Kit per il trucco', qta: 1, peso: 1.0, icona: '🎨' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 5, peso: 0.9, icona: '🥩' },
    { id: 'sub-borraccia', nome: 'Borraccia', qta: 1, peso: 2.3, icona: '🍶' },
  ],
  'dotazione da diplomatico': [
    { id: 'sub-cassa', nome: 'Cassa di legno', qta: 1, peso: 11.3, icona: '🧰' },
    { id: 'sub-astucci', nome: 'Astucci per mappe (x2)', qta: 2, peso: 0.5, icona: '🗺️' },
    { id: 'sub-abiti', nome: 'Abiti eleganti', qta: 1, peso: 2.7, icona: '👔' },
    { id: 'sub-inchiostro', nome: "Boccetta d'inchiostro e penna", qta: 1, peso: 0.1, icona: '✒️' },
    { id: 'sub-lampada', nome: 'Lampada e 2 ampolle d’olio', qta: 1, peso: 1.4, icona: '🪔' },
    { id: 'sub-pergamena', nome: 'Fogli di pergamena', qta: 5, peso: 0.1, icona: '📜' },
    { id: 'sub-profumo', nome: 'Fiala di profumo', qta: 1, peso: 0.1, icona: '🌸' },
    { id: 'sub-ceralacca', nome: 'Ceralacca e sigillo', qta: 1, peso: 0.1, icona: '🔖' },
  ],
  'dotazione da sotterraneo': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-piede-porco', nome: 'Piede di porco', qta: 1, peso: 2.3, icona: '🔨' },
    { id: 'sub-martello', nome: 'Martello e 10 chiodi da roccia', qta: 1, peso: 2.7, icona: '⚒️' },
    { id: 'sub-torce', nome: 'Torce', qta: 10, peso: 0.5, icona: '🕯️' },
    { id: 'sub-acciarino', nome: 'Acciarino ed esca', qta: 1, peso: 0.5, icona: '🪔' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 10, peso: 0.9, icona: '🥩' },
    { id: 'sub-borraccia', nome: 'Borraccia', qta: 1, peso: 2.3, icona: '🍶' },
    { id: 'sub-corda', nome: 'Corda di canapa (15m)', qta: 1, peso: 4.5, icona: '🪢' },
  ],
  'dotazione da dungeoneer': [
    { id: 'sub-zaino', nome: 'Zaino', qta: 1, peso: 2.3, icona: '🎒' },
    { id: 'sub-piede-porco', nome: 'Piede di porco', qta: 1, peso: 2.3, icona: '🔨' },
    { id: 'sub-martello', nome: 'Martello e 10 chiodi da roccia', qta: 1, peso: 2.7, icona: '⚒️' },
    { id: 'sub-torce', nome: 'Torce', qta: 10, peso: 0.5, icona: '🕯️' },
    { id: 'sub-acciarino', nome: 'Acciarino ed esca', qta: 1, peso: 0.5, icona: '🪔' },
    { id: 'sub-razioni', nome: 'Razioni giornaliere', qta: 10, peso: 0.9, icona: '🥩' },
    { id: 'sub-borraccia', nome: 'Borraccia', qta: 1, peso: 2.3, icona: '🍶' },
    { id: 'sub-corda', nome: 'Corda di canapa (15m)', qta: 1, peso: 4.5, icona: '🪢' },
  ],
  'borsa da erborista': [
    { id: 'sub-marsupio', nome: 'Marsupio da erborista', qta: 1, peso: 0.5, icona: '🌿' },
    { id: 'sub-cesoie', nome: 'Cesoie per erbe', qta: 1, peso: 0.3, icona: '✂️' },
    { id: 'sub-mortaio', nome: 'Mortaio e pestello', qta: 1, peso: 0.5, icona: '🥣' },
    { id: 'sub-fiale', nome: 'Fiale di vetro vuote (x5)', qta: 5, peso: 0.1, icona: '🧪' },
  ],
  'borsa del guaritore': [
    { id: 'sub-bende', nome: 'Bende sterili e stecche', qta: 10, peso: 0.1, icona: '🩹' },
    { id: 'sub-unguenti', nome: 'Unguenti medicamentosi', qta: 1, peso: 0.3, icona: '🧴' },
  ],
  'kit del guaritore': [
    { id: 'sub-bende', nome: 'Bende sterili e stecche', qta: 10, peso: 0.1, icona: '🩹' },
    { id: 'sub-unguenti', nome: 'Unguenti medicamentosi', qta: 1, peso: 0.3, icona: '🧴' },
  ],
  'kit da travestimento': [
    { id: 'sub-trucco', nome: 'Cosmetici e parrucche', qta: 1, peso: 1.0, icona: '🎭' },
    { id: 'sub-abiti', nome: 'Abiti di ricambio e accessori', qta: 1, peso: 0.5, icona: '👒' },
  ],
  'kit da falsario': [
    { id: 'sub-pergamena', nome: 'Pergamene speciali e inchiostri', qta: 1, peso: 0.8, icona: '📜' },
    { id: 'sub-sigilli', nome: 'Sigilli e ceralacca', qta: 1, peso: 0.5, icona: '🔖' },
  ],
  'arnesi da scasso': [
    { id: 'sub-grimaldelli', nome: 'Grimaldelli di precisione', qta: 1, peso: 0.3, icona: '🗝️' },
    { id: 'sub-lima', nome: 'Piccola lima e cesoia', qta: 1, peso: 0.2, icona: '🔧' },
  ]
};

export function trovaContenutoDotazione(nome) {
  if (!nome) return null;
  const n = String(nome).trim().toLowerCase();
  for (const [k, v] of Object.entries(CONTENUTO_DOTAZIONI_5E)) {
    if (n.includes(k) || k.includes(n)) return v;
  }
  return null;
}

export function eContenitore(item) {
  if (!item) return false;
  if (Array.isArray(item.contenuto) && item.contenuto.length > 0) return true;
  return Boolean(trovaContenutoDotazione(item.nome));
}

export function ottieniContenutoItem(item) {
  if (!item) return [];
  if (Array.isArray(item.contenuto) && item.contenuto.length > 0) return item.contenuto;
  const def = trovaContenutoDotazione(item.nome);
  return def ? def.map((x, i) => ({ ...x, id: x.id || `sub-${i}-${Date.now()}` })) : [];
}

/**
 * Trucchetti e incantesimi iniziali per un incantatore creato a livello alto.
 * Senza questi un Mago di 12° nascerebbe con gli slot pieni e la lista vuota.
 * Gli incantesimi vengono distribuiti sui livelli seguendo il numero di slot
 * disponibili, così la lista somiglia a quella di un personaggio davvero
 * giocato: tanti di basso livello, pochi di quelli alti.
 */
export function incantesimiInizialiPerLivello(classe, livello, versione, caratteristiche, sottoclasse) {
  const chiave = chiaveClasse(classe);
  const terzo = sottoclasseTerzoIncantatore(classe, sottoclasse);
  const liste = terzo ? listeIncantesimiTerzoCaster(terzo, versione) : INCANTESIMI_CLASSE[chiave];
  if (!liste) return null;
  const finta = { classe, sottoclasse, livello, incantatore: { caratteristica: terzo ? 'intelligenza' : (CARATT_INCANTATORE[chiave] || '') }, caratteristiche };
  const nTruc = trucchettiMax(classe, livello, sottoclasse) || 0;
  const nInc = incantesimiMaxAuto(finta, versione) || 0;
  const voce = (nome, liv, i) => ({
    id: `auto-inc-${liv}-${i}`,
    ...(dettagliIncantesimo(nome) || {}),
    livello: liv,
    nome,
    preparato: true,
  });

  const trucchetti = (liste[0] || []).slice(0, nTruc).map((n, i) => voce(n, 0, i));

  // Livello massimo di incantesimo lanciabile, entro i dati disponibili.
  const slot = slotDaClasseLivello(classe, livello, sottoclasse) || {};
  let maxLiv = 0;
  for (const k of Object.keys(slot)) {
    if ((slot[k]?.totale || 0) > 0 && liste[k]) maxLiv = Math.max(maxLiv, Number(k));
  }
  const incantesimi = [];
  if (maxLiv > 0 && nInc > 0) {
    const presi = {};
    // Prima passata: al massimo tanti incantesimi quanti sono gli slot di quel
    // livello. È la proporzione che rende la lista credibile, invece che tutta
    // di 1° livello. Seconda passata (senza quel tetto): completa la quota se
    // gli incantesimi di livello alto in archivio non bastano.
    for (const conTetto of [true, false]) {
      let aggiunto = true;
      while (incantesimi.length < nInc && aggiunto) {
        aggiunto = false;
        for (let liv = 1; liv <= maxLiv && incantesimi.length < nInc; liv += 1) {
          const lista = liste[liv] || [];
          const quanti = presi[liv] || 0;
          if (quanti >= lista.length) continue;
          if (conTetto && quanti >= (slot[liv]?.totale || 0)) continue;
          incantesimi.push(voce(lista[quanti], liv, quanti));
          presi[liv] = quanti + 1;
          aggiunto = true;
        }
      }
    }
  }
  return { trucchetti, incantesimi };
}

/** Competenze concesse dalla specie (anche per sottorazze come "Elfo dei
 *  Boschi", per corrispondenza di sottostringa): { numero, lista } o null. */
function competenzeSpecieDi(specie) {
  if (!specie) return null;
  const s = String(specie).toLowerCase();
  const chiavi = Object.keys(COMPETENZE_SPECIE);
  const esatta = chiavi.find((x) => x.toLowerCase() === s);
  const chiave = esatta || [...chiavi].sort((a, b) => b.length - a.length).find((x) => s.includes(x.toLowerCase()));
  if (!chiave) return null;
  const dati = COMPETENZE_SPECIE[chiave];
  const lista = dati.lista === 'tutte' ? ABILITA.map((a) => a.key) : dati.lista;
  return { numero: dati.numero, lista };
}

/**
 * Controlli "leggeri" su una scheda: cose che vale la pena ricontrollare a
 * mano, non correzioni automatiche. Solo i Tiri Salvezza e le competenze
 * fisse del background sono segnalati come "certi" (per regola non hanno
 * eccezioni: un talento può solo aggiungerne, mai far mancare quelli dovuti).
 * Il resto delle abilità è un suggerimento, perché talenti, multiclasse e
 * oggetti magici possono spiegare competenze "in più" che qui non si vedono.
 * Ogni voce ha un id stabile, comodo per farla ignorare in modo permanente.
 */
export function controlliScheda(scheda) {
  const risultati = [];
  if (!scheda) return risultati;

  const classeKey = chiaveClasse(scheda.classe);
  const abilita = scheda.abilita || {};
  const tiriSalvezza = scheda.tiriSalvezza || {};

  const tsAttesi = (classeKey && TS_CLASSE[classeKey]) || [];
  for (const { key, label } of CARATTERISTICHE) {
    if (tsAttesi.includes(key) && !tiriSalvezza[key]) {
      risultati.push({
        id: `ts-${key}`,
        tipo: 'ts',
        targetKey: key,
        gravita: 'certo',
        testo: `${scheda.classe || 'La classe'}: manca la competenza nel Tiro Salvezza di ${label}.`,
        correggibile: true,
      });
    }
  }

  const bgLista = BACKGROUND_COMPETENZE[scheda.background] || [];
  for (const chiave of bgLista) {
    const def = ABILITA.find((a) => a.key === chiave);
    if (def && !(abilita[chiave] > 0)) {
      risultati.push({
        id: `bg-${chiave}`,
        tipo: 'abilita',
        targetKey: chiave,
        gravita: 'certo',
        testo: `${scheda.background}: manca la competenza in ${def.label}.`,
        correggibile: true,
      });
    }
  }

  const raceInfo = competenzeSpecieDi(scheda.specie);
  const classeDati = classeKey && COMPETENZE_CLASSE[classeKey];
  const classeInfo = classeDati
    ? { numero: classeDati.numero, lista: classeDati.lista === 'tutte' ? ABILITA.map((a) => a.key) : classeDati.lista }
    : null;

  // Competenze multiclasse ufficiali (Manuale del Giocatore 5e):
  // - Ladro: 1 abilità dalla lista del ladro
  // - Bardo: 1 abilità a scelta tra tutte
  // - Ranger: 1 abilità dalla lista del ranger
  let bonusAbilitaMulti = 0;
  const multiListe = [];
  if (Array.isArray(scheda.multiclasse)) {
    for (const m of scheda.multiclasse) {
      const mk = chiaveClasse(m.classe);
      if (mk === 'ladro') {
        bonusAbilitaMulti += 1;
        multiListe.push(...(COMPETENZE_CLASSE.ladro.lista || []));
      } else if (mk === 'bardo') {
        bonusAbilitaMulti += 1;
        multiListe.push(...ABILITA.map((a) => a.key));
      } else if (mk === 'ranger') {
        bonusAbilitaMulti += 1;
        multiListe.push(...(COMPETENZE_CLASSE.ranger.lista || []));
      }
    }
  }

  const unione = new Set([...(raceInfo?.lista || []), ...(classeInfo?.lista || []), ...multiListe, ...bgLista]);
  const budget = (raceInfo?.numero || 0) + (classeInfo?.numero || 0) + bonusAbilitaMulti + bgLista.length;

  const segnate = ABILITA.filter((a) => (abilita[a.key] || 0) > 0);
  for (const a of segnate.filter((a) => !unione.has(a.key))) {
    risultati.push({
      id: `fonte-${a.key}`,
      tipo: 'rimuovi_abilita',
      targetKey: a.key,
      gravita: 'da_controllare',
      testo: `${a.label}: nessuna fonte automatica (né razza, né classe, né background). Se non deriva da un talento, un oggetto o una concessione del DM, controllala.`,
      correggibile: true,
    });
  }

  const segnateSpiegabili = segnate.filter((a) => unione.has(a.key)).length;
  if (budget > 0 && segnateSpiegabili > budget) {
    risultati.push({
      id: 'budget-abilita',
      tipo: 'budget_abilita',
      gravita: 'da_controllare',
      testo: `Hai ${segnateSpiegabili} competenze segnate tra quelle spiegabili da razza (${raceInfo?.numero || 0}), classe (${classeInfo?.numero || 0})${bonusAbilitaMulti ? `, multiclasse (${bonusAbilitaMulti})` : ''} e background (${bgLista.length}), che insieme ne concederebbero ${budget}. Se non hai talenti che ne spiegano altre, controlla quali tenere.`,
      correggibile: true,
      budget,
      bgLista,
      unione: Array.from(unione),
    });
  }

  if (scheda.classe && scheda.bonusCompetenza != null && Number(scheda.bonusCompetenza) > 0) {
    const livTotale = (scheda.livello || 1) + (Array.isArray(scheda.multiclasse) ? scheda.multiclasse.reduce((s, m) => s + (Number(m.livello) || 0), 0) : 0);
    const bonusAtteso = bonusCompetenzaDaLivello(livTotale);
    if (Number(scheda.bonusCompetenza) !== bonusAtteso) {
      risultati.push({
        id: 'bonus-competenza',
        gravita: 'certo',
        testo: `Bonus Competenza: la scheda ha ${conSegno(scheda.bonusCompetenza)}, ma per un personaggio di livello totale ${livTotale} deve essere ${conSegno(bonusAtteso)}.`,
        correggibile: true,
        tipo: 'bonus_competenza',
        targetVal: bonusAtteso,
      });
    }
  }

  if (scheda.classe && Array.isArray(scheda.incantesimiLista)) {
    const maxInc = (Number(scheda.maxIncantesimi) > 0)
      ? Number(scheda.maxIncantesimi)
      : incantesimiMaxAuto(scheda, scheda.versione || '2024');
    const isPrepClass = classePreparaIncantesimi(scheda.classe);
    const nIncanti = isPrepClass
      ? scheda.incantesimiLista.filter((s) => s.livello > 0 && !s.bonus && s.preparato !== false).length
      : scheda.incantesimiLista.filter((s) => s.livello > 0 && !s.bonus).length;
    if (maxInc != null && maxInc > 0 && nIncanti > maxInc) {
      risultati.push({
        id: 'budget-incantesimi',
        tipo: 'vai_a_sezione',
        sezione: 'incantesimi',
        gravita: 'da_controllare',
        testo: `Incantesimi: hai ${nIncanti} incantesimi ${isPrepClass ? 'preparati' : 'conosciuti'} (1° liv+), ma le regole per ${scheda.classe} al livello ${scheda.livello || 1} ne prevedono ${maxInc}.`,
        correggibile: true,
      });
    }

    // Trucchetti noti
    const maxTruc = (Number(scheda.maxTrucchetti) > 0)
      ? Number(scheda.maxTrucchetti)
      : trucchettiMax(scheda.classe, scheda.livello || 1, scheda.sottoclasse);
    const nTruc = scheda.incantesimiLista.filter((s) => s.livello === 0 && !s.bonus).length;
    if (maxTruc != null && nTruc > maxTruc) {
      risultati.push({
        id: 'budget-trucchetti',
        tipo: 'vai_a_sezione',
        sezione: 'incantesimi',
        gravita: 'da_controllare',
        testo: `Trucchetti: hai ${nTruc} trucchetti conosciuti, ma le regole per ${scheda.classe} al livello ${scheda.livello || 1} ne prevedono ${maxTruc}.`,
        correggibile: true,
      });
    }

    // Incantesimi di livello superiore al massimo slot posseduto
    if (scheda.slotIncantesimo) {
      const slot = scheda.slotIncantesimo;
      const maxSlotLivello = Math.max(0, ...Object.keys(slot).filter((k) => (slot[k]?.totale || 0) > 0).map(Number));
      if (maxSlotLivello > 0) {
        for (const inc of scheda.incantesimiLista) {
          if (inc.livello > maxSlotLivello && !inc.bonus) {
            risultati.push({
              id: `incantesimo-troppo-alto-${inc.nome}`,
              tipo: 'vai_a_sezione',
              sezione: 'incantesimi',
              gravita: 'da_controllare',
              testo: `Incantesimi: "${inc.nome}" è di ${inc.livello}° livello, ma la scheda dispone di slot fino al ${maxSlotLivello}° livello.`,
              correggibile: true,
            });
          }
        }
      }
    }

    // Incantesimi duplicati
    const visti = new Set();
    for (const inc of scheda.incantesimiLista) {
      const nomeN = String(inc.nome || '').trim().toLowerCase();
      if (nomeN && visti.has(nomeN)) {
        risultati.push({
          id: `incantesimo-duplicato-${nomeN}`,
          tipo: 'vai_a_sezione',
          sezione: 'incantesimi',
          gravita: 'da_controllare',
          testo: `Incantesimi: "${inc.nome}" è inserito più di una volta nella lista incantesimi.`,
          correggibile: true,
        });
      }
      if (nomeN) visti.add(nomeN);
    }
  }

  const carAttesa = caratteristicaIncantatoreEffettiva(scheda.classe, scheda.sottoclasse);
  if (carAttesa && scheda.incantatore?.caratteristica && scheda.incantatore.caratteristica !== carAttesa) {
    const nomeAttesa = CARATTERISTICHE.find((c) => c.key === carAttesa)?.label || carAttesa;
    const nomeAttuale = CARATTERISTICHE.find((c) => c.key === scheda.incantatore.caratteristica)?.label || scheda.incantatore.caratteristica;
    risultati.push({
      id: 'caratteristica-incantatore',
      gravita: 'certo',
      testo: `Incantatore: la caratteristica magica di ${scheda.classe} è ${nomeAttesa}, mentre sulla scheda è impostata su ${nomeAttuale}.`,
      correggibile: true,
      tipo: 'caratteristica_incantatore',
      targetVal: carAttesa,
    });
  }

  if (scheda.pfMax != null && Number(scheda.pfMax) <= 0) {
    risultati.push({
      id: 'pf-max-invalido',
      gravita: 'certo',
      testo: `Punti Ferita: i PF massimi (${scheda.pfMax}) devono essere maggiori di 0.`,
    });
  }

  if (Array.isArray(scheda.sintonia) && scheda.sintonia.filter(Boolean).length > 3) {
    risultati.push({
      id: 'sintonia-max',
      tipo: 'vai_a_sezione',
      sezione: 'equipaggiamento',
      gravita: 'certo',
      testo: `Sintonia: hai ${scheda.sintonia.filter(Boolean).length} oggetti sintonizzati. Il limite massimo in D&D 5e è di 3 oggetti contemporaneamente.`,
      correggibile: true,
    });
  }

  if (scheda.classe && scheda.sottoclasse) {
    // Livello di sblocco della sottoclasse per l'edizione del PG (primo valore della tabella).
    const livMin = sottoclasseLivPer(scheda.versione === '2014' ? '2014' : '2024')[chiaveClasse(scheda.classe)]?.[0] || 0;
    const livPg = Number(scheda.livello) || 1;
    if (livMin && livPg < livMin) {
      risultati.push({
        id: 'sottoclasse-livello-insufficiente',
        gravita: 'certo',
        testo: `Sottoclasse: "${scheda.sottoclasse}" è impostata al livello ${livPg}, ma per ${scheda.classe} (${scheda.versione === '2014' ? '5.0' : '5.5'}) si sblocca al ${livMin}° livello.`,
      });
    }
  }

  for (const { key, label } of CARATTERISTICHE) {
    const v = Number(scheda.caratteristiche?.[key]);
    if (v != null && !isNaN(v) && v > 0) {
      if (v < 1 || v > 30) {
        risultati.push({
          id: `caratteristica-range-${key}`,
          gravita: 'certo',
          testo: `Caratteristiche: il punteggio di ${label} (${v}) è fuori dai limiti di D&D (1 - 30).`,
        });
      }
    }
  }

  if (scheda.armatura?.tipo && scheda.armatura.tipo !== 'nessuna' && scheda.armatura.tipo !== 'manuale') {
    const tipo = scheda.armatura.tipo;
    const add = scheda.addestramento?.armature || {};
    if (add[tipo] === false) {
      risultati.push({
        id: `armatura-senza-competenza-${tipo}`,
        tipo: 'vai_a_sezione',
        sezione: 'addestramento',
        gravita: 'da_controllare',
        testo: `Armatura: indossi un'armatura ${tipo} senza avere la competenza segnata in Addestramento. In D&D 5e questo impone svantaggio alle prove di FOR/DES e impedisce il lancio di incantesimi.`,
        correggibile: true,
      });
    }
  }
  if (scheda.armatura?.scudo) {
    const add = scheda.addestramento?.armature || {};
    if (add.scudi === false) {
      risultati.push({
        id: 'scudo-senza-competenza',
        tipo: 'vai_a_sezione',
        sezione: 'addestramento',
        gravita: 'da_controllare',
        testo: `Scudo: impugni uno scudo senza avere la competenza segnata in Addestramento.`,
        correggibile: true,
      });
    }
  }

  return risultati;
}

/**
 * Risorse di classe dopo un riposo. Nel modello `attuali` sono gli usi ANCORA
 * DISPONIBILI (una risorsa nasce con attuali = max e il pulsante "−" spende),
 * quindi un riposo le riporta al massimo: non le azzera.
 * `tipo` è 'lungo' (ricarica tutto ciò che ha un reset) o 'breve' (solo le
 * risorse che si ricaricano con il riposo breve).
 */
export function risorseDopoRiposo(risorse, tipo) {
  return (Array.isArray(risorse) ? risorse : []).map((r) => {
    if (!r || !r.reset) return r;
    // 'breve-uno' (5.5, es. Forma Selvatica): un riposo breve restituisce UN solo
    // uso speso, il riposo lungo li restituisce tutti.
    if (tipo === 'breve' && r.reset === 'breve-uno') {
      const maxUno = Math.max(0, Number(r.max) || 0);
      return { ...r, attuali: Math.min(maxUno, Math.max(0, Number(r.attuali) || 0) + 1) };
    }
    if (tipo === 'breve' && r.reset !== 'breve') return r;
    // Un riposo lungo recupera anche tutto ciò che si recupera con uno breve,
    // ma NON tocca risorse con reset non standard (es. 'manuale', usato dai
    // contatori dei Poteri personalizzati): quelle si aggiornano solo a mano.
    if (tipo === 'lungo' && r.reset !== 'breve' && r.reset !== 'breve-uno' && r.reset !== 'lungo') return r;
    const max = Math.max(0, Number(r.max) || 0);
    return { ...r, attuali: max };
  });
}

/**
 * Fonte di Magia (Stregone): costo in Punti Stregoneria per creare uno slot.
 * Stessa tabella nella 5.0 e nella 5.5; oltre il 5° livello non si può.
 */
export const COSTO_SLOT_IN_PUNTI = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7 };

/** Livelli di slot che la Fonte di Magia può creare, dal più economico. */
export const LIVELLI_CONVERTIBILI = [1, 2, 3, 4, 5];

function slotDi(slotIncantesimo, livello) {
  const v = (slotIncantesimo || {})[livello] || (slotIncantesimo || {})[String(livello)];
  return { totale: Math.max(0, Number(v?.totale) || 0), spesi: Math.max(0, Number(v?.spesi) || 0) };
}

/**
 * Spende Punti Stregoneria per recuperare uno slot già speso di quel livello.
 * Modelliamo il recupero di uno slot speso (non uno slot in più): il totale
 * degli slot dipende da classe e livello, quindi aumentarlo resterebbe anche
 * dopo il riposo lungo, che azzera solo gli slot spesi.
 * Ritorna { ok: false, motivo } oppure { ok: true, slotIncantesimo, punti }.
 */
export function puntiVersoSlot(slotIncantesimo, punti, livello) {
  const costo = COSTO_SLOT_IN_PUNTI[livello];
  if (!costo) return { ok: false, motivo: 'La Fonte di Magia crea slot solo fino al 5° livello.' };
  const disponibili = Math.max(0, Number(punti) || 0);
  if (disponibili < costo) return { ok: false, motivo: `Servono ${costo} Punti Stregoneria, ne hai ${disponibili}.` };
  const s = slotDi(slotIncantesimo, livello);
  if (s.totale === 0) return { ok: false, motivo: `Non hai slot di ${livello}° livello sulla scheda.` };
  if (s.spesi === 0) return { ok: false, motivo: `Hai già tutti gli slot di ${livello}° livello disponibili.` };
  return {
    ok: true,
    punti: disponibili - costo,
    slotIncantesimo: { ...slotIncantesimo, [livello]: { ...s, spesi: s.spesi - 1 } },
  };
}

/**
 * Spende uno slot disponibile per ottenere Punti Stregoneria pari al suo livello.
 * I punti non possono superare il massimo della riserva.
 */
export function slotVersoPunti(slotIncantesimo, punti, puntiMax, livello) {
  const liv = Number(livello) || 0;
  if (liv < 1) return { ok: false, motivo: 'Livello di slot non valido.' };
  const s = slotDi(slotIncantesimo, liv);
  const disponibili = s.totale - s.spesi;
  if (disponibili <= 0) return { ok: false, motivo: `Non hai slot di ${liv}° livello disponibili.` };
  const attuali = Math.max(0, Number(punti) || 0);
  const max = Math.max(0, Number(puntiMax) || 0);
  if (attuali >= max) return { ok: false, motivo: 'La riserva di Punti Stregoneria è già piena.' };
  return {
    ok: true,
    punti: Math.min(max, attuali + liv),
    slotIncantesimo: { ...slotIncantesimo, [liv]: { ...s, spesi: s.spesi + 1 } },
  };
}

/**
 * Riepilogo degli effetti meccanici delle condizioni attive. Restituisce una
 * riga per ogni effetto in gioco, con l'elenco delle condizioni che lo causano
 * (così si capisce da dove arriva lo svantaggio, e cosa resta se ne togli una).
 * Ordine stabile: quello di ETICHETTE_EFFETTI, non quello di inserimento.
 */
export function riepilogoCondizioni(condizioni, versione = '2024') {
  const attive = (Array.isArray(condizioni) ? condizioni : []).filter((c) => EFFETTI_CONDIZIONI[c]);
  const righe = [];
  for (const flag of Object.keys(ETICHETTE_EFFETTI)) {
    // Effetti secondo l'edizione del PG (es. Afferrato 5.5: svantaggio contro altri bersagli).
    const da = attive.filter((c) => effettiCondizione(c, versione)?.[flag]);
    if (da.length) righe.push({ flag, da });
  }
  return righe;
}

/**
 * Calcola i PF massimi scalati di un compagno o evocazione in base al livello e alle
 * caratteristiche del PG (es. Compagni Tasha: Bestia della Terra, Omucolo, Difensore d'Acciaio).
 */
export function calcolaPfCompagno(creatura, scheda) {
  if (!creatura) return 10;
  // Creature dei manuali di campagna (es. Myrdhal): blocco fisso, i bonus di classe
  // dell'evocatore (Evocatore Possente...) non lo toccano.
  if (creatura.manuale) return Number(creatura.pf) || 10;
  const formula = String(creatura.pfFormula || '').trim();
  const liv = Math.max(1, Math.floor(scheda?.livello) || 1);
  const modInt = modificatore(scheda?.caratteristiche?.intelligenza || 10);
  let basePf = 10;

  if (/5\s*\+\s*5\s*×\s*Livello/i.test(formula) || /5\s*\+\s*5\s*\*\s*Livello/i.test(formula)) {
    basePf = 5 + 5 * liv;
  } else if (/4\s*\+\s*4\s*×\s*Livello/i.test(formula) || /4\s*\+\s*4\s*\*\s*Livello/i.test(formula)) {
    basePf = 4 + 4 * liv;
  } else if (/1\s*\+\s*Mod\s*INT\s*\+\s*5\s*×\s*Livello/i.test(formula) || /1\s*\+\s*INT\s*\+\s*5\s*\*\s*liv/i.test(formula)) {
    basePf = Math.max(1, 1 + modInt + 5 * liv);
  } else if (/2\s*\+\s*Mod\s*INT\s*\+\s*5\s*×\s*Livello/i.test(formula) || /2\s*\+\s*INT\s*\+\s*5\s*\*\s*liv/i.test(formula)) {
    basePf = Math.max(1, 2 + modInt + 5 * liv);
  } else if (/5\s*×\s*Livello/i.test(formula)) {
    basePf = 5 * liv;
  } else {
    basePf = Number(creatura.pf) || 10;
  }

  // Evocatore Possente (Circolo del Pastore liv 6+): +2 PF per ogni dado vita della creatura evocata
  const isPastore = /pastore|shepherd/i.test(scheda?.sottoclasse || '') || /evocatore possente|mighty summoner/i.test(scheda?.privilegi || scheda?.privilegiSottoclasse || '');
  const livDruido = /druido/i.test(scheda?.classe || '') ? (livelloDiClasse(scheda, 'druido') || liv) : 0;
  if (isPastore && (livDruido >= 6 || !/druido/i.test(scheda?.classe || ''))) {
    const matchDv = formula.match(/^(\d+)d\d+/i);
    const numDv = matchDv ? parseInt(matchDv[1], 10) : (creatura.gsNum ? Math.max(1, Math.round(creatura.gsNum * 2)) : 1);
    basePf += 2 * numDv;
  }

  return basePf;
}

/**
 * Estrae attacco, formula danno e tipo di danno dalle righe di azioni di una bestia/famiglio.
 */
export function parseAzioniCompagno(azioni) {
  if (!Array.isArray(azioni)) return [];
  return azioni.map((azioneStr, idx) => {
    const raw = String(azioneStr || '').trim();
    const [nomeAzione, ...resto] = raw.split(':');
    const desc = resto.join(':').trim();

    // Estrai bonus colpire (es. +4 al tiro per colpire)
    const mBonus = desc.match(/([+-]\d+)\s+al\s+tiro\s+per\s+colpire/i) || desc.match(/([+-]\d+)\s+to\s+hit/i);
    const bonusAttacco = mBonus ? parseInt(mBonus[1], 10) : 0;

    // Estrai formula danni (es. 1d4+2, 1d8+2, 2d6)
    const mDanno = desc.match(/(\d+d\d+(?:\s*[+-]\s*\d+)?)\s+danni\s+([a-zA-Zàèéìòù]+)/i)
      || desc.match(/(\d+d\d+(?:\s*[+-]\s*\d+)?)\s+([a-zA-Z]+)\s+damage/i)
      || desc.match(/(\d+d\d+(?:\s*[+-]\s*\d+)?)/i);

    const danno = mDanno ? mDanno[1].replace(/\s+/g, '') : '';
    const tipoDanno = (mDanno && mDanno[2]) ? mDanno[2].trim() : '';

    return {
      id: `azione-${idx}-${Date.now()}`,
      nome: (nomeAzione || `Attacco ${idx + 1}`).trim(),
      bonusAttacco,
      danno,
      tipoDanno,
      testoCompleto: raw,
    };
  });
}

/**
 * Calcola i dettagli completi sui Punti Esperienza (P.E. / XP) e la progressione 5e:
 * soglie, percentuale di completamento del livello, PE mancanti e disponibilità Level Up.
 */
export function dettagliEsperienza(pe, livello = 1) {
  const liv = Math.max(1, Math.min(20, Math.floor(livello) || 1));
  const peAttuali = Math.max(0, Number(pe) || 0);
  const peMinLivello = PE_PER_LIVELLO[liv] || 0;
  const peProssimoLivello = PE_PER_LIVELLO[liv + 1] || PE_PER_LIVELLO[20];
  const peNecessariDelta = Math.max(1, peProssimoLivello - peMinLivello);
  const peGuadagnatiNelLivello = Math.max(0, peAttuali - peMinLivello);
  const percentuale = liv >= 20 ? 100 : Math.min(100, Math.max(0, Math.round((peGuadagnatiNelLivello / peNecessariDelta) * 100)));
  const puoSalire = liv < 20 && peAttuali >= peProssimoLivello;
  const peMancanti = Math.max(0, peProssimoLivello - peAttuali);

  // Calcola quale livello teorico raggiungerebbe con questi PE — mai sotto il livello attuale (evita Liv.1 con pe 0 ma liv 10)
  let livelloTeorico = 1;
  for (let l = 20; l >= 1; l--) {
    if (peAttuali >= PE_PER_LIVELLO[l]) {
      livelloTeorico = l;
      break;
    }
  }
  if (peAttuali < peMinLivello) livelloTeorico = Math.max(livelloTeorico, liv);

  return {
    livello: liv,
    peAttuali,
    peMinLivello,
    peProssimoLivello,
    peNecessariDelta,
    peGuadagnatiNelLivello,
    percentuale,
    puoSalire,
    peMancanti,
    livelloTeorico,
  };
}

/**
 * Riconosce e calcola gli effetti meccanici completi di qualsiasi pozione o consumabile 5e:
 * guarigione con formula corretta, PF temporanei, rimozione o aggiunta di condizioni,
 * sfinimento e descrizioni ufficiali (italiano ed inglese).
 */
export function analizzaPozione(nomePozione) {
  const nome = String(nomePozione || '').trim().toLowerCase();

  // 1. Pozioni di Guarigione (Healing Potions)
  if (/guarigione|cura|healing|cure/i.test(nome)) {
    if (/suprema|supreme/i.test(nome)) {
      return { tipo: 'cura', formula: '10d4+20', descIt: 'Recuperi 10d4 + 20 Punti Ferita (media 45 PF).', descEn: 'Regain 10d4 + 20 Hit Points (avg 45 HP).' };
    }
    if (/superiore|superior/i.test(nome)) {
      return { tipo: 'cura', formula: '8d4+8', descIt: 'Recuperi 8d4 + 8 Punti Ferita (media 28 PF).', descEn: 'Regain 8d4 + 8 Hit Points (avg 28 HP).' };
    }
    if (/maggiore|greater/i.test(nome)) {
      return { tipo: 'cura', formula: '4d4+4', descIt: 'Recuperi 4d4 + 4 Punti Ferita (media 14 PF).', descEn: 'Regain 4d4 + 4 Hit Points (avg 14 HP).' };
    }
    return { tipo: 'cura', formula: '2d4+2', descIt: 'Recuperi 2d4 + 2 Punti Ferita (media 7 PF).', descEn: 'Regain 2d4 + 2 Hit Points (avg 7 HP).' };
  }

  // 2. Pozione di Eroismo (Potion of Heroism) -> 10 PF Temp + Effetto Benedizione (Bless)
  if (/eroismo|heroism/i.test(nome)) {
    return {
      tipo: 'buff',
      pfTemp: 10,
      descIt: 'Ottieni 10 Punti Ferita Temporanei per 1 ora e sei sotto l’effetto di Benedizione (+1d4 a colpire e TS).',
      descEn: 'You gain 10 Temporary Hit Points for 1 hour and are under the effect of Bless (+1d4 on attack rolls and saving throws).',
    };
  }

  // 3. Pozione di Vitalità (Potion of Vitality) -> Rimuove sfinimento e malattie, cura massima
  if (/vitalit|vitality/i.test(nome)) {
    return {
      tipo: 'cura_stato',
      rimuoviSfinimento: true,
      rimuoviCondizioni: ['Avvelenato'],
      descIt: 'Rimuove qualsiasi livello di sfinimento, cura tutte le malattie e i veleni, e massimizza le cure dei dadi vita per 24 ore.',
      descEn: 'Removes any exhaustion, cures all diseases and poison, and maximizes hit dice healing for 24 hours.',
    };
  }

  // 4. Elisir di Salute (Elixir of Health) -> Rimuove malattie e condizioni
  if (/elisir.*salute|elixir.*health/i.test(nome)) {
    return {
      tipo: 'cura_stato',
      rimuoviCondizioni: ['Accecato', 'Assordato', 'Paralizzato', 'Avvelenato'],
      descIt: 'Cura ogni malattia e rimuove le condizioni Accecato, Assordato, Paralizzato e Avvelenato.',
      descEn: 'Cures any disease and removes Blinded, Deafened, Paralyzed, and Poisoned conditions.',
    };
  }

  // 5. Antitossina / Antidoto (Antitoxin) -> Rimuove Avvelenato
  if (/antitossina|antidoto|antitoxin/i.test(nome)) {
    return {
      tipo: 'cura_stato',
      rimuoviCondizioni: ['Avvelenato'],
      descIt: 'Rimuove la condizione Avvelenato e ti concede vantaggio ai tiri salvezza contro il veleno per 1 ora.',
      descEn: 'Removes the Poisoned condition and gives you advantage on saving throws against poison for 1 hour.',
    };
  }

  // 6. Pozione di Invisibilità (Potion of Invisibility) -> Aggiunge condizione Invisibile
  if (/invisibilit|invisibility/i.test(nome)) {
    return {
      tipo: 'buff',
      aggiungiCondizioni: ['Invisibile'],
      descIt: 'Diventi Invisibile per 1 ora (o finché non attacchi o lanci un incantesimo).',
      descEn: 'You become Invisible for 1 hour (or until you attack or cast a spell).',
    };
  }

  // 7. Pozione di Velocità (Potion of Speed) -> Effetto Haste (+2 CA, vantaggio TS Des, doppio movimento)
  if (/velocit|speed|haste/i.test(nome)) {
    return {
      tipo: 'buff',
      descIt: 'Ottieni l’effetto dell’incantesimo Velocità per 1 minuto (+2 CA, vantaggio ai TS su Destrezza, velocità raddoppiata, un’azione aggiuntiva per turno).',
      descEn: 'You gain the effect of Haste for 1 minute (+2 AC, advantage on Dex saves, doubled speed, an additional action per turn).',
    };
  }

  // 8. Pozione di Forza dei Giganti (Potion of Giant Strength)
  if (/forza.*gigant|giant.*strength/i.test(nome)) {
    let strVal = 21;
    let tipoG = 'delle Colline (Hill Giant, FOR 21)';
    if (/tempest|storm/i.test(nome)) { strVal = 29; tipoG = 'delle Tempeste (Storm Giant, FOR 29)'; }
    else if (/nuvol|cloud/i.test(nome)) { strVal = 27; tipoG = 'delle Nuvole (Cloud Giant, FOR 27)'; }
    else if (/fuoco|fire/i.test(nome)) { strVal = 25; tipoG = 'del Fuoco (Fire Giant, FOR 25)'; }
    else if (/gelo|pietra|frost|stone/i.test(nome)) { strVal = 23; tipoG = 'del Gelo/Pietra (Frost/Stone Giant, FOR 23)'; }

    return {
      tipo: 'buff',
      forzaTarget: strVal,
      descIt: `La tua Forza diventa ${strVal} (+${Math.floor((strVal - 10) / 2)}) per 1 ora (${tipoG}).`,
      descEn: `Your Strength becomes ${strVal} (+${Math.floor((strVal - 10) / 2)}) for 1 hour (${tipoG}).`,
    };
  }

  // 9. Pozione di Volo (Potion of Flying)
  if (/volo|flying/i.test(nome)) {
    return {
      tipo: 'buff',
      descIt: 'Ottieni una velocità di volo pari alla tua velocità sul terreno per 1 ora (puoi fluttuare a mezz’aria).',
      descEn: 'You gain a flying speed equal to your walking speed for 1 hour (with hover).',
    };
  }

  // 10. Pozione di Respirare sott'Acqua (Potion of Water Breathing)
  if (/respirar.*acqua|water.*breathing/i.test(nome)) {
    return {
      tipo: 'buff',
      descIt: 'Puoi respirare sott’acqua per 1 ora e conservi la normale capacità di respirare aria.',
      descEn: 'You can breathe underwater for 1 hour while retaining your normal breathing ability.',
    };
  }

  // 11. Pozione o Unguento di Resistenza (Potion of Resistance)
  if (/resistenza|resistance/i.test(nome)) {
    const elemMap = [
      [/freddo|cold/i, 'da freddo', 'cold'],
      [/fuoco|fire/i, 'da fuoco', 'fire'],
      [/veleno|poison/i, 'da veleno', 'poison'],
      [/acido|acid/i, 'da acido', 'acid'],
      [/fulmin|lightning/i, 'da fulmine', 'lightning'],
      [/tuon|thunder/i, 'da tuono', 'thunder'],
      [/necrot/i, 'necrotici', 'necrotic'],
      [/radios|radiant/i, 'radiosi', 'radiant'],
      [/psichic|psychic/i, 'psichici', 'psychic'],
      [/forza|force/i, 'da forza', 'force'],
    ];
    const elem = elemMap.find(([re]) => re.test(nome));
    if (elem) {
      return {
        tipo: 'buff',
        descIt: `Ottieni resistenza ai danni ${elem[1]} per 1 ora (dimezzi i danni ${elem[1]} subiti).`,
        descEn: `You gain resistance to ${elem[2]} damage for 1 hour (halves ${elem[2]} damage taken).`,
      };
    }
    return {
      tipo: 'buff',
      descIt: 'Ottieni resistenza a un tipo di danno per 1 ora (riduce della metà tutti i danni di quel tipo subiti).',
      descEn: 'You gain resistance to one damage type for 1 hour (halves all damage of that type taken).',
    };
  }

  // 12. Pozione di Forma Gassosa (Potion of Gaseous Form)
  if (/forma.*gassos|gaseous.*form/i.test(nome)) {
    return {
      tipo: 'buff',
      descIt: 'Ti trasformi in una nube gassosa per 1 ora: ottieni volo 6 m, resistenza ai danni non magici e vantaggio ai TS su Forza/Destrezza/Costituzione.',
      descEn: 'You transform into a misty cloud for 1 hour: flying speed 6 m (20 ft), non-magical damage resistance, and advantage on Str/Dex/Con saves.',
    };
  }

  // 13. Pozione di Chiaroveggenza o Lettura del Pensiero (Clairvoyance / Mind Reading)
  if (/chiaroveggenza|clairvoyance|lettura.*ment|mind.*reading/i.test(nome)) {
    return {
      tipo: 'magia',
      descIt: 'Ottieni l’effetto di Lettura del Pensiero o Chiaroveggenza per percepire luoghi o leggere la mente altrui.',
      descEn: 'You gain the effect of Detect Thoughts or Clairvoyance to perceive remote locations or read surface thoughts.',
    };
  }

  // Fallback generico
  return {
    tipo: 'usa',
    descIt: `Bevi o usi ${nomePozione}.`,
    descEn: `Drink or use ${nomePozione}.`,
  };
}

/**
 * Calcola in modo completo e dinamico tutte le statistiche di movimento, salti
 * e capacità fisiche (regole ufficiali D&D 5e):
 * - Velocità base, scatto, scalata, nuoto, strisciata
 * - Salto in lungo (con e senza rincorsa)
 * - Salto in alto (con e senza rincorsa)
 * - Altezza raggiungibile a braccia tese
 * - Capacità di sollevamento e trascinamento/spinta (con supporto per taglia e Powerful Build)
 */
export function calcolaMovimentoESalti(scheda) {
  const forPunteggio = Math.max(1, Number(scheda?.caratteristiche?.forza) || 10);
  const modFor = modificatore(forPunteggio);
  const formaMov = trasformazioneAttiva(scheda);
  const velBaseSenzaPoteri = Number(formaMov ? (formaMov.dati.velocita?.terra ?? 9) : (scheda?.velocita ?? 9));
  const velConPoteri = Math.max(0, velBaseSenzaPoteri + bonusPotereBersaglio(scheda, 'velocita'));
  const sfin = effettiSfinimento(scheda);
  const velBase = sfin.velocitaZero
    ? 0
    : sfin.velocitaDimezzata
      ? Math.round((velConPoteri / 2) * 2) / 2
      : Math.max(0, velConPoteri - sfin.penalitaVelocita);

  // Salti (in metri, 1 ft = 0.3 m)
  const saltoLungoRincorsa = Number((forPunteggio * 0.3).toFixed(1));
  const saltoLungoFermo = Number((saltoLungoRincorsa / 2).toFixed(1));

  const saltoAltoPiedi = Math.max(1, 3 + modFor);
  const saltoAltoRincorsa = Number((saltoAltoPiedi * 0.3).toFixed(1));
  const saltoAltoFermo = Number((saltoAltoRincorsa / 2).toFixed(1));

  // Altezza raggiungibile a braccia tese (altezza PG ~1.75m * 1.5 + salto)
  const altezzaRaggiungibile = Number((1.75 * 1.5 + saltoAltoRincorsa).toFixed(1));

  // Velocità speciali
  const scatto = velBase * 2;
  const scalata = Number((velBase / 2).toFixed(1));
  const nuoto = Number((velBase / 2).toFixed(1));
  const strisciata = Number((velBase / 2).toFixed(1));

  // Capacità di carico / sollevamento / spinta
  const taglia = String(scheda?.taglia || 'Media').toLowerCase();
  const haCorporaturaPossente = (Array.isArray(scheda?.talenti) && scheda.talenti.some((t) => /possente|powerful/i.test(t))) ||
    (Array.isArray(scheda?.tratti) && scheda.tratti.some((t) => /possente|powerful/i.test(t))) ||
    /goliath|orco|orc|bugbear|firbolg/i.test(scheda?.razza || scheda?.specie || '');

  let moltiplicatoreTaglia = 1;
  if (/minuscol|tiny/i.test(taglia)) moltiplicatoreTaglia = 0.5;
  else if (/grand|large/i.test(taglia) || haCorporaturaPossente) moltiplicatoreTaglia = 2;
  else if (/enorm|huge/i.test(taglia)) moltiplicatoreTaglia = 4;
  else if (/gargant|gargantuan/i.test(taglia)) moltiplicatoreTaglia = 8;

  const sollevamentoKg = forPunteggio * 15 * moltiplicatoreTaglia;
  const spintaKg = forPunteggio * 30 * moltiplicatoreTaglia;

  return {
    velBase,
    scatto,
    scalata,
    nuoto,
    strisciata,
    forPunteggio,
    modFor,
    saltoLungoRincorsa,
    saltoLungoFermo,
    saltoAltoRincorsa,
    saltoAltoFermo,
    altezzaRaggiungibile,
    sollevamentoKg,
    spintaKg,
    haCorporaturaPossente,
  };
}

/**
 * Rileva in modo intelligente tutte le Reazioni disponibili per un personaggio (5e):
 * tattiche universali (Attacco di Opportunità), incantesimi preparati/noti con tempo "1 reazione",
 * privilegi di classe (Schivata Prodigiosa, Deviare Proiettili, Flash di Genio, Parole Taglienti, ecc.),
 * stili di combattimento (Intercettare, Protezione) e talenti (Sentinella, Duellante Difensivo, Maestro d'Armi con Asta).
 */
export function trovaReazioniDisponibili(scheda, versione = (scheda?.versione || '2024')) {
  const reazioni = [];
  const aggiunte = new Set();

  function addReazione(r) {
    if (!r || !r.nome || aggiunte.has(r.nome.toLowerCase())) return;
    aggiunte.add(r.nome.toLowerCase());
    reazioni.push(r);
  }

  // Calcolo caratteristiche e bonus competenza
  const liv = Number(scheda?.livello) || 1;
  const bonusComp = Number(scheda?.bonusCompetenza) || bonusCompetenzaDaLivello(liv) || 2;
  const modFor = modificatore(punteggioCaratteristica(scheda, 'forza'));
  const modDes = modificatore(punteggioCaratteristica(scheda, 'destrezza'));
  const modCon = modificatore(punteggioCaratteristica(scheda, 'costituzione'));
  const modInt = modificatore(punteggioCaratteristica(scheda, 'intelligenza'));
  const modSag = modificatore(punteggioCaratteristica(scheda, 'saggezza'));
  const modCar = modificatore(punteggioCaratteristica(scheda, 'carisma'));

  // Calcolo incantatore (CD e Bonus attacco magico)
  // Per Randello Incantato (Shillelagh, trucchetto druidico), se non diversamente specificato si usa Saggezza
  const carInc = scheda?.incantatore?.caratteristica || CARATT_INCANTATORE[chiaveClasse(scheda?.classe)] || 'saggezza';
  const modInc = modificatore(punteggioCaratteristica(scheda, carInc));
  const cdIncantesimi = 8 + bonusComp + modInc;
  const bonusAttaccoMagico = bonusComp + modInc;

  // Cerca arma da mischia equipaggiata o principale
  const inv = Array.isArray(scheda?.inventario) ? scheda.inventario : [];
  const attacchi = Array.isArray(scheda?.attacchi) ? scheda.attacchi : [];
  const listaInc = Array.isArray(scheda?.incantesimiLista) ? scheda.incantesimiLista : [];

  // Rileva se il trucchetto Randello Incantato (Shillelagh) è preparato/disponibile
  const haRandelloIncantato = (
    listaInc.some((s) => isRandelloIncantato(s?.nome) && s?.preparato !== false) ||
    attacchi.some((a) => isRandelloIncantato(a?.nome)) ||
    (Array.isArray(scheda?.trucchetti) && scheda.trucchetti.some((t) => isRandelloIncantato(t?.nome || t)))
  );

  const trovaArmaMischiaDb = (nome) => {
    if (!nome) return null;
    const n = String(nome).trim().toLowerCase();
    const esatta = (ARMI_5E || []).find((w) => w.nome.toLowerCase() === n && !w.ranged);
    if (esatta) return esatta;
    const ordinata = [...(ARMI_5E || [])].filter((w) => !w.ranged).sort((a, b) => b.nome.length - a.nome.length);
    return ordinata.find((w) => n.includes(w.nome.toLowerCase())) || null;
  };

  let armaMischia = null;
  // 1. Cerca in inventario tra gli oggetti equipaggiati
  for (const o of inv) {
    if (o.equip) {
      const match = trovaArmaMischiaDb(o.nome);
      if (match) {
        armaMischia = { ...match, customNome: o.nome };
        break;
      }
    }
  }
  // 2. Se non trovata in inventario equipaggiata, cerca tra gli attacchi salvati
  if (!armaMischia) {
    for (const a of attacchi) {
      if (a.nome) {
        if (isRandelloIncantato(a.nome)) {
          const matchRandello = (ARMI_5E || []).find((w) => w.nome === 'Randello') || { nome: 'Randello', danno: '1d4', tipo: 'Contundente' };
          armaMischia = { ...matchRandello, customNome: a.nome, dannoCustom: a.danno, bonusCustom: a.bonus };
          break;
        }
        if (!a.isSpell) {
          const match = trovaArmaMischiaDb(a.nome);
          if (match) {
            armaMischia = { ...match, customNome: a.nome, dannoCustom: a.danno, bonusCustom: a.bonus };
            break;
          }
        }
      }
    }
  }
  // 3. Se non trovata, cerca qualsiasi arma da mischia in inventario
  if (!armaMischia) {
    for (const o of inv) {
      const match = trovaArmaMischiaDb(o.nome);
      if (match) {
        armaMischia = { ...match, customNome: o.nome };
        break;
      }
    }
  }

  // Verifica se l'arma equipaggiata/disponibile è compatibile con Randello Incantato (randello o bastone ferrato)
  const armaSupportaRandello = Boolean(armaMischia && isArmaPerRandello(armaMischia.customNome || armaMischia.nome));
  const randelloInInv = inv.some((o) => isArmaPerRandello(o.nome));
  const usaRandelloIncantato = Boolean(
    haRandelloIncantato && (
      armaSupportaRandello ||
      isRandelloIncantato(armaMischia?.customNome || armaMischia?.nome) ||
      (!armaMischia && randelloInInv)
    )
  );

  // Calcolo statistiche dell'attacco in mischia per l'attacco di opportunità
  let nomeArmaMischia = armaMischia ? (armaMischia.customNome || armaMischia.nome) : (usaRandelloIncantato ? 'Randello Incantato' : 'Colpo senz\'armi');
  if (usaRandelloIncantato) {
    if (!armaMischia || isRandelloIncantato(nomeArmaMischia) || /^randello$/i.test(nomeArmaMischia.trim())) {
      nomeArmaMischia = 'Randello Incantato';
    } else if (/^bastone(\s+ferrato)?$/i.test(nomeArmaMischia.trim())) {
      nomeArmaMischia = 'Bastone Ferrato (Randello Incantato)';
    } else if (!nomeArmaMischia.toLowerCase().includes('incantato')) {
      nomeArmaMischia = `${nomeArmaMischia} (Incantato)`;
    }
  }

  let bonusMischia = 0;
  let dannoMischia = '1';
  let tipoDannoMischia = 'Contundente';
  let hasReach = false;

  if (usaRandelloIncantato) {
    // Randello Incantato (Shillelagh): usa la caratteristica da incantatore (es. Saggezza per Druido)
    // al posto della Forza per tiri per colpire e per i danni;
    // il dado di danno scala: d8 (2014) oppure d8/d10/d12/2d6 in base al livello (2024).
    const matchBonusMagico = String(nomeArmaMischia).match(/\+([123])/);
    const bonusMagico = matchBonusMagico ? parseInt(matchBonusMagico[1], 10) : 0;
    const modAttacco = Math.max(modFor, modInc);
    const modTot = modAttacco + bonusMagico;
    bonusMischia = armaMischia?.bonusCustom !== undefined
      ? Math.max(armaMischia.bonusCustom, modTot + bonusComp)
      : modTot + bonusComp;
    const dadoShillelagh = dadoRandelloIncantato(liv, versione);
    dannoMischia = dannoRandelloIncantato(dadoShillelagh, modTot);
    tipoDannoMischia = versione === '2024' ? 'Contundente o Forza (Magico)' : 'Contundente (Magico)';
    hasReach = false;
  } else if (armaMischia) {
    let modArma = armaMischia.finesse ? Math.max(modFor, modDes) : modFor;
    const matchBonusMagico = String(nomeArmaMischia).match(/\+([123])/);
    const bonusMagico = matchBonusMagico ? parseInt(matchBonusMagico[1], 10) : 0;
    const modTot = modArma + bonusMagico;
    bonusMischia = armaMischia.bonusCustom !== undefined ? armaMischia.bonusCustom : modTot + bonusComp;
    dannoMischia = armaMischia.dannoCustom || (modTot === 0 ? armaMischia.danno : `${armaMischia.danno}${modTot > 0 ? '+' : ''}${modTot}`);
    tipoDannoMischia = armaMischia.tipo || 'Da arma';
    hasReach = Boolean(armaMischia.reach || armaMischia.portata || /portata|reach/i.test(armaMischia.note || '') || /alabarda|halberd|falcione|glaive|picca|pike|frusta|whip/i.test(nomeArmaMischia) || (armaMischia.proprieta && armaMischia.proprieta.some((p) => /portata|reach/i.test(p))));
  } else {
    // Monaco o colpo senz'armi base
    const isMonk = /monaco|monk/i.test(scheda?.classe || '');
    if (isMonk) {
      const modMonk = Math.max(modFor, modDes);
      bonusMischia = modMonk + bonusComp;
      const dadoMonk = liv >= 17 ? '1d10' : liv >= 11 ? '1d8' : liv >= 5 ? '1d6' : '1d4';
      dannoMischia = modMonk === 0 ? dadoMonk : `${dadoMonk}${modMonk > 0 ? '+' : ''}${modMonk}`;
    } else {
      bonusMischia = modFor + bonusComp;
      dannoMischia = modFor > 0 ? `1+${modFor}` : '1';
    }
  }

  // 1. Tattica Universale Base: Attacco di Opportunità
  const trans = trasformazioneAttiva(scheda);
  if (trans && trans.dati) {
    const azMischia = (trans.dati.azioni || []).map(parseAzioneBestia).find((a) => a.bonus != null || a.danno);
    const nomeAttacco = azMischia ? azMischia.nome : 'Colpo della bestia';
    const bonusBestia = azMischia?.bonus != null ? azMischia.bonus : (modFor + bonusComp);
    const dannoBestia = azMischia?.danno || '1d4';
    const tipoDannoBestia = azMischia?.tipoDanno || 'Bestia';
    addReazione({
      nome: 'Attacco di Opportunità',
      tipo: 'tattica',
      bonus: bonusBestia,
      danno: dannoBestia,
      tipoDanno: tipoDannoBestia,
      hasReach: false,
      innescoIt: 'Quando una creatura ostile che puoi vedere esce dalla tua portata in mischia.',
      innescoEn: 'When a hostile creature that you can see moves out of your melee reach.',
      effettoIt: `Compi un attacco di opportunità con ${nomeAttacco} (${trans.dati.nome}) contro la creatura che fugge.`,
      effettoEn: `Make an opportunity attack with ${nomeAttacco} (${trans.dati.nome}) against the fleeing creature.`,
      note: `Forma: ${trans.dati.nome} (${nomeAttacco})`,
      gittata: '1,5 m',
    });
  } else {
    addReazione({
      nome: 'Attacco di Opportunità',
      tipo: 'tattica',
      bonus: bonusMischia,
      danno: dannoMischia,
      tipoDanno: tipoDannoMischia,
      hasReach,
      innescoIt: 'Quando una creatura ostile che puoi vedere esce dalla tua portata in mischia.',
      innescoEn: 'When a hostile creature that you can see moves out of your melee reach.',
      effettoIt: `Compi un singolo attacco con arma da mischia (${nomeArmaMischia}${hasReach ? ' - Portata 3m' : ''}) contro la creatura che fugge.`,
      effettoEn: `Make one melee weapon attack (${nomeArmaMischia}${hasReach ? ' - Reach 10ft' : ''}) against the fleeing creature.`,
      note: `Arma: ${nomeArmaMischia}${hasReach ? ' (Portata 3m)' : ''}${usaRandelloIncantato ? ` · Shillelagh (${(carInc || 'SAG').slice(0, 3).toUpperCase()})` : ''}`,
      gittata: hasReach ? '3m' : '1,5 m',
    });
  }

  // 2. Incantesimi di Reazione noti o preparati (non utilizzabili in forma animale/bestiale)
  if (!trans) {
    for (const inc of listaInc) {
      const nomeInc = inc.nome || '';
      const sp = datiIncantesimo(nomeInc) || {};
      const tempo = (inc.tempo || sp.tempo || '').toLowerCase();
      const matchDb = REAZIONI_5E.find((x) => x.nome.toLowerCase() === nomeInc.toLowerCase() && x.tipo === 'incantesimo');
      // Coerenza con Azioni/Azioni Bonus (v4.141.5): in combattimento una
      // spell di livello 1+ compare solo se e' davvero lanciabile — per le
      // classi che preparano (Druido, Chierico, Mago...) deve essere
      // preparata o bonus/sempre preparata. Prima le Reazioni saltavano
      // questo filtro e mostravano anche spell solo in lista ma NON
      // preparate (caso segnalato da Samuele: Assorbire Elementi visibile
      // in Reazioni ma non tra i preparati in Magia).
      const livInc = Number(inc.livello ?? sp.livello ?? 0) || 0;
      const lanciabile = livInc === 0 || inc.preparato || inc.semprePreparato || inc.bonus || !classePreparaIncantesimi(scheda?.classe);

      if (lanciabile && (tempo.includes('reaz') || tempo.includes('react') || matchDb)) {
        const desc = (inc.note || '') + ' ' + (spiegaIncantesimo(nomeInc) || '') + ' ' + (sp.desc || '');
        const isTS = /ts\s|tiro salvezza|save/i.test(desc) || Boolean(inc.isTS);
        const danno = inc.danno || matchDb?.danno || sp.danno || '';
        const tipoDanno = inc.tipoDanno || matchDb?.tipoDanno || sp.tipoDanno || '';
        // Un "danno" in scheda non implica che QUESTA reazione tiri per colpire
        // (es. Assorbire Elementi ha un danno bonus che si applica al TUO prossimo
        // attacco, non è un tiro proprio): serve una frase esplicita di attacco.
        const faAttaccoProprio = /tiro per colpire|attacco con incantesimo|spell attack|attack roll|compi un attacco|effettua un attacco/i.test(desc);

        addReazione({
          id: inc.id ? `spell-${inc.id}` : undefined,
          idIncantesimo: inc.id,
          nome: nomeInc,
          tipo: 'incantesimo',
          isSpell: true,
          isTS,
          cd: isTS ? cdIncantesimi : undefined,
          bonus: isTS ? undefined : (faAttaccoProprio ? bonusAttaccoMagico : (matchDb?.bonus || undefined)),
          danno,
          tipoDanno,
          innescoIt: matchDb?.innescoIt || (sp.tempo ? sp.tempo : 'Quando si verifica la condizione di innesco dell\'incantesimo.'),
          innescoEn: matchDb?.innescoEn || (sp.tempo ? sp.tempo : 'When the spell trigger condition occurs.'),
          effettoIt: inc.note || matchDb?.note || sp.desc || '',
          effettoEn: matchDb?.noteEn || sp.desc || '',
          note: inc.note || matchDb?.note || (sp.scuola ? `${sp.scuola} • ${sp.gittata || ''}` : ''),
          gittata: sp.gittata || inc.gittata || '',
        });
      }
    }
  }

  // 3. Privilegi di Classe, Sottoclasse, Tratti, Stili e Talenti
  const testoPriv = `${scheda?.privilegi || ''}\n${scheda?.privilegiSottoclasse || ''}\n${scheda?.talenti || ''}\n${scheda?.tratti || ''}\n${scheda?.specie || ''}\n${scheda?.classe || ''}\n${scheda?.sottoclasse || ''}`.toLowerCase();
  const livClasse = (cls) => livelloDiClasse(scheda, cls);

  // Ladro: Schivata Prodigiosa (lvl 5)
  if (testoPriv.includes('schivata prodigiosa') || testoPriv.includes('uncanny dodge') || livClasse('Ladro') >= 5) {
    addReazione({
      nome: 'Schivata Prodigiosa',
      tipo: 'privilegio',
      innescoIt: 'Quando un attaccante che puoi vedere ti colpisce con un attacco.',
      innescoEn: 'When an attacker that you can see hits you with an attack.',
      effettoIt: 'Dimezza il danno dell\'attacco contro di te.',
      effettoEn: 'Halve the damage that you take from this attack.',
      note: 'Dimezza danni subiti da attacco visibile',
      gittata: 'Sé stesso',
    });
  }

  // Monaco: Deviare Proiettili (lvl 3)
  if (testoPriv.includes('deviare proiettili') || testoPriv.includes('deflect missiles') || livClasse('Monaco') >= 3) {
    const livMonaco = livClasse('Monaco') || liv;
    const riduzioneForm = `1d10+${modDes + livMonaco}`;
    addReazione({
      nome: 'Deviare Proiettili',
      tipo: 'privilegio',
      danno: riduzioneForm,
      tipoDanno: 'Riduci danno',
      innescoIt: 'Quando vieni colpito da un attacco con arma a distanza.',
      innescoEn: 'When you are hit by a ranged weapon attack.',
      effettoIt: `Riduci il danno di 1d10 + DES (${conSegno(modDes)}) + Liv. Monaco (${livMonaco}). Se riduci a 0, puoi afferrare e rilanciare (1 Ki).`,
      effettoEn: `Reduce damage by 1d10 + DEX (${conSegno(modDes)}) + Monk level (${livMonaco}). If reduced to 0, catch and throw (1 Ki).`,
      note: `Riduci 1d10+${modDes + livMonaco} (DES+Liv)`,
      gittata: 'Sé stesso',
    });
  }

  // Artefice: Flash di Genio (lvl 7)
  if (testoPriv.includes('flash di genio') || testoPriv.includes('flash of genius') || livClasse('Artefice') >= 7) {
    addReazione({
      nome: 'Flash di Genio',
      tipo: 'privilegio',
      bonus: conSegno(modInt),
      innescoIt: 'Quando tu o un\'altra creatura entro 9 m che puoi vedere effettua una prova di caratteristica o un tiro salvezza.',
      innescoEn: 'When you or another creature you can see within 30 ft makes an ability check or saving throw.',
      effettoIt: `Aggiungi il tuo modificatore di Intelligenza (${conSegno(modInt)}) al risultato del tiro.`,
      effettoEn: `Add your Intelligence modifier (${conSegno(modInt)}) to the roll result.`,
      note: `+${modInt} INT a prova o TS entro 9m`,
      gittata: '9m',
    });
  }

  // Bardo (Collegio del Sapere): Parole Taglienti (lvl 3)
  if (testoPriv.includes('parole taglienti') || testoPriv.includes('cutting words') || (/sapere|lore/i.test(scheda?.sottoclasse || '') && livClasse('Bardo') >= 3)) {
    const dadoBardo = liv >= 15 ? '1d12' : liv >= 10 ? '1d10' : liv >= 5 ? '1d8' : '1d6';
    addReazione({
      nome: 'Parole Taglienti',
      tipo: 'privilegio',
      danno: dadoBardo,
      tipoDanno: 'Sottrai dal tiro',
      innescoIt: 'Quando una creatura entro 18 m che puoi vedere effettua un tiro per colpire, prova di caratteristica o tiro per i danni.',
      innescoEn: 'When a creature that you can see within 60 ft makes an attack roll, ability check, or damage roll.',
      effettoIt: `Spendi 1 dado di Ispirazione Bardica (${dadoBardo}) e sottrai il risultato dal tiro del bersaglio.`,
      effettoEn: `Spend 1 Bardic Inspiration die (${dadoBardo}) and subtract the result from the target roll.`,
      note: `-${dadoBardo} dal tiro del nemico entro 18m`,
      gittata: '18m',
    });
  }

  // Stile di combattimento: Intercettare
  if (testoPriv.includes('intercettare') || testoPriv.includes('interception')) {
    addReazione({
      nome: 'Intercettare',
      tipo: 'stile',
      danno: `1d10+${bonusComp}`,
      tipoDanno: 'Riduci danno',
      innescoIt: 'Quando una creatura entro 1,5 m da te che puoi vedere viene colpita da un attacco.',
      innescoEn: 'When a creature you can see within 5 ft is hit by an attack.',
      effettoIt: `Riduci il danno dell'attacco di 1d10 + Bonus Competenza (+${bonusComp}) mentre impugni uno scudo o un'arma.`,
      effettoEn: `Reduce the attack damage by 1d10 + Proficiency Bonus (+${bonusComp}) with shield or weapon.`,
      note: `Riduci 1d10+${bonusComp} danni a creatura entro 1,5m`,
      gittata: '1,5 m',
    });
  }

  // Stile di combattimento: Protezione
  if (testoPriv.includes('protezione') || testoPriv.includes('protection')) {
    addReazione({
      nome: 'Protezione',
      tipo: 'stile',
      innescoIt: 'Quando un nemico che puoi vedere attacca un bersaglio diverso da te entro 1,5 m da te.',
      innescoEn: 'When a creature you can see attacks a target other than you within 5 ft of you.',
      effettoIt: 'Imponi svantaggio al tiro per colpire dell\'attaccante (mentre impugni uno scudo).',
      effettoEn: 'Impose disadvantage on the attack roll (with shield).',
      note: 'Svantaggio all\'attacco nemico contro alleato (con scudo)',
      gittata: '1,5 m',
    });
  }

  // Talento: Sentinella
  if (testoPriv.includes('sentinella') || testoPriv.includes('sentinel')) {
    addReazione({
      nome: 'Sentinella',
      tipo: 'talento',
      bonus: bonusMischia,
      danno: dannoMischia,
      tipoDanno: tipoDannoMischia,
      innescoIt: 'Quando una creatura entro 1,5 m attacca un bersaglio diverso da te, o esce dalla portata anche se Disimpegna.',
      innescoEn: 'When a creature within 5 ft attacks a target other than you, or moves out of reach even if Disengaging.',
      effettoIt: `Compi un attacco con arma da mischia (${nomeArmaMischia}). Se colpisci, la velocità del bersaglio diventa 0.`,
      effettoEn: `Make a melee weapon attack (${nomeArmaMischia}). On hit, target's speed becomes 0.`,
      note: 'Attacco di reazione; velocità 0 se colpisci',
      gittata: hasReach ? '3m' : '1,5 m',
    });
  }

  // Talento: Duellante Difensivo
  if (testoPriv.includes('duellante difensivo') || testoPriv.includes('defensive duelist')) {
    addReazione({
      nome: 'Duellante Difensivo',
      tipo: 'talento',
      bonus: `+${bonusComp} CA`,
      innescoIt: 'Quando impugni un\'arma accurata con cui sei competente e una creatura ti colpisce in mischia.',
      innescoEn: 'When you are wielding a finesse weapon and a creature hits you with a melee attack.',
      effettoIt: `Aggiungi il tuo Bonus di Competenza (+${bonusComp}) alla tua CA contro quell'attacco.`,
      effettoEn: `Add your Proficiency Bonus (+${bonusComp}) to your AC against that attack.`,
      note: `+${bonusComp} CA contro attacco in mischia`,
      gittata: 'Sé stesso',
    });
  }

  // Talento: Maestro d'Armi con Asta
  if (testoPriv.includes('maestro d\'armi con asta') || testoPriv.includes('polearm master')) {
    addReazione({
      nome: 'Asta: Intercettazione in Entrata',
      tipo: 'talento',
      bonus: bonusMischia,
      danno: dannoMischia,
      tipoDanno: tipoDannoMischia,
      innescoIt: 'Quando una creatura ostile entra nella tua portata mentre impugni un\'arma ad asta.',
      innescoEn: 'When a hostile creature enters your reach while wielding a polearm.',
      effettoIt: `Provochi un attacco di opportunità con ${nomeArmaMischia} quando il nemico ENTRA nella tua portata.`,
      effettoEn: `Provoke an opportunity attack with ${nomeArmaMischia} when the enemy ENTERS your reach.`,
      note: 'Attacco di opportunità all\'entrata nella portata',
      gittata: '3m',
    });
  }

  // Talento: Incantatore da Guerra
  if (testoPriv.includes('incantatore da guerra') || testoPriv.includes('war caster')) {
    addReazione({
      nome: 'Incantatore da Guerra',
      tipo: 'talento',
      innescoIt: 'Quando una creatura ostile provoca un attacco di opportunità da te.',
      innescoEn: 'When a hostile creature provokes an opportunity attack from you.',
      effettoIt: 'Puoi lanciare un incantesimo con tempo di lancio di 1 azione (che bersaglia solo quella creatura) invece di un attacco con arma.',
      effettoEn: 'Cast a spell with a casting time of 1 action (targeting only that creature) instead of an opportunity attack.',
      note: 'Lancia un incantesimo da 1 azione come Attacco d\'Opportunità',
      gittata: hasReach ? '3m' : '1,5 m',
    });
  }

  // Guerriero (Battle Master): Parata
  if (testoPriv.includes('parata') || testoPriv.includes('parry')) {
    addReazione({
      nome: 'Parata',
      tipo: 'manovra',
      danno: `1d8+${modDes}`,
      tipoDanno: 'Riduci danno',
      innescoIt: 'Quando un nemico ti danneggia con un attacco in mischia.',
      innescoEn: 'When a creature damages you with a melee attack.',
      effettoIt: `Spendi 1 dado di superiorità: riduci il danno di 1d8 + DES (${conSegno(modDes)}).`,
      effettoEn: `Spend 1 superiority die: reduce damage by 1d8 + DEX (${conSegno(modDes)}).`,
      note: `Riduci 1d8+${modDes} danni in mischia`,
      gittata: 'Sé stesso',
    });
  }

  // Guerriero (Battle Master): Risposta
  if (testoPriv.includes('risposta') || testoPriv.includes('riposte')) {
    addReazione({
      nome: 'Risposta',
      tipo: 'manovra',
      bonus: bonusMischia,
      danno: `${dannoMischia}+1d8`,
      tipoDanno: tipoDannoMischia,
      innescoIt: 'Quando una creatura ti manca con un attacco in mischia.',
      innescoEn: 'When a creature misses you with a melee attack.',
      effettoIt: `Spendi 1 dado di superiorità e compi un attacco in mischia con ${nomeArmaMischia}, sommando 1d8 ai danni se colpisci.`,
      effettoEn: `Spend 1 superiority die and make a melee attack with ${nomeArmaMischia}, adding 1d8 to damage on hit.`,
      note: 'Attacco in mischia + 1d8 se il nemico manca',
      gittata: hasReach ? '3m' : '1,5 m',
    });
  }

  // Chierico (Dominio della Luce): Bagliore Protettivo (lvl 1)
  if (testoPriv.includes('bagliore protettivo') || testoPriv.includes('warding flare') || /luce|light/i.test(scheda?.sottoclasse || '')) {
    addReazione({
      nome: 'Bagliore Protettivo',
      tipo: 'privilegio',
      innescoIt: 'Quando una creatura entro 9 m che puoi vedere ti attacca.',
      innescoEn: 'When a creature within 30 ft that you can see attacks you.',
      effettoIt: 'Imponi svantaggio al tiro per colpire dell\'attaccante prima che colpisca o manchi.',
      effettoEn: 'Impose disadvantage on the attack roll before it hits or misses.',
      note: 'Svantaggio all\'attaccante entro 9m',
      gittata: '9m',
    });
  }

  // Chierico (Dominio della Tempesta): Ira dell'Uragano (lvl 1)
  if (testoPriv.includes('ira dell\'uragano') || testoPriv.includes('wrath of the storm') || /tempesta|tempest/i.test(scheda?.sottoclasse || '')) {
    addReazione({
      nome: 'Ira dell\'Uragano',
      tipo: 'privilegio',
      isTS: true,
      cd: cdIncantesimi,
      danno: '2d8',
      tipoDanno: 'Fulmine o Tuono',
      innescoIt: 'Quando una creatura entro 1,5 m ti colpisce con un attacco.',
      innescoEn: 'When a creature within 5 ft hits you with an attack.',
      effettoIt: `La creatura subisce 2d8 danni da fulmine o tuono (TS Destrezza CD ${cdIncantesimi} per dimezzare).`,
      effettoEn: `Target takes 2d8 lightning or thunder damage (Dex save DC ${cdIncantesimi} for half).`,
      note: `2d8 danni (TS Des CD ${cdIncantesimi})`,
      gittata: '1,5 m',
    });
  }

  // Chierico (Dominio della Tomba): Sentinella della Soglia (lvl 6)
  if (testoPriv.includes('sentinella della soglia') || testoPriv.includes('sentinel at death') || (/tomba|grave/i.test(scheda?.sottoclasse || '') && livClasse('Chierico') >= 6)) {
    addReazione({
      nome: 'Sentinella della Soglia',
      tipo: 'privilegio',
      innescoIt: 'Quando tu o una creatura entro 9 m subite un colpo critico.',
      innescoEn: 'When you or a creature within 30 ft suffers a critical hit.',
      effettoIt: 'Annulli gli effetti del colpo critico trasformandolo in un colpo normale.',
      effettoEn: 'Cancel the critical hit, turning it into a normal hit.',
      note: 'Annulla critico nemico entro 9m',
      gittata: '9m',
    });
  }

  // Chierico (Dominio della Natura): Smorzare Elementi (lvl 6)
  if (testoPriv.includes('smorzare elementi') || testoPriv.includes('dampen elements') || (/natura|nature/i.test(scheda?.sottoclasse || '') && livClasse('Chierico') >= 6)) {
    addReazione({
      nome: 'Smorzare Elementi',
      tipo: 'privilegio',
      innescoIt: 'Quando tu o un alleato entro 9 m subite danni da acido, freddo, fuoco, fulmine o tuono.',
      innescoEn: 'When you or an ally within 30 ft takes acid, cold, fire, lightning, or thunder damage.',
      effettoIt: 'Concedi resistenza a quel tipo di danno per quell\'attacco.',
      effettoEn: 'Grant resistance to that damage type for that attack.',
      note: 'Resistenza a elemento a te o alleato entro 9m',
      gittata: '9m',
    });
  }

  // Barbaro (Berserker): Ritorsione (lvl 14)
  if (testoPriv.includes('ritorsione') || testoPriv.includes('retaliation') || (/berserker/i.test(scheda?.sottoclasse || '') && livClasse('Barbaro') >= 14)) {
    addReazione({
      nome: 'Ritorsione',
      tipo: 'privilegio',
      bonus: bonusMischia,
      danno: dannoMischia,
      tipoDanno: tipoDannoMischia,
      innescoIt: 'Quando subisci danno da una creatura entro 1,5 m da te.',
      innescoEn: 'When you take damage from a creature within 5 ft.',
      effettoIt: `Compi un attacco con arma da mischia (${nomeArmaMischia}) contro l'attaccante.`,
      effettoEn: `Make a melee weapon attack (${nomeArmaMischia}) against the attacker.`,
      note: `Contrattacca chi ti colpisce con ${nomeArmaMischia}`,
      gittata: hasReach ? '3m' : '1,5 m',
    });
  }

  // Barbaro (Guardiano Ancestrale): Spiriti Protettori (lvl 6)
  if (testoPriv.includes('spiriti protettori') || testoPriv.includes('spirit shield') || (/ancestral/i.test(testoPriv) && livClasse('Barbaro') >= 6)) {
    const livBarbaro = livClasse('Barbaro') || liv;
    const dadiSpiriti = livBarbaro >= 14 ? '4d6' : livBarbaro >= 10 ? '3d6' : '2d6';
    addReazione({
      nome: 'Spiriti Protettori',
      tipo: 'privilegio',
      danno: dadiSpiriti,
      tipoDanno: 'Riduci danno',
      innescoIt: 'Quando un alleato entro 9 m subisce danni mentre sei in ira.',
      innescoEn: 'When an ally within 30 ft takes damage while you are raging.',
      effettoIt: `Riduci il danno subito dall'alleato di ${dadiSpiriti}.`,
      effettoEn: `Reduce the damage taken by the ally by ${dadiSpiriti}.`,
      note: `Riduci ${dadiSpiriti} danni subiti da alleato in ira`,
      gittata: '9m',
    });
  }

  // Stregone (Magia Selvaggia): Piegare la Fortuna (lvl 6)
  if (testoPriv.includes('piegare la fortuna') || testoPriv.includes('bend luck') || (/selvaggia|wild/i.test(scheda?.sottoclasse || '') && livClasse('Stregone') >= 6)) {
    addReazione({
      nome: 'Piegare la Fortuna',
      tipo: 'privilegio',
      danno: '1d4',
      tipoDanno: '+/- al tiro',
      innescoIt: 'Quando un\'altra creatura effettua un tiro per colpire, prova o TS.',
      innescoEn: 'When another creature makes an attack roll, ability check, or save.',
      effettoIt: 'Spendi 2 punti stregoneria: tira 1d4 e aggiungi o sottrai il risultato dal tiro del bersaglio.',
      effettoEn: 'Spend 2 sorcery points: roll 1d4 and add or subtract it from the target roll.',
      note: '±1d4 a tiro altrui (2 Punti Stregoneria)',
      gittata: '9m',
    });
  }

  // Mago (Magia della Guerra): Deflessione Arcana (lvl 2)
  if (testoPriv.includes('deflessione arcana') || testoPriv.includes('arcane deflection') || (/war magic|guerra/i.test(scheda?.sottoclasse || '') && livClasse('Mago') >= 2)) {
    addReazione({
      nome: 'Deflessione Arcana',
      tipo: 'privilegio',
      bonus: '+2 CA / +4 TS',
      innescoIt: 'Quando vieni colpito da un attacco o fallisci un tiro salvezza.',
      innescoEn: 'When you are hit by an attack or fail a saving throw.',
      effettoIt: '+2 CA contro quell\'attacco oppure +4 al tiro salvezza fallito.',
      effettoEn: '+2 AC against that attack or +4 to the failed saving throw.',
      note: '+2 CA contro attacco o +4 a TS',
      gittata: 'Sé stesso',
    });
  }

  // Warlock (Arcifata): Fuga Nebbiosa (lvl 6)
  if (testoPriv.includes('fuga nebbiosa') || testoPriv.includes('misty escape') || (/fey|fata/i.test(scheda?.sottoclasse || '') && livClasse('Warlock') >= 6)) {
    addReazione({
      nome: 'Fuga Nebbiosa',
      tipo: 'privilegio',
      innescoIt: 'Quando subisci danni da un attacco.',
      innescoEn: 'When you take damage from an attack.',
      effettoIt: 'Diventi invisibile e ti teletrasporti fino a 18 m in uno spazio visibile non occupato.',
      effettoEn: 'Turn invisible and teleport up to 60 ft to an unoccupied space.',
      note: 'Invisibilità e teletrasporto 18m al danno',
      gittata: '18m',
    });
  }

  // Specie Goliath: Resistenza della Pietra
  if (testoPriv.includes('resistenza della pietra') || testoPriv.includes('stone\'s endurance') || /goliath/i.test(scheda?.specie || '')) {
    addReazione({
      nome: 'Resistenza della Pietra',
      tipo: 'specie',
      danno: `1d12+${modCon}`,
      tipoDanno: 'Riduci danno',
      innescoIt: 'Quando subisci danno.',
      innescoEn: 'When you take damage.',
      effettoIt: `Riduci il danno subito di 1d12 + Costituzione (${conSegno(modCon)}).`,
      effettoEn: `Reduce the damage taken by 1d12 + Constitution (${conSegno(modCon)}).`,
      note: `Riduci 1d12+${modCon} danni (1/Riposo Breve)`,
      gittata: 'Sé stesso',
    });
  }

  // Druido (Pastore): Totem Spirituale (Falco)
  if (testoPriv.includes('totem spirituale') || /pastore|shepherd/i.test(scheda?.sottoclasse || '')) {
    addReazione({
      nome: 'Totem Spirituale (Falco)',
      tipo: 'privilegio',
      innescoIt: 'Quando una creatura compie un tiro per colpire contro un bersaglio nell\'aura del Falco.',
      innescoEn: 'When a creature makes an attack roll against a target in the Hawk spirit aura.',
      effettoIt: 'Concedi Vantaggio a quel tiro per colpire.',
      effettoEn: 'Grant Advantage on that attack roll.',
      note: 'Vantaggio al tiro per colpire nell\'aura',
      gittata: '9m',
    });
  }

  // 4. Qualsiasi reazione aggiunta manualmente in scheda.attacchi
  for (const a of attacchi) {
    if ((a.categoria || '').toLowerCase() === 'reazione' && a.nome) {
      addReazione({
        id: a.id,
        nome: a.nome,
        tipo: a.isSpell ? 'incantesimo' : 'attacco',
        isSpell: !!a.isSpell,
        bonus: a.bonus,
        danno: a.danno || '',
        tipoDanno: a.tipoDanno || '',
        gittata: a.gittata || '',
        innescoIt: a.note || 'Reazione di combattimento preparata.',
        innescoEn: a.note || 'Prepared combat reaction.',
        effettoIt: a.note || (a.danno ? `${a.danno} ${a.tipoDanno || ''}` : ''),
        effettoEn: a.note || (a.danno ? `${a.danno} ${a.tipoDanno || ''}` : ''),
        note: a.note || '',
      });
    }
  }

  // Soglia Debito 150: Non questa volta (Araldi del Segreto)
  const soglie = soglieDebitoAttive(scheda);
  if (soglie.nonQuestaVolta) {
    addReazione({
      nome: 'Non questa volta',
      tipo: 'araldi',
      innescoIt: 'Quando scendi a 0 PF.',
      innescoEn: 'When you drop to 0 HP.',
      effettoIt: '1 volta nella vita resti a 1 PF invece di cadere a 0 PF; puoi riutilizzare il privilegio solo chiedendolo a Tim.',
      effettoEn: 'Once in your life you stay at 1 HP instead of dropping to 0 HP; you can reuse this feature only by asking Tim.',
      note: 'Privilegio Araldi del Segreto (Debito 150)',
      gittata: 'Personale',
    });
  }

  return reazioni;
}

/**
 * Calcola l'economia del turno in combattimento (5e):
 * - Azione, Azione Bonus, Reazione, Interazione con Oggetti
 * - Movimento base, moltiplicatore scatto (Dash), movimento consumato e rimanente
 * - Tattiche difensive/offensive attive (Schivata, Disimpegno, Scatto, ecc.)
 */
export function calcolaTurnoCombattimento(scheda, turnoAzioni = {}) {
  // Senza Forma Selvatica: stessa velocità TOTALE mostrata nel riquadro
  // Velocità (base + Poteri, Sfinimento applicato), non solo la base scritta.
  const velBase = scheda?.formaBestiale?.attiva
    ? Math.max(0, Number(scheda.formaBestiale.velocita?.terra ?? 9))
    : calcolaMovimentoESalti(scheda || {}).velBase;
  const haScatto = turnoAzioni.tatticaAttiva === 'scatto' || turnoAzioni.scattoAttivo;
  const moltiplicatore = haScatto ? 2 : 1;
  const movimentoMax = Number((velBase * moltiplicatore).toFixed(1));
  const movimentoUsato = Math.max(0, Number(turnoAzioni.movimentoUsato) || 0);
  const movimentoRimanente = Number(Math.max(0, movimentoMax - movimentoUsato).toFixed(1));

  const azioneUsata = Boolean(turnoAzioni.azione);
  const bonusUsato = Boolean(turnoAzioni.bonus);
  const reazioneUsata = Boolean(scheda?.reazioneUsata || turnoAzioni.reazione);
  const interazioneUsata = Boolean(turnoAzioni.interazione);

  // Privilegi di scatto o disimpegno con azione bonus (Ladro Azione Scaltra, Monaco Passo del Vento)
  const testoPriv = `${scheda?.privilegi || ''}\n${scheda?.privilegiSottoclasse || ''}`.toLowerCase();
  const haAzioneScaltra = testoPriv.includes('azione scaltra') || testoPriv.includes('cunning action') || testoPriv.includes('passo del vento') || testoPriv.includes('step of the wind');

  return {
    velBase,
    movimentoMax,
    movimentoUsato,
    movimentoRimanente,
    haScatto,
    azioneUsata,
    bonusUsato,
    reazioneUsata,
    interazioneUsata,
    tatticaAttiva: turnoAzioni.tatticaAttiva || null,
    haAzioneScaltra,
  };
}

/**
 * Restituisce i dettagli completi di un'abilità 5e (descrizione, CD di riferimento,
 * e sinergie con gli strumenti che il PG possiede o in cui è addestrato).
 */
export function dettagliAbilita(chiave, scheda = {}) {
  const guida = GUIDA_ABILITA_5E[chiave] || null;
  if (!guida) return null;

  // Strumenti in cui il PG è competente o che possiede nell'inventario
  const strumentiTesto = `${scheda?.addestramento?.strumenti || ''}\n${(scheda?.inventario || []).map((x) => x.nome).join('\n')}`.toLowerCase();

  const sinergie = (guida.sinergieStrumenti || []).map((s) => {
    const nomeNorm = s.strumento.toLowerCase().replace(/^(attrezzi da|strumenti da|kit da|borsa da|veicoli \(|strumento )\s*/i, '');
    const posseduto = strumentiTesto.includes(s.strumento.toLowerCase()) || (nomeNorm.length >= 3 && strumentiTesto.includes(nomeNorm));
    return {
      ...s,
      posseduto,
    };
  });

  return {
    ...guida,
    chiave,
    sinergie,
  };
}

/**
 * Calcola la CD e i parametri del Tiro Salvezza sulla Concentrazione 5e a seguito di danno o evento.
 * CD = Math.max(10, Math.floor(danno / 2))
 * Rileva talenti come Incantatore da Guerra (War Caster) e Invocazioni come Mente Occulta (Eldritch Mind).
 */
export function calcolaTsConcentrazione(scheda = {}, danno = 0) {
  const cd = Math.max(10, Math.floor(Math.max(0, Number(danno) || 0) / 2));
  const modCos = modificatore(Number(scheda?.caratteristiche?.costituzione) || 10);
  const tsCosComp = Boolean(scheda?.ts?.costituzione);
  const bonusComp = Number(scheda?.bonusCompetenza) || 2;
  const bonus = modCos + (tsCosComp ? bonusComp : 0);

  const testoTalenti = `${scheda?.talenti || ''}\n${scheda?.privilegi || ''}\n${scheda?.privilegiSottoclasse || ''}\n${scheda?.tratti || ''}`.toLowerCase();
  const haIncantatoreDaGuerra = testoTalenti.includes('incantatore da guerra') ||
    testoTalenti.includes('war caster') ||
    testoTalenti.includes('mente occulta') ||
    testoTalenti.includes('eldritch mind');

  return {
    cd,
    bonus,
    haIncantatoreDaGuerra,
    spiegazioneCd: danno > 0
      ? `CD ${cd} (max tra 10 e metà del danno subito: ⌊${danno}/2⌋ = ${Math.floor(danno / 2)})`
      : 'CD 10 (difficoltà standard per pericoli ambientali)',
  };
}

/**
 * Calcola il livello effettivo in una specifica classe (gestisce singolo e multiclasse).
 */
export function livelloDiClasse(scheda = {}, nomeClasse = '') {
  const target = chiaveClasse(nomeClasse);
  let liv = 0;
  if (chiaveClasse(scheda?.classe) === target) {
    liv += Number(scheda?.livello) || 1;
  }
  if (Array.isArray(scheda?.classi)) {
    for (const c of scheda.classi) {
      if (chiaveClasse(c?.classe || c?.nome) === target) {
        liv = Math.max(liv, Number(c?.livello) || 0);
      }
    }
  }
  return liv;
}

/**
 * Calcola i dadi e le proprietà dell'Attacco Furtivo del Ladro (Sneak Attack).
 * Formula: ceil(livelloLadro / 2) d6
 */
export function calcolaAttaccoFurtivo(scheda = {}) {
  const livLadro = livelloDiClasse(scheda, 'ladro');
  if (livLadro <= 0) return null;
  const dadi = Math.ceil(livLadro / 2);
  return {
    livelloLadro: livLadro,
    dadi,
    formula: `${dadi}d6`,
    descIt: `Attacco Furtivo (+${dadi}d6 danni)`,
    descEn: `Sneak Attack (+${dadi}d6 damage)`,
  };
}

/**
 * Calcola il bonus danni e le resistenze dell'Ira Barbarica (Rage).
 * Danni: +2 (1-8), +3 (9-15), +4 (16-20).
 */
export function calcolaIraBarbarica(scheda = {}) {
  const livBarbaro = livelloDiClasse(scheda, 'barbaro');
  if (livBarbaro <= 0) return null;
  const bonusDanni = livBarbaro >= 16 ? 4 : livBarbaro >= 9 ? 3 : 2;
  const utilizziMax = livBarbaro >= 20 ? 999 : livBarbaro >= 17 ? 6 : livBarbaro >= 12 ? 5 : livBarbaro >= 6 ? 4 : livBarbaro >= 3 ? 3 : 2;
  return {
    livelloBarbaro: livBarbaro,
    bonusDanni,
    utilizziMax,
    resistenze: ['contundente', 'perforante', 'tagliente'],
    descIt: `Ira (+${bonusDanni} danni FOR, resistenza C/P/T)`,
    descEn: `Rage (+${bonusDanni} STR damage, resistance B/P/S)`,
  };
}

/**
 * Calcola i dadi e le proprietà della Punizione Divina del Paladino (Divine Smite).
 * Base: 2d8 (1° slot), +1d8 per ogni livello slot superiore (max 5d8), +1d8 vs non morti/immondi (max 6d8).
 */
export function calcolaPunizioneDivina(scheda = {}, livelloSlot = 1, isNonMortoOImmondo = false) {
  const livPaladino = livelloDiClasse(scheda, 'paladino');
  if (livPaladino < 2) return null;
  const slot = Math.max(1, Math.min(5, Number(livelloSlot) || 1));
  const dadiBase = Math.min(5, 1 + slot);
  const dadiTotali = isNonMortoOImmondo ? Math.min(6, dadiBase + 1) : dadiBase;
  return {
    livelloPaladino: livPaladino,
    livelloSlot: slot,
    isNonMortoOImmondo,
    dadi: dadiTotali,
    formula: `${dadiTotali}d8`,
    tipoDanno: 'radioso',
    descIt: `Punizione Divina (+${dadiTotali}d8 radiosi)`,
    descEn: `Divine Smite (+${dadiTotali}d8 radiant)`,
  };
}

/**
 * Calcola il dado e gli utilizzi dell'Ispirazione Bardica (Bardic Inspiration).
 * d6 (1-4), d8 (5-9), d10 (10-14), d12 (15-20).
 */
export function calcolaIspirazioneBardica(scheda = {}) {
  const livBardo = livelloDiClasse(scheda, 'bardo');
  if (livBardo <= 0) return null;
  const facce = livBardo >= 15 ? 12 : livBardo >= 10 ? 10 : livBardo >= 5 ? 8 : 6;
  const modCar = modificatore(Number(scheda?.caratteristiche?.carisma) || 10);
  const utilizziMax = Math.max(1, modCar);
  return {
    livelloBardo: livBardo,
    dado: `d${facce}`,
    facce,
    utilizziMax,
    descIt: `Ispirazione Bardica (d${facce})`,
    descEn: `Bardic Inspiration (d${facce})`,
  };
}

/** Risorse di classe generate automaticamente da classe e livello (valori 5e
 *  indicativi). Restituisce voci { id, nome, attuali, max, reset }. */
export function risorseAutoClasse(classe, livello, caratteristiche, versione = '2024') {
  const L = Math.max(1, Number(livello) || 1);
  const v24 = String(versione) !== '2014';
  const modCar = (v) => Math.floor(((Number(v) || 10) - 10) / 2);
  const k = chiaveClasse(classe) || 'cls';
  const mk = (nome, max, reset) => ({
    id: `auto-${k}-${nome.toLowerCase().replace(/\s+/g, '-')}`,
    nome,
    attuali: Math.max(0, max),
    max: Math.max(0, max),
    reset,
  });
  switch (k) {
    case 'barbaro':
      // Stessa progressione nelle due edizioni. Nella 5.5 il riposo breve restituisce UN uso
      // (il lungo tutti), nella 5.0 si recupera tutto solo con il riposo lungo.
      return [mk('Ira', L >= 17 ? 6 : L >= 12 ? 5 : L >= 6 ? 4 : L >= 3 ? 3 : 2, v24 ? 'breve-uno' : 'lungo')];
    case 'bardo':
      return [mk('Ispirazione Bardica', Math.max(1, modCar(caratteristiche?.carisma)), L >= 5 ? 'breve' : 'lungo')];
    case 'monaco':
      // 5.0: Punti Ki. 5.5: Punti Focus (stesso numero, nome diverso).
      // 5.5: Metabolismo Prodigioso (2°): una volta per riposo lungo, tirando l'iniziativa.
      return L >= 2 ? [mk(v24 ? 'Punti Focus' : 'Punti Ki', L, 'breve'), ...(v24 ? [mk('Metabolismo Prodigioso', 1, 'lungo')] : [])] : [];
    case 'stregone':
      return [
        ...(v24 ? [mk('Stregoneria Innata', 2, 'lungo')] : []),
        ...(L >= 2 ? [mk('Punti Stregoneria', L, 'lungo')] : []),
        // 5.5: Ripristino Stregonesco (5°), una volta per riposo lungo durante un riposo breve.
        ...(v24 && L >= 5 ? [mk('Ripristino Stregonesco', 1, 'lungo')] : []),
      ];
    case 'mago':
      // Recupero Arcano: un uso per riposo lungo, si spende durante un riposo breve.
      return [mk('Recupero Arcano', 1, 'lungo')];
    case 'guerriero':
      // Recuperare Energie: 1 uso nella 5.0, 2/3/4 nella 5.5.
      return [
        // 5.0: un uso, tutto con riposo breve o lungo. 5.5: il breve ne restituisce uno, il lungo tutti.
        mk('Recuperare Energie', v24 ? (L >= 10 ? 4 : L >= 4 ? 3 : 2) : 1, v24 ? 'breve-uno' : 'breve'),
        ...(L >= 2 ? [mk('Azione Impetuosa', L >= 17 ? 2 : 1, 'breve')] : []),
        ...(L >= 9 ? [mk('Indomito', L >= 17 ? 3 : L >= 13 ? 2 : 1, 'lungo')] : []),
      ];
    case 'druido':
      // Forma Selvatica: 2 usi nella 5.0, 2/3/4 nella 5.5.
      // Riposo breve: nella 5.0 restituisce tutti gli usi, nella 5.5 solo uno (il lungo tutti).
      return L >= 2 ? [mk('Forma Selvatica', v24 ? (L >= 17 ? 4 : L >= 6 ? 3 : 2) : 2, v24 ? 'breve-uno' : 'breve')] : [];
    case 'chierico':
      // Incanalare Divinità: 1/2/3 nella 5.0 (liv. 2/6/18, riposo breve o lungo),
      // 2/3/4 nella 5.5 (liv. 2/6/18; il riposo breve ne restituisce uno, il lungo tutti).
      return L >= 2
        ? [
          mk('Incanalare Divinità', v24 ? (L >= 18 ? 4 : L >= 6 ? 3 : 2) : (L >= 18 ? 3 : L >= 6 ? 2 : 1), v24 ? 'breve-uno' : 'breve'),
          // 5.5: Intervento Divino (10°), una volta per riposo lungo.
          ...(v24 && L >= 10 ? [mk('Intervento Divino', 1, 'lungo')] : []),
        ]
        : [];
    case 'paladino':
      // Incanalare Divinità: 5.0 = 1 uso, torna con riposo breve o lungo; 5.5 = 2 usi (3 dall'11°),
      // il riposo breve ne restituisce uno e il lungo tutti.
      return [
        // 5.0: Senso Divino, 1 + modificatore di Carisma usi per riposo lungo (nella 5.5 è un'opzione di Incanalare Divinità).
        ...(!v24 ? [mk('Senso Divino', Math.max(1, 1 + modCar(caratteristiche?.carisma)), 'lungo')] : []),
        mk('Imposizione delle Mani', L * 5, 'lungo'),
        ...(L >= 3 ? [mk('Incanalare Divinità', v24 ? (L >= 11 ? 3 : 2) : 1, v24 ? 'breve-uno' : 'breve')] : []),
      ];
    case 'ranger':
      // 2024: Marchio del Cacciatore (Hunter's Mark) senza slot.
      // 2014: Consapevolezza Primordiale (Sensi Primordiali) NON ha usi propri: costa uno slot
      // incantesimo, quindi nessun contatore automatico (quelli già salvati non vengono toccati).
      return v24
        ? [
          mk('Marchio del Cacciatore', L >= 17 ? 6 : L >= 13 ? 5 : L >= 9 ? 4 : L >= 5 ? 3 : 2, 'lungo'),
          // 5.5: Instancabile (10°) e Velo della Natura (14°): usi pari al modificatore di Saggezza (min. 1) per riposo lungo.
          ...(L >= 10 ? [mk('Instancabile', Math.max(1, modCar(caratteristiche?.saggezza)), 'lungo')] : []),
          ...(L >= 14 ? [mk('Velo della Natura', Math.max(1, modCar(caratteristiche?.saggezza)), 'lungo')] : []),
        ]
        : [];
    case 'ladro':
      return L >= 20 ? [mk('Colpo di Fortuna', 1, 'breve')] : [];
    case 'warlock':
      // 5.5: Astuzia Magica (2°), una volta per riposo lungo (al 20° recupera tutti gli slot).
      // 5.0: Contatto Mistico (20°), una volta per riposo lungo.
      return v24 ? (L >= 2 ? [mk('Astuzia Magica', 1, 'lungo')] : []) : (L >= 20 ? [mk('Contatto Mistico', 1, 'lungo')] : []);
    default:
      return [];
  }
}

/**
 * Completa e aggiorna le risorse automatiche per la classe principale e per
 * tutte le classi multiclasse, senza toccare quelle aggiunte a mano.
 * Unifica e deduplica sempre Forma Bestiale e Forma Selvatica conservando gli utilizzi spesi.
 */
export function sincronizzaRisorseClasse(scheda, versione = '2024') {
  if (!scheda) return [];
  const correnti = Array.isArray(scheda.risorse) ? scheda.risorse : [];
  const classiDaElaborare = [
    { classe: scheda.classe, livello: scheda.livello },
    ...(Array.isArray(scheda.multiclasse) ? scheda.multiclasse : [])
  ].filter((c) => c && c.classe);

  const automatiche = [];
  for (const { classe, livello } of classiDaElaborare) {
    automatiche.push(...risorseAutoClasse(classe, livello, scheda.caratteristiche, versione));
  }
  if (!automatiche.length) return correnti;

  let cambiate = false;
  let risultato = [...correnti];

  for (const auto of automatiche) {
    const matchAlias = (r) => {
      if (!r) return false;
      if (r.id === auto.id) return true;
      if (typeof r.id === 'string' && r.id.startsWith('auto-') && r.nome?.toLowerCase() === auto.nome?.toLowerCase()) return true;
      const n = String(r.nome || '').toLocaleLowerCase('it').trim();
      const a = String(auto.nome || '').toLocaleLowerCase('it').trim();
      if (a === 'forma selvatica') {
        if (/^(forma\s*(bestiale|selvatica)|wild\s*shape)(\s*\(.*)?$/i.test(n)) return true;
        if (typeof r.id === 'string' && /^(auto-.*|vecchia-)?forma-(selvatica|bestiale)$/i.test(r.id)) return true;
      }
      return n === a;
    };

    const indici = [];
    risultato.forEach((r, idx) => {
      if (matchAlias(r)) indici.push(idx);
    });

    if (indici.length === 0) {
      risultato.push(auto);
      cambiate = true;
      continue;
    }

    const primoIndice = indici[0];
    const corrente = risultato[primoIndice];
    // I doppioni sono lo stesso contatore: non sommare le spese né ricaricare quello più consumato.
    const usati = Math.max(...indici.map((idx) => {
      const max = Math.max(0, Number(risultato[idx].max) || 0);
      return max - Math.max(0, Math.min(max, Number(risultato[idx].attuali) || 0));
    }));
    const attuali = Math.max(0, auto.max - usati);

    if (corrente.nome !== auto.nome || corrente.max !== auto.max || corrente.reset !== auto.reset || corrente.attuali !== attuali || corrente.id !== auto.id) {
      risultato[primoIndice] = { ...corrente, ...auto, attuali };
      cambiate = true;
    }

    // Se erano presenti doppioni storici con lo stesso nome o alias, rimuovili
    if (indici.length > 1) {
      const daRimuovere = new Set(indici.slice(1));
      risultato = risultato.filter((_, idx) => !daRimuovere.has(idx));
      cambiate = true;
    }
  }

  // Deduplicazione e pulizia finale di sicurezza per Forma Selvatica / Forma Bestiale
  const isForma = (r) => /^(forma\s*(bestiale|selvatica)|wild\s*shape)(\s*\(.*)?$/i.test(String(r?.nome || '').trim()) || (typeof r?.id === 'string' && /^(auto-.*|vecchia-)?forma-(selvatica|bestiale)$/i.test(r.id));
  const indiciForma = [];
  risultato.forEach((r, idx) => {
    if (isForma(r)) indiciForma.push(idx);
  });
  if (indiciForma.length > 1) {
    const primoIdx = indiciForma[0];
    const usati = Math.max(...indiciForma.map((idx) => {
      const max = Math.max(0, Number(risultato[idx].max) || 0);
      return max - Math.max(0, Math.min(max, Number(risultato[idx].attuali) || 0));
    }));
    const maxVal = Number(risultato[primoIdx].max) || 2;
    risultato[primoIdx] = {
      ...risultato[primoIdx],
      nome: 'Forma Selvatica',
      attuali: Math.max(0, maxVal - usati),
    };
    const daRimuovere = new Set(indiciForma.slice(1));
    risultato = risultato.filter((_, idx) => !daRimuovere.has(idx));
    cambiate = true;
  }

  // Rinomina ovunque "Forma Bestiale" residuo in "Forma Selvatica"
  for (let i = 0; i < risultato.length; i++) {
    if (/^forma\s*bestiale(\s*\(.*)?$/i.test(String(risultato[i]?.nome || '').trim())) {
      risultato[i] = { ...risultato[i], nome: 'Forma Selvatica' };
      cambiate = true;
    }
  }

  return cambiate ? risultato : correnti;
}

// ===== EFFETTI E UTILIZZI DEGLI OGGETTI (SRD 2014) =====

// Ogni voce: [id, labelIt, labelEn, { magico?, sintonia? }]
const EFFETTI_OGGETTO_DEF = [
  ['', 'Nessun effetto', 'No effect', {}],
  // Bonus meccanici (usati direttamente in scheda.js)
  ['classe_armatura_1', 'Bonus +1 alla Classe Armatura', 'Bonus +1 to Armor Class', { magico: true }],
  ['classe_armatura_2', 'Bonus +2 alla Classe Armatura', 'Bonus +2 to Armor Class', { magico: true }],
  ['classe_armatura_3', 'Bonus +3 alla Classe Armatura', 'Bonus +3 to Armor Class', { magico: true }],
  ['classe_armatura_tiri_salvezza_1', 'Bonus +1 alla Classe Armatura e ai tiri salvezza', 'Bonus +1 to Armor Class and saving throws', { magico: true, sintonia: true }],
  ['tiri_salvezza_1', 'Bonus +1 alle prove di caratteristica e ai tiri salvezza', 'Bonus +1 to ability checks and saving throws', { magico: true, sintonia: true }],
  ['tiri_salvezza_2', 'Bonus +2 ai tiri salvezza', 'Bonus +2 to saving throws', { magico: true, sintonia: true }],
  ['tiri_salvezza_3', 'Bonus +3 ai tiri salvezza', 'Bonus +3 to saving throws', { magico: true, sintonia: true }],
  ['costituzione_impostata_19', 'Costituzione diventa 19', 'Constitution set to 19', { magico: true, sintonia: true }],
  ['forza_impostata_19', 'Forza diventa 19', 'Strength set to 19', { magico: true, sintonia: true }],
  ['forza_impostata_21', 'Forza diventa 21 (Gigante delle Colline)', 'Strength set to 21 (Hill Giant)', { magico: true, sintonia: true }],
  ['intelligenza_impostata_19', 'Intelligenza diventa 19', 'Intelligence set to 19', { magico: true, sintonia: true }],
  ['recupera_slot_3', 'Perla del Potere: recupera 1 slot incantesimo fino al 3° livello', 'Pearl of Power: recover 1 spell slot up to 3rd level', { magico: true, sintonia: true }],
  ['vantaggio_furtivita', 'Vantaggio alle prove di Furtività per nascondersi (Percezione di chi ti cerca con svantaggio)', 'Advantage on Stealth to hide (others’ Perception at disadvantage)', { magico: true, sintonia: true }],
  // Altri oggetti magici del catalogo (SRD 2014)
  ['borsa_conservante', 'Spazio extradimensionale fino a 250 kg (1,8 m³); peso fisso indipendente dal contenuto', 'Extradimensional space up to 500 lb (64 cu ft); fixed weight', { magico: true }],
  ['stivali_elfici', 'Passi silenziosi: vantaggio alle prove di Furtività basate sul movimento silenzioso', 'Silent steps: advantage on Stealth checks that rely on moving silently', { magico: true }],
  ['mantello_spostamento', 'Svantaggio ai tiri per colpire contro di te (sospeso fino al prossimo turno se subisci danni)', 'Disadvantage on attack rolls against you (suppressed until next turn if damaged)', { magico: true, sintonia: true }],
  ['vantaggio_percezione_vista', 'Vantaggio alle prove di Percezione basate sulla vista e visione nitida a distanza', 'Advantage on sight-based Perception checks and clear distant vision', { magico: true, sintonia: true }],
  ['scurovisione_18m', 'Conferisce Scurovisione 18 m (o la estende di 18 m se già posseduta)', 'Grants Darkvision 60 ft (or extends existing Darkvision by 60 ft)', { magico: true }],
  ['anello_elusione', 'Reazione (1 carica): trasforma in successo un tiro salvezza su Destrezza fallito (3 cariche/giorno)', 'Reaction (1 charge): turn a failed Dexterity save into a success (3 charges/day)', { magico: true, sintonia: true }],
  ['anello_resistenza', 'Conferisce resistenza a un tipo di danno (in base alla gemma)', 'Grants resistance to one damage type (by gem)', { magico: true, sintonia: true }],
  ['anello_rigenerazione', 'Recupera 1d6 punti ferita ogni 10 minuti con almeno 1 PF; rigenera gli arti persi', 'Regain 1d6 hit points every 10 minutes with at least 1 HP; regrows lost body parts', { magico: true, sintonia: true }],
  ['anello_invisibilita', 'Azione: diventi Invisibile finché non attacchi, lanci un incantesimo o togli l’anello', 'Action: become Invisible until you attack, cast a spell, or remove the ring', { magico: true, sintonia: true }],
  ['stivali_alati', 'Velocità di volo pari alla velocità sul terreno (fino a 4 ore al giorno)', 'Flying speed equal to walking speed (up to 4 hours per day)', { magico: true, sintonia: true }],
  ['stivali_velocita', 'Azione bonus: velocità raddoppiata e svantaggio agli attacchi di opportunità (10 min/giorno)', 'Bonus action: double walking speed and disadvantage on opportunity attacks (10 min/day)', { magico: true, sintonia: true }],
  ['elmo_telepatia', 'Azione: lanci Individuazione dei Pensieri a volontà (CD 13); telepatia e Suggestione 1/giorno', 'Action: cast Detect Thoughts at will (DC 13); telepathy and Suggestion 1/day', { magico: true, sintonia: true }],
  ['scopa_volante', 'Velocità di volo 15 m (9 m oltre 90 kg, massimo 180 kg)', 'Flying speed 50 ft (30 ft over 200 lb, max 400 lb)', { magico: true }],
  ['bacchetta_dardi_incantati', 'Azione (1+ cariche): lancia Dardo Incantato (+1 livello per carica extra)', 'Action (1+ charges): cast Magic Missile (+1 level per extra charge)', { magico: true }],
  ['bacchetta_palle_fuoco', 'Azione (1+ cariche): lancia Palla di Fuoco (CD 15, +1 livello per carica extra)', 'Action (1+ charges): cast Fireball (DC 15, +1 level per extra charge)', { magico: true, sintonia: true }],
  ['bacchetta_fulmini', 'Azione (1+ cariche): lancia Fulmine (CD 15, +1 livello per carica extra)', 'Action (1+ charges): cast Lightning Bolt (DC 15, +1 level per extra charge)', { magico: true, sintonia: true }],
  ['bastone_boschi', 'Bastone ferrato +2 (+2 attacchi con incantesimo); 10 cariche per incantesimi da druido e forma d’albero', 'Quarterstaff +2 (+2 spell attacks); 10 charges for druid spells and tree form', { magico: true, sintonia: true }],
  ['bastone_potere', '+2 a Classe Armatura, tiri salvezza e attacchi con incantesimo; 20 cariche per incantesimi', '+2 to Armor Class, saving throws, and spell attacks; 20 charges for spells', { magico: true, sintonia: true }],
  ['spada_fiammeggiante', 'Azione bonus: lama infuocata, +2d6 danni da fuoco e luce intensa 12 m (fioca +12 m)', 'Bonus action: flaming blade, +2d6 fire damage and bright light 40 ft (dim +40 ft)', { magico: true, sintonia: true }],
  ['spada_solare', '+2 a colpire e danni radiosi (accurata), +1d8 contro non morti, luce solare 4,5 m', '+2 attack and radiant damage (finesse), +1d8 vs undead, sunlight 15 ft', { magico: true, sintonia: true }],
  ['spada_vorpal', '+3 a colpire e danni, ignora resistenza ai danni taglienti; decapita con un 20 naturale', '+3 attack and damage, ignores slashing resistance; decapitates on a natural 20', { magico: true, sintonia: true }],
  ['mazza_distruzione', '+2d6 danni radiosi contro non morti e immondi (TS Saggezza CD 15 per distruggerli o spaventarli)', '+2d6 radiant damage vs undead and fiends (DC 15 Wisdom save to destroy or frighten)', { magico: true }],
  ['arma_magica_1', 'Bonus +1 ai tiri per colpire e ai tiri per i danni con quest’arma', 'Bonus +1 to attack and damage rolls with this weapon', { magico: true }],
  ['arma_magica_2', 'Bonus +2 ai tiri per colpire e ai tiri per i danni con quest’arma', 'Bonus +2 to attack and damage rolls with this weapon', { magico: true }],
  ['arma_magica_3', 'Bonus +3 ai tiri per colpire e ai tiri per i danni con quest’arma', 'Bonus +3 to attack and damage rolls with this weapon', { magico: true }],
  ['pergamena_incantesimo', 'Azione: lancia l’incantesimo trascritto sulla pergamena (consuma la pergamena)', 'Action: cast the inscribed spell (consumes the scroll)', { magico: true }],
  // Pozioni e consumabili (SRD 2014)
  ['pozione_guarigione', 'Azione: recupera 2d4 + 2 punti ferita', 'Action: regain 2d4 + 2 hit points', { magico: true }],
  ['pozione_guarigione_maggiore', 'Azione: recupera 4d4 + 4 punti ferita', 'Action: regain 4d4 + 4 hit points', { magico: true }],
  ['pozione_guarigione_superiore', 'Azione: recupera 8d4 + 8 punti ferita', 'Action: regain 8d4 + 8 hit points', { magico: true }],
  ['pozione_guarigione_suprema', 'Azione: recupera 10d4 + 20 punti ferita', 'Action: regain 10d4 + 20 hit points', { magico: true }],
  ['resistenza_freddo_1h', 'Azione: resistenza ai danni da freddo per 1 ora', 'Action: resistance to cold damage for 1 hour', { magico: true }],
  ['resistenza_fuoco_1h', 'Azione: resistenza ai danni da fuoco per 1 ora', 'Action: resistance to fire damage for 1 hour', { magico: true }],
  ['resistenza_veleno_1h', 'Azione: resistenza ai danni da veleno per 1 ora', 'Action: resistance to poison damage for 1 hour', { magico: true }],
  ['resistenza_danno_1h', 'Azione: resistenza al tipo di danno indicato per 1 ora', 'Action: resistance to the specified damage type for 1 hour', { magico: true }],
  ['respirare_sottacqua_1h', 'Azione: respiri sott’acqua per 1 ora (oltre all’aria)', 'Action: breathe underwater for 1 hour (in addition to air)', { magico: true }],
  ['pozione_invisibilita_1h', 'Azione: diventi Invisibile per 1 ora (termina se attacchi o lanci un incantesimo)', 'Action: become Invisible for 1 hour (ends if you attack or cast a spell)', { magico: true }],
  ['pozione_forza_gigante_1h', 'Azione: la tua Forza diventa 21 (o superiore per giganti maggiori) per 1 ora', 'Action: your Strength becomes 21 (or higher for greater giants) for 1 hour', { magico: true }],
  ['pozione_eroismo_1h', 'Azione: ottieni 10 punti ferita temporanei ed effetto Benedizione (+1d4) per 1 ora', 'Action: gain 10 temporary hit points and Bless (+1d4) for 1 hour', { magico: true }],
  ['pozione_velocita_1m', 'Azione: effetto Velocità per 1 minuto (+2 CA, vantaggio TS Destrezza, velocità doppia, 1 azione extra)', 'Action: Haste effect for 1 minute (+2 AC, Dex save advantage, double speed, 1 extra action)', { magico: true }],
  ['pozione_volo_1h', 'Azione: velocità di volo pari alla velocità sul terreno (fluttuare) per 1 ora', 'Action: flying speed equal to walking speed (hover) for 1 hour', { magico: true }],
  ['pozione_vitalita', 'Azione: rimuove sfinimento, cura malattie e veleni, massimizza i Dadi Vita per 24 ore', 'Action: removes exhaustion, cures diseases and poison, maximizes Hit Dice for 24 hours', { magico: true }],
  ['elisir_salute', 'Azione: cura ogni malattia e rimuove Accecato, Assordato, Paralizzato e Avvelenato', 'Action: cures any disease and removes Blinded, Deafened, Paralyzed, and Poisoned', { magico: true }],
  ['antitossina_1h', 'Azione: vantaggio ai tiri salvezza contro il veleno per 1 ora', 'Action: advantage on saving throws against poison for 1 hour', {}],
  ['unguento_resistenza_veleno', 'Azione: applicato sulla pelle, concede resistenza ai danni da veleno per 1 ora', 'Action: applied to skin, grants resistance to poison damage for 1 hour', {}],
  // Armature e scudi (SRD 2014, non sommano CA doppia perché già gestita in scheda.armatura)
  ['scudo_ca_2', 'Bonus +2 alla Classe Armatura (impugnato in una mano)', 'Bonus +2 to Armor Class (wielded in one hand)', {}],
  ['scudo_legnoferro', 'Bonus +2 alla Classe Armatura (non metallico, utilizzabile dai druidi)', 'Bonus +2 to Armor Class (non-metal, usable by druids)', {}],
  ['armatura_imbottita', 'Armatura leggera: Classe Armatura 11 + mod. Destrezza (svantaggio a Furtività)', 'Light armor: Armor Class 11 + Dex modifier (Stealth disadvantage)', {}],
  ['armatura_cuoio', 'Armatura leggera: Classe Armatura 11 + mod. Destrezza', 'Light armor: Armor Class 11 + Dex modifier', {}],
  ['armatura_cuoio_borchiato', 'Armatura leggera: Classe Armatura 12 + mod. Destrezza', 'Light armor: Armor Class 12 + Dex modifier', {}],
  ['armatura_pelle', 'Armatura media: Classe Armatura 12 + mod. Destrezza (massimo +2)', 'Medium armor: Armor Class 12 + Dex modifier (max +2)', {}],
  ['armatura_giaco_maglia', 'Armatura media: Classe Armatura 13 + mod. Destrezza (massimo +2)', 'Medium armor: Armor Class 13 + Dex modifier (max +2)', {}],
  ['armatura_scaglie', 'Armatura media: Classe Armatura 14 + mod. Destrezza (massimo +2); svantaggio a Furtività', 'Medium armor: Armor Class 14 + Dex modifier (max +2); Stealth disadvantage', {}],
  ['armatura_corazza_piastre', 'Armatura media: Classe Armatura 14 + mod. Destrezza (massimo +2); nessuno svantaggio a Furtività', 'Medium armor: Armor Class 14 + Dex modifier (max +2); no Stealth disadvantage', {}],
  ['armatura_mezza', 'Armatura media: Classe Armatura 15 + mod. Destrezza (massimo +2); svantaggio a Furtività', 'Medium armor: Armor Class 15 + Dex modifier (max +2); Stealth disadvantage', {}],
  ['armatura_anelli', 'Armatura pesante: Classe Armatura 14; svantaggio a Furtività', 'Heavy armor: Armor Class 14; Stealth disadvantage', {}],
  ['armatura_cotta_maglia', 'Armatura pesante: Classe Armatura 16 (Forza 13); svantaggio a Furtività', 'Heavy armor: Armor Class 16 (Strength 13); Stealth disadvantage', {}],
  ['armatura_strisce', 'Armatura pesante: Classe Armatura 17 (Forza 15); svantaggio a Furtività', 'Heavy armor: Armor Class 17 (Strength 15); Stealth disadvantage', {}],
  ['armatura_piastre', 'Armatura pesante: Classe Armatura 18 (Forza 15); svantaggio a Furtività', 'Heavy armor: Armor Class 18 (Strength 15); Stealth disadvantage', {}],
  // Focus da incantatore e componenti (SRD 2014)
  ['focus_druidico', 'Focus da incantatore (druido): sostituisce le componenti materiali prive di costo indicato', 'Spellcasting focus (druid): replaces material components without a listed cost', {}],
  ['focus_arcano', 'Focus da incantatore (arcano): sostituisce le componenti materiali prive di costo indicato', 'Spellcasting focus (arcane): replaces material components without a listed cost', {}],
  ['simbolo_sacro', 'Focus da incantatore (chierico/paladino): sostituisce le componenti materiali prive di costo indicato', 'Spellcasting focus (cleric/paladin): replaces material components without a listed cost', {}],
  ['borsa_componenti', 'Contiene tutte le componenti materiali prive di costo necessarie per lanciare incantesimi', 'Contains all costless material components needed to cast spells', {}],
  ['libro_incantesimi', 'Contiene gli incantesimi conosciuti dal mago da preparare dopo un riposo lungo', 'Holds the wizard’s known spells to prepare after a long rest', {}],
  // Strumenti, kit ed equipaggiamento da avventura con effetto di gioco (SRD 2014)
  ['borsa_erborista', 'Consente di creare antitossine e pozioni di guarigione (bonus competenza per identificare o applicare erbe)', 'Allows crafting antitoxin and healing potions (proficiency bonus to identify or apply herbs)', {}],
  ['borsa_guaritore', 'Azione (1 uso): stabilizza una creatura a 0 PF senza prova di Medicina (10 utilizzi)', 'Action (1 use): stabilize a creature at 0 HP without a Medicine check (10 uses)', {}],
  ['arnesi_scasso', 'Consente di scassinare serrature e disattivare trappole (aggiungi il bonus competenza se competente)', 'Allows picking locks and disarming traps (add proficiency bonus if proficient)', {}],
  ['strumenti_avvelenatore', 'Consente di applicare e creare veleni in sicurezza (aggiungi il bonus competenza se competente)', 'Allows applying and crafting poisons safely (add proficiency bonus if proficient)', {}],
  ['kit_travestimento', 'Consente di creare travestimenti per alterare l’aspetto (aggiungi il bonus competenza se competente)', 'Allows creating disguises to alter appearance (add proficiency bonus if proficient)', {}],
  ['kit_falsario', 'Consente di falsificare documenti e sigilli (aggiungi il bonus competenza se competente)', 'Allows forging documents and seals (add proficiency bonus if proficient)', {}],
  ['strumenti_navigatore', 'Consente di tracciare rotte marittime ed evitare di perdersi in mare (bonus competenza se competente)', 'Allows charting sea courses and avoiding getting lost at sea (proficiency bonus if proficient)', {}],
  ['strumento_musicale', 'Può essere usato come focus da incantatore dal bardo (bonus competenza alle prove musicali)', 'Can be used as a bard spellcasting focus (proficiency bonus on music checks)', {}],
  ['attrezzi_artigiano', 'Consente di fabbricare o riparare oggetti del mestiere (aggiungi il bonus competenza se competente)', 'Allows crafting or repairing items of the trade (add proficiency bonus if proficient)', {}],
  ['piede_di_porco', 'Concede vantaggio alle prove di Forza in cui è possibile fare leva', 'Grants advantage on Strength checks where leverage can be applied', {}],
  ['borsa_biglie', 'Azione: copre un quadrato di 3 m; chi lo attraversa supera un TS Destrezza CD 10 o cade Prono', 'Action: covers a 10-ft square; creatures crossing must pass DC 10 Dex save or fall Prone', {}],
  ['borsa_triboli', 'Azione: copre 1,5 m; chi entra supera un TS Destrezza CD 15 o si ferma, 1 danno perforante e −3 m velocità', 'Action: covers a 5-ft square; entering requires DC 15 Dex save or stop, 1 piercing damage and −10 ft speed', {}],
  ['torcia_luce', 'Brucia 1 ora: luce intensa 6 m, luce fioca +6 m; attacco in mischia 1 danno da fuoco', 'Burns 1 hour: bright light 20 ft, dim light +20 ft; melee attack deals 1 fire damage', {}],
  ['lanterna_cieca', 'Cono di luce intensa 18 m e luce fioca +18 m per 6 ore (1 ampolla d’olio)', '60-ft cone of bright light and +60 ft dim light for 6 hours (1 flask of oil)', {}],
  ['lanterna_schermabile', 'Luce intensa 9 m e luce fioca +9 m per 6 ore (schermabile a 1,5 m fioca come azione)', 'Bright light 30 ft and +30 ft dim light for 6 hours (lower hood to 5 ft dim as action)', {}],
  ['acciarino', 'Azione: accende una torcia o altro combustibile esposto (altri fuochi in 1 minuto)', 'Action: lights a torch or exposed fuel (any other fire takes 1 minute)', {}],
  ['catena_3m', 'Ha 10 punti ferita; può essere spezzata con una prova di Forza CD 20', 'Has 10 hit points; can be burst with a successful DC 20 Strength check', {}],
  ['corda_15m', 'Ha 2 punti ferita; può essere spezzata con una prova di Forza CD 17', 'Has 2 hit points; can be burst with a successful DC 17 Strength check', {}],
  // Catalogo magico SRD 2014 completo (giro 2, v4.139.0): oggetti
  // meravigliosi, armi, armature, anelli, bacchette, bastoni e verghe.
  ['ascia_berserker', 'Ascia +1 maledetta: +1 PF max per livello; se danneggi una creatura devi attaccare creature a caso finché non colpisci (TS Saggezza CD 15 per resistere)', 'Cursed +1 axe: +1 HP per level; if you damage a creature you must attack random creatures until you hit (DC 15 Wisdom save to resist)', { magico: true, sintonia: true }],
  ['spada_danzante', 'Azione bonus: la spada vola e attacca da sola per 1 minuto (usa i tuoi modificatori), poi torna in mano', 'Bonus action: the sword flies and attacks on its own for 1 minute (using your modifiers), then returns to your hand', { magico: true, sintonia: true }],
  ['spada_difensore', 'Spada +3: al primo attacco di ogni turno puoi spostare tutto o parte del bonus alla Classe Armatura fino all\'inizio del tuo prossimo turno', '+3 sword: on your first attack each turn you can shift some or all of the bonus to Armor Class until the start of your next turn', { magico: true, sintonia: true }],
  ['ammazzadraghi', 'Arma +1; contro i draghi diventa +3 e infligge +3d6 danni', '+1 weapon; against dragons it becomes +3 and deals +3d6 extra damage', { magico: true, sintonia: false }],
  ['ammazzagiganti', 'Arma +1; contro i giganti diventa +3 con +2d6 danni e il gigante supera un TS Costituzione CD 15 o cade Prono', '+1 weapon; against giants it becomes +3 with +2d6 damage and the giant makes a DC 15 Constitution save or falls Prone', { magico: true, sintonia: false }],
  ['lama_fortuna', 'Spada +1 (vantaggio nascosto: fortuna); contiene 1d4-1 Desideri; puoi rilanciare un tiro fallito 1/giorno', '+1 sword (hidden luck property); holds 1d4-1 Wishes; reroll one failed roll 1/day', { magico: true, sintonia: true }],
  ['spada_nove_vite', 'Spada +2 con 1d8+1 cariche: con un 20 naturale contro una creatura con meno di 100 PF la uccidi e consumi una carica', '+2 sword with 1d8+1 charges: on a natural 20 against a creature with under 100 HP you slay it and expend a charge', { magico: true, sintonia: true }],
  ['arco_giuramento', 'Dichiari un nemico giurato: +3d6 danni e vantaggio contro di lui per 7 giorni (svantaggio contro tutti gli altri)', 'Declare a sworn enemy: +3d6 damage and advantage against it for 7 days (disadvantage against all others)', { magico: true, sintonia: true }],
  ['spada_acutezza', 'Con un 20 naturale infliggi +4d6 danni taglienti (e tagli un arto se il bersaglio fallisce la prova); emette luce a comando', 'On a natural 20 deal +4d6 slashing damage (and sever a limb on a failed check); sheds light on command', { magico: true, sintonia: true }],
  ['spada_ferimento', 'Le ferite inflitte non si rimarginano: 1d4 danni necrotici all\'inizio del turno del ferito (TS Costituzione CD 15 per fermarle)', 'Wounds do not heal: 1d4 necrotic damage at the start of the wounded creature\'s turn (DC 15 Constitution save to stop)', { magico: true, sintonia: true }],
  ['spada_rubavita', 'Con un 20 naturale contro una creatura non costrutto/non morto: +3d6 danni necrotici e ottieni 10 PF temporanei', 'On a natural 20 against a creature that is not a construct or undead: +3d6 necrotic damage and you gain 10 temporary HP', { magico: true, sintonia: false }],
  ['mazza_terrore', '3 cariche: azione, le creature a scelta entro 9 m superano un TS Saggezza CD 15 o sono Spaventate per 1 minuto', '3 charges: action, chosen creatures within 30 ft make a DC 15 Wisdom save or are Frightened for 1 minute', { magico: true, sintonia: false }],
  ['mazza_schianto', 'Mazza +1 (+3 contro i costrutti); con un 20 naturale +2d6 danni contundenti (+4d6 contro i costrutti)', '+1 mace (+3 against constructs); on a natural 20 +2d6 bludgeoning damage (+4d6 against constructs)', { magico: true, sintonia: false }],
  ['martello_fulmini', 'Martello +1: con Guanti della Forza Orchesca e Cintura della Forza dei Giganti diventa +3 e con un 20 stordisce i giganti (TS Costituzione CD 17)', '+1 maul: with Gauntlets of Ogre Power and a Belt of Giant Strength it becomes +3 and on a 20 stuns giants (DC 17 Constitution save)', { magico: true, sintonia: true }],
  ['martello_nanico_lancio', 'Martello da guerra +3 con proprietà da lancio (6/18 m): +1d8 danni se lanciato (+2d8 contro i giganti), torna in mano', '+3 warhammer with the thrown property (20/60 ft): +1d8 damage when thrown (+2d8 against giants), returns to hand', { magico: true, sintonia: true }],
  ['giavellotto_fulmine', 'Parola di comando: si trasforma in un fulmine di 36 m, 4d6 danni da fulmine (TS Destrezza CD 13 per dimezzare); 1/giorno', 'Command word: becomes a 120-ft lightning bolt, 4d6 lightning damage (DC 13 Dexterity save for half); 1/day', { magico: true, sintonia: false }],
  ['tridente_comando_pesci', 'Tridente +1: 3 cariche per Dominare Bestie su bestie con velocità di nuoto (CD 15)', '+1 trident: 3 charges to cast Dominate Beast on beasts with a swimming speed (DC 15)', { magico: true, sintonia: true }],
  ['pugnale_veleno', 'Azione: lama avvelenata per 1 minuto, +2d10 danni da veleno al primo colpo (TS Costituzione CD 15 per dimezzare); 1/giorno', 'Action: poisoned blade for 1 minute, +2d10 poison damage on first hit (DC 15 Constitution save for half); 1/day', { magico: true, sintonia: false }],
  ['arma_crudele', 'Con un 20 naturale infliggi +7 danni extra del tipo dell\'arma', 'On a natural 20 deal +7 extra damage of the weapon\'s type', { magico: true, sintonia: false }],
  ['lama_gelo', 'Spada +1: +1d6 danni da freddo; resistenza ai danni da fuoco; spegne le fiamme non magiche a contatto', '+1 sword: +1d6 cold damage; resistance to fire damage; extinguishes nonmagical flames on contact', { magico: true, sintonia: true }],
  ['vendicatore_sacro', 'Spada +3: +2d10 danni radiosi contro immondi e non morti; aura di 3 m (9 m da paladino 17°): vantaggio ai TS contro gli incantesimi per te e gli alleati', '+3 sword: +2d10 radiant damage against fiends and undead; 10-ft aura (30 ft for a 17th-level paladin): advantage on saves against spells for you and allies', { magico: true, sintonia: true }],
  ['freccia_assassina', 'Freccia +1 contro un tipo di creatura: +6d10 danni perforanti (TS Costituzione CD 17 per dimezzare); si consuma', '+1 arrow against one creature type: +6d10 piercing damage (DC 17 Constitution save for half); consumed on use', { magico: true, sintonia: false }],
  ['bacchetta_vincolo', '7 cariche: Blocca Persone (2 cariche) o Blocca Mostri (5 cariche), CD 17; TS fallito per 5 o più: anche 5d4 danni psichici', '7 charges: Hold Person (2 charges) or Hold Monster (5 charges), DC 17; save failed by 5 or more: also 5d4 psychic damage', { magico: true, sintonia: true }],
  ['bacchetta_rilevamento_nemico', '7 cariche: percepisci direzione e distanza della creatura ostile più vicina entro 18 m per 1 minuto', '7 charges: sense the direction and distance of the nearest hostile creature within 60 ft for 1 minute', { magico: true, sintonia: false }],
  ['bacchetta_paura', '7 cariche: Comando (1 carica) o Cono di Paura 9 m (2 cariche), CD 15', '7 charges: Command (1 charge) or 30-ft Cone of Fear (2 charges), DC 15', { magico: true, sintonia: false }],
  ['bacchetta_individuazione_magico', '3 cariche: lancia Individuazione del Magico senza componenti', '3 charges: cast Detect Magic without components', { magico: true, sintonia: false }],
  ['bacchetta_paralisi', '7 cariche: raggio a 18 m, TS Costituzione CD 15 o Paralizzato per 1 minuto (nuovo TS a fine turno)', '7 charges: ray at 60 ft, DC 15 Constitution save or Paralyzed for 1 minute (new save at end of each turn)', { magico: true, sintonia: false }],
  ['bacchetta_polimorfismo', '7 cariche: lancia Metamorfosi (6 cariche), CD 15', '7 charges: cast Polymorph (6 charges), DC 15', { magico: true, sintonia: true }],
  ['bacchetta_segreti', '3 cariche: vibra se entro 9 m c\'è una porta segreta o una trappola; azione per individuarla esattamente', '3 charges: vibrates if a secret door or trap is within 30 ft; action to pinpoint it', { magico: true, sintonia: false }],
  ['bacchetta_mago_guerra', 'Bonus (+1/+2/+3 in base alla rarità) ai tiri per colpire con incantesimi; ignori la mezza copertura con gli attacchi di incantesimo', 'Bonus (+1/+2/+3 by rarity) to spell attack rolls; ignore half cover on spell attacks', { magico: true, sintonia: true }],
  ['bacchetta_ragnatela', '7 cariche: lancia Ragnatela (2 cariche), CD 15', '7 charges: cast Web (2 charges), DC 15', { magico: true, sintonia: true }],
  ['bacchetta_meraviglie', '7 cariche: effetto magico casuale su un bersaglio a 18 m (tabella della bacchetta)', '7 charges: random magical effect on a target at 60 ft (wand\'s table)', { magico: true, sintonia: false }],
  ['bastone_incantamento', '10 cariche: Charme su Persone, Comando, Comprensione dei Linguaggi; 1/giorno puoi annullare un incantesimo di ammaliamento su di te senza spendere cariche', '10 charges: Charm Person, Command, Comprehend Languages; 1/day negate a charm spell cast on you without expending charges', { magico: true, sintonia: true }],
  ['bastone_fuoco', '10 cariche: Mani Brucianti (1), Muro di Fuoco (4), Palla di Fuoco (3); resistenza ai danni da fuoco', '10 charges: Burning Hands (1), Wall of Fire (4), Fireball (3); resistance to fire damage', { magico: true, sintonia: true }],
  ['bastone_gelo', '10 cariche: Cono di Freddo (5), Muro di Ghiaccio (4), Nebbia (1), Tempesta di Ghiaccio (4); resistenza ai danni da freddo', '10 charges: Cone of Cold (5), Wall of Ice (4), Fog Cloud (1), Ice Storm (4); resistance to cold damage', { magico: true, sintonia: true }],
  ['bastone_guarigione', '10 cariche: Cura Ferite (1+), Cura Ferite di Massa (5), Ristorare Inferiore (2)', '10 charges: Cure Wounds (1+), Mass Cure Wounds (5), Lesser Restoration (2)', { magico: true, sintonia: true }],
  ['bastone_colpire', 'Bastone ferrato +3: spendi fino a 3 cariche a colpo, +1d6 danni da forza per carica', '+3 quarterstaff: expend up to 3 charges per hit, +1d6 force damage per charge', { magico: true, sintonia: true }],
  ['bastone_sciami_insetti', '10 cariche: Infestazione di Insetti (5), Invisibilità (2), nube di insetti che oscura (1)', '10 charges: Insect Plague (5), Invisibility (2), obscuring insect cloud (1)', { magico: true, sintonia: true }],
  ['bastone_mago', 'Bastone ferrato +2, +2 ai TS contro incantesimi, assorbe incantesimi mirati; 50 cariche per incantesimi arcani; può essere spezzato per un\'esplosione devastante', '+2 quarterstaff, +2 to saves against spells, absorbs targeted spells; 50 charges for arcane spells; can be broken for a devastating retributive strike', { magico: true, sintonia: true }],
  ['bastone_tuono_fulmine', 'Bastone ferrato +2: proprietà Tuono (2/giorno, assorda) e Fulmine (1/giorno, 9d6), combinabili in Tuono e Fulmine (1/giorno)', '+2 quarterstaff: Thunder property (2/day, deafens) and Lightning property (1/day, 9d6), combinable into Thunder and Lightning (1/day)', { magico: true, sintonia: true }],
  ['bastone_avvizzimento', 'Bastone ferrato +1: 10 cariche; spendi 3 cariche a colpo per +2d10 danni necrotici e avvizzire un arto (TS Costituzione CD 15)', '+1 quarterstaff: 10 charges; expend 3 charges on a hit for +2d10 necrotic damage and wither a limb (DC 15 Constitution save)', { magico: true, sintonia: true }],
  ['verga_assorbimento', 'Reazione: assorbi un incantesimo a bersaglio singolo contro di te e immagazzina i suoi livelli (max 50) per lanciare i tuoi incantesimi', 'Reaction: absorb a single-target spell against you and store its levels (max 50) to fuel your own spellcasting', { magico: true, sintonia: true }],
  ['verga_vigilanza', 'Arma +1: +1 a Percezione e Iniziativa, vantaggio a Percezione; incantesimi di divinazione e protezione a cariche; piantata a terra crea un allarme di 9 m', '+1 weapon: +1 to Perception and Initiative, advantage on Perception; divination and protection spells from charges; planted in the ground creates a 30-ft alarm', { magico: true, sintonia: true }],
  ['verga_dominio_signorile', 'Arma +3 che si trasforma in sei armi diverse; pulsanti per terrore, drenare vita, arrampicata e orientamento', '+3 weapon that transforms into six different weapons; buttons for fear, life drain, climbing and orientation', { magico: true, sintonia: true }],
  ['verga_comando', 'Azione: le creature a scelta entro 36 m che ti vedono superano un TS Saggezza CD 15 o sono Affascinate per 8 ore; 1/giorno', 'Action: chosen creatures within 120 ft that can see you make a DC 15 Wisdom save or are Charmed for 8 hours; 1/day', { magico: true, sintonia: true }],
  ['verga_sicurezza', 'Azione: trasporti te e fino a 199 creature consenzienti in un paradiso extradimensionale (guarigione e riposo); ritorno a comando', 'Action: transport yourself and up to 199 willing creatures to an extradimensional paradise (healing and rest); return on command', { magico: true, sintonia: false }],
  ['verga_tentacolare', '3 tentacoli animati: attacco in mischia a 4,5 m, +9 a colpire, 1d6 danni; bersaglio colpito da tutti e tre: TS Destrezza CD 15 o velocità dimezzata e svantaggio', '3 animated tentacles: melee attack at 15 ft, +9 to hit, 1d6 damage; target hit by all three: DC 15 Dexterity save or halved speed and disadvantage', { magico: true, sintonia: true }],
  ['anello_influenza_animale', '3 cariche: Amicizia con gli Animali (1), Paura limitata alle bestie (2), Parlare con gli Animali (1), CD 13', '3 charges: Animal Friendship (1), Fear limited to beasts (2), Speak with Animals (1), DC 13', { magico: true, sintonia: false }],
  ['anello_djinni', 'Azione: evochi un djinni che ti serve (se muore, l\'anello si distrugge); maledetto: il djinni può restare ostile', 'Action: summon a djinni that serves you (if it dies, the ring is destroyed); cursed: the djinni may remain hostile', { magico: true, sintonia: true }],
  ['anello_comando_elementale', 'Dominio su un piano elementale (in base all\'anello): incantesimi a cariche, resistenza e poteri del piano legato; attivo solo dopo aver ucciso un elementale di quel piano', 'Dominion over one elemental plane (by ring): spells from charges, resistance and powers of the linked plane; active only after slaying an elemental of that plane', { magico: true, sintonia: true }],
  ['anello_caduta_morbida', 'Quando cadi, scendi a 18 m per round e non subisci danni da caduta', 'When you fall, descend at 60 ft per round and take no falling damage', { magico: true, sintonia: false }],
  ['anello_azione_libera', 'Terreno difficile non ti rallenta; magia e effetti non possono ridurre la tua velocità né causarti Paralisi o Intralcio', 'Difficult terrain does not slow you; magic and effects cannot reduce your speed or cause Paralysis or Restraint', { magico: true, sintonia: true }],
  ['anello_salto', 'Azione bonus: lancia Salto su te stesso a volontà (senza slot)', 'Bonus action: cast Jump on yourself at will (without a spell slot)', { magico: true, sintonia: true }],
  ['anello_schermo_mentale', 'Impermeabile a lettura del pensiero, divinazione, rilevamento di emozioni e bugie; puoi diventare invisibile alle divinazioni; trattiene l\'anima se muori', 'Immune to thought reading, divination, emotion and lie detection; can become invisible to divinations; holds your soul if you die', { magico: true, sintonia: true }],
  ['anello_stelle_cadenti', '6 cariche: Luce Danzante/Ferale, Sfere scintillanti esplosive (2), Pioggia di stelle (3, solo all\'aperto di notte)', '6 charges: Dancing/Faerie lights, exploding spark spheres (2), Shooting stars (3, outdoors at night only)', { magico: true, sintonia: true }],
  ['anello_accumulo_incantesimi', 'Contiene fino a 5 livelli di incantesimi lanciati dentro di esso; chi lo indossa può lanciarli (statistiche di chi li ha immagazzinati)', 'Stores up to 5 levels of spells cast into it; the wearer can cast them (using the storing caster\'s statistics)', { magico: true, sintonia: true }],
  ['anello_riflessione_incantesimi', 'Vantaggio ai TS contro gli incantesimi; con un 20 naturale a un TS contro un incantesimo che bersaglia solo te, l\'incantesimo rimbalza sull\'incantatore', 'Advantage on saves against spells; on a natural 20 save against a spell targeting only you, the spell rebounds onto the caster', { magico: true, sintonia: true }],
  ['anello_nuoto', 'Velocità di nuoto di 12 m', 'Swimming speed of 40 ft', { magico: true, sintonia: false }],
  ['anello_telecinesi', 'Azione: lanci Telecinesi solo su oggetti (non creature) a volontà', 'Action: cast Telekinesis on objects only (not creatures) at will', { magico: true, sintonia: true }],
  ['anello_ariete', '3 cariche: ariete di forza a 18 m, +7 a colpire per carica, 2d10 danni da forza per carica e spinta (prova di Forza per le creature)', '3 charges: force ram at 60 ft, +7 to hit per charge, 2d10 force damage per charge and push (Strength check for creatures)', { magico: true, sintonia: true }],
  ['anello_tre_desideri', 'Contiene 3 gemme: spendine una per lanciare Desiderio; quando le gemme finiscono l\'anello perde la magia', 'Holds 3 gems: expend one to cast Wish; when the gems are gone the ring loses its magic', { magico: true, sintonia: false }],
  ['anello_calore', 'Resistenza ai danni da freddo; tu e l\'equipaggiamento non soffrite il freddo fino a -45 °C', 'Resistance to cold damage; you and your gear are unaffected by cold down to -50 °F', { magico: true, sintonia: true }],
  ['anello_camminare_acqua', 'Puoi stare in piedi e muoverti su qualsiasi superficie liquida come fosse terreno solido', 'You can stand and move on any liquid surface as if it were solid ground', { magico: true, sintonia: false }],
  ['anello_raggi_x', 'Azione: vedi attraverso materia solida fino a 9 m per 1 minuto (bloccato da piombo e materiali spessi); usi ripetuti rischiano sfinimento', 'Action: see through solid matter up to 30 ft for 1 minute (blocked by lead and thick materials); repeated use risks exhaustion', { magico: true, sintonia: true }],
  ['scudo_animato', 'Azione bonus: lo scudo fluttua e ti protegge (+2 CA) per 1 minuto lasciandoti le mani libere', 'Bonus action: the shield floats and protects you (+2 AC) for 1 minute, leaving your hands free', { magico: true, sintonia: true }],
  ['armatura_invulnerabilita', 'Resistenza a contundenti, perforanti e taglienti; azione: immunità a quei danni per 10 minuti (1/giorno)', 'Resistance to bludgeoning, piercing and slashing; action: immunity to those damage types for 10 minutes (1/day)', { magico: true, sintonia: true }],
  ['armatura_resistenza', 'Conferisce resistenza a un tipo di danno (in base all\'armatura)', 'Grants resistance to one damage type (by armor)', { magico: true, sintonia: true }],
  ['armatura_adamantina', 'I colpi critici contro di te diventano colpi normali', 'Critical hits against you become normal hits', { magico: true, sintonia: false }],
  ['armatura_mithral', 'Nessun requisito di Forza e nessuno svantaggio a Furtività (anche per armature che lo avrebbero)', 'No Strength requirement and no Stealth disadvantage (even for armor that normally imposes it)', { magico: true, sintonia: false }],
  ['armatura_marinaio', 'Velocità di nuoto pari alla velocità sul terreno; se cadi a 0 PF sott\'acqua risali in superficie', 'Swimming speed equal to walking speed; if you drop to 0 HP underwater you float to the surface', { magico: true, sintonia: false }],
  ['piastre_naniche', 'Armatura a piastre +2 (CA 20); se un effetto ti muove contro la tua volontà, la distanza è ridotta di 3 m', '+2 plate armor (AC 20); if an effect moves you against your will, the distance is reduced by 10 ft', { magico: true, sintonia: false }],
  ['cotta_elfica', 'Giaco di maglia +1 (CA 14): sei considerato competente anche se non hai competenza nelle armature medie', '+1 chain shirt (AC 14): you are considered proficient even without medium armor proficiency', { magico: true, sintonia: false }],
  ['cotta_efreeti', 'Cotta di maglia +3 (CA 19): immunità ai danni da fuoco, cammini sulla lava, capisci e parli l\'Ignan', '+3 chain mail (AC 19): immunity to fire damage, walk on lava, understand and speak Ignan', { magico: true, sintonia: true }],
  ['armatura_demoniaca', 'Armatura a piastre +1 (CA 19): artigli +1 (1d8 taglienti); capisci e parli l\'Abissale; maledizione: non puoi toglierla finché non sei bersaglio di Rimuovi Maledizione', '+1 plate armor (AC 19): +1 claws (1d8 slashing); understand and speak Abyssal; curse: cannot remove it until targeted by Remove Curse', { magico: true, sintonia: true }],
  ['armatura_etereita', 'Armatura a piastre +1 (CA 19): azione, effetto di Forma Eterea per 10 minuti (1/giorno)', '+1 plate armor (AC 19): action, Etherealness effect for 10 minutes (1/day)', { magico: true, sintonia: true }],
  ['armatura_scaglie_drago', 'Armatura di scaglie +1 (CA 15): vantaggio ai TS contro Soffio e Presenza Terrificante dei draghi; resistenza al danno del tipo di drago; percepisci i draghi di quel tipo entro 45 m', '+1 scale mail (AC 15): advantage on saves against dragon Breath and Frightful Presence; resistance to that dragon\'s damage type; sense such dragons within 150 ft', { magico: true, sintonia: true }],
  ['scudo_acchiappafrecce', 'Scudo +2 (CA +4 impugnato): +2 CA extra contro gli attacchi a distanza; puoi attirare su di te i proiettili diretti entro 1,5 m', '+2 shield (+4 AC wielded): extra +2 AC against ranged attacks; you can attract projectiles aimed within 5 ft of you', { magico: true, sintonia: true }],
  ['scudo_attrazione_dardi', 'Resistenza ai danni degli attacchi a distanza; maledizione: gli attacchi a distanza entro 3 m si redirigono su di te', 'Resistance to damage from ranged attacks; curse: ranged attacks within 10 ft are redirected to you', { magico: true, sintonia: true }],
  ['scudo_incantesimo_guardiano', 'Vantaggio ai tiri salvezza contro incantesimi ed effetti magici; gli attacchi di incantesimo contro di te hanno svantaggio', 'Advantage on saving throws against spells and magical effects; spell attacks against you have disadvantage', { magico: true, sintonia: true }],
  ['amuleto_piani', 'Azione: prova di Intelligenza CD 15 per lanciare Spostamento Planare con precisione (fallimento: destinazione casuale o effetto imprevisto)', 'Action: DC 15 Intelligence check to cast Plane Shift precisely (failure: random destination or mishap)', { magico: true, sintonia: true }],
  ['amuleto_contro_individuazione', 'Non puoi essere bersaglio di incantesimi di divinazione né percepito da sensori magici di scrutamento', 'You cannot be targeted by divination magic or perceived through magical scrying sensors', { magico: true, sintonia: true }],
  ['apparato_granchio', 'Barile di metallo sigillato che diventa un granchio meccanico: cammina, nuota e si immerge fino a 270 m; CA 20, 200 PF; porta 2 creature Medie', 'Sealed metal barrel that becomes a mechanical crab: walks, swims and dives to 900 ft; AC 20, 200 HP; carries 2 Medium creatures', { magico: true, sintonia: false }],
  ['borsa_fagioli', 'Contiene 3d4 fagioli secchi: piantati nella terra producono un effetto magico casuale dopo 1 minuto (tabella della borsa)', 'Holds 3d4 dry beans: planted in earth they produce a random magical effect after 1 minute (bag\'s table)', { magico: true, sintonia: false }],
  ['borsa_divoratrice', 'Sembra una Borsa Conservante ma divora il contenuto; estrarre un oggetto ha il 50% di attirare la creatura in un altro piano', 'Looks like a Bag of Holding but devours its contents; retrieving an item has a 50% chance of pulling the creature to another plane', { magico: true, sintonia: false }],
  ['borsa_trucchi', 'Estrai una pallina di pelo e lanciale: diventa una bestia casuale (tabella per colore della borsa) che ti obbedisce per 1 ora; fino a 3 bestie, 1/giorno', 'Pull out a fuzzy ball and throw it: it becomes a random beast (table by bag color) that obeys you for 1 hour; up to 3 beasts, 1/day', { magico: true, sintonia: false }],
  ['zaino_pratico', 'Spazio extradimensionale (sacca centrale 0,5 m³/36 kg, laterali 0,15 m³/9 kg); l\'oggetto cercato è sempre in cima', 'Extradimensional space (central sack 2 cu ft/80 lb, side sacks 0.5 cu ft/20 lb); the item you seek is always on top', { magico: true, sintonia: false }],
  ['buco_portatile', 'Panno che diventa un buco extradimensionale cilindrico di 1,8 m di diametro e 3 m di profondità; ripiegato è senza peso', 'Cloth that unfolds into an extradimensional cylindrical hole 6 ft across and 10 ft deep; weightless when folded', { magico: true, sintonia: false }],
  ['pozzo_molti_mondi', 'Panno che apre un portale verso un altro mondo o piano (a caso la prima volta, poi lo stesso); 1/giorno', 'Cloth that opens a portal to another world or plane (random the first time, then the same one); 1/day', { magico: true, sintonia: false }],
  ['tappeto_volante', 'Vola a comando portando carico (velocità e capacità in base alla taglia del tappeto, es. 18 m e 90 kg per 90x150 cm)', 'Flies on command carrying a load (speed and capacity by carpet size, e.g. 60 ft and 200 lb for a 3x5 ft carpet)', { magico: true, sintonia: false }],
  ['ali_volo', 'Azione: ali che danno velocità di volo 18 m per 1 ora (ricarica in 1d12 ore)', 'Action: wings granting a flying speed of 60 ft for 1 hour (recharges in 1d12 hours)', { magico: true, sintonia: true }],
  ['mantello_aracnide', 'Resistenza ai danni da veleno, velocità di arrampicata pari alla camminata, cammini su pareti e soffitti; Ragnatela 2/giorno (CD 13)', 'Resistance to poison damage, climbing speed equal to walking, walk on walls and ceilings; Web 2/day (DC 13)', { magico: true, sintonia: true }],
  ['mantello_pipistrello', 'Vantaggio a Furtività; in penombra voli a 12 m tenendo i lembi; 1/giorno Metamorfosi in pipistrello per 1 ora', 'Advantage on Stealth; in dim light fly at 40 ft holding the edges; 1/day Polymorph into a bat for 1 hour', { magico: true, sintonia: true }],
  ['mantello_manta', 'Sott\'acqua: respiri e nuoti a 18 m con il cappuccio alzato', 'Underwater: breathe and swim at 60 ft with the hood up', { magico: true, sintonia: false }],
  ['mantello_saltimbanco', '1/giorno: Porta Dimensionale con una nuvola di fumo (puoi portare una creatura consenziente)', '1/day: Dimension Door in a puff of smoke (you may bring one willing creature)', { magico: true, sintonia: false }],
  ['mantello_resistenza_magica', 'Vantaggio a tutti i tiri salvezza contro gli incantesimi', 'Advantage on all saving throws against spells', { magico: true, sintonia: true }],
  ['veste_occhi', 'Vedi in tutte le direzioni: vantaggio a Percezione visiva, scurovisione 36 m, vedi invisibile ed etereo; svantaggio contro la luce intensa', 'See in all directions: advantage on sight-based Perception, darkvision 120 ft, see invisible and ethereal; disadvantage against bright light', { magico: true, sintonia: true }],
  ['veste_colori_scintillanti', 'Azione: motivi ipnotici per 1 minuto; chi ti guarda supera un TS Saggezza CD 14 o è Stordito (vantaggio ai TS contro di essa per chi la guarda)', 'Action: hypnotic patterns for 1 minute; creatures looking at you make a DC 14 Wisdom save or are Stunned', { magico: true, sintonia: true }],
  ['veste_stelle', 'Sei stelle ricamate: lanciale come Dardo Incantato potenziato; azione con una stella: Spostamento Planare verso il Piano Astrale (la stella rientra all\'alba)', 'Six embroidered stars: throw them as empowered Magic Missiles; action with one star: Plane Shift to the Astral Plane (star returns at dawn)', { magico: true, sintonia: true }],
  ['veste_arcimago', 'Se non indossi armature: CA 15 + Destrezza; +2 a CD dei TS e ai tiri per colpire con incantesimi; vantaggio ai TS contro gli incantesimi (colore in base all\'allineamento)', 'If you wear no armor: AC 15 + Dexterity; +2 to spell save DC and spell attack rolls; advantage on saves against spells (color by alignment)', { magico: true, sintonia: true }],
  ['veste_oggetti_utili', 'Toppe ricamate che diventano oggetti reali quando staccate (finestre, barche, pozioni, scale e altro, in base alla tabella)', 'Embroidered patches that become real objects when detached (windows, boats, potions, ladders and more, by table)', { magico: true, sintonia: false }],
  ['stivali_levitazione', 'Azione: lanci Levitazione su te stesso a volontà', 'Action: cast Levitation on yourself at will', { magico: true, sintonia: true }],
  ['stivali_andatura_salto', 'Velocità sul terreno +3 m (se non superiore) senza penalità per i carichi; i salti triplicano la distanza', 'Walking speed +10 ft (if not higher) unaffected by encumbrance; jumps triple their distance', { magico: true, sintonia: true }],
  ['stivali_terre_invernali', 'Resistenza ai danni da freddo; ignori il terreno difficile di ghiaccio e neve; sopporti il freddo fino a -45 °C', 'Resistance to cold damage; ignore difficult terrain from ice and snow; tolerate cold down to -50 °F', { magico: true, sintonia: true }],
  ['pantofole_ragno', 'Velocità di arrampicata pari alla camminata, anche su pareti e soffitti (mani libere); non funziona su superfici scivolose', 'Climbing speed equal to walking speed, even on walls and ceilings (hands free); does not work on slippery surfaces', { magico: true, sintonia: true }],
  ['guanti_afferrare_dardi', 'Reazione con una mano libera: riduci di 1d10 + Destrezza i danni di un attacco a distanza; se li azzeri, afferri il proiettile', 'Reaction with a free hand: reduce a ranged attack\'s damage by 1d10 + Dexterity; if reduced to 0, you catch the projectile', { magico: true, sintonia: true }],
  ['guanti_nuoto_arrampicata', 'Velocità di nuoto e di arrampicata di 9 m; +5 alle prove di Atletica per nuotare e arrampicare', 'Swimming and climbing speed of 30 ft; +5 to Athletics checks for swimming and climbing', { magico: true, sintonia: true }],
  ['guanti_ladro', 'Invisibili quando indossati: +5 a Rapidità di Mano e alle prove con gli arnesi da scasso', 'Invisible while worn: +5 to Sleight of Hand and to checks with thieves\' tools', { magico: true, sintonia: false }],
  ['bracciali_arco', 'Competenza con arco lungo e arco corto; +2 ai danni con le armi a distanza di quel tipo', 'Proficiency with longbow and shortbow; +2 damage with ranged attacks from such weapons', { magico: true, sintonia: true }],
  ['bracciali_difesa', '+2 alla Classe Armatura se non indossi armature né scudo', '+2 to Armor Class if you wear no armor and use no shield', { magico: true, sintonia: true }],
  ['spilla_schermo', 'Resistenza ai danni da forza e immunità a Dardo Incantato', 'Resistance to force damage and immunity to Magic Missile', { magico: true, sintonia: true }],
  ['cappello_camuffamento', 'Azione: lanci Camuffare Se Stesso a volontà', 'Action: cast Disguise Self at will', { magico: true, sintonia: true }],
  ['elmo_brillantezza', 'Gioielli magici: Palla di Fuoco, Muro di Fuoco, Luce Diurna dalle gemme; +1d6 danni da fuoco con le armi; resistenza al fuoco; luce a comando', 'Magical jewels: Fireball, Wall of Fire, Daylight from gems; +1d6 fire damage with weapons; resistance to fire; light on command', { magico: true, sintonia: true }],
  ['elmo_comprensione_linguaggi', 'Azione: lanci Comprensione dei Linguaggi a volontà', 'Action: cast Comprehend Languages at will', { magico: true, sintonia: false }],
  ['elmo_teletrasportazione', '3 cariche: lancia Teletrasporto (1 carica); recupera 1d3 cariche all\'alba', '3 charges: cast Teleport (1 charge); regains 1d3 charges at dawn', { magico: true, sintonia: true }],
  ['occhi_incantamento', 'Azione fissando una creatura entro 9 m: Charme su Persone (CD 13); 1/giorno per bersaglio', 'Action while gazing at a creature within 30 ft: Charm Person (DC 13); 1/day per target', { magico: true, sintonia: true }],
  ['occhi_vista_minuta', 'Vantaggio alle prove di Intelligenza (Indagare) entro 30 cm; vedi i dettagli fini senza ingrandimento', 'Advantage on Intelligence (Investigation) checks within 1 ft; see fine details without magnification', { magico: true, sintonia: false }],
  ['gemma_luminosita', '30 cariche: luce intensa 9 m, raggio abbagliante (TS Costituzione CD 15 o Accecato), lampo abbagliante in area (5 cariche)', '30 charges: bright light 30 ft, blinding ray (DC 15 Constitution save or Blinded), blinding flash in an area (5 charges)', { magico: true, sintonia: false }],
  ['gemma_visione_vera', '3 cariche: visione vera fino a 36 m per 10 minuti', '3 charges: truesight out to 120 ft for 10 minutes', { magico: true, sintonia: true }],
  ['pietra_ioun', 'Pietra orbitante intorno alla testa: effetto in base al tipo (riserva di incantesimi, caratteristiche, competenze, assorbimento e altro)', 'Stone orbiting your head: effect by type (spell reserve, abilities, proficiencies, absorption and more)', { magico: true, sintonia: true }],
  ['pietra_controllo_terra', 'Azione leggendo l\'iscrizione: evochi un elementale della terra (Concentrazione, fino a 1 ora); 1/giorno', 'Action while reading the inscription: summon an earth elemental (Concentration, up to 1 hour); 1/day', { magico: true, sintonia: false }],
  ['coppa_comando_acqua', 'Azione con la coppa piena d\'acqua: evochi un elementale dell\'acqua (Concentrazione, fino a 1 ora); 1/giorno', 'Action with the bowl filled with water: summon a water elemental (Concentration, up to 1 hour); 1/day', { magico: true, sintonia: false }],
  ['braciere_comando_fuoco', 'Azione con il braciere acceso: evochi un elementale del fuoco (Concentrazione, fino a 1 ora); 1/giorno', 'Action with the brazier lit: summon a fire elemental (Concentration, up to 1 hour); 1/day', { magico: true, sintonia: false }],
  ['incensiere_controllo_aria', 'Azione con l\'incensiere acceso: evochi un elementale dell\'aria (Concentrazione, fino a 1 ora); 1/giorno', 'Action with the censer lit: summon an air elemental (Concentration, up to 1 hour); 1/day', { magico: true, sintonia: false }],
  ['collana_adattamento', 'Respiri in qualsiasi ambiente (anche nel vuoto) e vantaggio ai TS contro gas e vapori dannosi inalati', 'Breathe in any environment (even a vacuum) and advantage on saves against inhaled gases and vapors', { magico: true, sintonia: true }],
  ['collana_palle_fuoco', 'Grani rimovibili da lanciare fino a 18 m: ciascuno esplode come Palla di Fuoco (livello in base al grano, CD 15)', 'Removable beads to throw up to 60 ft: each explodes as Fireball (level by bead, DC 15)', { magico: true, sintonia: false }],
  ['collana_grani_preghiera', 'Grani che lanciano incantesimi divini come azione bonus (Benedizione, Cura Ferite potenziato, Ristorare e altri in base ai grani presenti)', 'Beads that cast divine spells as a bonus action (Bless, empowered Cure Wounds, Restoration and others by bead present)', { magico: true, sintonia: true }],
  ['medaglione_pensieri', '3 cariche: lancia Individuazione dei Pensieri (CD 13)', '3 charges: cast Detect Thoughts (DC 13)', { magico: true, sintonia: true }],
  ['pendente_salute', 'Immune alle malattie (non puoi contrarle e quelle in corso sono soppresse)', 'Immune to disease (you cannot contract diseases and current ones are suppressed)', { magico: true, sintonia: false }],
  ['pendente_contro_veleno', 'Immunità ai danni da veleno e alla condizione Avvelenato', 'Immunity to poison damage and the Poisoned condition', { magico: true, sintonia: false }],
  ['pendente_chiusura_ferite', 'A 0 PF ti stabilizzi automaticamente; i Dadi Vita recuperano il doppio dei PF', 'At 0 HP you automatically stabilize; Hit Dice regain twice as many HP', { magico: true, sintonia: true }],
  ['cintura_affinita_nanica', 'Costituzione +2 (max 20), vantaggio a Carisma (Persuasione) con i nani, scurovisione 18 m, resistenza al veleno, leggi e parli il Nanico; 50% di farsi crescere la barba ogni notte (se non sei nano)', 'Constitution +2 (max 20), advantage on Charisma (Persuasion) with dwarves, darkvision 60 ft, poison resistance, read and speak Dwarvish; 50% chance to grow a beard overnight (if not a dwarf)', { magico: true, sintonia: true }],
  ['forza_impostata_23', 'Forza diventa 23 (Gigante del Gelo o di Pietra)', 'Strength set to 23 (Frost or Stone Giant)', { magico: true, sintonia: true }],
  ['forza_impostata_25', 'Forza diventa 25 (Gigante del Fuoco)', 'Strength set to 25 (Fire Giant)', { magico: true, sintonia: true }],
  ['forza_impostata_27', 'Forza diventa 27 (Gigante delle Nuvole)', 'Strength set to 27 (Cloud Giant)', { magico: true, sintonia: true }],
  ['forza_impostata_29', 'Forza diventa 29 (Gigante delle Tempeste)', 'Strength set to 29 (Storm Giant)', { magico: true, sintonia: true }],
  ['ferri_cavallo_velocita', 'Aumentano di 9 m la velocità sul terreno della cavalcatura', 'Increase the mount\'s walking speed by 30 ft', { magico: true, sintonia: false }],
  ['ferri_cavallo_zefiro', 'La cavalcatura si muove senza lasciare tracce, anche su acqua e vuoti, e non si stanca viaggiando', 'The mount moves without leaving tracks, even over water and gaps, and does not tire while traveling', { magico: true, sintonia: false }],
  ['manette_dimensionali', 'Bloccano viaggio dimensionale e teletrasporto della creatura ammanettata (prova di Forza o Destrezza CD 30 per liberarsi, 1 volta ogni 30 giorni)', 'Block dimensional travel and teleportation of the shackled creature (DC 30 Strength or Dexterity check to escape, once every 30 days)', { magico: true, sintonia: false }],
  ['bande_ferro_vincolo', 'Sfera di ferro lanciata a 18 m: attacco a distanza +10; se colpisce, la creatura è Intralciata dalle bande (prova di Forza CD 20 per liberarsi); 1/giorno', 'Iron sphere thrown at 60 ft: ranged attack +10; on a hit the creature is Restrained by the bands (DC 20 Strength check to break free); 1/day', { magico: true, sintonia: false }],
  ['fiaschetta_ferro', 'Contiene una creatura extraplanare: parola di comando, TS Saggezza CD 17 o è intrappolata; liberata, obbedisce per 1 ora; 1 uso a settimana', 'Holds an extraplanar creature: command word, DC 17 Wisdom save or it is trapped; once released it obeys for 1 hour; 1 use per week', { magico: true, sintonia: false }],
  ['bottiglia_efreeti', 'Aperta, libera un efreeti: 10% Desideri (3), altrimenti ti serve fedelmente per 1 ora; 1/giorno', 'When opened, releases an efreeti: 10% Wishes (3), otherwise it serves you faithfully for 1 hour; 1/day', { magico: true, sintonia: false }],
  ['bottiglia_fumo_perenne', 'Stappata emette una nube di fumo che cresce fino a 18 m di raggio (visione oscurata); tappata la nube si dissolve in 10 minuti', 'Uncorked it pours out a smoke cloud growing to a 60-ft radius (heavily obscured); corked, the cloud dissipates in 10 minutes', { magico: true, sintonia: false }],
  ['caraffa_acqua_infinita', 'Parole di comando: getto da 4 litri, fontana da 20 litri o geyser da 120 litri (spinta e danni a creature colpite)', 'Command words: 1-gallon stream, 5-gallon fountain, or 30-gallon geyser (push and damage to creatures hit)', { magico: true, sintonia: false }],
  ['cubo_forza', '6 facce attivabili a cariche: barriere che bloccano gas, esseri viventi, non viventi, incantesimi o tutto (36 cariche)', '6 activatable faces from charges: barriers blocking gases, living matter, nonliving matter, spells, or everything (36 charges)', { magico: true, sintonia: true }],
  ['cubo_portali', '6 facce legate a piani diversi: Porta Dimensionale verso quel piano o portale per creature di quel piano (3/giorno in totale)', '6 faces linked to different planes: Dimension Door toward that plane or a portal for creatures of that plane (3/day total)', { magico: true, sintonia: false }],
  ['fortezza_istantanea_daern', 'Azione: diventa una fortezza di adamantio 6x6x9 m (CA 20, 100 PF, porta e feritoie); ripiegabile a comando se vuota', 'Action: becomes an adamantine fortress 20x20x30 ft (AC 20, 100 HP, door and arrow slits); folds back on command if empty', { magico: true, sintonia: false }],
  ['barca_pieghevole', 'Scatola che diventa una barca da 3 m o una nave da 7,5 m con albero e cabina a seconda della parola di comando', 'Box that becomes a 10-ft boat or a 24-ft ship with mast and cabin depending on the command word', { magico: true, sintonia: false }],
  ['mazzo_molte_cose', 'Dichiara quante carte peschi e pescane entro 1 ora: effetti potentissimi e imprevedibili (tabella del mazzo); oltre il numero dichiarato, le carte volano via da sole', 'Declare how many cards you draw and draw them within 1 hour: extremely powerful, unpredictable effects (deck\'s table); beyond the declared number, cards fly out on their own', { magico: true, sintonia: false }],
  ['candela_invocazione', 'Accesa (4 ore): luce fioca 9 m, vantaggio a Percezione e prove legate all\'allineamento della candela; un chierico può lanciare Portale (1 volta)', 'Lit (4 hours): dim light 30 ft, advantage on Perception and checks tied to the candle\'s alignment; a cleric can cast Gate (once)', { magico: true, sintonia: true }],
  ['campana_apertura', '10 cariche: suonala verso una serratura o chiusura entro 36 m: si apre se apribile con chiave o sbarre', '10 charges: strike it toward a lock or closure within 120 ft: it opens if held by a lock, bar or latch', { magico: true, sintonia: false }],
  ['diadema_distruzione', '1/giorno: lancia Raggio Rovente (3 raggi, +5 a colpire)', '1/day: cast Scorching Ray (3 rays, +5 to hit)', { magico: true, sintonia: false }],
  ['sfera_cristallo', 'Azione: lanci Scrutare (CD 17) attraverso la sfera; varianti con lettura del pensiero, telepatia o visione vera', 'Action: cast Scrying (DC 17) through the ball; variants with thought reading, telepathy or truesight', { magico: true, sintonia: true }],
  ['specchio_intrappolamento_vita', '12 celle extradimensionali: chi si specchia entro 9 m supera un TS Carisma CD 15 o è intrappolato; parole di comando per mostrare o liberare i prigionieri', '12 extradimensional cells: creatures gazing within 30 ft make a DC 15 Charisma save or are trapped; command words to display or release prisoners', { magico: true, sintonia: false }],
  ['lanterna_rivelazione', 'Luce intensa 9 m e fioca +9 m: nella sua luce le creature e gli oggetti invisibili diventano visibili', 'Bright light 30 ft and dim +30 ft: within its light, invisible creatures and objects become visible', { magico: true, sintonia: false }],
  ['corno_distruzione', 'Azione: cono di tuono di 9 m, 5d6 danni da tuono (TS Costituzione CD 15 per dimezzare) e assordati; oggetti fragili danneggiati; 20% di esplosione', 'Action: 30-ft thunder cone, 5d6 thunder damage (DC 15 Constitution save for half) and deafened; fragile objects damaged; 20% chance of explosion', { magico: true, sintonia: false }],
  ['corno_valhalla', 'Azione: evochi spiriti berserker (numero in base al materiale del corno) che combattono per te 1 ora; 1 volta ogni 7 giorni', 'Action: summon berserker spirits (number by the horn\'s material) who fight for you for 1 hour; once every 7 days', { magico: true, sintonia: false }],
  ['flauti_infestazione', '3 cariche: melodia che Spaventa le creature a scelta entro 9 m (TS Saggezza CD 15), tranne chi conosce la parola di comando', '3 charges: melody that Frightens chosen creatures within 30 ft (DC 15 Wisdom save), except those who know the counter word', { magico: true, sintonia: false }],
  ['flauti_fogne', 'Azione suonando: attiri e controlli sciami di topi entro 45 m (prova di Carisma/Performance CD 10 a round); i topi incantati ti obbediscono', 'Action while playing: attract and control rat swarms within 150 ft (DC 10 Charisma/Performance check each round); charmed rats obey you', { magico: true, sintonia: true }],
  ['corda_arrampicata', 'Corda di 18 m che si annoda e si muove a comando: sale, si assicura e sostiene fino a 1.400 kg', '60-ft rope that knots and moves on command: climbs, fastens itself and holds up to 3,000 lb', { magico: true, sintonia: false }],
  ['corda_intralcio', 'Corda di 9 m lanciata fino a 6 m: Intralcia le creature in un raggio di 1,5 m (prova di Forza CD 15 o taglio per liberarsi); si rigenera', '30-ft rope thrown up to 20 ft: Restrains creatures in a 5-ft radius (DC 15 Strength check or cutting to escape); it regenerates', { magico: true, sintonia: false }],
  ['ventaglio_vento', 'Azione: lancia Folata (CD 13); usi ripetuti in giornata rischiano di strapparlo (30% cumulativo)', 'Action: cast Gust of Wind (DC 13); repeated uses in a day risk tearing it (cumulative 30%)', { magico: true, sintonia: false }],
  ['colla_sovrana', 'Incolla qualsiasi due oggetti in modo permanente (fa presa in 1 minuto); si scioglie solo con Olio dell\'Etereità, Solvente Universale o Desiderio', 'Permanently bonds any two objects (sets in 1 minute); dissolved only by Oil of Etherealness, Universal Solvent or Wish', { magico: true, sintonia: false }],
  ['unguento_keoghtom', 'Vasetto con 1d4+1 dosi: azione, la dose guarisce 2d8+2 PF e cura malattie e avvelenamento', 'Jar with 1d4+1 doses: action, a dose heals 2d8+2 HP and cures disease and poisoning', { magico: true, sintonia: false }],
  ['olio_scivolosita', 'Applicato (10 minuti): effetto di Libertà di Movimento per 8 ore; o versato copre 3 m come un incantesimo Grasso permanente', 'Applied (10 minutes): Freedom of Movement effect for 8 hours; or poured it covers 10 ft like a permanent Grease spell', { magico: true, sintonia: false }],
  ['olio_etereita', 'Applicato (10 minuti): effetto di Forma Eterea per 1 ora', 'Applied (10 minutes): Etherealness effect for 1 hour', { magico: true, sintonia: false }],
  ['olio_affilatura', 'Applicato a un\'arma tagliente o perforante (1 minuto): bonus +3 a colpire e ai danni per 1 ora', 'Applied to a slashing or piercing weapon (1 minute): +3 bonus to attack and damage rolls for 1 hour', { magico: true, sintonia: false }],
  ['pozione_amicizia_animali', 'Azione: lanci Amicizia con gli Animali (CD 13) per 1 ora', 'Action: cast Animal Friendship (DC 13) for 1 hour', { magico: true, sintonia: false }],
  ['pozione_chiaroveggenza', 'Azione: effetto di Chiaroveggenza (sensore invisibile in un luogo noto) per la durata dell\'incantesimo', 'Action: Clairvoyance effect (invisible sensor at a known location) for the spell\'s duration', { magico: true, sintonia: false }],
  ['pozione_scalata', 'Azione: velocità di arrampicata pari alla camminata e vantaggio alle prove di arrampicata per 1 ora', 'Action: climbing speed equal to walking speed and advantage on climbing checks for 1 hour', { magico: true, sintonia: false }],
  ['pozione_diminuzione', 'Azione: effetto Ridurre di Ingrandire/Ridurre per 1d4 ore', 'Action: Reduce effect of Enlarge/Reduce for 1d4 hours', { magico: true, sintonia: false }],
  ['pozione_forma_gassosa', 'Azione: effetto di Forma Gassosa per 1 ora (Concentrazione)', 'Action: Gaseous Form effect for 1 hour (Concentration)', { magico: true, sintonia: false }],
  ['pozione_crescita', 'Azione: effetto Ingrandire di Ingrandire/Ridurre per 1d4 ore', 'Action: Enlarge effect of Enlarge/Reduce for 1d4 hours', { magico: true, sintonia: false }],
  ['pozione_invulnerabilita', 'Azione: resistenza a tutti i danni per 1 minuto', 'Action: resistance to all damage for 1 minute', { magico: true, sintonia: false }],
  ['pozione_lunga_vita', 'Azione: la tua età fisica si riduce di 1d6+6 anni (minimo 13); usi ripetuti rischiano l\'effetto opposto (1% cumulativo)', 'Action: your physical age decreases by 1d6+6 years (minimum 13); repeated uses risk the opposite effect (cumulative 1%)', { magico: true, sintonia: false }],
  ['pozione_lettura_pensiero', 'Azione: effetto di Individuazione dei Pensieri per la durata dell\'incantesimo', 'Action: Detect Thoughts effect for the spell\'s duration', { magico: true, sintonia: false }],
  ['pozione_veleno', 'Sembra una pozione di guarigione: se bevuta, 3d6 danni da veleno e condizione Avvelenato (TS Costituzione CD 13)', 'Looks like a healing potion: if drunk, 3d6 poison damage and the Poisoned condition (DC 13 Constitution save)', { magico: true, sintonia: false }],
  ['filtro_amore', 'Chi la beve è Affascinato dalla prima creatura che vede entro 10 minuti, per 1 ora (se di specie e genere graditi)', 'The drinker is Charmed by the first creature seen within 10 minutes, for 1 hour (if of a species and gender it would find attractive)', { magico: true, sintonia: false }],
  ['pergamena_protezione', 'Azione leggendo la pergamena: barriera di 1,5 m per 5 minuti che respinge un tipo di creature (aberrazioni, celestiali, elementali, folletti, immondi o non morti)', 'Action while reading the scroll: 5-ft barrier for 5 minutes that repels one creature type (aberrations, celestials, elementals, fey, fiends or undead)', { magico: true, sintonia: false }],
  ['statuina_potere_meraviglioso', 'Statuina lanciata a terra: diventa la creatura vivente del suo tipo (corvo d\'argento, elefante di marmo, leoni d\'oro e altri) con usi e durate per tipo', 'Figurine thrown to the ground: becomes the living creature of its type (silver raven, marble elephant, golden lions and others) with uses and durations by type', { magico: true, sintonia: false }],
  ['gettone_piuma', 'Gettone di Quaal che diventa un oggetto reale (ancora, albero, ventaglio, frusta, barca-cigno, uccello) e poi scompare', 'Quaal\'s token that becomes a real object (anchor, tree, fan, whip, swan boat, bird) and then vanishes', { magico: true, sintonia: false }],
  ['faretra_ehlonna', 'Faretra extradimensionale: 60 frecce, 18 giavellotti e 6 armi lunghe in tre scomparti, peso fisso di 1 kg', 'Extradimensional quiver: 60 arrows, 18 javelins and 6 long weapons in three compartments, fixed weight of 2 lb', { magico: true, sintonia: false }],
  ['manuale_salute_corporea', 'Leggilo per 48 ore in 6 giorni: Costituzione +2 (anche il massimo); il libro perde la magia e la ritrova dopo un secolo', 'Read it for 48 hours over 6 days: Constitution +2 (maximum also increases); the book loses its magic and regains it after a century', { magico: true, sintonia: false }],
  ['manuale_esercizio', 'Leggilo per 48 ore in 6 giorni: Forza +2 (anche il massimo); il libro perde la magia e la ritrova dopo un secolo', 'Read it for 48 hours over 6 days: Strength +2 (maximum also increases); the book loses its magic and regains it after a century', { magico: true, sintonia: false }],
  ['manuale_golem', 'Contiene le istruzioni per costruire un golem (tipo in base al manuale); bruciato nelle polveri di creazione, il golem obbedisce al costruttore', 'Contains instructions to build a golem (type by manual); burned into the creation powders, the golem obeys its maker', { magico: true, sintonia: false }],
  ['manuale_rapidita', 'Leggilo per 48 ore in 6 giorni: Destrezza +2 (anche il massimo); il libro perde la magia e la ritrova dopo un secolo', 'Read it for 48 hours over 6 days: Dexterity +2 (maximum also increases); the book loses its magic and regains it after a century', { magico: true, sintonia: false }],
  ['tomo_pensiero_chiaro', 'Leggilo per 48 ore in 6 giorni: Intelligenza +2 (anche il massimo); il libro perde la magia e la ritrova dopo un secolo', 'Read it for 48 hours over 6 days: Intelligence +2 (maximum also increases); the book loses its magic and regains it after a century', { magico: true, sintonia: false }],
  ['tomo_comando_influenza', 'Leggilo per 48 ore in 6 giorni: Carisma +2 (anche il massimo); il libro perde la magia e la ritrova dopo un secolo', 'Read it for 48 hours over 6 days: Charisma +2 (maximum also increases); the book loses its magic and regains it after a century', { magico: true, sintonia: false }],
  ['tomo_comprensione', 'Leggilo per 48 ore in 6 giorni: Saggezza +2 (anche il massimo); il libro perde la magia e la ritrova dopo un secolo', 'Read it for 48 hours over 6 days: Wisdom +2 (maximum also increases); the book loses its magic and regains it after a century', { magico: true, sintonia: false }],
  ['sfera_annientamento', 'Sfera nera di 60 cm che annienta la materia a contatto; si controlla con una prova di Intelligenza (Arcano) CD 25 contro chi la muove', '2-ft black sphere that annihilates matter on contact; controlled with a DC 25 Intelligence (Arcana) check against whoever moves it', { magico: true, sintonia: false }],
];

export const EFFETTI_OGGETTO = EFFETTI_OGGETTO_DEF.map(([id, it, en]) => [id, it, en]);
export const EFFETTI_OGGETTO_MAGICI = new Set(EFFETTI_OGGETTO_DEF.filter(([, , , m]) => m?.magico).map(([id]) => id));
export const EFFETTI_OGGETTO_SINTONIA = new Set(EFFETTI_OGGETTO_DEF.filter(([, , , m]) => m?.sintonia).map(([id]) => id));

/** Riconosce l'effetto di gioco (SRD 2014) di un oggetto noto del catalogo. */

// Catalogo magico SRD 2014 (tabella di riconoscimento nomi IT/EN):
// [pattern sul nome, nome canonico, effettoMeccanico, richiedeSintonia]
const CATALOGO_MAGICO_TABELLA = [
  [/Ascia\s+del\s+Berserker|Berserker\s+Axe/i, 'Ascia del Berserker', 'ascia_berserker', true],
  [/Spada\s+Danzante|Dancing\s+Sword/i, 'Spada Danzante', 'spada_danzante', true],
  [/Spada\s+Difensore|Defender/i, 'Spada Difensore', 'spada_difensore', true],
  [/Ammazzadraghi|Dragon\s+Slayer/i, 'Ammazzadraghi', 'ammazzadraghi', false],
  [/Ammazzagiganti|Giant\s+Slayer/i, 'Ammazzagiganti', 'ammazzagiganti', false],
  [/Lama\s+della\s+Fortuna|Luck\s+Blade/i, 'Lama della Fortuna', 'lama_fortuna', true],
  [/Spada\s+delle\s+Nove\s+Vite|Nine\s+Lives\s+Stealer/i, 'Spada delle Nove Vite', 'spada_nove_vite', true],
  [/Arco\s+del\s+Giuramento|Oathbow/i, 'Arco del Giuramento', 'arco_giuramento', true],
  [/Spada\s+dell(?:’|')Acutezza|Sword\s+of\s+Sharpness/i, 'Spada dell\'Acutezza', 'spada_acutezza', true],
  [/Spada\s+del\s+Ferimento|Sword\s+of\s+Wounding/i, 'Spada del Ferimento', 'spada_ferimento', true],
  [/Spada\s+Rubavita|Sword\s+of\s+Life\s+Stealing/i, 'Spada Rubavita', 'spada_rubavita', false],
  [/Mazza\s+del\s+Terrore|Mace\s+of\s+Terror/i, 'Mazza del Terrore', 'mazza_terrore', false],
  [/Mazza\s+dello\s+Schianto|Mace\s+of\s+Smiting/i, 'Mazza dello Schianto', 'mazza_schianto', false],
  [/Martello\s+dei\s+Fulmini|Hammer\s+of\s+Thunderbolts/i, 'Martello dei Fulmini', 'martello_fulmini', true],
  [/Martello\s+Nanico\s+da\s+Lancio|Dwarven\s+Thrower/i, 'Martello Nanico da Lancio', 'martello_nanico_lancio', true],
  [/Giavellotto\s+del\s+Fulmine|Javelin\s+of\s+Lightning/i, 'Giavellotto del Fulmine', 'giavellotto_fulmine', false],
  [/Tridente\s+del\s+Comando\s+dei\s+Pesci|Trident\s+of\s+Fish\s+Command/i, 'Tridente del Comando dei Pesci', 'tridente_comando_pesci', true],
  [/Pugnale\s+del\s+Veleno|Dagger\s+of\s+Venom/i, 'Pugnale del Veleno', 'pugnale_veleno', false],
  [/Arma\s+Crudele|Vicious\s+Weapon/i, 'Arma Crudele', 'arma_crudele', false],
  [/Lama\s+del\s+Gelo|Frost\s+Brand/i, 'Lama del Gelo', 'lama_gelo', true],
  [/Vendicatore\s+Sacro|Holy\s+Avenger/i, 'Vendicatore Sacro', 'vendicatore_sacro', true],
  [/Freccia\s+Assassina|Arrow\s+of\s+Slaying/i, 'Freccia Assassina', 'freccia_assassina', false],
  [/Bacchetta\s+del\s+Vincolo|Wand\s+of\s+Binding/i, 'Bacchetta del Vincolo', 'bacchetta_vincolo', true],
  [/Bacchetta\s+di\s+Rilevamento\s+del\s+Nemico|Wand\s+of\s+Enemy\s+Detection/i, 'Bacchetta di Rilevamento del Nemico', 'bacchetta_rilevamento_nemico', false],
  [/Bacchetta\s+della\s+Paura|Wand\s+of\s+Fear/i, 'Bacchetta della Paura', 'bacchetta_paura', false],
  [/Bacchetta\s+di\s+Individuazione\s+del\s+Magico|Wand\s+of\s+Magic\s+Detection/i, 'Bacchetta di Individuazione del Magico', 'bacchetta_individuazione_magico', false],
  [/Bacchetta\s+della\s+Paralisi|Wand\s+of\s+Paralysis/i, 'Bacchetta della Paralisi', 'bacchetta_paralisi', false],
  [/Bacchetta\s+del\s+Polimorfismo|Wand\s+of\s+Polymorph/i, 'Bacchetta del Polimorfismo', 'bacchetta_polimorfismo', true],
  [/Bacchetta\s+dei\s+Segreti|Wand\s+of\s+Secrets/i, 'Bacchetta dei Segreti', 'bacchetta_segreti', false],
  [/bacchetta del mago da guerra|wand of the war mage/i, 'Bacchetta del Mago da Guerra', 'bacchetta_mago_guerra', true],
  [/Bacchetta\s+della\s+Ragnatela|Wand\s+of\s+Web/i, 'Bacchetta della Ragnatela', 'bacchetta_ragnatela', true],
  [/Bacchetta\s+delle\s+Meraviglie|Wand\s+of\s+Wonder/i, 'Bacchetta delle Meraviglie', 'bacchetta_meraviglie', false],
  [/Bastone\s+dell(?:’|')Incantamento|Staff\s+of\s+Charming/i, 'Bastone dell\'Incantamento', 'bastone_incantamento', true],
  [/Bastone\s+del\s+Fuoco|Staff\s+of\s+Fire/i, 'Bastone del Fuoco', 'bastone_fuoco', true],
  [/Bastone\s+del\s+Gelo|Staff\s+of\s+Frost/i, 'Bastone del Gelo', 'bastone_gelo', true],
  [/Bastone\s+della\s+Guarigione|Staff\s+of\s+Healing/i, 'Bastone della Guarigione', 'bastone_guarigione', true],
  [/Bastone\s+del\s+Colpire|Staff\s+of\s+Striking/i, 'Bastone del Colpire', 'bastone_colpire', true],
  [/Bastone\s+degli\s+Sciami\s+di\s+Insetti|Staff\s+of\s+Swarming\s+Insects/i, 'Bastone degli Sciami di Insetti', 'bastone_sciami_insetti', true],
  [/Bastone\s+del\s+Mago|Staff\s+of\s+the\s+Magi/i, 'Bastone del Mago', 'bastone_mago', true],
  [/Bastone\s+del\s+Tuono\s+e\s+del\s+Fulmine|Staff\s+of\s+Thunder\s+and\s+Lightning/i, 'Bastone del Tuono e del Fulmine', 'bastone_tuono_fulmine', true],
  [/Bastone\s+dell(?:’|')Avvizzimento|Staff\s+of\s+Withering/i, 'Bastone dell\'Avvizzimento', 'bastone_avvizzimento', true],
  [/Verga\s+dell(?:’|')Assorbimento|Rod\s+of\s+Absorption/i, 'Verga dell\'Assorbimento', 'verga_assorbimento', true],
  [/Verga\s+della\s+Vigilanza|Rod\s+of\s+Alertness/i, 'Verga della Vigilanza', 'verga_vigilanza', true],
  [/Verga\s+del\s+Dominio\s+Signorile|Rod\s+of\s+Lordly\s+Might/i, 'Verga del Dominio Signorile', 'verga_dominio_signorile', true],
  [/Verga\s+del\s+Comando|Rod\s+of\s+Rulership/i, 'Verga del Comando', 'verga_comando', true],
  [/Verga\s+della\s+Sicurezza|Rod\s+of\s+Security/i, 'Verga della Sicurezza', 'verga_sicurezza', false],
  [/Verga\s+Tentacolare|Tentacle\s+Rod/i, 'Verga Tentacolare', 'verga_tentacolare', true],
  [/Anello\s+dell(?:’|')Influenza\s+Animale|Ring\s+of\s+Animal\s+Influence/i, 'Anello dell\'Influenza Animale', 'anello_influenza_animale', false],
  [/Anello\s+dell(?:’|')Evocazione\s+del\s+Djinni|Ring\s+of\s+Djinni\s+Summoning/i, 'Anello dell\'Evocazione del Djinni', 'anello_djinni', true],
  [/Anello\s+del\s+Comando\s+Elementale|Ring\s+of\s+Elemental\s+Command/i, 'Anello del Comando Elementale', 'anello_comando_elementale', true],
  [/Anello\s+della\s+Caduta\s+Morbida|Ring\s+of\s+Feather\s+Falling/i, 'Anello della Caduta Morbida', 'anello_caduta_morbida', false],
  [/Anello\s+dell(?:’|')Azione\s+Libera|Ring\s+of\s+Free\s+Action/i, 'Anello dell\'Azione Libera', 'anello_azione_libera', true],
  [/Anello\s+del\s+Salto|Ring\s+of\s+Jumping/i, 'Anello del Salto', 'anello_salto', true],
  [/Anello\s+dello\s+Schermo\s+Mentale|Ring\s+of\s+Mind\s+Shielding/i, 'Anello dello Schermo Mentale', 'anello_schermo_mentale', true],
  [/Anello\s+delle\s+Stelle\s+Cadenti|Ring\s+of\s+Shooting\s+Stars/i, 'Anello delle Stelle Cadenti', 'anello_stelle_cadenti', true],
  [/Anello\s+dell(?:’|')Accumulo\s+di\s+Incantesimi|Ring\s+of\s+Spell\s+Storing/i, 'Anello dell\'Accumulo di Incantesimi', 'anello_accumulo_incantesimi', true],
  [/Anello\s+della\s+Riflessione\s+degli\s+Incantesimi|Ring\s+of\s+Spell\s+Turning/i, 'Anello della Riflessione degli Incantesimi', 'anello_riflessione_incantesimi', true],
  [/Anello\s+del\s+Nuoto|Ring\s+of\s+Swimming/i, 'Anello del Nuoto', 'anello_nuoto', false],
  [/Anello\s+della\s+Telecinesi|Ring\s+of\s+Telekinesis/i, 'Anello della Telecinesi', 'anello_telecinesi', true],
  [/Anello\s+dell(?:’|')Ariete|Ring\s+of\s+the\s+Ram/i, 'Anello dell\'Ariete', 'anello_ariete', true],
  [/Anello\s+dei\s+Tre\s+Desideri|Ring\s+of\s+Three\s+Wishes/i, 'Anello dei Tre Desideri', 'anello_tre_desideri', false],
  [/Anello\s+del\s+Calore|Ring\s+of\s+Warmth/i, 'Anello del Calore', 'anello_calore', true],
  [/Anello\s+del\s+Camminare\s+sull(?:’|')Acqua|Ring\s+of\s+Water\s+Walking/i, 'Anello del Camminare sull\'Acqua', 'anello_camminare_acqua', false],
  [/Anello\s+della\s+Visione\s+a\s+Raggi\s+X|Ring\s+of\s+X-ray\s+Vision/i, 'Anello della Visione a Raggi X', 'anello_raggi_x', true],
  [/Scudo\s+Animato|Animated\s+Shield/i, 'Scudo Animato', 'scudo_animato', true],
  [/Armatura\s+dell(?:’|')Invulnerabilità|Armor\s+of\s+Invulnerability/i, 'Armatura dell\'Invulnerabilità', 'armatura_invulnerabilita', true],
  [/Armatura\s+di\s+Resistenza|Armor\s+of\s+Resistance/i, 'Armatura di Resistenza', 'armatura_resistenza', true],
  [/Armatura\s+Adamantina|Adamantine\s+Armor/i, 'Armatura Adamantina', 'armatura_adamantina', false],
  [/Armatura\s+di\s+Mithral|Mithral\s+Armor/i, 'Armatura di Mithral', 'armatura_mithral', false],
  [/Armatura\s+del\s+Marinaio|Mariner(?:’|')s\s+Armor/i, 'Armatura del Marinaio', 'armatura_marinaio', false],
  [/Piastre\s+Naniche|Dwarven\s+Plate/i, 'Piastre Naniche', 'piastre_naniche', false],
  [/Cotta\s+Elfica|Elven\s+Chain/i, 'Cotta Elfica', 'cotta_elfica', false],
  [/Cotta\s+dell(?:’|')Efreeti|Efreeti\s+Chain/i, 'Cotta dell\'Efreeti', 'cotta_efreeti', true],
  [/Armatura\s+Demoniaca|Demon\s+Armor/i, 'Armatura Demoniaca', 'armatura_demoniaca', true],
  [/Armatura\s+a\s+Piastre\s+dell(?:’|')Etereità|Plate\s+Armor\s+of\s+Etherealness/i, 'Armatura a Piastre dell\'Etereità', 'armatura_etereita', true],
  [/Armatura\s+di\s+Scaglie\s+di\s+Drago|Dragon\s+Scale\s+Mail/i, 'Armatura di Scaglie di Drago', 'armatura_scaglie_drago', true],
  [/Scudo\s+Acchiappafrecce|Arrow-Catching\s+Shield/i, 'Scudo Acchiappafrecce', 'scudo_acchiappafrecce', true],
  [/Scudo\s+dell(?:’|')Attrazione\s+dei\s+Dardi|Shield\s+of\s+Missile\s+Attraction/i, 'Scudo dell\'Attrazione dei Dardi', 'scudo_attrazione_dardi', true],
  [/Scudo\s+dell(?:’|')Incantesimo\s+Guardiano|Spellguard\s+Shield/i, 'Scudo dell\'Incantesimo Guardiano', 'scudo_incantesimo_guardiano', true],
  [/Amuleto\s+dei\s+Piani|Amulet\s+of\s+the\s+Planes/i, 'Amuleto dei Piani', 'amuleto_piani', true],
  [/Amuleto\s+contro\s+Individuazione\s+e\s+Localizzazione|Amulet\s+of\s+Proof\s+against\s+Detection\s+and\s+Location/i, 'Amuleto contro Individuazione e Localizzazione', 'amuleto_contro_individuazione', true],
  [/Apparato\s+del\s+Granchio|Apparatus\s+of\s+the\s+Crab/i, 'Apparato del Granchio', 'apparato_granchio', false],
  [/Borsa\s+dei\s+Fagioli|Bag\s+of\s+Beans/i, 'Borsa dei Fagioli', 'borsa_fagioli', false],
  [/Borsa\s+Divoratrice|Bag\s+of\s+Devouring/i, 'Borsa Divoratrice', 'borsa_divoratrice', false],
  [/Borsa\s+dei\s+Trucchi|Bag\s+of\s+Tricks/i, 'Borsa dei Trucchi', 'borsa_trucchi', false],
  [/Zaino\s+Pratico|Handy\s+Haversack/i, 'Zaino Pratico', 'zaino_pratico', false],
  [/Buco\s+Portatile|Portable\s+Hole/i, 'Buco Portatile', 'buco_portatile', false],
  [/Pozzo\s+dei\s+Molti\s+Mondi|Well\s+of\s+Many\s+Worlds/i, 'Pozzo dei Molti Mondi', 'pozzo_molti_mondi', false],
  [/Tappeto\s+Volante|Carpet\s+of\s+Flying/i, 'Tappeto Volante', 'tappeto_volante', false],
  [/Ali\s+del\s+Volo|Wings\s+of\s+Flying/i, 'Ali del Volo', 'ali_volo', true],
  [/Mantello\s+dell(?:’|')Aracnide|Cloak\s+of\s+Arachnida/i, 'Mantello dell\'Aracnide', 'mantello_aracnide', true],
  [/Mantello\s+del\s+Pipistrello|Cloak\s+of\s+the\s+Bat/i, 'Mantello del Pipistrello', 'mantello_pipistrello', true],
  [/Mantello\s+della\s+Manta|Cloak\s+of\s+the\s+Manta\s+Ray/i, 'Mantello della Manta', 'mantello_manta', false],
  [/Mantello\s+del\s+Saltimbanco|Cape\s+of\s+the\s+Mountebank/i, 'Mantello del Saltimbanco', 'mantello_saltimbanco', false],
  [/Mantello\s+della\s+Resistenza\s+Magica|Mantle\s+of\s+Spell\s+Resistance/i, 'Mantello della Resistenza Magica', 'mantello_resistenza_magica', true],
  [/Veste\s+degli\s+Occhi|Robe\s+of\s+Eyes/i, 'Veste degli Occhi', 'veste_occhi', true],
  [/Veste\s+dei\s+Colori\s+Scintillanti|Robe\s+of\s+Scintillating\s+Colors/i, 'Veste dei Colori Scintillanti', 'veste_colori_scintillanti', true],
  [/Veste\s+delle\s+Stelle|Robe\s+of\s+Stars/i, 'Veste delle Stelle', 'veste_stelle', true],
  [/Veste\s+dell(?:’|')Arcimago|Robe\s+of\s+the\s+Archmagi/i, 'Veste dell\'Arcimago', 'veste_arcimago', true],
  [/Veste\s+degli\s+Oggetti\s+Utili|Robe\s+of\s+Useful\s+Items/i, 'Veste degli Oggetti Utili', 'veste_oggetti_utili', false],
  [/Stivali\s+della\s+Levitazione|Boots\s+of\s+Levitation/i, 'Stivali della Levitazione', 'stivali_levitazione', true],
  [/Stivali\s+dell(?:’|')Andatura\s+e\s+del\s+Salto|Boots\s+of\s+Striding\s+and\s+Springing/i, 'Stivali dell\'Andatura e del Salto', 'stivali_andatura_salto', true],
  [/Stivali\s+delle\s+Terre\s+Invernali|Boots\s+of\s+the\s+Winterlands/i, 'Stivali delle Terre Invernali', 'stivali_terre_invernali', true],
  [/Pantofole\s+dell(?:’|')Arrampicata\s+del\s+Ragno|Slippers\s+of\s+Spider\s+Climbing/i, 'Pantofole dell\'Arrampicata del Ragno', 'pantofole_ragno', true],
  [/Guanti\s+dell(?:’|')Afferrare\s+Dardi|Gloves\s+of\s+Missile\s+Snaring/i, 'Guanti dell\'Afferrare Dardi', 'guanti_afferrare_dardi', true],
  [/Guanti\s+del\s+Nuoto\s+e\s+dell(?:’|')Arrampicata|Gloves\s+of\s+Swimming\s+and\s+Climbing/i, 'Guanti del Nuoto e dell\'Arrampicata', 'guanti_nuoto_arrampicata', true],
  [/Guanti\s+del\s+Ladro|Gloves\s+of\s+Thievery/i, 'Guanti del Ladro', 'guanti_ladro', false],
  [/Bracciali\s+del\s+Tiro\s+con\s+l(?:’|')Arco|Bracers\s+of\s+Archery/i, 'Bracciali del Tiro con l\'Arco', 'bracciali_arco', true],
  [/Bracciali\s+della\s+Difesa|Bracers\s+of\s+Defense/i, 'Bracciali della Difesa', 'bracciali_difesa', true],
  [/Spilla\s+dello\s+Schermo|Brooch\s+of\s+Shielding/i, 'Spilla dello Schermo', 'spilla_schermo', true],
  [/Cappello\s+del\s+Camuffamento|Hat\s+of\s+Disguise/i, 'Cappello del Camuffamento', 'cappello_camuffamento', true],
  [/Elmo\s+della\s+Brillantezza|Helm\s+of\s+Brilliance/i, 'Elmo della Brillantezza', 'elmo_brillantezza', true],
  [/Elmo\s+della\s+Comprensione\s+dei\s+Linguaggi|Helm\s+of\s+Comprehending\s+Languages/i, 'Elmo della Comprensione dei Linguaggi', 'elmo_comprensione_linguaggi', false],
  [/Elmo\s+della\s+Teletrasportazione|Helm\s+of\s+Teleportation/i, 'Elmo della Teletrasportazione', 'elmo_teletrasportazione', true],
  [/Occhi\s+dell(?:’|')Incantamento|Eyes\s+of\s+Charming/i, 'Occhi dell\'Incantamento', 'occhi_incantamento', true],
  [/Occhi\s+della\s+Vista\s+Minuta|Eyes\s+of\s+Minute\s+Seeing/i, 'Occhi della Vista Minuta', 'occhi_vista_minuta', false],
  [/Gemma\s+della\s+Luminosità|Gem\s+of\s+Brightness/i, 'Gemma della Luminosità', 'gemma_luminosita', false],
  [/Gemma\s+della\s+Visione\s+Vera|Gem\s+of\s+Seeing/i, 'Gemma della Visione Vera', 'gemma_visione_vera', true],
  [/pietra di ioun|ioun stone/i, 'Pietra di Ioun', 'pietra_ioun', true],
  [/Pietra\s+del\s+Controllo\s+degli\s+Elementali\s+della\s+Terra|Stone\s+of\s+Controlling\s+Earth\s+Elementals/i, 'Pietra del Controllo degli Elementali della Terra', 'pietra_controllo_terra', false],
  [/Coppa\s+del\s+Comando\s+degli\s+Elementali\s+dell(?:’|')Acqua|Bowl\s+of\s+Commanding\s+Water\s+Elementals/i, 'Coppa del Comando degli Elementali dell\'Acqua', 'coppa_comando_acqua', false],
  [/Braciere\s+del\s+Comando\s+degli\s+Elementali\s+del\s+Fuoco|Brazier\s+of\s+Commanding\s+Fire\s+Elementals/i, 'Braciere del Comando degli Elementali del Fuoco', 'braciere_comando_fuoco', false],
  [/Incensiere\s+del\s+Controllo\s+degli\s+Elementali\s+dell(?:’|')Aria|Censer\s+of\s+Controlling\s+Air\s+Elementals/i, 'Incensiere del Controllo degli Elementali dell\'Aria', 'incensiere_controllo_aria', false],
  [/Collana\s+dell(?:’|')Adattamento|Necklace\s+of\s+Adaptation/i, 'Collana dell\'Adattamento', 'collana_adattamento', true],
  [/Collana\s+delle\s+Palle\s+di\s+Fuoco|Necklace\s+of\s+Fireballs/i, 'Collana delle Palle di Fuoco', 'collana_palle_fuoco', false],
  [/Collana\s+dei\s+Grani\s+di\s+Preghiera|Necklace\s+of\s+Prayer\s+Beads/i, 'Collana dei Grani di Preghiera', 'collana_grani_preghiera', true],
  [/Medaglione\s+dei\s+Pensieri|Medallion\s+of\s+Thoughts/i, 'Medaglione dei Pensieri', 'medaglione_pensieri', true],
  [/Pendente\s+della\s+Salute|Periapt\s+of\s+Health/i, 'Pendente della Salute', 'pendente_salute', false],
  [/Pendente\s+contro\s+il\s+Veleno|Periapt\s+of\s+Proof\s+against\s+Poison/i, 'Pendente contro il Veleno', 'pendente_contro_veleno', false],
  [/Pendente\s+della\s+Chiusura\s+delle\s+Ferite|Periapt\s+of\s+Wound\s+Closure/i, 'Pendente della Chiusura delle Ferite', 'pendente_chiusura_ferite', true],
  [/Cintura\s+dell(?:’|')Affinità\s+Nanica|Belt\s+of\s+Dwarvenkind/i, 'Cintura dell\'Affinità Nanica', 'cintura_affinita_nanica', true],
  [/Cintura\s+della\s+Forza\s+del\s+Gigante\s+delle\s+Colline|Belt\s+of\s+Hill\s+Giant\s+Strength/i, 'Cintura della Forza del Gigante delle Colline', 'forza_impostata_21', true],
  [/Cintura\s+della\s+Forza\s+del\s+Gigante\s+del\s+Gelo|Belt\s+of\s+Frost\s+Giant\s+Strength/i, 'Cintura della Forza del Gigante del Gelo', 'forza_impostata_23', true],
  [/Cintura\s+della\s+Forza\s+del\s+Gigante\s+di\s+Pietra|Belt\s+of\s+Stone\s+Giant\s+Strength/i, 'Cintura della Forza del Gigante di Pietra', 'forza_impostata_23', true],
  [/Cintura\s+della\s+Forza\s+del\s+Gigante\s+del\s+Fuoco|Belt\s+of\s+Fire\s+Giant\s+Strength/i, 'Cintura della Forza del Gigante del Fuoco', 'forza_impostata_25', true],
  [/Cintura\s+della\s+Forza\s+del\s+Gigante\s+delle\s+Nuvole|Belt\s+of\s+Cloud\s+Giant\s+Strength/i, 'Cintura della Forza del Gigante delle Nuvole', 'forza_impostata_27', true],
  [/Cintura\s+della\s+Forza\s+del\s+Gigante\s+delle\s+Tempeste|Belt\s+of\s+Storm\s+Giant\s+Strength/i, 'Cintura della Forza del Gigante delle Tempeste', 'forza_impostata_29', true],
  [/Ferri\s+di\s+Cavallo\s+della\s+Velocità|Horseshoes\s+of\s+Speed/i, 'Ferri di Cavallo della Velocità', 'ferri_cavallo_velocita', false],
  [/Ferri\s+di\s+Cavallo\s+dello\s+Zefiro|Horseshoes\s+of\s+a\s+Zephyr/i, 'Ferri di Cavallo dello Zefiro', 'ferri_cavallo_zefiro', false],
  [/Manette\s+Dimensionali|Dimensional\s+Shackles/i, 'Manette Dimensionali', 'manette_dimensionali', false],
  [/Bande\s+di\s+Ferro\s+del\s+Vincolo|Iron\s+Bands\s+of\s+Binding/i, 'Bande di Ferro del Vincolo', 'bande_ferro_vincolo', false],
  [/Fiaschetta\s+di\s+Ferro|Iron\s+Flask/i, 'Fiaschetta di Ferro', 'fiaschetta_ferro', false],
  [/Bottiglia\s+dell(?:’|')Efreeti|Efreeti\s+Bottle/i, 'Bottiglia dell\'Efreeti', 'bottiglia_efreeti', false],
  [/Bottiglia\s+del\s+Fumo\s+Perenne|Eversmoking\s+Bottle/i, 'Bottiglia del Fumo Perenne', 'bottiglia_fumo_perenne', false],
  [/Caraffa\s+dell(?:’|')Acqua\s+Infinita|Decanter\s+of\s+Endless\s+Water/i, 'Caraffa dell\'Acqua Infinita', 'caraffa_acqua_infinita', false],
  [/Cubo\s+di\s+Forza|Cube\s+of\s+Force/i, 'Cubo di Forza', 'cubo_forza', true],
  [/Cubo\s+dei\s+Portali|Cubic\s+Gate/i, 'Cubo dei Portali', 'cubo_portali', false],
  [/fortezza istantanea|instant fortress/i, 'Fortezza Istantanea di Daern', 'fortezza_istantanea_daern', false],
  [/Barca\s+Pieghevole|Folding\s+Boat/i, 'Barca Pieghevole', 'barca_pieghevole', false],
  [/Mazzo\s+delle\s+Molte\s+Cose|Deck\s+of\s+Many\s+Things/i, 'Mazzo delle Molte Cose', 'mazzo_molte_cose', false],
  [/Candela\s+dell(?:’|')Invocazione|Candle\s+of\s+Invocation/i, 'Candela dell\'Invocazione', 'candela_invocazione', true],
  [/Campana\s+dell(?:’|')Apertura|Chime\s+of\s+Opening/i, 'Campana dell\'Apertura', 'campana_apertura', false],
  [/Diadema\s+della\s+Distruzione|Circlet\s+of\s+Blasting/i, 'Diadema della Distruzione', 'diadema_distruzione', false],
  [/Sfera\s+di\s+Cristallo|Crystal\s+Ball/i, 'Sfera di Cristallo', 'sfera_cristallo', true],
  [/Specchio\s+dell(?:’|')Intrappolamento\s+della\s+Vita|Mirror\s+of\s+Life\s+Trapping/i, 'Specchio dell\'Intrappolamento della Vita', 'specchio_intrappolamento_vita', false],
  [/Lanterna\s+della\s+Rivelazione|Lantern\s+of\s+Revealing/i, 'Lanterna della Rivelazione', 'lanterna_rivelazione', false],
  [/Corno\s+della\s+Distruzione|Horn\s+of\s+Blasting/i, 'Corno della Distruzione', 'corno_distruzione', false],
  [/Corno\s+del\s+Valhalla|Horn\s+of\s+Valhalla/i, 'Corno del Valhalla', 'corno_valhalla', false],
  [/Flauti\s+dell(?:’|')Infestazione|Pipes\s+of\s+Haunting/i, 'Flauti dell\'Infestazione', 'flauti_infestazione', false],
  [/Flauti\s+delle\s+Fogne|Pipes\s+of\s+the\s+Sewers/i, 'Flauti delle Fogne', 'flauti_fogne', true],
  [/Corda\s+dell(?:’|')Arrampicata|Rope\s+of\s+Climbing/i, 'Corda dell\'Arrampicata', 'corda_arrampicata', false],
  [/Corda\s+dell(?:’|')Intralcio|Rope\s+of\s+Entanglement/i, 'Corda dell\'Intralcio', 'corda_intralcio', false],
  [/Ventaglio\s+del\s+Vento|Wind\s+Fan/i, 'Ventaglio del Vento', 'ventaglio_vento', false],
  [/Colla\s+Sovrana|Sovereign\s+Glue/i, 'Colla Sovrana', 'colla_sovrana', false],
  [/Unguento\s+di\s+Keoghtom|Keoghtom(?:’|')s\s+Ointment/i, 'Unguento di Keoghtom', 'unguento_keoghtom', false],
  [/Olio\s+della\s+Scivolosità|Oil\s+of\s+Slipperiness/i, 'Olio della Scivolosità', 'olio_scivolosita', false],
  [/Olio\s+dell(?:’|')Etereità|Oil\s+of\s+Etherealness/i, 'Olio dell\'Etereità', 'olio_etereita', false],
  [/Olio\s+dell(?:’|')Affilatura|Oil\s+of\s+Sharpness/i, 'Olio dell\'Affilatura', 'olio_affilatura', false],
  [/Pozione\s+dell(?:’|')Amicizia\s+con\s+gli\s+Animali|Potion\s+of\s+Animal\s+Friendship/i, 'Pozione dell\'Amicizia con gli Animali', 'pozione_amicizia_animali', false],
  [/Pozione\s+di\s+Chiaroveggenza|Potion\s+of\s+Clairvoyance/i, 'Pozione di Chiaroveggenza', 'pozione_chiaroveggenza', false],
  [/Pozione\s+di\s+Scalata|Potion\s+of\s+Climbing/i, 'Pozione di Scalata', 'pozione_scalata', false],
  [/Pozione\s+di\s+Diminuzione|Potion\s+of\s+Diminution/i, 'Pozione di Diminuzione', 'pozione_diminuzione', false],
  [/Pozione\s+di\s+Forma\s+Gassosa|Potion\s+of\s+Gaseous\s+Form/i, 'Pozione di Forma Gassosa', 'pozione_forma_gassosa', false],
  [/Pozione\s+di\s+Crescita|Potion\s+of\s+Growth/i, 'Pozione di Crescita', 'pozione_crescita', false],
  [/Pozione\s+di\s+Invulnerabilità|Potion\s+of\s+Invulnerability/i, 'Pozione di Invulnerabilità', 'pozione_invulnerabilita', false],
  [/Pozione\s+di\s+Lunga\s+Vita|Potion\s+of\s+Longevity/i, 'Pozione di Lunga Vita', 'pozione_lunga_vita', false],
  [/Pozione\s+di\s+Lettura\s+del\s+Pensiero|Potion\s+of\s+Mind\s+Reading/i, 'Pozione di Lettura del Pensiero', 'pozione_lettura_pensiero', false],
  [/Pozione\s+di\s+Veleno|Potion\s+of\s+Poison/i, 'Pozione di Veleno', 'pozione_veleno', false],
  [/Filtro\s+dell(?:’|')Amore|Philter\s+of\s+Love/i, 'Filtro dell\'Amore', 'filtro_amore', false],
  [/Pergamena\s+di\s+Protezione|Scroll\s+of\s+Protection/i, 'Pergamena di Protezione', 'pergamena_protezione', false],
  [/statuina del potere meraviglioso|figurine of wondrous power/i, 'Statuina del Potere Meraviglioso', 'statuina_potere_meraviglioso', false],
  [/gettone di piuma|feather token/i, 'Gettone di Piuma', 'gettone_piuma', false],
  [/Faretra\s+di\s+Ehlonna|Quiver\s+of\s+Ehlonna/i, 'Faretra di Ehlonna', 'faretra_ehlonna', false],
  [/Manuale\s+della\s+Salute\s+Corporea|Manual\s+of\s+Bodily\s+Health/i, 'Manuale della Salute Corporea', 'manuale_salute_corporea', false],
  [/Manuale\s+dell(?:’|')Esercizio\s+Redditizio|Manual\s+of\s+Gainful\s+Exercise/i, 'Manuale dell\'Esercizio Redditizio', 'manuale_esercizio', false],
  [/Manuale\s+dei\s+Golem|Manual\s+of\s+Golems/i, 'Manuale dei Golem', 'manuale_golem', false],
  [/Manuale\s+della\s+Rapidità\s+d(?:’|')Azione|Manual\s+of\s+Quickness\s+of\s+Action/i, 'Manuale della Rapidità d\'Azione', 'manuale_rapidita', false],
  [/Tomo\s+del\s+Pensiero\s+Chiaro|Tome\s+of\s+Clear\s+Thought/i, 'Tomo del Pensiero Chiaro', 'tomo_pensiero_chiaro', false],
  [/Tomo\s+della\s+Comando\s+e\s+dell(?:’|')Influenza|Tome\s+of\s+Leadership\s+and\s+Influence/i, 'Tomo della Comando e dell\'Influenza', 'tomo_comando_influenza', false],
  [/Tomo\s+della\s+Comprensione|Tome\s+of\s+Understanding/i, 'Tomo della Comprensione', 'tomo_comprensione', false],
  [/Sfera\s+dell(?:’|')Annientamento|Sphere\s+of\s+Annihilation/i, 'Sfera dell\'Annientamento', 'sfera_annientamento', false],
  [/munizione\s*\+1|ammunition\s*\+1/i, 'Munizione +1', 'arma_magica_1', false],
  [/munizione\s*\+2|ammunition\s*\+2/i, 'Munizione +2', 'arma_magica_2', false],
  [/munizione\s*\+3|ammunition\s*\+3/i, 'Munizione +3', 'arma_magica_3', false],
];

export function effettoOggettoNoto(nome, oggetto = null) {
  const n = String(nome || '').trim();
  const cat = String(oggetto?.categoria || '').trim().toLowerCase();
  const desc = String(oggetto?.descrizione || '').trim();

  // 1. Oggetti magici specifici (priorità massima)
  if (/guanti (?:del potere orchesco|della forza orchesca)/i.test(n)) {
    // conserva la variante già in uso (Forza/Potere): rinominarla ogni volta
    // la faceva oscillare con la sintonia salvata (mismatch → niente FOR 19)
    const nomeProprio = /della forza orchesca/i.test(n) ? 'Guanti della Forza Orchesca' : 'Guanti del Potere Orchesco';
    return { nome: nomeProprio, effettoMeccanico: 'forza_impostata_19', richiedeSintonia: true };
  }
  if (/fascia dell(?:’|')intelletto/i.test(n)) {
    return { nome: 'Fascia dell’Intelletto', effettoMeccanico: 'intelligenza_impostata_19', richiedeSintonia: true };
  }
  if (/amuleto della salute/i.test(n)) {
    return { nome: 'Amuleto della Salute', effettoMeccanico: 'costituzione_impostata_19', richiedeSintonia: true };
  }
  if (/mantello elfic|mantella elfic|cloak of elvenkind/i.test(n)) {
    return { nome: 'Mantello Elfico', effettoMeccanico: 'vantaggio_furtivita', richiedeSintonia: true };
  }
  if (/stivali elfic|boots of elvenkind/i.test(n)) {
    return { nome: 'Stivali Elfici', effettoMeccanico: 'stivali_elfici', richiedeSintonia: false };
  }
  if (/mantello dello spostamento|cloak of displacement/i.test(n)) {
    return { nome: 'Mantello dello Spostamento', effettoMeccanico: 'mantello_spostamento', richiedeSintonia: true };
  }
  if (/mantello (?:della |di )?prot(?:ezione|\.)?/i.test(n)) {
    return { nome: 'Mantello della Protezione', effettoMeccanico: 'classe_armatura_tiri_salvezza_1', richiedeSintonia: true };
  }
  if (/anello (?:della |di )?prot(?:ezione|\.)?/i.test(n)) {
    return { nome: 'Anello di Protezione', effettoMeccanico: 'classe_armatura_tiri_salvezza_1', richiedeSintonia: true };
  }
  if (/anello di elusione|ring of evasion/i.test(n)) {
    return { nome: 'Anello di Elusione', effettoMeccanico: 'anello_elusione', richiedeSintonia: true };
  }
  if (/anello di resistenza|ring of resistance/i.test(n)) {
    return { nome: 'Anello di Resistenza', effettoMeccanico: 'anello_resistenza', richiedeSintonia: true };
  }
  if (/anello di rigenerazione|ring of regeneration/i.test(n)) {
    return { nome: 'Anello di Rigenerazione', effettoMeccanico: 'anello_rigenerazione', richiedeSintonia: true };
  }
  if (/anello dell(?:’|')invisibilit|ring of invisibility/i.test(n)) {
    return { nome: 'Anello dell’Invisibilità', effettoMeccanico: 'anello_invisibilita', richiedeSintonia: true };
  }
  if (/pietra della fortuna|stone of good luck/i.test(n)) {
    return { nome: 'Pietra della Fortuna', effettoMeccanico: 'tiri_salvezza_1', richiedeSintonia: true };
  }
  if (/perla del pot(?:ere)?\.?/i.test(n)) {
    return { nome: 'Perla del Potere', effettoMeccanico: 'recupera_slot_3', richiedeSintonia: true };
  }
  if (/occhi dell(?:’|')aquila|eyes of the eagle/i.test(n)) {
    return { nome: 'Occhi dell’Aquila', effettoMeccanico: 'vantaggio_percezione_vista', richiedeSintonia: true };
  }
  if (/occhiali della notte|goggles of night/i.test(n)) {
    return { nome: 'Occhiali della Notte', effettoMeccanico: 'scurovisione_18m', richiedeSintonia: false };
  }
  if (/cintura della forza dei giganti|belt of giant strength/i.test(n)) {
    return { nome: 'Cintura della Forza dei Giganti', effettoMeccanico: 'forza_impostata_21', richiedeSintonia: true };
  }
  if (/stivali alati|winged boots/i.test(n)) {
    return { nome: 'Stivali Alati', effettoMeccanico: 'stivali_alati', richiedeSintonia: true };
  }
  if (/stivali della velocit|boots of speed/i.test(n)) {
    return { nome: 'Stivali della Velocità', effettoMeccanico: 'stivali_velocita', richiedeSintonia: true };
  }
  if (/elmo della telepatia|helm of telepathy/i.test(n)) {
    return { nome: 'Elmo della Telepatia', effettoMeccanico: 'elmo_telepatia', richiedeSintonia: true };
  }
  if (/scopa volante|broom of flying/i.test(n)) {
    return { nome: 'Scopa Volante', effettoMeccanico: 'scopa_volante', richiedeSintonia: false };
  }
  if (/bacchetta dei dardi incantati|wand of magic missiles/i.test(n)) {
    return { nome: 'Bacchetta dei Dardi Incantati', effettoMeccanico: 'bacchetta_dardi_incantati', richiedeSintonia: false };
  }
  if (/bacchetta delle palle di fuoco|wand of fireballs/i.test(n)) {
    return { nome: 'Bacchetta delle Palle di Fuoco', effettoMeccanico: 'bacchetta_palle_fuoco', richiedeSintonia: true };
  }
  if (/bacchetta dei fulmini|wand of lightning bolts/i.test(n)) {
    return { nome: 'Bacchetta dei Fulmini', effettoMeccanico: 'bacchetta_fulmini', richiedeSintonia: true };
  }
  if (/bastone dei boschi|staff of the woodlands/i.test(n)) {
    return { nome: 'Bastone dei Boschi', effettoMeccanico: 'bastone_boschi', richiedeSintonia: true };
  }
  if (/bastone del potere|staff of power/i.test(n)) {
    return { nome: 'Bastone del Potere', effettoMeccanico: 'bastone_potere', richiedeSintonia: true };
  }
  if (/spada fiammeggiante|flame tongue/i.test(n)) {
    return { nome: 'Spada Fiammeggiante', effettoMeccanico: 'spada_fiammeggiante', richiedeSintonia: true };
  }
  if (/spada solare|sun blade/i.test(n)) {
    return { nome: 'Spada Solare', effettoMeccanico: 'spada_solare', richiedeSintonia: true };
  }
  if (/spada vorpal|vorpal sword/i.test(n)) {
    return { nome: 'Spada Vorpal', effettoMeccanico: 'spada_vorpal', richiedeSintonia: true };
  }
  if (/mazza della distruzione|mace of disruption/i.test(n)) {
    return { nome: 'Mazza della Distruzione', effettoMeccanico: 'mazza_distruzione', richiedeSintonia: false };
  }
  if (/borsa conservante|bag of holding/i.test(n)) {
    return { nome: n, effettoMeccanico: 'borsa_conservante', richiedeSintonia: false };
  }


  // 1b. Catalogo magico SRD 2014 completo (tabella): armi, armature, anelli,
  // bacchette, bastoni, verghe e oggetti meravigliosi con nome proprio.
  for (const [patternCatalogo, nomeCatalogo, effettoCatalogo, sintoniaCatalogo] of CATALOGO_MAGICO_TABELLA) {
    if (patternCatalogo.test(n)) return { nome: nomeCatalogo, effettoMeccanico: effettoCatalogo, richiedeSintonia: sintoniaCatalogo };
  }

  // 2. Equipaggiamento magico +1 / +2 / +3 (PRIMA di armature/scudi/armi base!)
  if (/scudo\s*\+3/i.test(n)) return { nome: n, effettoMeccanico: 'classe_armatura_3', richiedeSintonia: false };
  if (/scudo\s*\+2/i.test(n)) return { nome: n, effettoMeccanico: 'classe_armatura_2', richiedeSintonia: false };
  if (/scudo\s*\+1/i.test(n)) return { nome: n, effettoMeccanico: 'classe_armatura_1', richiedeSintonia: false };
  if (/(?:armatura|corazza|cotta|giaco|cuoio)[^+]*\+3\b/i.test(n)) return { nome: n, effettoMeccanico: 'classe_armatura_3', richiedeSintonia: false };
  if (/(?:armatura|corazza|cotta|giaco|cuoio)[^+]*\+2\b/i.test(n)) return { nome: n, effettoMeccanico: 'classe_armatura_2', richiedeSintonia: false };
  if (/(?:armatura|corazza|cotta|giaco|cuoio)[^+]*\+1\b/i.test(n)) return { nome: n, effettoMeccanico: 'classe_armatura_1', richiedeSintonia: false };
  if (/arma\s*\+3/i.test(n)) return { nome: n, effettoMeccanico: 'arma_magica_3', richiedeSintonia: false };
  if (/arma\s*\+2/i.test(n)) return { nome: n, effettoMeccanico: 'arma_magica_2', richiedeSintonia: false };
  if (/arma\s*\+1/i.test(n)) return { nome: n, effettoMeccanico: 'arma_magica_1', richiedeSintonia: false };

  // 3. Pozioni, Antitossina, Unguenti e Pergamene
  if (/pozione di guarigione suprema/i.test(n)) return { nome: 'Pozione di Guarigione Suprema', effettoMeccanico: 'pozione_guarigione_suprema', richiedeSintonia: false };
  if (/pozione di guarigione superiore/i.test(n)) return { nome: 'Pozione di Guarigione Superiore', effettoMeccanico: 'pozione_guarigione_superiore', richiedeSintonia: false };
  if (/pozione di guarigione maggiore/i.test(n)) return { nome: 'Pozione di Guarigione Maggiore', effettoMeccanico: 'pozione_guarigione_maggiore', richiedeSintonia: false };
  if (/pozione di guarigione/i.test(n)) return { nome: 'Pozione di Guarigione', effettoMeccanico: 'pozione_guarigione', richiedeSintonia: false };
  if (/unguento (?:res\.?|di resistenza al) veleno/i.test(n)) return { nome: 'Unguento di Resistenza al Veleno', effettoMeccanico: 'unguento_resistenza_veleno', richiedeSintonia: false };
  if (/(?:^|\b)(?:poz\.?|pozione)?\s*(?:antitossina|antidoto|antitoxin)\b/i.test(n)) return { nome: 'Antitossina', effettoMeccanico: 'antitossina_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?resistenza al freddo/i.test(n)) return { nome: 'Pozione di Resistenza al Freddo', effettoMeccanico: 'resistenza_freddo_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?resistenza al fuoco/i.test(n)) return { nome: 'Pozione di Resistenza al Fuoco', effettoMeccanico: 'resistenza_fuoco_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?resistenza al veleno/i.test(n)) return { nome: 'Pozione di Resistenza al Veleno', effettoMeccanico: 'resistenza_veleno_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?resistenza/i.test(n)) return { nome: n, effettoMeccanico: 'resistenza_danno_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?respirare sott.?acqua/i.test(n)) return { nome: 'Pozione di Respirare sott’Acqua', effettoMeccanico: 'respirare_sottacqua_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?invisibilit/i.test(n)) return { nome: 'Pozione di Invisibilità', effettoMeccanico: 'pozione_invisibilita_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?forza (?:del|dei) gigant/i.test(n)) return { nome: 'Pozione di Forza del Gigante', effettoMeccanico: 'pozione_forza_gigante_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?eroismo/i.test(n)) return { nome: n, effettoMeccanico: 'pozione_eroismo_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?velocit/i.test(n)) return { nome: n, effettoMeccanico: 'pozione_velocita_1m', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?volo/i.test(n)) return { nome: n, effettoMeccanico: 'pozione_volo_1h', richiedeSintonia: false };
  if (/(?:pozione|poz\.) (?:di )?vitalit/i.test(n)) return { nome: n, effettoMeccanico: 'pozione_vitalita', richiedeSintonia: false };
  if (/elisir di salute|elixir of health/i.test(n)) return { nome: n, effettoMeccanico: 'elisir_salute', richiedeSintonia: false };
  if (/^pergamena\b/i.test(n)) return { nome: n, effettoMeccanico: 'pergamena_incantesimo', richiedeSintonia: false };

  // 4. Scudi e Armature base (SRD 2014)
  if (/scudo.*legnoferro/i.test(n)) return { nome: n, effettoMeccanico: 'scudo_legnoferro', richiedeSintonia: false };
  if (/^(?:scudo|shield)\b/i.test(n)) return { nome: n, effettoMeccanico: 'scudo_ca_2', richiedeSintonia: false };
  if (/corazza\s+(?:a|di)\s+piastre\s+da\s+torneo/i.test(n) || /^armatura\s+a\s+piastre\b/i.test(n)) {
    return { nome: n, effettoMeccanico: 'armatura_piastre', richiedeSintonia: false };
  }
  if (/corazza\s+(?:a|di)\s+piastre/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_corazza_piastre', richiedeSintonia: false };
  if (/mezza\s+armatura/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_mezza', richiedeSintonia: false };
  if (/(?:armatura|corazza)\s+(?:a|di)\s+scaglie/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_scaglie', richiedeSintonia: false };
  if (/giaco\s+di\s+maglia|corazza\s+di\s+maglia/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_giaco_maglia', richiedeSintonia: false };
  if (/cotta\s+di\s+maglia/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_cotta_maglia', richiedeSintonia: false };
  if (/(?:armatura|corazza)\s+a\s+strisce/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_strisce', richiedeSintonia: false };
  if (/armatura\s+ad\s+anelli/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_anelli', richiedeSintonia: false };
  if (/armatura\s+di\s+pelle/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_pelle', richiedeSintonia: false };
  if (/cuoio\s+borchiato/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_cuoio_borchiato', richiedeSintonia: false };
  if (/armatura\s+di\s+cuoio/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_cuoio', richiedeSintonia: false };
  if (/armatura\s+imbottita/i.test(n)) return { nome: n, effettoMeccanico: 'armatura_imbottita', richiedeSintonia: false };

  // 5. Focus da incantatore, componenti, libro degli incantesimi
  if (/focus\s+druidico|sonaglio.*agrifoglio|ramoscello\s+di\s+vischio/i.test(n) || (cat === 'focus' && /druidic/i.test(desc))) {
    return { nome: n, effettoMeccanico: 'focus_druidico', richiedeSintonia: false };
  }
  if (/focus\s+arcano/i.test(n) || (cat === 'focus' && /arcan/i.test(desc))) {
    return { nome: n, effettoMeccanico: 'focus_arcano', richiedeSintonia: false };
  }
  if (/simbolo\s+sacro/i.test(n) || (cat === 'focus' && /sacro|divin/i.test(desc))) {
    return { nome: n, effettoMeccanico: 'simbolo_sacro', richiedeSintonia: false };
  }
  if (cat === 'focus') {
    return { nome: n, effettoMeccanico: 'focus_arcano', richiedeSintonia: false };
  }
  if (/borsa\s+(?:per|da)\s+componenti/i.test(n)) return { nome: n, effettoMeccanico: 'borsa_componenti', richiedeSintonia: false };
  if (/libro\s+degli\s+incantesimi/i.test(n)) return { nome: n, effettoMeccanico: 'libro_incantesimi', richiedeSintonia: false };

  // 6. Strumenti, kit ed equipaggiamento da avventura con effetto di gioco (SRD 2014)
  if (/borsa\s+da\s+erborista|herbalism\s+kit/i.test(n)) return { nome: n, effettoMeccanico: 'borsa_erborista', richiedeSintonia: false };
  if (/borsa\s+del\s+guaritore|kit\s+da\s+sanitario|healer.?s\s+kit/i.test(n)) return { nome: n, effettoMeccanico: 'borsa_guaritore', richiedeSintonia: false };
  if (/arnesi\s+da\s+scasso|kit\s+da\s+scasso|thieves.?\s+tools/i.test(n)) return { nome: n, effettoMeccanico: 'arnesi_scasso', richiedeSintonia: false };
  if (/strumenti\s+da\s+avvelenatore|poisoner.?s\s+kit/i.test(n)) return { nome: n, effettoMeccanico: 'strumenti_avvelenatore', richiedeSintonia: false };
  if (/kit\s+da\s+travestimento|strumenti\s+da\s+camuffamento|disguise\s+kit/i.test(n)) return { nome: n, effettoMeccanico: 'kit_travestimento', richiedeSintonia: false };
  if (/kit\s+da\s+falsario|forgery\s+kit/i.test(n)) return { nome: n, effettoMeccanico: 'kit_falsario', richiedeSintonia: false };
  if (/strumenti\s+da\s+navigatore|navigator.?s\s+tools/i.test(n)) return { nome: n, effettoMeccanico: 'strumenti_navigatore', richiedeSintonia: false };
  if (/piede\s+di\s+porco|crowbar/i.test(n)) return { nome: n, effettoMeccanico: 'piede_di_porco', richiedeSintonia: false };
  if (/borsa\s+di\s+biglie|ball\s+bearings/i.test(n)) return { nome: n, effettoMeccanico: 'borsa_biglie', richiedeSintonia: false };
  if (/borsa\s+di\s+triboli|caltrops/i.test(n)) return { nome: n, effettoMeccanico: 'borsa_triboli', richiedeSintonia: false };
  if (/^torcia\b/i.test(n)) return { nome: n, effettoMeccanico: 'torcia_luce', richiedeSintonia: false };
  if (/lanterna\s+cieca/i.test(n)) return { nome: n, effettoMeccanico: 'lanterna_cieca', richiedeSintonia: false };
  if (/lanterna\s+schermabile/i.test(n)) return { nome: n, effettoMeccanico: 'lanterna_schermabile', richiedeSintonia: false };
  if (/^acciarino\b/i.test(n)) return { nome: n, effettoMeccanico: 'acciarino', richiedeSintonia: false };
  if (/^catena\b/i.test(n)) return { nome: n, effettoMeccanico: 'catena_3m', richiedeSintonia: false };
  if (/^corda\s+di\s+(?:canapa|seta)/i.test(n)) return { nome: n, effettoMeccanico: 'corda_15m', richiedeSintonia: false };
  if (/^(?:strumento\s+musicale|cornamusa|tamburo|flauto|liuto|lira|corno|zufolo)\b/i.test(n)) {
    return { nome: n, effettoMeccanico: 'strumento_musicale', richiedeSintonia: false };
  }
  if (/^(?:attrezzi\s+da|strumenti\s+da\s+calligrafo)/i.test(n)) {
    return { nome: n, effettoMeccanico: 'attrezzi_artigiano', richiedeSintonia: false };
  }

  return null;
}

/** Impostazioni note per oggetti con cariche o consumabili (pozioni, antitossine, unguenti, bacchette, kit). */
export function utilizziOggettoNoto(nome, oggetto = null) {
  const n = String(nome || '').trim();
  if (/perla del pot(?:ere)?\.?/i.test(n)) {
    return {
      nome: 'Perla del Potere',
      usi: 1, usiMax: 1, ricarica: 'alba',
      effetto: 'Azione Magica: recuperi uno slot incantesimo speso di 3° livello o inferiore. La Perla torna utilizzabile all’alba successiva.',
    };
  }
  if (/bacchetta dei dardi incantati/i.test(n)) {
    return {
      nome: 'Bacchetta dei Dardi Incantati',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: 'Azione: lanci Dardo Incantato (1 carica = 1° liv; +1 carica per livello di slot superiore; recupera 1d6+1 cariche all’alba).',
    };
  }
  if (/bacchetta delle palle di fuoco/i.test(n)) {
    return {
      nome: 'Bacchetta delle Palle di Fuoco',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: 'Azione: lanci Palla di Fuoco (CD 15; +1 livello per carica extra; recupera 1d6+1 cariche all’alba).',
    };
  }
  if (/bacchetta dei fulmini/i.test(n)) {
    return {
      nome: 'Bacchetta dei Fulmini',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: 'Azione: lanci Fulmine (CD 15; +1 livello per carica extra; recupera 1d6+1 cariche all’alba).',
    };
  }
  if (/anello di elusione/i.test(n)) {
    return {
      nome: 'Anello di Elusione',
      usi: 3, usiMax: 3, ricarica: 'alba',
      effetto: 'Reazione (1 carica): trasforma in successo un tiro salvezza su Destrezza fallito (recupera 1d3 cariche all’alba).',
    };
  }
  if (/bastone dei boschi/i.test(n)) {
    return {
      nome: 'Bastone dei Boschi',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche per lanciare incantesimi da druido (recupera 1d6+4 cariche all’alba).',
    };
  }
  if (/bastone del potere/i.test(n)) {
    return {
      nome: 'Bastone del Potere',
      usi: 20, usiMax: 20, ricarica: 'alba',
      effetto: '20 cariche per incantesimi e Colpo Potenziato (recupera 2d8+4 cariche all’alba).',
    };
  }
  if (/bacchetta del vincolo/i.test(n)) {
    return {
      nome: 'Bacchetta del Vincolo',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: Blocca Persone (2 cariche) o Blocca Mostri (5), CD 17 (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bacchetta della paralisi/i.test(n)) {
    return {
      nome: 'Bacchetta della Paralisi',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: raggio paralizzante, TS Costituzione CD 15 (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bacchetta della paura/i.test(n)) {
    return {
      nome: 'Bacchetta della Paura',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: Comando (1 carica) o Cono di Paura (2 cariche), CD 15 (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bacchetta del polimorfismo/i.test(n)) {
    return {
      nome: 'Bacchetta del Polimorfismo',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: Metamorfosi (6 cariche), CD 15 (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bacchetta dei segreti/i.test(n)) {
    return {
      nome: 'Bacchetta dei Segreti',
      usi: 3, usiMax: 3, ricarica: 'alba',
      effetto: '3 cariche: individua porte segrete e trappole entro 9 m (recupera 1d3 cariche all\'alba).',
    };
  }
  if (/bacchetta di individuazione del magico/i.test(n)) {
    return {
      nome: 'Bacchetta di Individuazione del Magico',
      usi: 3, usiMax: 3, ricarica: 'alba',
      effetto: '3 cariche: Individuazione del Magico senza componenti (recupera 1d3 cariche all\'alba).',
    };
  }
  if (/bacchetta di rilevamento del nemico/i.test(n)) {
    return {
      nome: 'Bacchetta di Rilevamento del Nemico',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: percepisci la creatura ostile più vicina entro 18 m per 1 minuto (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bacchetta delle meraviglie/i.test(n)) {
    return {
      nome: 'Bacchetta delle Meraviglie',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: effetto casuale dalla tabella della bacchetta (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bacchetta della ragnatela/i.test(n)) {
    return {
      nome: 'Bacchetta della Ragnatela',
      usi: 7, usiMax: 7, ricarica: 'alba',
      effetto: '7 cariche: Ragnatela (2 cariche), CD 15 (recupera 1d6+1 cariche all\'alba).',
    };
  }
  if (/bastone dell(?:’|')incantamento/i.test(n)) {
    return {
      nome: 'Bastone dell\'Incantamento',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: Charme su Persone, Comando, Comprensione dei Linguaggi (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone del fuoco/i.test(n)) {
    return {
      nome: 'Bastone del Fuoco',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: Mani Brucianti (1), Palla di Fuoco (3), Muro di Fuoco (4) (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone del gelo/i.test(n)) {
    return {
      nome: 'Bastone del Gelo',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: Nebbia (1), Tempesta di Ghiaccio (4), Muro di Ghiaccio (4), Cono di Freddo (5) (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone della guarigione/i.test(n)) {
    return {
      nome: 'Bastone della Guarigione',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: Cura Ferite (1+), Ristorare Inferiore (2), Cura Ferite di Massa (5) (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone del colpire/i.test(n)) {
    return {
      nome: 'Bastone del Colpire',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: fino a 3 a colpo, +1d6 danni da forza per carica (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone degli sciami di insetti/i.test(n)) {
    return {
      nome: 'Bastone degli Sciami di Insetti',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: nube di insetti (1), Invisibilità (2), Infestazione di Insetti (5) (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone dell(?:’|')avvizzimento/i.test(n)) {
    return {
      nome: 'Bastone dell\'Avvizzimento',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche: 3 a colpo per +2d10 necrotici e avvizzimento (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone del tuono e del fulmine/i.test(n)) {
    return {
      nome: 'Bastone del Tuono e del Fulmine',
      usi: 10, usiMax: 10, ricarica: 'alba',
      effetto: '10 cariche per le proprietà minori; Tuono 2/giorno, Fulmine 1/giorno (recupera 1d6+4 cariche all\'alba).',
    };
  }
  if (/bastone del mago/i.test(n)) {
    return {
      nome: 'Bastone del Mago',
      usi: 50, usiMax: 50, ricarica: 'alba',
      effetto: '50 cariche per incantesimi arcani; assorbe incantesimi a bersaglio (recupera 4d6 cariche all\'alba).',
    };
  }
  if (/anello dell(?:’|')ariete/i.test(n)) {
    return {
      nome: 'Anello dell\'Ariete',
      usi: 3, usiMax: 3, ricarica: 'alba',
      effetto: '3 cariche: ariete di forza a 18 m, 2d10 danni da forza per carica (recupera 1d3 cariche all\'alba).',
    };
  }
  if (/gemma della visione vera/i.test(n)) {
    return {
      nome: 'Gemma della Visione Vera',
      usi: 3, usiMax: 3, ricarica: 'alba',
      effetto: '3 cariche: visione vera 36 m per 10 minuti (recupera 1d3 cariche all\'alba).',
    };
  }
  if (/elmo della teletrasportazione/i.test(n)) {
    return {
      nome: 'Elmo della Teletrasportazione',
      usi: 3, usiMax: 3, ricarica: 'alba',
      effetto: '3 cariche: Teletrasporto (1 carica) (recupera 1d3 cariche all\'alba).',
    };
  }
  if (/cubo di forza/i.test(n)) {
    return {
      nome: 'Cubo di Forza',
      usi: 36, usiMax: 36, ricarica: 'alba',
      effetto: '36 cariche: facce barriera da 1 a 6 cariche (recupera 1d20 cariche all\'alba).',
    };
  }
  if (/campana dell(?:’|')apertura/i.test(n)) {
    return {
      nome: 'Campana dell\'Apertura',
      usi: 10, usiMax: 10, ricarica: 'manuale',
      effetto: '10 cariche totali: apre serrature e chiusure entro 36 m (le cariche non si ricaricano).',
    };
  }
  if (/borsa del guaritore|kit da sanitario|healer.?s kit/i.test(n)) {
    return {
      nome: n,
      usi: 10, usiMax: 10, ricarica: 'manuale',
      effetto: 'Azione (1 uso): stabilizza una creatura a 0 PF senza prova di Medicina.',
    };
  }
  if (/pozione di guarigione suprema/i.test(n)) {
    return {
      nome: 'Pozione di Guarigione Suprema',
      usi: 1, usiMax: 1, ricarica: 'consumabile',
      effetto: 'Azione bonus (5.5) / Azione (5.0): recuperi 10d4 + 20 PF.',
    };
  }
  if (/pozione di guarigione superiore/i.test(n)) {
    return {
      nome: 'Pozione di Guarigione Superiore',
      usi: 1, usiMax: 1, ricarica: 'consumabile',
      effetto: 'Azione bonus (5.5) / Azione (5.0): recuperi 8d4 + 8 PF.',
    };
  }
  if (/pozione di guarigione maggiore/i.test(n)) {
    return {
      nome: 'Pozione di Guarigione Maggiore',
      usi: 1, usiMax: 1, ricarica: 'consumabile',
      effetto: 'Azione bonus (5.5) / Azione (5.0): recuperi 4d4 + 4 PF.',
    };
  }
  if (/pozione di guarigione/i.test(n)) {
    return {
      nome: 'Pozione di Guarigione',
      usi: 1, usiMax: 1, ricarica: 'consumabile',
      effetto: 'Azione bonus (5.5) / Azione (5.0): recuperi 2d4 + 2 PF.',
    };
  }
  // Tutte le altre pozioni e consumabili analoghi (Resistenza, Respirare sott'Acqua, Antitossina, Unguenti, Elisir...)
  if (ePozioneOConsumabile(n, oggetto?.categoria)) {
    const info = analizzaPozione(n);
    return {
      nome: n,
      usi: 1, usiMax: 1, ricarica: 'consumabile',
      effetto: info?.descIt || `Consumabile: ${n}.`,
    };
  }
  return null;
}

// ===== PRESET DEGLI INCANTESIMI PREPARATI =====

function normalizzaNomeIncPreset(nome) {
  return String(nome || '')
    .trim()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

/**
 * Normalizza l'array `presetIncantesimi` salvato sulla scheda del personaggio.
 * Formato canonico: [{ id: string, nome: string, incantesimi: string[] }]
 * Tollera anche preset iniettati esternamente privi di `id`.
 */
export function normalizzaPresetIncantesimi(lista) {
  if (!Array.isArray(lista)) return [];
  const out = [];
  const visti = new Set();
  lista.forEach((p, idx) => {
    if (!p || typeof p !== 'object') return;
    const nome = String(p.nome || '').trim();
    if (!nome) return;
    const chiaveNome = nome.toLowerCase();
    if (visti.has(chiaveNome)) return;
    visti.add(chiaveNome);
    const incRaw = Array.isArray(p.incantesimi) ? p.incantesimi : [];
    const incSet = new Set();
    const incantesimi = [];
    for (const voce of incRaw) {
      const s = String(typeof voce === 'string' ? voce : (voce?.nome || '')).trim();
      if (!s) continue;
      const k = normalizzaNomeIncPreset(s);
      if (incSet.has(k)) continue;
      incSet.add(k);
      incantesimi.push(s);
    }
    const id = String(p.id || '').trim() || `preset-${idx + 1}-${chiaveNome.replace(/[^a-z0-9]+/g, '-').slice(0, 24)}`;
    out.push({ id, nome, incantesimi });
  });
  return out;
}

/**
 * Applica un preset di incantesimi preparati alla `incantesimiLista` del personaggio:
 * - Trucchetti (livello 0) e incantesimi bonus (`bonus: true`) restano invariati.
 * - Gli incantesimi di livello >= 1 non bonus presenti nel preset diventano `preparato: true`,
 *   tutti gli altri diventano `preparato: false`.
 * - Gli incantesimi nominati nel preset che non erano ancora nella lista del PG vengono
 *   aggiunti automaticamente come `preparato: true` (con i dettagli dal catalogo 5e se noti).
 */
export function applicaPresetIncantesimiLista(incantesimiLista, preset) {
  const lista = Array.isArray(incantesimiLista) ? incantesimiLista : [];
  const nomiPreset = Array.isArray(preset?.incantesimi) ? preset.incantesimi : [];
  const setPreset = new Set(nomiPreset.map(normalizzaNomeIncPreset).filter(Boolean));
  const presentiNonBonus = new Set();

  const aggiornata = lista.map((s) => {
    if (!s || Number(s.livello || 0) <= 0 || s.bonus) return s;
    const k = normalizzaNomeIncPreset(s.nome);
    presentiNonBonus.add(k);
    return { ...s, preparato: setPreset.has(k) };
  });

  // Eventuali incantesimi del preset non ancora presenti nella lista del PG (es. dal catalogo o iniettati da remoto)
  nomiPreset.forEach((nomeRaw, idx) => {
    const nome = String(nomeRaw || '').trim();
    const k = normalizzaNomeIncPreset(nome);
    if (!k || presentiNonBonus.has(k)) return;
    presentiNonBonus.add(k);
    const db = datiIncantesimo(nome);
    const liv = Number(db?.livello);
    if (!Number.isFinite(liv) || liv <= 0) return;
    const det = dettagliIncantesimo(db.nome || nome) || {};
    aggiornata.push({
      id: `preset-inc-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      ...det,
      nome: db.nome || nome,
      livello: liv,
      preparato: true,
    });
  });

  return aggiornata;
}

/** Vero se i preparati attuali (livello >= 1, non bonus) coincidono esattamente con il preset. */
export function presetCorrispondeAPreparati(incantesimiLista, preset) {
  const lista = Array.isArray(incantesimiLista) ? incantesimiLista : [];
  const nomiPreset = Array.isArray(preset?.incantesimi) ? preset.incantesimi : [];
  const setPreset = new Set(nomiPreset.map(normalizzaNomeIncPreset).filter(Boolean));
  const preparati = lista
    .filter((s) => s && Number(s.livello || 0) > 0 && !s.bonus && s.preparato !== false)
    .map((s) => normalizzaNomeIncPreset(s.nome))
    .filter(Boolean);
  const setPrep = new Set(preparati);
  if (setPrep.size !== setPreset.size) return false;
  for (const k of setPreset) if (!setPrep.has(k)) return false;
  return true;
}
