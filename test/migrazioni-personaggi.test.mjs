// Verifica che le migrazioni dei personaggi predefiniti (estratte da
// App.jsx in src/data/migrazioniPersonaggi.js) si comportino esattamente
// come prima dell'estrazione: nessuna modifica di comportamento, solo di
// collocazione del codice. Copre anche il caso limite che ha dato lo
// spunto per l'estrazione — un personaggio semplicemente chiamato come
// uno dei cinque predefiniti riceve comunque le stesse correzioni.
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  fixEquipaggiamentoVaelion,
  migrazioneRegoleVaelion,
  autoIdratazionePersonaggioPredefinito,
} from '../src/data/migrazioniPersonaggi.js';
import { INCANTESIMI_DB } from '../src/data/incantesimi.js';

function personaggioBase(overrides = {}) {
  return {
    nome: 'Vaelion',
    classe: 'Druido',
    versione: '2024',
    sottoclasse: 'Circolo della Luna',
    inventario: [],
    risorse: [],
    incantesimiLista: [],
    maxTrucchetti: 5,
    ...overrides,
  };
}

test('fixEquipaggiamentoVaelion: Mantello Elfico equipaggiato e in sintonia, Protezione in inventario disequipaggiata', () => {
  const s = personaggioBase({
    inventario: [
      { nome: 'Mantello della Protezione', equip: true },
      { nome: 'Guanti del Potere' },
      { nome: 'Perla del Potere' },
    ],
    sintonia: ['Mantello della Protezione', 'Perla del Potere', 'Guanti della Forza Orchesca'],
  });
  const roster = { personaggi: { pg1: s } };
  fixEquipaggiamentoVaelion(roster);

  // La Protezione resta in inventario, disequipaggiata, con i suoi campi intatti.
  assert.equal(s.inventario[0].equip, false);
  assert.equal(s.inventario[0].effettoMeccanico, 'classe_armatura_tiri_salvezza_1');
  assert.equal(s.inventario[0].richiedeSintonia, true);
  assert.equal(s.inventario[1].nome, 'Guanti della Forza Orchesca'); // rinominati
  assert.equal(s.inventario[1].effettoMeccanico, 'forza_impostata_19');
  assert.equal(s.inventario[2].equip, true);
  // Il Mantello Elfico viene aggiunto, equipaggiato e sintonizzato.
  const elfico = s.inventario.find((o) => o.nome === 'Mantello Elfico');
  assert.ok(elfico, 'il Mantello Elfico deve essere aggiunto all\u2019inventario');
  assert.equal(elfico.equip, true);
  assert.equal(elfico.richiedeSintonia, true);
  assert.equal(elfico.peso, 0.5);
  assert.equal(elfico.effettoMeccanico, 'vantaggio_furtivita');
  // Sintonia: lo slot della Protezione passa all\u2019Elfico, gli altri due restano (3/3).
  assert.equal(s.sintonia.length, 3);
  assert.ok(s.sintonia.includes('Mantello Elfico'));
  assert.ok(s.sintonia.includes('Perla del Potere'));
  assert.ok(s.sintonia.includes('Guanti della Forza Orchesca'));
  assert.ok(!s.sintonia.some((x) => /protezione/i.test(x)));
});

test('fixEquipaggiamentoVaelion: idempotente — una seconda passata non duplica il Mantello Elfico', async () => {
  const { VAELION_JSON } = await import('../src/data/esempi.js');
  const s = JSON.parse(JSON.stringify(VAELION_JSON));
  // Nel salvataggio reale la sintonia è già un array (normalizzata al caricamento).
  s.sintonia = ['Mantello della Protezione', 'Perla del Potere', 'Guanti della Forza Orchesca'];
  const vecchioMantello = s.inventario.find((o) => /mantello (?:della |di )?prot/i.test(o.nome));
  vecchioMantello.equip = true;
  s.inventario = s.inventario.filter((o) => o.nome !== 'Mantello Elfico');
  const roster = { personaggi: { 'pg-vaelion': s } };
  fixEquipaggiamentoVaelion(roster);
  fixEquipaggiamentoVaelion(roster);

  assert.equal(s.inventario.filter((o) => o.nome === 'Mantello Elfico').length, 1);
  assert.equal(s.inventario.find((o) => o.nome === 'Mantello Elfico').equip, true);
  assert.equal(s.inventario.find((o) => /mantello (?:della |di )?prot/i.test(o.nome)).equip, false);
  assert.deepEqual([...s.sintonia].sort(), ['Guanti della Forza Orchesca', 'Mantello Elfico', 'Perla del Potere']);
});

