import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  SLOT_CORPO,
  slotPerOggetto,
  slotCompatibileConOggetto,
  risolviSlotEquipaggiati,
  applicaEquipaggiaInSlot,
  applicaDisequipaggia,
} from '../src/rules/equipaggiamentoSlot.js';
import {
  oggettiConEffettoAttivo,
  bonusClasseArmaturaOggetti,
  bonusTiriSalvezzaOggetti,
} from '../src/rules/scheda.js';
import { VAELION_JSON } from '../src/data/esempi.js';
import { fixEquipaggiamentoVaelion } from '../src/data/migrazioniPersonaggi.js';

test('mappatura slot: copre tutte le categorie indossabili standard', () => {
  const casi = [
    [{ nome: 'Elmo della Telepatia' }, 'testa'],
    [{ nome: 'Cappello del Camuffamento' }, 'testa'],
    [{ nome: 'Fascia dell’Intelletto' }, 'testa'],
    [{ nome: 'Amuleto della Salute' }, 'collana'],
    [{ nome: 'Collana delle Palle di Fuoco' }, 'collana'],
    [{ nome: 'Mantello Elfico' }, 'mantello'],
    [{ nome: 'Mantello della Protezione' }, 'mantello'],
    [{ nome: 'Corazza a Piastre in Legnoferro (CA 14)', categoria: 'Armatura' }, 'armatura'],
    [{ nome: 'Armatura ad Anelli' }, 'armatura'],
    [{ nome: 'Armatura di cuoio +1', categoria: 'Armatura' }, 'armatura'],
    [{ nome: 'Veste dell’Arcimago' }, 'veste'],
    [{ nome: 'Abiti da viaggiatore' }, 'veste'],
    [{ nome: 'Guanti della Forza Orchesca' }, 'guanti'],
    [{ nome: 'Bracciali del Tiro con l’Arco' }, 'guanti'],
    [{ nome: 'Cintura della Forza dei Giganti' }, 'cintura'],
    [{ nome: 'Stivali Elfici' }, 'stivali'],
    [{ nome: 'Pantofole dell’Arrampicata del Ragno' }, 'stivali'],
    [{ nome: 'Anello di Protezione' }, 'anello'],
    [{ nome: 'Anello dell’Invisibilità' }, 'anello'],
    [{ nome: 'Spada lunga' }, 'manoPrincipale'],
    [{ nome: 'Focus druidico', categoria: 'Focus' }, 'manoPrincipale'],
    [{ nome: 'Bacchetta dei Dardi Incantati' }, 'manoPrincipale'],
    [{ nome: 'Scudo in Legno', categoria: 'Scudo' }, 'manoSecondaria'],
    [{ nome: 'Scudo Acchiappafrecce' }, 'manoSecondaria'],
    [{ nome: 'Arco lungo' }, 'aDistanza'],
    [{ nome: 'Balestra leggera' }, 'aDistanza'],
    [{ nome: 'Arco del Giuramento' }, 'aDistanza'],
  ];
  for (const [ogg, atteso] of casi) {
    assert.equal(slotPerOggetto(ogg), atteso, `Slot errato per "${ogg.nome}"`);
  }
});

test('mappatura slot: oggetti senza punto corpo restano null (nello zaino)', () => {
  const nonIndossabili = [
    { nome: 'Perla del Potere', categoria: 'Oggetto Magico', equip: true },
    { nome: 'Borsa Conservante', categoria: 'Oggetto Magico', equip: true },
    { nome: 'Borsa da Erborista', categoria: 'Strumenti' },
    { nome: 'Borsa da cintura' },
    { nome: 'Pozione di Guarigione (2d4+2)', categoria: 'Consumabile' },
    { nome: 'Antitossina', categoria: 'Consumabile' },
    { nome: 'Unguento di Resistenza al Veleno', categoria: 'Consumabile' },
    { nome: 'Arnesi da Scasso' },
    { nome: 'Corda di canapa (15 m)' },
    { nome: 'Zaino' },
    { nome: 'Libro degli incantesimi' },
    { nome: 'Freccia Assassina' },
    { nome: 'Pietra della Fortuna' },
  ];
  for (const ogg of nonIndossabili) {
    assert.equal(slotPerOggetto(ogg), null, `"${ogg.nome}" non deve avere uno slot corpo`);
  }
});

