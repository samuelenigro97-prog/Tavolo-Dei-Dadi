import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { INCANTESIMI_DB } from '../src/data/incantesimi.js';
import { INCANTESIMI_ARALDI } from '../src/data/incantesimiAraldi.js';
import {
  ICONE_INCANTESIMI,
  ICONE_CUORE,
  ICONE_PER_SCUOLA,
  TEMI_ICONE_SPELL,
  iconaPerIncantesimo,
} from '../src/data/iconeIncantesimi.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const PREPARATI_VAELION = [
  'Parola Guaritrice',
  'Bacche Benefiche',
  'Assorbire Elementi',
  'Luminescenza',
  'Passare Senza Tracce',
  'Ristorare Inferiore',
  'Luce Diurna',
  'Evoca Animali',
  'Dissolvi Magie',
  'Libertà di Movimento',
  'Evoca Creature Boschive',
  'Metamorfosi',
  'Cura Ferite di Massa',
  'Ristorare Superiore',
  'Scopri il Percorso',
  'Camminare nel Vento',
];

const TRUCCHETTI_VAELION = [
  'Frusta di Spine',
  'Guida',
  'Morsa del Gelo',
  'Randello Incantato',
];

test('Priorità 1: i 16 preparati e i 4 trucchetti di Vaelion hanno 20 icone tutte distinte tra loro', () => {
  const venti = [...PREPARATI_VAELION, ...TRUCCHETTI_VAELION];
  assert.equal(venti.length, 20);

  const viste = new Map();
  for (const nome of venti) {
    const res = iconaPerIncantesimo(nome);
    assert.equal(res.mappata, true, `«${nome}» deve avere un override esplicito in ICONE_INCANTESIMI`);
    assert.ok(res.chiave, `«${nome}» deve avere una chiave icona non vuota`);
    assert.equal(
      viste.has(res.chiave),
      false,
      `icona duplicata «${res.chiave}» tra «${viste.get(res.chiave)}» e «${nome}»`,
    );
    viste.set(res.chiave, nome);
  }
  assert.equal(viste.size, 20);
});

test('Priorità 1: le 10 spell della Lista ampliata Araldi hanno icone tutte distinte tra loro e dai 20 di Vaelion', () => {
  const nomiAraldi = INCANTESIMI_ARALDI.map(([nome]) => nome);
  assert.equal(nomiAraldi.length, 10);

  const tutti = [...PREPARATI_VAELION, ...TRUCCHETTI_VAELION, ...nomiAraldi];
  const viste = new Map();
  for (const nome of tutti) {
    const res = iconaPerIncantesimo(nome);
    assert.equal(res.mappata, true, `«${nome}» deve essere mappata esplicitamente`);
    assert.equal(
      viste.has(res.chiave),
      false,
      `collisione icona «${res.chiave}» tra «${viste.get(res.chiave)}» e «${nome}»`,
    );
    viste.set(res.chiave, nome);
  }
  assert.equal(viste.size, 30);
});

test('coerenza cure e danni: tutte le spell di guarigione usano il cuore, nessuna spell di danno usa il cuore', () => {
  const cureDb = Object.entries(INCANTESIMI_DB).filter(([, d]) => d.tipoDanno === 'Guarigione');
  assert.ok(cureDb.length >= 8, 'attese almeno 8 spell di guarigione nel catalogo');

  for (const [nome] of cureDb) {
    const res = iconaPerIncantesimo(nome);
    assert.ok(
      ICONE_CUORE.has(res.chiave),
      `la spell di guarigione «${nome}» usa «${res.chiave}» invece di un'icona cuore`,
    );
    assert.equal(res.tema, 'cura', `la spell di guarigione «${nome}» deve usare il tema cromatico 'cura'`);
  }

  // Nessuna spell di danno (incluse "Colpo Accurato" che contiene "cura" nel nome) deve usare un cuore.
  const danniDb = Object.entries(INCANTESIMI_DB).filter(([, d]) => d.tipoDanno && d.tipoDanno !== 'Guarigione');
  for (const [nome] of danniDb) {
    const res = iconaPerIncantesimo(nome);
    assert.equal(
      ICONE_CUORE.has(res.chiave),
      false,
      `la spell di danno «${nome}» non deve usare un'icona cuore (trovata «${res.chiave}»)`,
    );
  }
});