test('fixEquipaggiamentoVaelion: non tocca personaggi con un altro nome', () => {
  const s = personaggioBase({ nome: 'Flyora', inventario: [{ nome: 'Mantello della Protezione' }] });
  const roster = { personaggi: { pg1: s } };
  fixEquipaggiamentoVaelion(roster);
  assert.equal(s.inventario[0].equip, undefined);
});

test('migrazioneRegoleVaelion: forza 2014 e Circolo del Pastore, aggiunge Totem Spirituale', () => {
  const s = personaggioBase();
  const roster = { personaggi: { pg1: s } };
  migrazioneRegoleVaelion(roster);

  assert.equal(s.versione, '2014');
  assert.equal(s.sottoclasse, 'Circolo del Pastore');
  assert.ok(s.risorse.some((r) => /totem spirituale/i.test(r.nome)));
  assert.equal(s.maxTrucchetti, 0);
});

test('migrazioneRegoleVaelion: rimuove Folata dai trucchetti', () => {
  const s = personaggioBase({
    incantesimiLista: [{ nome: 'Folata', livello: 0 }, { nome: 'Guida', livello: 0 }],
  });
  const roster = { personaggi: { pg1: s } };
  migrazioneRegoleVaelion(roster);
  // v4.140.10: la migrazione equipaggia anche i 16 preparati Underdark; qui contano i trucchetti
  assert.deepEqual(s.incantesimiLista.filter((i) => i.livello === 0).map((i) => i.nome), ['Guida']);
});

test('migrazioneRegoleVaelion: preparati Underdark rivisti (v4.141.8) — 16 nomi, distribuzione 4/2/3/3/2/2, 4 scambi applicati, Scopri il Percorso resta, Muro di Spine assente', () => {
  const s = personaggioBase({
    incantesimiLista: [
      { nome: 'Scurovisione', livello: 2, preparato: true },
      { nome: 'Banchetto degli Eroi', livello: 6, preparato: true },
      { nome: 'Cura Ferite', livello: 1, preparato: true },
      { nome: 'Protezione dai Veleni', livello: 2, preparato: true },
      { nome: 'Reincarnazione', livello: 5, preparato: true },
      { nome: 'Guarigione', livello: 6, preparato: true },
      { nome: 'Muro di Spine', livello: 6, preparato: true },
      { nome: 'Guida', livello: 0, preparato: true },
      { nome: 'Charme su Persone', livello: 1, preparato: true, bonus: true, id: 'araldi-charme' },
    ],
  });
  const roster = { personaggi: { pg1: s } };
  migrazioneRegoleVaelion(roster);
  const preparati = s.incantesimiLista.filter((i) => i.preparato && Number(i.livello || 0) >= 1 && i.bonus !== true && !String(i.id || '').startsWith('araldi-'));
  const attesi = [
    'Parola Guaritrice', 'Bacche Benefiche', 'Assorbire Elementi', 'Luminescenza',
    'Passare Senza Tracce', 'Ristorare Inferiore',
    'Luce Diurna', 'Evoca Animali', 'Dissolvi Magie',
    'Libertà di Movimento', 'Evoca Creature Boschive', 'Metamorfosi',
    'Cura Ferite di Massa', 'Ristorare Superiore',
    'Scopri il Percorso', 'Camminare nel Vento',
  ];
  assert.equal(preparati.length, 16);
  assert.deepEqual(preparati.map((i) => i.nome).sort(), [...attesi].sort());
  const perLivello = {};
  for (const i of preparati) perLivello[i.livello] = (perLivello[i.livello] || 0) + 1;
  assert.deepEqual(perLivello, { 1: 4, 2: 2, 3: 3, 4: 3, 5: 2, 6: 2 });
  // Scopri il Percorso resta nei preparati; Muro di Spine assente dai preparati.
  assert.equal(s.incantesimiLista.find((i) => i.nome === 'Scopri il Percorso')?.preparato, true);
  assert.notEqual(s.incantesimiLista.find((i) => i.nome === 'Muro di Spine')?.preparato, true);
  // I 4 usciti non sono più preparati (restano però nel catalogo).
  for (const uscito of ['Cura Ferite', 'Protezione dai Veleni', 'Reincarnazione', 'Guarigione']) {
    assert.equal(s.incantesimiLista.find((i) => i.nome === uscito)?.preparato, false, `${uscito} deve essere fuori dai preparati`);
    assert.ok(INCANTESIMI_DB[uscito], `${uscito} deve restare nel catalogo`);
  }
  // Anche i vecchi esclusi restano fuori dai preparati.
  assert.notEqual(s.incantesimiLista.find((i) => i.nome === 'Fondersi nella Pietra')?.preparato, true);
  assert.equal(s.incantesimiLista.find((i) => i.nome === 'Scurovisione').preparato, false);
  // Il bonus Araldi resta preparato e fuori dal conteggio dei 16.
  assert.equal(s.incantesimiLista.find((i) => i.nome === 'Charme su Persone').preparato, true);
  // Idempotenza: un secondo caricamento lascia la lista invariata.
  migrazioneRegoleVaelion(roster);
  const preparatiDopo = s.incantesimiLista.filter((i) => i.preparato && Number(i.livello || 0) >= 1 && i.bonus !== true && !String(i.id || '').startsWith('araldi-'));
  assert.deepEqual(preparatiDopo.map((i) => i.nome).sort(), [...attesi].sort());
});