test('verifica obbligatoria Vaelion (esempi + migrazione): slot esatti e Mantello Protezione in zaino', () => {
  const vaelion = structuredClone(VAELION_JSON);
  vaelion.sintonia = ['Mantello Elfico', 'Perla del Potere', 'Guanti della Forza Orchesca'];
  const roster = { attivo: 'pg-vaelion', personaggi: { 'pg-vaelion': vaelion } };
  fixEquipaggiamentoVaelion(roster);

  const { perSlot, inZaino } = risolviSlotEquipaggiati(vaelion.inventario);

  assert.equal(perSlot.armatura?.id, 'v-inv-01', 'Corazza a Piastre in Legnoferro -> slot Armatura');
  assert.equal(perSlot.manoPrincipale?.id, 'v-inv-13', 'Focus druidico (Sonaglio) -> Mano principale');
  assert.equal(perSlot.manoSecondaria?.id, 'v-inv-02', 'Scudo in Legno -> Mano secondaria');
  assert.equal(perSlot.guanti?.id, 'v-inv-05', 'Guanti della Forza Orchesca -> Bracciali/Guanti');
  assert.equal(perSlot.mantello?.id, 'v-inv-mantello-elfico', 'Mantello Elfico -> Mantello (attivo)');

  // Mantello della Protezione nello zaino e NON attivo
  const protInZaino = inZaino.find((o) => o.id === 'v-inv-03');
  assert.ok(protInZaino, 'Mantello della Protezione deve restare nello zaino');
  assert.equal(protInZaino.equip, false);

  // Perla del Potere e Borsa Conservante restano nello zaino senza inventare slot
  assert.ok(inZaino.some((o) => o.id === 'v-inv-04'), 'Perla del Potere resta nello zaino');
  assert.ok(inZaino.some((o) => o.id === 'v-inv-07'), 'Borsa Conservante resta nello zaino');

  // Effetti attivi coerenti: Elfico attivo, Protezione inattivo (0 bonus CA/TS da oggetti)
  const attivi = oggettiConEffettoAttivo(vaelion).map((o) => o.id);
  assert.ok(attivi.includes('v-inv-mantello-elfico'));
  assert.ok(attivi.includes('v-inv-05'));
  assert.ok(!attivi.includes('v-inv-03'));
  assert.equal(bonusClasseArmaturaOggetti(vaelion), 0);
  assert.equal(bonusTiriSalvezzaOggetti(vaelion), 0);
});

test('scambio su slot occupato: Mantello della Protezione sostituisce Mantello Elfico e lo rimette nello zaino', () => {
  const inv = structuredClone(VAELION_JSON.inventario);
  const res = applicaEquipaggiaInSlot(inv, 'v-inv-03');

  assert.equal(res.slotAssegnato, 'mantello');
  assert.equal(res.rimossoDaSlot?.id, 'v-inv-mantello-elfico');

  const { perSlot, inZaino } = risolviSlotEquipaggiati(res.inventario);
  assert.equal(perSlot.mantello?.id, 'v-inv-03');
  const elfico = inZaino.find((o) => o.id === 'v-inv-mantello-elfico');
  assert.ok(elfico, 'Mantello Elfico deve tornare nello zaino');
  assert.equal(elfico.equip, false);

  // Disequipaggiare dallo slot lo rimette nello zaino e libera lo slot
  const dopoTogli = applicaDisequipaggia(res.inventario, 'v-inv-03');
  const dopo = risolviSlotEquipaggiati(dopoTogli.inventario);
  assert.equal(dopo.perSlot.mantello, null);
  assert.ok(dopo.inZaino.some((o) => o.id === 'v-inv-03' && o.equip === false));
});

test('invariante effetti: Mantello Elfico e Mantello della Protezione MAI attivi insieme nemmeno con dati sporchi', () => {
  const schedaCorrotta = {
    sintonia: ['Mantello Elfico', 'Mantello della Protezione'],
    inventario: [
      { id: 'm1', nome: 'Mantello Elfico', equip: true, effettoMeccanico: 'vantaggio_furtivita', richiedeSintonia: true },
      { id: 'm2', nome: 'Mantello della Protezione', equip: true, effettoMeccanico: 'classe_armatura_tiri_salvezza_1', richiedeSintonia: true },
    ],
  };
  const attivi = oggettiConEffettoAttivo(schedaCorrotta);
  assert.equal(attivi.length, 1, 'Solo un mantello alla volta può essere attivo');
  assert.equal(attivi[0].id, 'm1');
  assert.equal(bonusClasseArmaturaOggetti(schedaCorrotta), 0);
});

