// Migrazioni "storiche" per i personaggi predefiniti del tavolo (Vaelion,
// Wendell, Elevorn, Flyora, Lyrian). Erano prima sparse dentro il caricamento
// del roster in App.jsx: spostate qui, tali e quali, per essere più facili da
// trovare, leggere e testare separatamente dal resto del caricamento.
//
// NON è un meccanismo generico di "personaggio predefinito": riconosce questi
// nomi specifici (case-insensitive) — o il loro id di seed, es. 'pg-vaelion' —
// e corregge/completa i loro dati quando mancano o sono rimasti indietro
// rispetto a un aggiornamento delle regole o dell'equipaggiamento di partenza.
//
// ATTENZIONE per chi riprende in mano il codice: il riconoscimento primario è
// per NOME, non per id stabile (l'id da solo non basta, perché un vecchio
// re-import può avergli assegnato un id diverso da 'pg-vaelion'). Se qualcuno
// al tavolo crea un personaggio chiamato per l'appunto "Vaelion" o "Wendell",
// queste funzioni gli applicheranno le stesse correzioni pensate per
// l'originale (es. forzare la sottoclasse a Circolo del Pastore). È un limite
// noto, non ancora corretto: stringere la condizione a "solo id" richiede
// prima di verificare, sui dati salvati reali, che l'id del personaggio vero
// sia davvero rimasto stabile nel tempo — altrimenti si rischia di smettere
// di correggere proprio l'originale.

import { VAELION_JSON, WENDELL_JSON, ELEVORN_JSON, FLYORA_JSON, LYRIAN_JSON } from './esempi.js';
import { RITRATTO_AQUILA_GIGANTE_VAELION } from './ritrattoAquilaVaelion.js';
import { applicaPresetIncantesimiLista, normalizzaPresetIncantesimi } from '../rules/regole.js';
import { datiIncantesimo } from './incantesimi.js';
import { INCANTESIMI_ARALDI } from './incantesimiAraldi.js';

export const FORMA_AQUILA_GIGANTE_VAELION = {
  attiva: true,
  nome: 'Aquila gigante',
  nomeEn: 'Giant Eagle',
  taglia: 'Grande',
  tipo: 'bestia',
  gs: '1',
  ca: 13,
  pfMax: 26,
  pfAttuali: 22,
  pfFormula: '4d10 + 4',
  velocita: { terra: 3, volo: 24 },
  car: {
    forza: 16,
    destrezza: 17,
    costituzione: 13,
    intelligenza: 8,
    saggezza: 14,
    carisma: 10,
  },
  abilita: 'Percezione +4',
  sensi: 'Percezione passiva 14',
  tratti: ['Vista acuta: vantaggio alle prove di Percezione basate sulla vista.'],
  azioni: [
    'Attacco multiplo: un becco e un artiglio.',
    'Becco: +5 al tiro per colpire, 1d6+3 danni perforanti.',
    'Artigli: +5 al tiro per colpire, 2d6+3 danni taglienti.',
  ],
  ritratto: RITRATTO_AQUILA_GIGANTE_VAELION,
};

