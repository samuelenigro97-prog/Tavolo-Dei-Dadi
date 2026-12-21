// Sfondo arancione tenue sulle righe delle spell degli Araldi del Segreto (v4.141.12):
// verifica il predicato condiviso eIncantesimoAraldi, i token CSS per-tema nella
// famiglia --c-araldi* e il cablaggio in renderRigaIncantesimo (righe Araldi sì,
// spell normali no).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { eIncantesimoAraldi, NOTA_INCANTESIMO_ARALDI } from '../src/data/incantesimiAraldi.js';
import { C } from '../src/ui/tema.js';

const app = readFileSync(join(process.cwd(), 'src/App.jsx'), 'utf8');
const css = readFileSync(join(process.cwd(), 'src/ui/stili.js'), 'utf8');
const regole = readFileSync(join(process.cwd(), 'src/rules/regole.js'), 'utf8');

test('eIncantesimoAraldi: riconosce le spell Araldi (id, nota o bonus della lista ampliata) ed esclude le spell normali', () => {
  // Spell Araldi riconosciute per id, nota o bonus+nome
  assert.equal(eIncantesimoAraldi({ id: 'araldi-2-cecita-sordita', nome: 'Cecità/Sordità', livello: 2 }), true);
  assert.equal(eIncantesimoAraldi({ id: 'inc-1', nome: 'Individuazione dei Pensieri', note: NOTA_INCANTESIMO_ARALDI }), true);
  assert.equal(eIncantesimoAraldi({ id: 'inc-2', nome: 'Charme su Persone', bonus: true }), true);
  assert.equal(eIncantesimoAraldi({ id: 'inc-3', nome: 'Chiaroveggenza', bonus: true }), true);
  assert.equal(eIncantesimoAraldi({ id: 'inc-4', nome: 'Parlare con i Morti', bonus: true }), true);
  assert.equal(eIncantesimoAraldi({ id: 'inc-5', nome: 'Localizza Creatura', bonus: true }), true);
  assert.equal(eIncantesimoAraldi({ id: 'inc-6', nome: 'Occhio Arcano', bonus: true }), true);

  // Spell normali (preparate o di catalogo) e bonus non-Araldi: mai taggate Araldi
  assert.equal(eIncantesimoAraldi({ id: 'inc-norm-1', nome: 'Parola Guaritrice', livello: 1, preparato: true }), false);
  assert.equal(eIncantesimoAraldi({ id: 'catalogo-1-Charme su Persone', nome: 'Charme su Persone', livello: 1, catalogo: true, preparato: false }), false);
  assert.equal(eIncantesimoAraldi({ id: 'catalogo-2-Cecità/Sordità', nome: 'Cecità/Sordità', livello: 2, catalogo: true, preparato: false }), false);
  assert.equal(eIncantesimoAraldi({ id: 'bonus-sottoclasse', nome: 'Benedizione', livello: 1, bonus: true }), false);
  assert.equal(eIncantesimoAraldi(null), false);
});

test('sfondo righe Araldi: token per-tema nella famiglia --c-araldi*, classe dedicata e applicazione solo sulle righe Araldi', () => {
  assert.ok(C.araldiRowBg.includes('--c-araldi-row-bg'), 'tema.js deve esporre C.araldiRowBg');

  // Token definiti sia per tema chiaro (:root) sia per tema scuro (:root[data-tema="scuro"] e prefers-color-scheme: dark)
  assert.match(css, /:root\s*\{[\s\S]*?--c-araldi-row-bg:\s*rgba\(184,\s*107,\s*51,\s*0\.\d+\);/);
  assert.match(css, /:root\[data-tema="scuro"\]\s*\{[\s\S]*?--c-araldi-row-bg:\s*rgba\(184,\s*107,\s*51,\s*0\.\d+\);/);
  assert.match(css, /@media \(prefers-color-scheme: dark\)\s*\{\s*:root:not\(\[data-tema="chiaro"\]\)\s*\{[\s\S]*?--c-araldi-row-bg:\s*rgba\(184,\s*107,\s*51,\s*0\.\d+\);/);

  // Classe CSS dedicata che rispetta la priorità di .incantesimo-in-eccesso
  assert.match(css, /\.spell-riga-araldi:not\(\.incantesimo-in-eccesso\)\s*\{[\s\S]*?background:\s*linear-gradient\(var\(--c-araldi-row-bg/);

  // Cablaggio unico in renderRigaIncantesimo (App.jsx) e ordinamento (regole.js) su eIncantesimoAraldi
  assert.match(regole, /eIncantesimoAraldi\(s\)/);
  const bloccoRiga = app.match(/const isAraldiSpell = eIncantesimoAraldi\(s\);[\s\S]*?<div className="spell-row"/)?.[0] || '';
  assert.ok(bloccoRiga.length > 0, 'renderRigaIncantesimo deve usare eIncantesimoAraldi(s)');
  assert.match(bloccoRiga, /isAraldiSpell \? 'spell-riga-araldi' : ''/);
  assert.match(bloccoRiga, /data-araldi=\{isAraldiSpell \? 'true' : undefined\}/);
  assert.match(bloccoRiga, /isAraldiSpell\s*\?\s*C\.araldiRowBg\s*:\s*\(attenuaGrigio \? C\.panel : C\.panelLight\)/);
});
