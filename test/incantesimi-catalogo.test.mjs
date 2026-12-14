import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalogoIncantesimiPerClasse, ordinaIncantesimiGruppo } from '../src/rules/regole.js';
import { VAELION_JSON } from '../src/data/esempi.js';

test('druido livello 10: ogni livello (0-9) fonde incantesimi del PG e catalogo in ordine alfabetico', () => {
  const pgLista = VAELION_JSON.incantesimiLista;
  const catalogo = catalogoIncantesimiPerClasse(pgLista, 'Druido');
  const fusi = [...pgLista, ...catalogo];

  for (let liv = 0; liv <= 9; liv += 1) {
    const gruppo = ordinaIncantesimiGruppo(fusi.filter((s) => Number(s.livello || 0) === liv));
    assert.ok(gruppo.length > 0, `il livello ${liv} non deve essere vuoto`);

    const idxPrimoCatalogo = gruppo.findIndex((s) => Boolean(s.catalogo));
    assert.ok(idxPrimoCatalogo >= 0, `il livello ${liv} deve includere le voci di catalogo`);

    const bloccoPg = gruppo.slice(0, idxPrimoCatalogo);
    const bloccoCat = gruppo.slice(idxPrimoCatalogo);

    assert.ok(bloccoPg.every((s) => !s.catalogo), `blocco PG livello ${liv} non deve contenere catalogo`);
    assert.ok(bloccoCat.every((s) => Boolean(s.catalogo)), `blocco catalogo livello ${liv} non deve contenere PG`);

    for (let i = 1; i < bloccoPg.length; i += 1) {
      assert.ok(
        bloccoPg[i - 1].nome.localeCompare(bloccoPg[i].nome, 'it') <= 0,
        `blocco PG livello ${liv} non ordinato: ${bloccoPg[i - 1].nome} > ${bloccoPg[i].nome}`
      );
    }
    for (let i = 1; i < bloccoCat.length; i += 1) {
      assert.ok(
        bloccoCat[i - 1].nome.localeCompare(bloccoCat[i].nome, 'it') <= 0,
        `blocco catalogo livello ${liv} non ordinato: ${bloccoCat[i - 1].nome} > ${bloccoCat[i].nome}`
      );
    }

    if (liv >= 1 && liv <= 5) {
      assert.ok(bloccoPg.length > 0, `livello ${liv} deve avere gli incantesimi del PG in alto`);
      assert.ok(bloccoCat.length > 0, `livello ${liv} deve mantenere il catalogo sotto`);
    }
  }
});

test('ordinaIncantesimiGruppo: incantesimi non preparati del PG restano sopra al catalogo', () => {
  const lista = [
    { id: 'c1', nome: 'Allarme', livello: 1, catalogo: true, preparato: false },
    { id: 'p1', nome: 'Zanna Magica', livello: 1, preparato: false },
    { id: 'p2', nome: 'Benedizione', livello: 1, preparato: true },
  ];
  const ordinati = ordinaIncantesimiGruppo(lista);
  assert.deepEqual(
    ordinati.map((s) => s.id),
    ['p2', 'p1', 'c1']
  );
});

test('ordinaIncantesimiGruppo: tre blocchi — preparati, poi disattivi, poi catalogo (A-Z per blocco)', () => {
  // I nomi sono scelti perché l'ordine alfabetico puro mescolerebbe i blocchi:
  // il blocco deve vincere sulla lettera iniziale.
  const lista = [
    { id: 'c1', nome: 'Benedizione', livello: 1, catalogo: true, preparato: false },
    { id: 'u1', nome: 'Allarme', livello: 1, preparato: false },
    { id: 'p1', nome: 'Zanna Magica', livello: 1, preparato: true },
    { id: 'u2', nome: 'Vista del Vero', livello: 1, preparato: false },
    { id: 'p2', nome: 'Aiuto', livello: 1 },
    { id: 't1', nome: 'Guida', livello: 0, preparato: false },
  ];
  const ordinati = ordinaIncantesimiGruppo(lista);
  assert.deepEqual(
    ordinati.map((s) => s.id),
    // Aiuto e Zanna Magica (preparati, A-Z); Guida è un trucchetto: sempre
    // pronto, sta nel primo blocco in ordine alfabetico.
    ['p2', 't1', 'p1', 'u1', 'u2', 'c1']
  );
});