/** Assicura equipaggiamento e sintonia corretti per i mantelli, la Perla e i Guanti di Vaelion. */
export function fixEquipaggiamentoVaelion(roster) {
  for (const k of Object.keys(roster.personaggi)) {
    const s = roster.personaggi[k];
    if (!s || !/vaelion/i.test(s.nome || '')) continue;
    if (Array.isArray(s.inventario)) {
      let haMantelloElfico = false;
      for (const o of s.inventario) {
        if (/mantello elfico|mantella elfic|cloak of elvenkind/i.test(o.nome || '')) {
          haMantelloElfico = true;
          o.equip = true;
          o.richiedeSintonia = true;
          o.effettoMeccanico = 'vantaggio_furtivita';
        } else if (/mantello (?:della |di )?prot/i.test(o.nome || '')) {
          // Il Mantello della Protezione resta nell'inventario ma NON è più
          // indossato: al suo posto Vaelion porta il Mantello Elfico.
          // effettoMeccanico e richiedeSintonia restano sulla voce: descrivono
          // l'oggetto e sono inerti finché non è equipaggiato e in sintonia.
          o.equip = false;
          o.richiedeSintonia = true;
          o.effettoMeccanico = 'classe_armatura_tiri_salvezza_1';
        } else if (/guanti/i.test(o.nome || '')) {
          o.equip = true;
          o.richiedeSintonia = true;
          o.effettoMeccanico = 'forza_impostata_19';
          if (/potere/i.test(o.nome || '')) o.nome = 'Guanti della Forza Orchesca';
        } else if (/perla del pot/i.test(o.nome || '')) {
          o.equip = true;
          o.richiedeSintonia = true;
        }
      }
      if (!haMantelloElfico) {
        s.inventario.push({
          id: 'v-inv-mantello-elfico',
          nome: 'Mantello Elfico',
          qta: 1,
          peso: 0.5,
          equip: true,
          effettoMeccanico: 'vantaggio_furtivita',
          richiedeSintonia: true,
          categoria: 'Oggetto Magico',
          descrizione: 'Vantaggio alle prove di Furtività per nascondersi; le prove di Saggezza (Percezione) per vederti hanno svantaggio.',
        });
      }
    }
    // Sintonia: lo slot del Mantello della Protezione passa al Mantello Elfico
    // (gli slot restano 3/3: Elfico, Perla del Potere, Guanti della Forza Orchesca).
    if (!Array.isArray(s.sintonia)) s.sintonia = [];
    s.sintonia = s.sintonia.filter((x) => !/mantello (?:della |di )?prot/i.test(String(x)));
    const defaultSintoniaVaelion = ['Mantello Elfico', 'Perla del Potere', 'Guanti della Forza Orchesca'];
    if (s.sintonia.length === 0) {
      s.sintonia = [...defaultSintoniaVaelion];
    } else {
      for (const voce of defaultSintoniaVaelion) {
        const normVoce = voce.toLowerCase();
        if (!s.sintonia.some((x) => String(x).toLowerCase().includes(normVoce.slice(0, 7)))) {
          if (s.sintonia.length < 3) s.sintonia.push(voce);
        }
      }
    }
  }
}