test('esempi guida di Samuele: temi attesi rispettati e alias inglesi/storici risolti', () => {
  assert.equal(iconaPerIncantesimo('Evoca Animali').chiave, 'bestia');
  assert.equal(iconaPerIncantesimo('Metamorfosi').chiave, 'farfalla');
  assert.equal(iconaPerIncantesimo('Luminescenza').chiave, 'scintille');
  assert.equal(iconaPerIncantesimo('Dissolvi Magie').chiave, 'runaSpezzata');
  assert.equal(iconaPerIncantesimo('Camminare nel Vento').chiave, 'vorticeVento');
  assert.equal(iconaPerIncantesimo('Scopri il Percorso').chiave, 'bussola');
  assert.ok(ICONE_CUORE.has(iconaPerIncantesimo('Parola Guaritrice').chiave));
  assert.ok(ICONE_CUORE.has(iconaPerIncantesimo('Cura Ferite di Massa').chiave));

  // Alias inglesi e storici devono risolvere la stessa icona del nome canonico
  assert.equal(iconaPerIncantesimo('Polymorph').chiave, 'farfalla');
  assert.equal(iconaPerIncantesimo('Fuoco Fatato').chiave, 'scintille');
  assert.equal(iconaPerIncantesimo('Wind Walk').chiave, 'vorticeVento');
  assert.equal(iconaPerIncantesimo('Find the Path').chiave, 'bussola');
  assert.equal(iconaPerIncantesimo('Shillelagh').chiave, 'randelloMagico');
  assert.equal(iconaPerIncantesimo('Healing Word').chiave, 'curaParola');
});

test('Priorità 2: copertura completa di tutto il catalogo (100% di INCANTESIMI_DB mappato, zero chiavi orfane)', () => {
  const nomiCatalogo = Object.keys(INCANTESIMI_DB);
  const mancanti = nomiCatalogo.filter((n) => !(n in ICONE_INCANTESIMI));
  const orfane = Object.keys(ICONE_INCANTESIMI).filter((n) => !(n in INCANTESIMI_DB));

  assert.deepEqual(mancanti, [], `spell del catalogo senza icona mappata: ${mancanti.join(', ')}`);
  assert.deepEqual(orfane, [], `chiavi in ICONE_INCANTESIMI assenti da INCANTESIMI_DB: ${orfane.join(', ')}`);
});

test('integrità SVG e palette: ogni chiave icona e ogni tema esistono davvero in IconaFantasy.jsx', () => {
  const src = readFileSync(join(ROOT, 'src/ui/IconaFantasy.jsx'), 'utf8');
  const bloccoSvg = src.slice(src.indexOf('const SVG_GAME_ICONS = {'), src.indexOf('// --- RUNIC GLYPHS SVG'));
  const bloccoPalette = src.slice(src.indexOf('export const PALETTE_ELEMENTI = {'), src.indexOf('export function determinaInfoMagica'));

  const chiaviUsate = new Set([
    ...Object.values(ICONE_INCANTESIMI),
    ...Object.values(ICONE_PER_SCUOLA),
    ...ICONE_CUORE,
  ]);
  for (const chiave of chiaviUsate) {
    assert.ok(
      new RegExp(`\\b${chiave}\\s*:`).test(bloccoSvg),
      `chiave SVG «${chiave}» mancante in SVG_GAME_ICONS di IconaFantasy.jsx`,
    );
    const tema = TEMI_ICONE_SPELL[chiave];
    assert.ok(tema, `tema cromatico mancante in TEMI_ICONE_SPELL per «${chiave}»`);
    assert.ok(
      new RegExp(`\\b${tema}\\s*:`).test(bloccoPalette),
      `palette «${tema}» mancante in PALETTE_ELEMENTI di IconaFantasy.jsx`,
    );
  }
});

test('fallback per spell homebrew/non mappate: tipo di danno/cura e poi scuola di magia', () => {
  assert.equal(iconaPerIncantesimo('Cura Homebrew', { tipoDanno: 'Guarigione' }).chiave, 'cura');
  assert.equal(iconaPerIncantesimo('Sfera Gelida Homebrew', { tipoDanno: 'Freddo', livello: 3 }).chiave, 'incantesimoGelo');
  assert.equal(iconaPerIncantesimo('Scudo Homebrew', { scuola: 'Abiurazione', livello: 2 }).chiave, 'scudo');
  assert.equal(iconaPerIncantesimo('Sguardo Homebrew', { scuola: 'Divinazione', livello: 2 }).chiave, 'sferaCristallo');
  assert.equal(iconaPerIncantesimo('Spell Ignota', { livello: 0 }).chiave, 'trucchettoArcano');
  assert.equal(iconaPerIncantesimo('Spell Ignota', { livello: 3 }).chiave, 'libro');
});