test('migrazioneRegoleVaelion: rispetta una sottoclasse già diversa da Circolo della Luna', () => {
  const s = personaggioBase({ sottoclasse: 'Circolo del Pastore' });
  const roster = { personaggi: { pg1: s } };
  migrazioneRegoleVaelion(roster);
  assert.equal(s.sottoclasse, 'Circolo del Pastore'); // non tocca una scelta già corretta
});

test('migrazioneRegoleVaelion: deduplica Forma Bestiale e Forma Selvatica conservando gli usi spesi', () => {
  const s = personaggioBase({
    risorse: [
      { id: 'vecchia-fb', nome: 'Forma Bestiale', attuali: 4, max: 4, reset: 'breve' },
      { id: 'vecchia-fs', nome: 'Forma Selvatica', attuali: 1, max: 2, reset: 'breve' },
    ],
  });
  const roster = { personaggi: { pg1: s } };
  migrazioneRegoleVaelion(roster);

  const forme = s.risorse.filter((r) => /forma\s*(bestiale|selvatica)/i.test(r.nome));
  assert.equal(forme.length, 1, 'deve esserci un unico contatore');
  assert.equal(forme[0].nome, 'Forma Selvatica');
  assert.equal(forme[0].max, 2);
  assert.equal(forme[0].attuali, 1, 'conserva 1 uso speso da Forma Selvatica');
});

test('autoIdratazionePersonaggioPredefinito: riempie i campi mancanti di Vaelion dal seed', () => {
  const s = personaggioBase({ note: '', trattiCaratteriali: '', abilita: { natura: 1 } });
  autoIdratazionePersonaggioPredefinito(s, 'pg-vaelion');
  assert.ok(s.note, 'la nota dovrebbe essere popolata dal seed');
  assert.ok(s.trattiCaratteriali, 'i tratti caratteriali dovrebbero essere popolati dal seed');
  assert.equal(s.abilita.natura, 1, 'nessuna promozione automatica a stella: resta competenza semplice (decisione di Samuele, 2026-12-18)');
});

test('autoIdratazionePersonaggioPredefinito: riconosce anche Wendell, non solo Vaelion', () => {
  const s = personaggioBase({ nome: 'Wendell', classe: 'Bardo', note: '' });
  autoIdratazionePersonaggioPredefinito(s, 'pg-wendell');
  assert.ok(s.note, 'la nota di Wendell dovrebbe essere popolata dal proprio seed');
});

test('autoIdratazionePersonaggioPredefinito: un personaggio con un nome qualunque non viene toccato', () => {
  const s = personaggioBase({ nome: 'Zork il Ladro', note: '' });
  autoIdratazionePersonaggioPredefinito(s, 'pg-qualunque');
  assert.equal(s.note, '', 'nessun nome noto -> nessuna delle cinque migrazioni si applica');
});

test('autoIdratazionePersonaggioPredefinito: NOTA — il riconoscimento è per nome, non solo per id', () => {
  // Documenta il limite noto (vedi commento in cima al modulo): un
  // personaggio semplicemente chiamato "Vaelion" con un id qualunque
  // riceve comunque le correzioni pensate per l'originale.
  const s = personaggioBase({ nome: 'Vaelion', note: '' });
  autoIdratazionePersonaggioPredefinito(s, 'pg-un-id-qualsiasi-non-il-seed');
  assert.ok(s.note, 'il nome da solo basta a far scattare la migrazione');
});