/** Migrazione Vaelion 5.0 (2014) & Circolo del Pastore. */
export function migrazioneRegoleVaelion(roster) {
  for (const k of Object.keys(roster.personaggi)) {
    const s = roster.personaggi[k];
    if (!s || !/vaelion/i.test(s.nome || '')) continue;
    if (s.versione === '2024') s.versione = '2014';
    if (s.sottoclasse === 'Circolo della Luna' || !s.sottoclasse) {
      s.sottoclasse = 'Circolo del Pastore';
    }
    if (Array.isArray(s.risorse)) {
      const isForma = (r) => /forma\s*(bestiale|selvatica)|wild\s*shape/i.test(r?.nome || '') || /forma-(bestiale|selvatica)/i.test(r?.id || '');
      const indiciForma = [];
      s.risorse.forEach((r, idx) => { if (isForma(r)) indiciForma.push(idx); });
      if (indiciForma.length > 0) {
        const usati = Math.max(...indiciForma.map((idx) => {
          const max = Math.max(0, Number(s.risorse[idx].max) || 0);
          return max - Math.max(0, Math.min(max, Number(s.risorse[idx].attuali) || 0));
        }));
        const maxUsi = 2; // Vaelion livello 10 Druido 2014
        const attuali = Math.max(0, maxUsi - usati);
        const primo = indiciForma[0];
        s.risorse[primo] = {
          ...s.risorse[primo],
          id: 'auto-druido-forma-selvatica',
          nome: 'Forma Selvatica',
          max: maxUsi,
          attuali,
          reset: 'breve',
        };
        if (indiciForma.length > 1) {
          const toRemove = new Set(indiciForma.slice(1));
          s.risorse = s.risorse.filter((_, idx) => !toRemove.has(idx));
        }
      }
      const hasTotem = s.risorse.some((r) => /totem spirituale/i.test(r.nome || ''));
      if (!hasTotem) {
        s.risorse.push({ nome: 'Totem Spirituale (Aura)', max: 1, attuali: 1, reset: 'Breve' });
      }
    }
    if (Array.isArray(s.incantesimiLista)) {
      // Rimuovi 'Folata' se presente nei trucchetti di Vaelion (i canonici sono Frusta di Spine, Guida, Morsa del Gelo)
      s.incantesimiLista = s.incantesimiLista.filter((inc) => !(inc.livello === 0 && /^folata$/i.test(String(inc.nome || '').trim())));
      // Randello Incantato DISATTIVATO per Vaelion (decisione di Samuele,
      // ribadita 2026-12-18): non ha randello ne' bastone ferrato, quindi
      // il trucchetto esce del tutto dalla sua lista — non preparabile,
      // non lanciabile, non visibile tra trucchi e azioni — e con lui
      // l'attacco incantato salvato. Forzatura a ogni caricamento, come
      // competenze e preparati qui intorno.
      s.incantesimiLista = s.incantesimiLista.filter((inc) => !/randello incantato|shillelagh/i.test(String(inc.nome || '')));
      if (Array.isArray(s.attacchi)) {
        s.attacchi = s.attacchi.filter((a) => !/randello incantato|shillelagh/i.test(a.nome || ''));
      }
      for (const inc of s.incantesimiLista) {
        if (typeof inc.note === 'string' && /lista ampliata araldi/i.test(inc.note)) {
          inc.note = 'Lista ampliata Araldi: 1 Segreto/liv (+1 Debito)';
        }
      }
    }
    if (s.maxTrucchetti === 5) s.maxTrucchetti = 0;
    // Il +3 m di velocità della "Maschera" (Potere del Patrono) non è più una regola della campagna.
    if (Array.isArray(s.poteri)) {
      s.poteri = s.poteri.map((p) => (Array.isArray(p?.modificatori) && p.modificatori.some((m) => m?.bersaglio === 'velocita' && /maschera/i.test(String(m?.fonte || '')))
        ? { ...p, modificatori: p.modificatori.filter((m) => !(m?.bersaglio === 'velocita' && /maschera/i.test(String(m?.fonte || '')))) }
        : p));
    }
    // Elfo dei Boschi: velocità base 10,5 m (35 ft) in entrambe le edizioni; la 9 m era un errore.
    if (s.velocita === 9) s.velocita = 10.5;

    // Competenze abilità di Vaelion (decisione di Samuele, 2026-12-18):
    // competenti SOLO Arcano, Medicina, Natura, Percezione e Religione
    // (valore 1 = competenza semplice). Tutte le altre abilità a 0: in
    // particolare Intuizione torna al solo modificatore di Saggezza (+5) e
    // Addestrare Animali perde competenza E stella di classe/razza (da 2
    // a 0: +5, niente stella). Forzatura a ogni caricamento, come le altre
    // correzioni permanenti di questa migrazione: vale per la scheda
    // salvata e resta dopo ricariche e sincronizzazioni. I tiri salvezza
    // (s.tiriSalvezza) NON sono abilità e non si toccano; i badge di
    // vantaggio (Voce nell'Ombra su Intuizione, Affabilità su Inganno /
    // Intimidire / Persuasione) sono vantaggi, non competenze, e restano.
    if (s.abilita && typeof s.abilita === 'object') {
      const competentiVaelion = new Set(['arcano', 'medicina', 'natura', 'percezione', 'religione']);
      for (const chiave of Object.keys(s.abilita)) {
        s.abilita[chiave] = competentiVaelion.has(chiave) ? 1 : 0;
      }
      for (const chiave of competentiVaelion) {
        if (!(chiave in s.abilita)) s.abilita[chiave] = 1;
      }
    }


    // Incantesimi preparati di Vaelion per l'Underdark (decisione di
    // Samuele, 2026-12-18; lista RIVISTA la sera stessa, v4.140.12):
    // 16 incantesimi coi nomi ufficiali italiani 2014 del catalogo,
    // distribuiti 3/3/3/3/2/2 sui livelli 1-6. La prima lista aveva sei
    // incantesimi di 6° per un solo slot, nessun 4° livello e
    // Scurovisione — inutile per un elfo dei boschi, che vede al buio
    // di suo: fuori dai preparati (resta in catalogo). Entrano Evoca
    // Animali, Liberta' di Movimento, Evoca Creature Boschive,
    // Metamorfosi e Reincarnazione. Forzatura a ogni caricamento, come
    // le competenze qui sopra: vale per la scheda salvata e resta dopo
    // ricariche e sincronizzazioni. I trucchetti (livello 0) NON si
    // toccano; i bonus della Lista ampliata Araldi NON si toccano (si
    // lanciano con Segreti/Debito e non contano nel tetto di 16). Le
    // voci salvate coi vecchi nomi vengono rinominate col nome canonico
    // del catalogo; le voci della lista che mancano nella scheda
    // vengono aggiunte dai dati del catalogo (tutti e 16 sono in
    // catalogo, verificato nome per nome).
    if (Array.isArray(s.incantesimiLista)) {
      const PREPARATI_UNDERDARK_VAELION = [
        ['Cura Ferite', 1, {}], ['Parola Guaritrice', 1, {}], ['Bacche Benefiche', 1, {}],
        ['Passare Senza Tracce', 2, {}], ['Ristorare Inferiore', 2, {}], ['Protezione dai Veleni', 2, {}],
        ['Luce Diurna', 3, {}], ['Fondersi nella Pietra', 3, {}], ['Evoca Animali', 3, {}],
        ['Libertà di Movimento', 4, {}], ['Evoca Creature Boschive', 4, {}], ['Metamorfosi', 4, {}],
        ['Cura Ferite di Massa', 5, {}], ['Reincarnazione', 5, {}],
        ['Guarigione', 6, {}], ['Scopri il Percorso', 6, {}],
      ];
      const setUnderdark = new Set(PREPARATI_UNDERDARK_VAELION.map(([n]) => n.toLowerCase()));
      const eBonusAraldi = (inc) => inc.bonus === true
        || String(inc.id || '').startsWith('araldi-')
        || /araldi/i.test(inc.note || '')
        || INCANTESIMI_ARALDI.some(([n]) => n.toLowerCase() === String(inc.nome || '').trim().toLowerCase());
      // 1) Rinomina le voci salvate coi nomi canonici del catalogo.
      const rinominaAraldi = { 'Ammaliare Persone': 'Charme su Persone', 'Camuffarsi': 'Camuffare Se Stesso', 'Storia Leggendaria': 'Conoscenza delle Leggende' };
      for (const inc of s.incantesimiLista) {
        const nomeSalvato = String(inc.nome || '').trim();
        if (rinominaAraldi[nomeSalvato]) inc.nome = rinominaAraldi[nomeSalvato];
        else {
          const d = datiIncantesimo(nomeSalvato);
          if (d && d.nome && d.nome !== inc.nome) inc.nome = d.nome;
        }
      }
      // 2) Flag preparato: solo i 16 della lista (livello >= 1, non bonus).
      for (const inc of s.incantesimiLista) {
        if (Number(inc.livello || 0) <= 0 || eBonusAraldi(inc)) continue;
        inc.preparato = setUnderdark.has(String(inc.nome || '').trim().toLowerCase());
      }
      // 3) Aggiungi le voci della lista che mancano nella scheda.
      const presenti = new Set(s.incantesimiLista.map((inc) => String(inc.nome || '').trim().toLowerCase()));
      for (const [nome, liv, extra] of PREPARATI_UNDERDARK_VAELION) {
        if (presenti.has(nome.toLowerCase())) continue;
        const d = datiIncantesimo(nome) || {};
        s.incantesimiLista.push({
          id: `vaelion-underdark-${nome.toLowerCase().replace(/[^a-z]+/g, '-')}`,
          livello: liv,
          nome,
          tempo: d.tempo || extra.tempo || '1 Azione',
          gittata: d.gittata || extra.gittata || '',
          note: '',
          scuola: d.scuola || extra.scuola || '',
          area: d.area || '',
          danno: d.danno || '',
          tipoDanno: d.tipoDanno || '',
          preparato: true,
          conc: Boolean(d.conc),
          rituale: Boolean(d.rituale),
        });
      }
    }

    // Livello e PF massimi di Vaelion (Samuele, 2026-12-21): Druido di
    // livello 11 (PE 85.000 = soglia esatta dell'11) e PF massimi 73.
    // Il livello vive in s.livello, la fonte unica da cui l'app deriva
    // slot, CD incantesimi e numero di preparabili: una copia
    // sincronizzata rimasta a un livello vecchio (in app compariva «2»)
    // viene riallineata qui a ogni caricamento, finché i PE sono da
    // livello 11 e il livello segnato è più basso. Stessa cosa per
    // pfMax fermo a 71: portato a 73. I PF attuali NON si toccano
    // (il danno subito resta).
    if (Number(s.pe || 0) >= 85000 && Number(s.livello || 0) < 11) s.livello = 11;
    if (Array.isArray(s.classi)) {
      for (const c of s.classi) {
        if (/druido/i.test(c?.classe || c?.nome || '') && Number(s.pe || 0) >= 85000 && Number(c.livello || 0) < 11) c.livello = 11;
      }
    }
    if (Number(s.pfMax) === 71) s.pfMax = 73;

    // Garantisci specie Elfo dei Boschi (evita razze errate come Tiefling)
    if (s.specie !== 'Elfo dei Boschi') {
      s.specie = 'Elfo dei Boschi';
      s.taglia = 'Media';
    }
    // Rimuovi qualsiasi tratto o residuo Tiefling o voci spurie ("grazia del velo")
    const patternSpurio = /tiefling|infernale|ultraterrena|grazia\s*del\s*velo/i;
    if (!s.trattiSpecie || !s.trattiSpecie.includes('Maschera della Selva') || patternSpurio.test(s.trattiSpecie)) {
      s.trattiSpecie = VAELION_JSON.trattiSpecie;
    }
    if (typeof s.privilegi === 'string' && patternSpurio.test(s.privilegi)) {
      s.privilegi = s.privilegi.split('\n').filter((l) => !patternSpurio.test(l)).join('\n');
    }
    if (typeof s.privilegiSottoclasse === 'string' && patternSpurio.test(s.privilegiSottoclasse)) {
      s.privilegiSottoclasse = s.privilegiSottoclasse.split('\n').filter((l) => !patternSpurio.test(l)).join('\n');
    }
    if (typeof s.talenti === 'string' && patternSpurio.test(s.talenti)) {
      s.talenti = s.talenti.split('\n').filter((l) => !patternSpurio.test(l)).join('\n');
    }
    if (Array.isArray(s.poteri)) {
      s.poteri = s.poteri.filter((p) => !patternSpurio.test(p?.nome || '') && !patternSpurio.test(p?.descrizione || ''));
      // Ripristino e protezione Debito di Vaelion (evita azzeramento da bug max: 0)
      const eDeb = (c) => String(c?.nome || '').trim().toLowerCase() === 'debito';
      let debAttuale = 0;
      for (const p of s.poteri) {
        for (const c of (p?.contatori || [])) {
          if (eDeb(c)) {
            const v = Number(c?.attuali) || 0;
            if (v > debAttuale) debAttuale = v;
          }
        }
      }
      if (Array.isArray(s.risorse)) {
        for (const r of s.risorse) {
          if (eDeb(r)) {
            const v = Number(r?.attuali) || 0;
            if (v > debAttuale) debAttuale = v;
          }
        }
      }
      // Se era azzerato dal bug, ripristina a 6 (il valore raggiunto nella campagna)
      const valoreFinale = debAttuale <= 0 ? 6 : debAttuale;
      s.poteri = s.poteri.map((p) => ({
        ...p,
        contatori: (p?.contatori || []).map((c) => (eDeb(c) ? { ...c, attuali: valoreFinale, max: null } : c)),
      }));
      if (Array.isArray(s.risorse)) {
        s.risorse = s.risorse.map((r) => (eDeb(r) ? { ...r, attuali: valoreFinale, max: null, reset: 'manuale' } : r));
      }
    }

    // Ripristino Forma Selvatica "Aquila gigante" rimossa dal bug di normalizzazione sync/import
    const isCampagnaVaelion =
      Number(s.pe) >= 75000 ||
      s.allineamento === 'Neutrale Buono' ||
      Number(s.pfAttuali) === 16 ||
      Number(s.pfAttuali) === 61 ||
      Boolean(s.dadiVitaSpesi && typeof s.dadiVitaSpesi === 'object' && Number(s.dadiVitaSpesi['8']) > 0);
    if (!s.formaBestiale && isCampagnaVaelion) {
      s.formaBestiale = {
        ...FORMA_AQUILA_GIGANTE_VAELION,
        velocita: { ...FORMA_AQUILA_GIGANTE_VAELION.velocita },
        car: { ...FORMA_AQUILA_GIGANTE_VAELION.car },
        tratti: [...FORMA_AQUILA_GIGANTE_VAELION.tratti],
        azioni: [...FORMA_AQUILA_GIGANTE_VAELION.azioni],
      };
      if (Number(s.pfAttuali) === 61) s.pfAttuali = 16;
      if (Array.isArray(s.risorse)) {
        s.risorse = s.risorse.map((r) =>
          /forma\s*(bestiale|selvatica)/i.test(r?.nome || '') && Number(r?.attuali) >= 2
            ? { ...r, attuali: 1 }
            : r
        );
      }
    } else if (s.formaBestiale && /aquila gigante/i.test(s.formaBestiale.nome || '') && !s.formaBestiale.ritratto) {
      s.formaBestiale = { ...s.formaBestiale, ritratto: RITRATTO_AQUILA_GIGANTE_VAELION };
    }
  }
}

