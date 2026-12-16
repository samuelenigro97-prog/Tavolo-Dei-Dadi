import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  incantesimiMaxAuto,
  normalizzaPresetIncantesimi,
  applicaPresetIncantesimiLista,
  presetCorrispondeAPreparati,
  ePozioneOConsumabile,
  determinaIconaOggetto,
  analizzaPozione,
  EFFETTI_OGGETTO,
  EFFETTI_OGGETTO_MAGICI,
  EFFETTI_OGGETTO_SINTONIA,
  effettoOggettoNoto,
  utilizziOggettoNoto,
} from '../src/rules/regole.js';
import { VAELION_JSON } from '../src/data/esempi.js';
import { PESI_OGGETTI, ARMATURE_5E } from '../src/data/dati5e.js';

test('A) Preset incantesimi: normalizzazione, applicazione, aggiunta dal catalogo e preservazione di trucchetti e bonus', () => {
  const normalizzati = normalizzaPresetIncantesimi([
    { nome: ' Combattimento ', incantesimi: ['Cura Ferite', 'Intralciare', 'cura ferite'] },
    { nome: 'combattimento', incantesimi: ['Duplicato'] }, // duplicato per nome ignorato
    { nome: '   ', incantesimi: ['Scudo'] }, // nome vuoto ignorato
    { nome: 'Esplorazione', incantesimi: ["Passare Senza Tracce", "Respirare sott'Acqua"] },
  ]);
  assert.equal(normalizzati.length, 2);
  assert.equal(normalizzati[0].nome, 'Combattimento');
  assert.deepEqual(normalizzati[0].incantesimi, ['Cura Ferite', 'Intralciare']);
  assert.ok(normalizzati[0].id.startsWith('preset-'));

  const listaIniziale = [
    { id: 'c0', nome: 'Guida', livello: 0, preparato: true },
    { id: 'b1', nome: 'Parlare con gli Animali', livello: 1, preparato: true, bonus: true },
    { id: 's1', nome: 'Cura Ferite', livello: 1, preparato: true },
    { id: 's2', nome: 'Intralciare', livello: 1, preparato: false },
    { id: 's3', nome: 'Dissolvi Magie', livello: 3, preparato: true },
  ];

  // Applica Combattimento: attiva Cura Ferite e Intralciare, disprepara Dissolvi Magie, lascia intatti trucchetto e bonus.
  const dopoCombattimento = applicaPresetIncantesimiLista(listaIniziale, normalizzati[0]);
  assert.equal(dopoCombattimento.find((s) => s.nome === 'Guida').preparato, true);
  assert.equal(dopoCombattimento.find((s) => s.nome === 'Parlare con gli Animali').preparato, true);
  assert.equal(dopoCombattimento.find((s) => s.nome === 'Cura Ferite').preparato, true);
  assert.equal(dopoCombattimento.find((s) => s.nome === 'Intralciare').preparato, true);
  assert.equal(dopoCombattimento.find((s) => s.nome === 'Dissolvi Magie').preparato, false);
  assert.equal(presetCorrispondeAPreparati(dopoCombattimento, normalizzati[0]), true);
  assert.equal(presetCorrispondeAPreparati(dopoCombattimento, normalizzati[1]), false);

  // Applica Esplorazione (incantesimi non ancora in lista): li aggiunge dal catalogo come preparati!
  const dopoEsplorazione = applicaPresetIncantesimiLista(dopoCombattimento, normalizzati[1]);
  assert.equal(dopoEsplorazione.find((s) => s.nome === 'Cura Ferite').preparato, false);
  const passare = dopoEsplorazione.find((s) => /passare senza tracce/i.test(s.nome));
  const respirare = dopoEsplorazione.find((s) => /respirare sott/i.test(s.nome));
  assert.ok(passare && passare.preparato === true && passare.livello === 2);
  assert.ok(respirare && respirare.preparato === true && respirare.livello === 3);
  assert.equal(presetCorrispondeAPreparati(dopoEsplorazione, normalizzati[1]), true);
});

test('B) Conteggio preparati: Vaelion (Druido lv 10 SAG 20) = 15 in 2014 e 2024; oggetti caratteristica attivi contano', () => {
  assert.equal(incantesimiMaxAuto(VAELION_JSON, '2014'), 15);
  assert.equal(incantesimiMaxAuto(VAELION_JSON, '2024'), 15);
  // Mago liv 5 con INT 10 (+0) ma Fascia dell'Intelletto (INT 19 -> +4) equipaggiata e in sintonia: 5 + 4 = 9.
  const magoConFascia = {
    classe: 'Mago',
    livello: 5,
    caratteristiche: { intelligenza: 10 },
    sintonia: ['Fascia dell’Intelletto'],
    inventario: [{ nome: 'Fascia dell’Intelletto', equip: true, effettoMeccanico: 'intelligenza_impostata_19', richiedeSintonia: true }],
  };
  assert.equal(incantesimiMaxAuto(magoConFascia, '2014'), 9);
});