test('migrazioneRegoleVaelion: forza Elfo dei Boschi e rimuove tratti Tiefling o residui come grazia del velo', () => {
  const s = personaggioBase({
    nome: 'Vaelion (Val) Leafwhisper',
    specie: 'Tiefling',
    trattiSpecie: 'Presenza Ultraterrena\nResistenza Infernale\nGrazia del Velo',
    privilegi: 'Druidico\nEredità Infernale',
    talenti: 'Grazia del Velo\nAllerta',
    poteri: [{ id: 'p1', nome: 'Grazia del Velo', contatori: [] }, { id: 'p2', nome: 'Patrono', contatori: [] }],
  });
  const roster = { personaggi: { 'pg-vaelion': s } };
  migrazioneRegoleVaelion(roster);

  assert.equal(s.specie, 'Elfo dei Boschi');
  assert.equal(s.taglia, 'Media');
  assert.match(s.trattiSpecie, /Maschera della Selva/);
  assert.doesNotMatch(s.trattiSpecie, /Tiefling|Infernale|Grazia del Velo/i);
  assert.equal(s.privilegi, 'Druidico');
  assert.equal(s.talenti, 'Allerta');
  assert.deepEqual(s.poteri.map((p) => p.nome), ['Patrono']);
});


test('Vaelion, Elfo dei Boschi: velocità base 10,5 m (la 9 m viene corretta) (v4.97.0)', async () => {
  const { migrazioneRegoleVaelion } = await import('../src/data/migrazioniPersonaggi.js');
  const { VAELION_JSON } = await import('../src/data/esempi.js');
  assert.equal(VAELION_JSON.velocita, 10.5);
  const roster = { attivo: 'v', personaggi: { v: { ...JSON.parse(JSON.stringify(VAELION_JSON)), velocita: 9 } } };
  migrazioneRegoleVaelion(roster);
  assert.equal(roster.personaggi.v.velocita, 10.5);
});

test('Vaelion: tolto il +3 m di velocità della Maschera, anche dalle schede salvate (v4.99.0)', async () => {
  const { migrazioneRegoleVaelion } = await import('../src/data/migrazioniPersonaggi.js');
  const { VAELION_JSON } = await import('../src/data/esempi.js');
  const patrono = VAELION_JSON.poteri.find((p) => p.nome === 'Potere del Patrono');
  assert.deepEqual(patrono.modificatori, []);
  const vecchio = JSON.parse(JSON.stringify(VAELION_JSON));
  vecchio.poteri[0].modificatori = [{ bersaglio: 'velocita', valore: 3, fonte: 'Maschera' }, { bersaglio: 'ca', valore: 1, fonte: 'Altro' }];
  const roster = { attivo: 'v', personaggi: { v: vecchio } };
  migrazioneRegoleVaelion(roster);
  assert.deepEqual(roster.personaggi.v.poteri[0].modificatori, [{ bersaglio: 'ca', valore: 1, fonte: 'Altro' }]);
});

test('migrazioneRegoleVaelion: ripristina Forma Selvatica Aquila gigante per Vaelion di campagna se rimossa dal sync', async () => {
  const { migrazioneRegoleVaelion } = await import('../src/data/migrazioniPersonaggi.js');
  const s = personaggioBase({
    nome: 'Vaelion (Val) Leafwhisper',
    pe: 75000,
    allineamento: 'Neutrale Buono',
    pfAttuali: 16,
    pfMax: 64,
    risorse: [{ id: 'auto-druido-forma-selvatica', nome: 'Forma Selvatica', attuali: 2, max: 2, reset: 'breve' }],
  });
  const roster = { personaggi: { 'pg-vaelion': s } };
  migrazioneRegoleVaelion(roster);
  assert.equal(s.formaBestiale?.attiva, true);
  assert.equal(s.formaBestiale?.nome, 'Aquila gigante');
  assert.equal(s.formaBestiale?.pfAttuali, 22);
  assert.equal(s.formaBestiale?.pfMax, 26);
  assert.ok(String(s.formaBestiale?.ritratto || '').startsWith('data:image/jpeg;base64,'));
  assert.equal(s.risorse.find((r) => r.nome === 'Forma Selvatica')?.attuali, 1);

  // Se l'utente torna volontariamente alla forma normale (attiva: false), non la riattiva a forza
  s.formaBestiale = { ...s.formaBestiale, attiva: false };
  migrazioneRegoleVaelion(roster);
  assert.equal(s.formaBestiale.attiva, false);
});