test('anelli doppi: occupa Anello 1 poi Anello 2, il terzo scambia e rispettano slotTarget', () => {
  let inv = [
    { id: 'r1', nome: 'Anello di Protezione', equip: false, effettoMeccanico: 'classe_armatura_tiri_salvezza_1', richiedeSintonia: true },
    { id: 'r2', nome: 'Anello di Elusione', equip: false, effettoMeccanico: 'anello_elusione', richiedeSintonia: true },
    { id: 'r3', nome: 'Anello dell’Invisibilità', equip: false, effettoMeccanico: 'anello_invisibilita', richiedeSintonia: true },
  ];

  // 1° anello -> anello1
  let step = applicaEquipaggiaInSlot(inv, 'r1');
  inv = step.inventario;
  assert.equal(step.slotAssegnato, 'anello1');
  assert.equal(step.rimossoDaSlot, null);

  // 2° anello -> anello2 (entrambi equipaggiati)
  step = applicaEquipaggiaInSlot(inv, 'r2');
  inv = step.inventario;
  assert.equal(step.slotAssegnato, 'anello2');
  assert.equal(step.rimossoDaSlot, null);
  let stato = risolviSlotEquipaggiati(inv);
  assert.equal(stato.perSlot.anello1?.id, 'r1');
  assert.equal(stato.perSlot.anello2?.id, 'r2');
  assert.equal(stato.inZaino.length, 1);

  // Entrambi gli anelli possono avere effetti attivi contemporaneamente
  const attivi = oggettiConEffettoAttivo({
    sintonia: ['Anello di Protezione', 'Anello di Elusione'],
    inventario: inv,
  });
  assert.equal(attivi.length, 2);

  // 3° anello senza slotTarget -> scambia con anello1, anello2 resta intatto
  step = applicaEquipaggiaInSlot(inv, 'r3');
  inv = step.inventario;
  assert.equal(step.slotAssegnato, 'anello1');
  assert.equal(step.rimossoDaSlot?.id, 'r1');
  stato = risolviSlotEquipaggiati(inv);
  assert.equal(stato.perSlot.anello1?.id, 'r3');
  assert.equal(stato.perSlot.anello2?.id, 'r2');
  assert.ok(stato.inZaino.some((o) => o.id === 'r1' && o.equip === false));

  // Scambio mirato su anello2 con slotTarget esplicito
  step = applicaEquipaggiaInSlot(inv, 'r1', 'anello2');
  inv = step.inventario;
  assert.equal(step.slotAssegnato, 'anello2');
  assert.equal(step.rimossoDaSlot?.id, 'r2');
  stato = risolviSlotEquipaggiati(inv);
  assert.equal(stato.perSlot.anello1?.id, 'r3');
  assert.equal(stato.perSlot.anello2?.id, 'r1');
  assert.ok(stato.inZaino.some((o) => o.id === 'r2' && o.equip === false));

  // Verifica compatibilità slot
  assert.equal(slotCompatibileConOggetto(inv[0], 'anello1'), true);
  assert.equal(slotCompatibileConOggetto(inv[0], 'anello2'), true);
  assert.equal(slotCompatibileConOggetto(inv[0], 'mantello'), false);
  assert.equal(SLOT_CORPO.length, 13);
});

test('layout e manichino generico: zaino a sinistra / equip a destra desktop, equip sopra mobile, nessun ritratto PG', () => {
  const css = readFileSync(join(process.cwd(), 'src/ui/stili.js'), 'utf8');
  const paperDoll = readFileSync(join(process.cwd(), 'src/ui/PaperDollEquipaggiamento.jsx'), 'utf8');

  // Desktop: zaino col 1 (sinistra), equip col 2 (destra)
  assert.match(css, /\.inventario-pannello-zaino\s*\{[\s\S]*?grid-column:\s*1/);
  assert.match(css, /\.inventario-pannello-equip\s*\{[\s\S]*?grid-column:\s*2/);
  // Mobile / stretto: equip order 1 (sopra), zaino order 2 (sotto)
  assert.match(css, /@media\s*\(max-width:\s*980px\)[\s\S]*?\.inventario-pannello-equip\s*\{[\s\S]*?order:\s*1[\s\S]*?\.inventario-pannello-zaino\s*\{[\s\S]*?order:\s*2/);

  // Manichino generico SVG neutro: nessun ritratto/avatar/nome PG nel codice renderizzato
  const codiceSenzaCommenti = paperDoll.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  assert.match(codiceSenzaCommenti, /data-testid="paperdoll-manichino"/);
  assert.doesNotMatch(codiceSenzaCommenti, /ritratto|avatar|scheda\.nome|<img/i);
});