test('C) Audit catalogo oggetti: tutti gli esempi di Samuele e gli oggetti con effetto di gioco hanno effetto SRD 2014 valido', () => {
  const mappaEffetti = new Map(EFFETTI_OGGETTO.map(([id, it, en]) => [id, { it, en }]));

  const esempiSamuele = [
    ['Antitossina', 'antitossina_1h', false],
    ['Borsa da Erborista', 'borsa_erborista', false],
    ['Corazza a Piastre in Legnoferro (CA 14)', 'armatura_corazza_piastre', false],
    ['Focus druidico', 'focus_druidico', false],
    ['Pozione di Resistenza al Freddo', 'resistenza_freddo_1h', false],
    ["Pozione di Respirare sott'Acqua", 'respirare_sottacqua_1h', false],
    ['Scudo in Legnoferro', 'scudo_legnoferro', false],
    ['Unguento di Resistenza al Veleno', 'unguento_resistenza_veleno', false],
    ['Guanti della Forza Orchesca', 'forza_impostata_19', true],
    ['Mantello della Protezione', 'classe_armatura_tiri_salvezza_1', true],
    ['Mantello Elfico', 'vantaggio_furtivita', true],
    ['Perla del Potere', 'recupera_slot_3', true],
  ];

  for (const [nome, effAtteso, sintoniaAttesa] of esempiSamuele) {
    const res = effettoOggettoNoto(nome);
    assert.ok(res, `Effetto mancante per "${nome}"`);
    assert.equal(res.effettoMeccanico, effAtteso, `Effetto errato per "${nome}"`);
    assert.equal(res.richiedeSintonia, sintoniaAttesa, `Sintonia errata per "${nome}"`);
    const label = mappaEffetti.get(res.effettoMeccanico);
    assert.ok(label && label.it.length > 5 && label.en.length > 5, `Etichetta mancante per ${effAtteso}`);
  }

  // Ogni armatura e scudo del catalogo ARMATURE_5E ha un effetto riconosciuto e non richiede sintonia.
  for (const arm of ARMATURE_5E) {
    const res = effettoOggettoNoto(arm.nome);
    assert.ok(res && mappaEffetti.has(res.effettoMeccanico), `Armatura/scudo senza effetto: ${arm.nome}`);
    assert.equal(res.richiedeSintonia, false, `Armatura/scudo base non richiede sintonia: ${arm.nome}`);
    assert.equal(EFFETTI_OGGETTO_MAGICI.has(res.effettoMeccanico), false, `Armatura/scudo base non è magico: ${arm.nome}`);
  }

  // Ogni oggetto dell'inventario di Vaelion ha un effetto valido (incluso il Sonaglio con categoria Focus).
  for (const o of VAELION_JSON.inventario) {
    const res = effettoOggettoNoto(o.nome, o);
    assert.ok(res && mappaEffetti.has(res.effettoMeccanico), `Oggetto di Vaelion senza effetto: ${o.nome}`);
  }

  // Ogni effetto registrato in PESI_OGGETTI che matcha effettoOggettoNoto punta a un ID presente in EFFETTI_OGGETTO.
  let coperti = 0;
  for (const nome of Object.keys(PESI_OGGETTI)) {
    const res = effettoOggettoNoto(nome);
    if (res) {
      coperti++;
      assert.ok(mappaEffetti.has(res.effettoMeccanico), `ID effetto non in EFFETTI_OGGETTO per "${nome}": ${res.effettoMeccanico}`);
    }
  }
  assert.ok(coperti >= 80, `Copertura catalogo oggetti troppo bassa: ${coperti}`);
  assert.equal(EFFETTI_OGGETTO_SINTONIA.has('forza_impostata_19'), true);
  assert.equal(EFFETTI_OGGETTO_SINTONIA.has('borsa_erborista'), false);
});

test('D) Rilevamento pozioni uniforme: icona, Bevi, utilizzi consumabili e analisi coerenti', () => {
  const pozioni = [
    'Pozione di Guarigione (2d4+2)',
    'Pozione di Guarigione Maggiore',
    'Pozione di Guarigione Superiore',
    'Pozione di Guarigione Suprema',
    'Pozione di Resistenza al Freddo',
    'Pozione di Resistenza al Fuoco',
    'Pozione di Resistenza al Veleno',
    "Pozione di Respirare sott'Acqua",
    'Pozione di Respirare sott’Acqua',
    'Pozione di Invisibilità',
    'Pozione di Forza del Gigante',
    'Antitossina',
    'Pozione Antitossina',
    'Unguento di Resistenza al Veleno',
    'Elisir di Salute',
  ];

  for (const nome of pozioni) {
    assert.equal(ePozioneOConsumabile(nome), true, `Non rilevata come pozione: ${nome}`);
    assert.equal(determinaIconaOggetto(nome), '🧪', `Icona emoji non da pozione: ${nome}`);
    const usi = utilizziOggettoNoto(nome);
    assert.ok(usi, `Utilizzi mancanti per: ${nome}`);
    assert.equal(usi.usiMax, 1);
    assert.equal(usi.ricarica, 'consumabile');
    assert.ok(usi.effetto && usi.effetto.length > 5);
  }

  assert.match(analizzaPozione('Pozione di Resistenza al Freddo').descIt, /freddo/i);
  assert.match(analizzaPozione('Unguento di Resistenza al Veleno').descIt, /veleno/i);
  assert.equal(ePozioneOConsumabile('Borsa da Erborista'), false);
  assert.equal(ePozioneOConsumabile('Scudo in Legnoferro'), false);
});