test('migrazioneRegoleVaelion: competenze abilità forzate alle cinque decise da Samuele (2026-12-18)', () => {
  const s = personaggioBase({
    abilita: {
      acrobazia: 0, addestrareAnimali: 2, arcano: 0, atletica: 1, furtivita: 0,
      indagare: 0, inganno: 0, intimidire: 0, intrattenere: 0, intuizione: 2,
      medicina: 0, natura: 0, percezione: 0, persuasione: 3, rapiditaDiMano: 0,
      religione: 0, sopravvivenza: 1, storia: 0,
    },
    tiriSalvezza: { forza: false, destrezza: false, costituzione: false, intelligenza: true, saggezza: true, carisma: false },
  });
  const roster = { personaggi: { pg1: s } };
  migrazioneRegoleVaelion(roster);

  assert.deepEqual(s.abilita, {
    acrobazia: 0, addestrareAnimali: 0, arcano: 1, atletica: 0, furtivita: 0,
    indagare: 0, inganno: 0, intimidire: 0, intrattenere: 0, intuizione: 0,
    medicina: 1, natura: 1, percezione: 1, persuasione: 0, rapiditaDiMano: 0,
    religione: 1, sopravvivenza: 0, storia: 0,
  });
  // I tiri salvezza NON sono abilità: restano esattamente com'erano.
  assert.deepEqual(s.tiriSalvezza, { forza: false, destrezza: false, costituzione: false, intelligenza: true, saggezza: true, carisma: false });

  // Idempotente: una seconda passata non cambia nulla.
  migrazioneRegoleVaelion(roster);
  assert.equal(s.abilita.addestrareAnimali, 0);
  assert.equal(s.abilita.intuizione, 0);
  assert.equal(s.abilita.arcano, 1);
});

test('VAELION_JSON: il modello nasce già con le cinque competenze decise da Samuele (2026-12-18)', async () => {
  const { VAELION_JSON } = await import('../src/data/esempi.js');
  const competenti = Object.entries(VAELION_JSON.abilita).filter(([, v]) => v > 0).map(([k]) => k).sort();
  assert.deepEqual(competenti, ['arcano', 'medicina', 'natura', 'percezione', 'religione']);
  assert.ok(Object.values(VAELION_JSON.abilita).every((v) => v === 0 || v === 1), 'nessuna stella (2) né maestria (3) nel modello');
});

test('Vaelion: Randello Incantato resta preparato e fisso (decisione Samuele 2026-12-21)', () => {
  // Scheda "vecchia" di Vaelion: trucchetto presente e preparato, attacco incantato salvato.
  const pg = personaggioBase({
    incantesimiLista: [
      { id: 'vi-00', nome: 'Randello Incantato', livello: 0, preparato: true },
      { id: 'vi-02', nome: 'Frusta di Spine', livello: 0, preparato: true },
      { id: 'vi-03', nome: 'Guida', livello: 0, preparato: true },
      { id: 'vi-04', nome: 'Morsa del Gelo', livello: 0, preparato: true },
    ],
    attacchi: [
      { id: 'v-a0', nome: 'Randello Incantato', danno: '1d8+5' },
      { id: 'v-a1', nome: 'Randello', danno: '1d4+4' },
    ],
  });
  const roster = { personaggi: { 'pg-vaelion': pg } };
  migrazioneRegoleVaelion(roster);
  autoIdratazionePersonaggioPredefinito(pg, 'pg-vaelion');
  const nomi = pg.incantesimiLista.map((i) => i.nome);
  // Revoca 2026-12-21 della rimozione forzata del 2026-12-18: Randello
  // Incantato è preparato e non si può cambiare — resta in lista, da
  // preparato, e resta anche l'attacco incantato salvato.
  assert.ok(nomi.some((n) => /randello incantato/i.test(n)), 'il trucchetto deve restare in lista');
  const randello = pg.incantesimiLista.find((i) => /randello incantato/i.test(i.nome));
  assert.equal(randello.preparato, true, 'resta preparato');
  const trucchi = pg.incantesimiLista.filter((i) => i.livello === 0).map((i) => i.nome).sort();
  assert.deepEqual(trucchi, ['Frusta di Spine', 'Guida', 'Morsa del Gelo', 'Randello Incantato']);
  assert.ok(pg.attacchi.some((a) => /randello incantato/i.test(a.nome)), "l'attacco incantato resta");
  assert.ok(pg.attacchi.some((a) => a.nome === 'Randello'), "l'attacco con l'arma resta");
  // Secondo giro: la migrazione non deve comunque toccarlo.
  autoIdratazionePersonaggioPredefinito(pg, 'pg-vaelion');
  migrazioneRegoleVaelion(roster);
  assert.ok(pg.incantesimiLista.some((i) => /randello incantato/i.test(i.nome) && i.preparato === true), 'resta preparato anche ai giri successivi');
});
