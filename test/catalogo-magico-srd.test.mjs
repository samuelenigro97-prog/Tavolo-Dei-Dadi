// Catalogo oggetti magici SRD 2014 completo (v4.139.0): riconoscimento
// nomi IT/EN, effetti, utilizzi a cariche; migrazione preset «Sempre pronti»
// su Vaelion; ambientazione Hellfire unica (giorno/notte dal tema globale).
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  effettoOggettoNoto, utilizziOggettoNoto, EFFETTI_OGGETTO_MAGICI,
  presetCorrispondeAPreparati, incantesimiMaxAuto,
} from '../src/rules/regole.js';
import {
  applicaPresetSempreProntiVaelion, PRESET_SEMPRE_PRONTI_VAELION,
} from '../src/data/migrazioniPersonaggi.js';
import { VAELION_JSON } from '../src/data/esempi.js';
import { PRESET_COLORI, normalizzaIdAmbientazione } from '../src/ui/tema.js';

test('catalogo magico SRD: il set degli effetti magici supera i 190 oggetti', () => {
  assert.ok(EFFETTI_OGGETTO_MAGICI.size >= 190, `attesi >= 190, trovati ${EFFETTI_OGGETTO_MAGICI.size}`);
});

test('riconoscimento oggetti SRD nuovi (nomi italiani)', () => {
  const casi = [
    ['Amuleto dei Piani', 'amuleto_piani', true],
    ['Scudo Animato', 'scudo_animato', true],
    ['Bacchetta del Vincolo', 'bacchetta_vincolo', true],
    ['Bastone del Fuoco', 'bastone_fuoco', true],
    ['Anello dell’Ariete', 'anello_ariete', true],
    ['Cintura della Forza del Gigante delle Tempeste', 'forza_impostata_29', true],
    ['Cintura della Forza del Gigante del Gelo', 'forza_impostata_23', true],
    ['Armatura Adamantina', 'armatura_adamantina', false],
    ['Pozione di Crescita', 'pozione_crescita', false],
    ['Collana delle Palle di Fuoco', 'collana_palle_fuoco', false],
    ['Borsa dei Trucchi', 'borsa_trucchi', false],
    ['Tappeto Volante', 'tappeto_volante', false],
    ['Veste dell’Arcimago', 'veste_arcimago', true],
    ['Pergamena di Protezione', 'pergamena_protezione', false],
    ['Munizione +2', 'arma_magica_2', false],
    ['Spada Danzante', 'spada_danzante', true],
    ['Cubo di Forza', 'cubo_forza', true],
    ['Mazzo delle Molte Cose', 'mazzo_molte_cose', false],
  ];
  for (const [nome, effetto, sintonia] of casi) {
    const r = effettoOggettoNoto(nome);
    assert.ok(r, `nessun riconoscimento per ${nome}`);
    assert.equal(r.effettoMeccanico, effetto, `${nome}: effetto ${r.effettoMeccanico} != ${effetto}`);
    assert.equal(r.richiedeSintonia, sintonia, `${nome}: sintonia errata`);
  }
});

test('riconoscimento oggetti SRD nuovi (nomi inglesi)', () => {
  assert.equal(effettoOggettoNoto('Wand of Binding')?.effettoMeccanico, 'bacchetta_vincolo');
  assert.equal(effettoOggettoNoto('Ring of Spell Storing')?.effettoMeccanico, 'anello_accumulo_incantesimi');
  assert.equal(effettoOggettoNoto('Carpet of Flying')?.effettoMeccanico, 'tappeto_volante');
  assert.equal(effettoOggettoNoto("Keoghtom's Ointment")?.effettoMeccanico, 'unguento_keoghtom');
});

test('oggetti esistenti non cambiano riconoscimento', () => {
  assert.equal(effettoOggettoNoto('Mantello Elfico')?.effettoMeccanico, 'vantaggio_furtivita');
  assert.equal(effettoOggettoNoto('Perla del Potere')?.effettoMeccanico, 'recupera_slot_3');
  assert.equal(effettoOggettoNoto('Cintura della Forza dei Giganti')?.effettoMeccanico, 'forza_impostata_21');
  assert.equal(effettoOggettoNoto('Pozione di Guarigione')?.effettoMeccanico, 'pozione_guarigione');
  assert.equal(effettoOggettoNoto('Scudo')?.effettoMeccanico, 'scudo_ca_2');
});

test('utilizzi a cariche per i nuovi oggetti a cariche', () => {
  assert.equal(utilizziOggettoNoto('Bacchetta del Vincolo')?.usiMax, 7);
  assert.equal(utilizziOggettoNoto('Bastone del Mago')?.usiMax, 50);
  assert.equal(utilizziOggettoNoto('Bastone della Guarigione')?.usiMax, 10);
  assert.equal(utilizziOggettoNoto('Anello dell’Ariete')?.usiMax, 3);
});

test('preset Sempre pronti: 15 incantesimi e cap di Vaelion a 15', () => {
  assert.equal(PRESET_SEMPRE_PRONTI_VAELION.length, 15);
  assert.equal(incantesimiMaxAuto(VAELION_JSON, '2014'), 15);
});

test('migrazione Sempre pronti: applica una sola volta e prepara i 15', () => {
  const pg = JSON.parse(JSON.stringify(VAELION_JSON));
  const roster = { attivo: 'pg-vaelion', personaggi: { 'pg-vaelion': pg } };
  applicaPresetSempreProntiVaelion(roster);
  assert.equal(pg.presetSempreProntiApplicato, 'v4.139.0');
  const preset = (pg.presetIncantesimi || []).find((p) => p.nome === 'Sempre pronti');
  assert.ok(preset, 'preset «Sempre pronti» non creato');
  assert.equal(preset.incantesimi.length, 15);
  assert.ok(presetCorrispondeAPreparati(pg.incantesimiLista, preset), 'i preparati non coincidono col preset');
  const preparati = pg.incantesimiLista.filter((s) => s.livello > 0 && !s.bonus && s.preparato !== false);
  assert.equal(preparati.length, 15);
  // I trucchetti restano preparati/ invariati come voci di livello 0.
  assert.ok(pg.incantesimiLista.some((s) => s.livello === 0));
  // Seconda passata: nessuna modifica (una tantum).
  const prima = JSON.stringify(pg);
  applicaPresetSempreProntiVaelion(roster);
  assert.equal(JSON.stringify(pg), prima);
});

test('Hellfire: preset classico piu le due varianti modulo; hellfire-notte è legacy mappato', () => {
  const hellfire = PRESET_COLORI.filter((p) => p.id.startsWith('hellfire'));
  assert.deepEqual(hellfire.map((p) => p.id), ['hellfire', 'hellfire-pergamena', 'hellfire-notte-verde']);
  assert.equal(normalizzaIdAmbientazione('hellfire-notte'), 'hellfire');
  assert.equal(normalizzaIdAmbientazione('foresta'), 'foresta');
});
