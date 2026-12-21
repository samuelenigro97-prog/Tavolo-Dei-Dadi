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

test('pannello Punti Ferita: rosso e verde sincronizzati sui token --c-red/--c-green e canali --c-danno-rgb/--c-cura-rgb (v4.141.7)', () => {
  // Token RGB coerenti con --c-red / --c-green nei temi chiaro e scuro e aggiornati dinamicamente in App.jsx
  assert.match(css, /--c-danno-rgb:\s*176,\s*58,\s*46;/);
  assert.match(css, /--c-cura-rgb:\s*62,\s*125,\s*50;/);
  assert.match(css, /--c-danno-rgb:\s*255,\s*59,\s*86;/);
  assert.match(css, /--c-cura-rgb:\s*0,\s*230,\s*118;/);
  assert.match(app, /set\('--c-danno-rgb',\s*hexRgb\(t\.red/);
  assert.match(app, /set\('--c-cura-rgb',\s*hexRgb\(t\.green/);

  // Blocchi CSS di pillole, tasti azione e numerini flottanti derivano solo dai token unici
  const bloccoPulsantiPf = css.match(/\/\* Pulsanti Danno e Cura[\s\S]*?\/\* Riflesso energetico/)?.[0] || '';
  assert.ok(bloccoPulsantiPf.length > 0, 'blocco CSS pulsanti danno/cura non trovato');
  assert.match(bloccoPulsantiPf, /\.btn-danno-pillola\s*\{[\s\S]*?color:\s*var\(--c-red\)/);
  assert.match(bloccoPulsantiPf, /\.btn-cura-pillola\s*\{[\s\S]*?color:\s*var\(--c-green\)/);
  assert.match(bloccoPulsantiPf, /\.btn-danno-azione\s*\{[\s\S]*?color:\s*var\(--c-red\)/);
  assert.match(bloccoPulsantiPf, /\.btn-cura-azione\s*\{[\s\S]*?color:\s*var\(--c-green\)/);
  assert.match(bloccoPulsantiPf, /rgba\(var\(--c-danno-rgb\)/);
  assert.match(bloccoPulsantiPf, /rgba\(var\(--c-cura-rgb\)/);
  for (const vietato of ['#ff526c', '#ff6b81', '#ff3b56', '#b0102b', '#a30f27', '#7c0a1e', '#00e676', '#4ade80', '#0b612e', '#0a5c2c', '#063f1e', 'rgba(255, 59, 86', 'rgba(183, 28, 28', 'rgba(197, 18, 48', 'rgba(0, 230, 118', 'rgba(27, 94, 32', 'rgba(14, 122, 59']) {
    assert.ok(!bloccoPulsantiPf.includes(vietato), `colore hardcoded residuo nei pulsanti PF: ${vietato}`);
  }

  // Numerini flottanti danno/cura
  const bloccoFloat = css.match(/\.floating-combat-danno\s*\{[\s\S]*?\.floating-combat-cura\s*\{[^}]*\}/)?.[0] || '';
  assert.match(bloccoFloat, /color:\s*var\(--c-red\)/);
  assert.match(bloccoFloat, /color:\s*var\(--c-green\)/);
  assert.match(bloccoFloat, /rgba\(var\(--c-danno-rgb\)/);
  assert.match(bloccoFloat, /rgba\(var\(--c-cura-rgb\)/);

  // Override Underdark per i pulsanti danno/cura
  const bloccoUnderdarkBtn = css.match(/:root\[data-preset="underdark"\]\[data-tema="scuro"\] \.btn-danno-pillola:not\(:hover\)[\s\S]*?\.btn-cura-azione:not\(:hover\)\s*\{[^}]*\}/)?.[0] || '';
  assert.ok(bloccoUnderdarkBtn.length > 0, 'blocco Underdark pulsanti danno/cura non trovato');
  assert.match(bloccoUnderdarkBtn, /rgba\(var\(--c-danno-rgb\),\s*0\.38\)/);
  assert.match(bloccoUnderdarkBtn, /rgba\(var\(--c-cura-rgb\),\s*0\.38\)/);
  assert.doesNotMatch(bloccoUnderdarkBtn, /rgba\(255,\s*59,\s*86|rgba\(0,\s*230,\s*118/);

  // Ombre e sfondo dei TS contro morte in App.jsx
  const bloccoTsMorte = app.match(/chiave:\s*'fallimenti'[\s\S]*?tiroSalvezzaMorte\(modo\)/)?.[0] || '';
  assert.ok(bloccoTsMorte.length > 0, 'blocco TS contro morte non trovato');
  assert.match(bloccoTsMorte, /chiave:\s*'fallimenti',\s*colore:\s*C\.red,\s*ombra:\s*'rgba\(var\(--c-danno-rgb\),\s*0\.5\)'/);
  assert.match(bloccoTsMorte, /chiave:\s*'successi',\s*colore:\s*C\.green,\s*ombra:\s*'rgba\(var\(--c-cura-rgb\),\s*0\.5\)'/);
  assert.doesNotMatch(bloccoTsMorte, /rgba\(198,\s*40,\s*40|rgba\(46,\s*125,\s*50|rgba\(231,\s*76,\s*60/);
});

test('blocco info personaggio e campi modulo: colori di valori (--c-ink-dim) ed etichette (--c-ink) scambiati nel punto unico (v4.141.11)', () => {
  assert.match(css, /\.campo-modulo-box\s*\{\s*color:\s*var\(--c-ink-dim\)\s*!important;\s*\}/);
  assert.match(css, /\.campo-modulo-label\s*\{\s*color:\s*var\(--c-ink\)\s*!important;\s*\}/);
  assert.match(css, /\.campi-anagrafica select\s*\{[^}]*color:\s*var\(--c-ink-dim\)\s*!important;/);
  assert.match(css, /\.campi-anagrafica \.campo-modulo-box\s*\{[^}]*color:\s*var\(--c-ink-dim\)\s*!important;/);

  // PE e TendinaCompetenzaCustom ereditano dai token condivisi senza override C.ink/C.inkDim scollegati
  const bloccoPe = app.match(/label=\{t\("profilo\.pe"\)\}[\s\S]*?Mini barra di progresso PE/)?.[0] || '';
  assert.ok(bloccoPe.length > 0, 'blocco PE non trovato');
  assert.match(bloccoPe, /color:\s*'inherit'/);
  assert.doesNotMatch(bloccoPe, /fontWeight:\s*700,\s*color:\s*C\.ink\b/);

  const bloccoComp = app.match(/function TendinaCompetenzaCustom[\s\S]*?<\/button>/)?.[0] || '';
  assert.ok(bloccoComp.length > 0, 'TendinaCompetenzaCustom non trovata');
  assert.match(bloccoComp, /className="campo-modulo-box"/);
  assert.match(bloccoComp, /color:\s*'inherit'/);
});
