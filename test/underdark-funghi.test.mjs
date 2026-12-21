// Bioluminescenza respirante sui funghi dello sfondo Underdark (v4.141.3):
// verifica strutturale che gli overlay siano montati solo nel preset Underdark,
// dentro #ambient-bg-layer (dietro i pannelli), in mix-blend-mode: screen, con
// respiro lento (14-20s) e rispetto di prefers-reduced-motion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const app = readFileSync(join(process.cwd(), 'src/App.jsx'), 'utf8');
const css = readFileSync(join(process.cwd(), 'src/ui/stili.js'), 'utf8');

test('Underdark funghi: overlay montato solo con presetColori === "underdark" dentro #ambient-bg-layer', () => {
  assert.match(
    app,
    /id="ambient-bg-layer"[\s\S]{0,350}\{presetColori === 'underdark' && \([\s\S]{0,250}className="underdark-funghi-overlay"/,
    'underdark-funghi-overlay deve vivere dentro #ambient-bg-layer e solo per presetColori === underdark',
  );
  assert.match(app, /className="underdark-funghi-gruppo underdark-funghi-sx"/);
  assert.match(app, /className="underdark-funghi-gruppo underdark-funghi-dx"/);
  assert.match(app, /className="underdark-funghi-gruppo underdark-funghi-riva"/);
});

test('Underdark funghi: blend screen, colori viola/magenta e ciano/acqua, coordinate cover 16:9', () => {
  assert.match(css, /\.underdark-funghi-overlay\s*\{[\s\S]*?mix-blend-mode:\s*screen/);
  assert.match(css, /\.underdark-funghi-overlay\s*\{[\s\S]*?pointer-events:\s*none/);
  assert.match(css, /\.underdark-funghi-sx\s*\{[\s\S]*?radial-gradient/);
  assert.match(css, /\.underdark-funghi-dx\s*\{[\s\S]*?radial-gradient/);
  assert.match(css, /\.underdark-funghi-riva\s*\{[\s\S]*?radial-gradient/);
  // Coerenza palette: viola/magenta e ciano/verde acqua presenti negli overlay.
  const blocco = css.slice(css.indexOf('.underdark-funghi-overlay'));
  assert.match(blocco, /rgba\(198,\s*96,\s*255/);
  assert.match(blocco, /rgba\(72,\s*246,\s*232/);
});

test('Underdark funghi: animazione lenta a respiro (14-20s) che torna stabile e rispetta prefers-reduced-motion', () => {
  assert.match(css, /:root\[data-preset="underdark"\]:not\(\[data-animazioni="statico"\]\) \.underdark-funghi-sx\s*\{[\s\S]*?underdark-funghi-respiro\s+16s/);
  assert.match(css, /:root\[data-preset="underdark"\]:not\(\[data-animazioni="statico"\]\) \.underdark-funghi-dx\s*\{[\s\S]*?underdark-funghi-respiro\s+18s/);
  assert.match(css, /:root\[data-preset="underdark"\]:not\(\[data-animazioni="statico"\]\) \.underdark-funghi-riva\s*\{[\s\S]*?underdark-funghi-respiro-riva\s+20s/);
  assert.match(css, /@keyframes underdark-funghi-respiro\s*\{[\s\S]*?0%,\s*24%[\s\S]*?50%[\s\S]*?76%,\s*100%/);
  assert.match(
    css,
    /@media \(prefers-reduced-motion: reduce\)\s*\{[\s\S]*?\.underdark-funghi-gruppo\s*\{[\s\S]*?animation:\s*none !important/,
    'con prefers-reduced-motion il bagliore dei funghi deve restare statico (animation: none !important)',
  );
});
