import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const app = readFileSync(join(process.cwd(), 'src/App.jsx'), 'utf8');
const css = readFileSync(join(process.cwd(), 'src/ui/stili.js'), 'utf8');
const menu = readFileSync(join(process.cwd(), 'src/ui/modali/MenuPersonaggiModal.jsx'), 'utf8');

test('estetica: la versione non compare nel titolo del menu né nell’intestazione; resta il watermark in basso a destra (v4.141.6)', () => {
  assert.doesNotMatch(menu, /className="app-version"/);
  assert.match(menu, /<h1[^>]*>\s*Tavolo dei Dadi\s*<\/h1>/);
  assert.doesNotMatch(app, /className="app-version"/);
  assert.match(app, /<VersioneWatermark\s+versione=\{APP_VERSION\}/);
  assert.match(app, /className="versione-watermark-discreta"/);
});

test('inventario mobile: usa schede responsive senza scorrimento orizzontale', () => {
  assert.match(app, /className="inventario-table"/);
  assert.match(app, /inventario-riga/);
  assert.match(css, /\.inventario-wrap\s*\{\s*overflow-x:\s*visible/);
  assert.match(css, /\.inventario-table \.inventario-riga\s*\{[\s\S]*?display:\s*grid/);
});

test('magia mobile: la caratteristica da incantatore non invade il titolo', () => {
  assert.match(app, /className="sezione-magia"/);
  assert.match(app, /className="magia-caratteristica"/);
  assert.match(css, /\.sezione-magia > \.sezione-titolo\s*\{[\s\S]*?grid-template-rows:\s*auto auto/);
  assert.match(css, /\.sezione-magia \.sezione-titolo-azioni\s*\{[\s\S]*?grid-column:\s*1 \/ -1/);
});

test('menu iniziale: propone subito l’ultimo personaggio attivo', () => {
  assert.match(menu, /data-testid="continua-ultimo-pg"/);
  assert.match(menu, /roster\?\.personaggi\?\.\[roster\?\.attivo\]/);
  assert.match(menu, /t\('menu\.ultimo_usato'\)/);
  assert.match(menu, /t\('menu\.riprendi'\)/);
});

test('tema: misto armonico tra colore di classe e oro neutrale D&D', () => {
  assert.match(app, /const INTENSITA_CLASSE = 0\.55/);
  assert.match(app, /t\.gold = mescola\(BASE_TEMA\[modo\]\.gold, tintaClasse, 0\.35\)/);
  assert.match(app, /t\.goldDark = mescola\(BASE_TEMA\[modo\]\.goldDark, tintaClasse, 0\.35\)/);
  assert.match(app, /set\('--c-classe', tintaClasse\)/);
});

test('tema Hellfire: nessun componente interno usa C.bg (sfondo pagina scuro su pannelli pergamena)', () => {
  assert.doesNotMatch(app, /\bC\.bg\b/);
  assert.doesNotMatch(css, /\bC\.bg\b/);
});