/**
 * Auto-idratazione campi background e competenze per i cinque personaggi
 * predefiniti, uno alla volta (va chiamata dentro il loop che già itera su
 * `roster.personaggi`). Muta `s` in place, come le funzioni sopra.
 */
export function autoIdratazionePersonaggioPredefinito(s, id) {
  if (/vaelion/i.test(s.nome) || id === 'pg-vaelion') {
    if (s.specie !== 'Elfo dei Boschi') s.specie = 'Elfo dei Boschi';
    if (!s.note && VAELION_JSON.note) s.note = VAELION_JSON.note;
    if (!s.trattiCaratteriali && VAELION_JSON.trattiCaratteriali) s.trattiCaratteriali = VAELION_JSON.trattiCaratteriali;
    if (!s.ideali && VAELION_JSON.ideali) s.ideali = VAELION_JSON.ideali;
    if (!s.legami && VAELION_JSON.legami) s.legami = VAELION_JSON.legami;
    if (!s.difetti && VAELION_JSON.difetti) s.difetti = VAELION_JSON.difetti;
    if (!s.nemici && VAELION_JSON.nemici) s.nemici = VAELION_JSON.nemici;
    if (!s.sensi && VAELION_JSON.sensi) s.sensi = VAELION_JSON.sensi;
    // Niente più promozioni automatiche a stella (1 → 2) delle abilità di
    // Vaelion: le sue competenze sono fissate da migrazioneRegoleVaelion
    // (decisione di Samuele, 2026-12-18: solo Arcano, Medicina, Natura,
    // Percezione e Religione a 1; Addestrare Animali senza competenza né
    // stella). Le vecchie righe che promuovevano Addestrare Animali,
    // Natura e Percezione a 2 contraddicevano quella decisione.
    if (s.trattiSpecie && (!s.trattiSpecie.includes('Sensi Acuti') || s.trattiSpecie.includes('Vedi nella penombra') || /scurovisione/i.test(s.trattiSpecie)) && VAELION_JSON.trattiSpecie) {
      s.trattiSpecie = VAELION_JSON.trattiSpecie;
    }
    if (s.privilegi && (s.privilegi.includes('PRIVILEGI DI CLASSE') || !s.privilegi.includes('Druidico')) && VAELION_JSON.privilegi) {
      s.privilegi = VAELION_JSON.privilegi;
      s.privilegiSottoclasse = VAELION_JSON.privilegiSottoclasse;
    }
    if (s.addestramento && (!s.addestramento.armi || !s.addestramento.armi.includes('scimitarre')) && VAELION_JSON.addestramento) {
      s.addestramento = { ...s.addestramento, armi: VAELION_JSON.addestramento.armi };
    }
    // Randello Incantato NON e' attivo per Vaelion (decisione di Samuele,
    // 17/12/2026): non ha randello/bastone nell'inventario, quindi l'attacco
    // salvato «Randello Incantato» (+9 con SAG) va tolto dalla scheda e NON
    // deve piu' essere ripristinato in automatico a ogni caricamento (prima
    // questa migrazione lo reimponeva). Dalla v4.140.11 esce del tutto
    // anche il trucchetto dalla lista: non preparabile ne' lanciabile.
    if (Array.isArray(s.attacchi)) {
      s.attacchi = s.attacchi.filter((a) => !/randello incantato|shillelagh/i.test(a.nome || ''));
    }
    if (Array.isArray(s.incantesimiLista)) {
      s.incantesimiLista = s.incantesimiLista.filter((x) => !/randello incantato|shillelagh/i.test(x.nome || ''));
    }
  } else if (/wendell/i.test(s.nome) || id === 'pg-wendell') {
    if (!s.note && WENDELL_JSON.note) s.note = WENDELL_JSON.note;
    if (!s.trattiCaratteriali && WENDELL_JSON.trattiCaratteriali) s.trattiCaratteriali = WENDELL_JSON.trattiCaratteriali;
    if (!s.ideali && WENDELL_JSON.ideali) s.ideali = WENDELL_JSON.ideali;
    if (!s.legami && WENDELL_JSON.legami) s.legami = WENDELL_JSON.legami;
    if (!s.difetti && WENDELL_JSON.difetti) s.difetti = WENDELL_JSON.difetti;
    if (!s.nemici && WENDELL_JSON.nemici) s.nemici = WENDELL_JSON.nemici;
    if (s.privilegi && s.privilegi.includes('PRIVILEGI DI CLASSE') && WENDELL_JSON.privilegi) {
      s.privilegi = WENDELL_JSON.privilegi;
      s.privilegiSottoclasse = WENDELL_JSON.privilegiSottoclasse;
    }
    if (s.trattiSpecie && (s.trattiSpecie.includes('Fortunato:') || /scurovisione/i.test(s.trattiSpecie)) && WENDELL_JSON.trattiSpecie) {
      s.trattiSpecie = WENDELL_JSON.trattiSpecie;
    }
    if (s.abilita) {
      if (s.abilita.intrattenere === 1) s.abilita.intrattenere = 2;
      if (s.abilita.percezione === 1) s.abilita.percezione = 2;
    }
  } else if (/elevorn/i.test(s.nome) || id === 'pg-elevorn') {
    if (!s.note && ELEVORN_JSON.note) s.note = ELEVORN_JSON.note;
    if (!s.trattiCaratteriali && ELEVORN_JSON.trattiCaratteriali) s.trattiCaratteriali = ELEVORN_JSON.trattiCaratteriali;
    if (!s.ideali && ELEVORN_JSON.ideali) s.ideali = ELEVORN_JSON.ideali;
    if (!s.legami && ELEVORN_JSON.legami) s.legami = ELEVORN_JSON.legami;
    if (!s.difetti && ELEVORN_JSON.difetti) s.difetti = ELEVORN_JSON.difetti;
    if (!s.nemici && ELEVORN_JSON.nemici) s.nemici = ELEVORN_JSON.nemici;
    if (s.privilegi && s.privilegi.includes('MULTICLASSE:') && ELEVORN_JSON.privilegi) {
      s.privilegi = ELEVORN_JSON.privilegi;
    }
    if (s.trattiSpecie && (s.trattiSpecie.includes('Retaggio Fatato:') || /scurovisione/i.test(s.trattiSpecie)) && ELEVORN_JSON.trattiSpecie) {
      s.trattiSpecie = ELEVORN_JSON.trattiSpecie;
    }
    if (s.abilita) {
      if (s.abilita.atletica === 1) s.abilita.atletica = 2;
      if (s.abilita.intuizione === 1) s.abilita.intuizione = 2;
      if (s.abilita.percezione === 1) s.abilita.percezione = 2;
      if (s.abilita.sopravvivenza === 1) s.abilita.sopravvivenza = 2;
    }
  } else if (/flyora/i.test(s.nome) || id === 'pg-flyora') {
    if (s.trattiSpecie && /scurovisione/i.test(s.trattiSpecie) && FLYORA_JSON.trattiSpecie) {
      s.trattiSpecie = FLYORA_JSON.trattiSpecie;
    }
    if (!s.sensi && FLYORA_JSON.sensi) s.sensi = FLYORA_JSON.sensi;
  } else if (/lyrian/i.test(s.nome) || id === 'pg-lyrian') {
    if (s.privilegi && s.privilegi.includes('PRIVILEGI GUERRIERO') && LYRIAN_JSON.privilegi) {
      s.privilegi = LYRIAN_JSON.privilegi;
    }
    if (s.trattiSpecie && /scurovisione/i.test(s.trattiSpecie) && LYRIAN_JSON.trattiSpecie) {
      s.trattiSpecie = LYRIAN_JSON.trattiSpecie;
    }
    if (s.abilita) {
      if (s.abilita.intimidire === 1) s.abilita.intimidire = 2;
      if (s.abilita.percezione === 1) s.abilita.percezione = 2;
    }
  }
}

/** I 15 incantesimi del preset base «Sempre pronti» di Vaelion (scelta di
 *  Samuele, 2026-12-16), coi nomi canonici del catalogo dell'app. */
export const PRESET_SEMPRE_PRONTI_VAELION = [
  'Evoca Animali', 'Evoca Creature Boschive', 'Evocare Elementale', 'Metamorfosi',
  'Dissolvi Magie', 'Crescita Vegetale', 'Invocare il Fulmine', 'Libertà di Movimento',
  'Cura Ferite di Massa', 'Parola Guaritrice', 'Ristorare Inferiore', 'Passare Senza Tracce',
  'Riscaldare il Metallo', 'Crescita di Spine', 'Intralciare',
];

/**
 * Preset base «Sempre pronti» caricato su Vaelion AL POSTO dei preparati
 * attuali (richiesta di Samuele, 2026-12-17). Una tantum: il flag
 * `presetSempreProntiApplicato` sta nei dati del personaggio, quindi viaggia
 * con sync e backup e la sostituzione non si ripete mai; le modifiche ai
 * preparati fatte dopo restano intatte. Crea (o aggiorna) il preset salvato
 * «Sempre pronti» nella scheda e lo applica con la stessa funzione che usa
 * il pulsante «Applica» dei preset.
 */
export function applicaPresetSempreProntiVaelion(roster) {
  for (const k of Object.keys(roster.personaggi)) {
    const s = roster.personaggi[k];
    if (!s || !/vaelion/i.test(s.nome || '')) continue;
    if (s.presetSempreProntiApplicato) continue;
    const preset = { id: 'preset-sempre-pronti', nome: 'Sempre pronti', incantesimi: [...PRESET_SEMPRE_PRONTI_VAELION] };
    const esistenti = normalizzaPresetIncantesimi(s.presetIncantesimi);
    s.presetIncantesimi = [...esistenti.filter((p) => p.nome.toLowerCase() !== 'sempre pronti'), preset];
    if (Array.isArray(s.incantesimiLista)) {
      s.incantesimiLista = applicaPresetIncantesimiLista(s.incantesimiLista, preset);
    }
    s.presetSempreProntiApplicato = 'v4.139.0';
  }
}
