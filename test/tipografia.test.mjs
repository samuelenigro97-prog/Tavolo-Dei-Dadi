// Controllo tipografico anti-regressione (v4.140.9) — il «per sempre»
// del sistema tipografico deciso da Samuele il 2026-12-18:
//
//   1. In tutta l'app (src/** + index.html) esistono SOLO due famiglie:
//      'Pirata One' (solo titoli) e 'IM Fell English' (tutto il resto),
//      piu' i riferimenti var(--font-title|--font-body|--font-mono) e
//      'inherit'. Niente Georgia, Times, SC, Cinzel o altri caratteri,
//      in nessuna forma: font-family, fontFamily, shorthand `font:`,
//      attributi SVG, @font-face.
//   2. Le grandezze vengono SOLO dalla scala chiusa:
//      10, 11, 12, 13, 14, 16, 18, 20, 22, 26, 30, 54
//      (54 = solo glifi decorativi di sfondo/simboli grandi).
//      Niente pt, niente clamp(), niente misure una tantum.
//
// Se serve una misura nuova, si aggiunge ALLA SCALA (qui e nelle
// variabili --fs-* in src/ui/stili.js), mai al singolo componente.
//
// Esclusioni deliberate e documentate:
//   - gli attributi SVG font-size="N" nelle stringhe che generano le
//     iniziali dei ritratti (App.jsx): sono unita' del viewBox SVG
//     (coordinate), non grandezze tipografiche dell'interfaccia;
//   - il glifo ✦ di IconaMonetaOro (App.jsx) scala col contenitore:
//     si controlla solo il minimo letterale di Math.max, che e' in scala;
//   - le note di versione storiche in src/data/novita.js sono prosa,
//     non dichiarazioni: qui si controllano solo i contesti font.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FAMIGLIE = new Set(['Pirata One', 'IM Fell English', 'inherit']);
const SCALA = new Set([10, 11, 12, 13, 14, 16, 18, 20, 22, 26, 30, 54]);
const VIETATI = /Georgia|Times New Roman|English SC|Cinzel|monospace/;

function raccogli(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) raccogli(p, out);
    else if (/\.(js|jsx)$/.test(e)) out.push(p);
  }
  return out;
}
const FILE = [...raccogli(join(ROOT, 'src')), join(ROOT, 'index.html')];

function rigaDi(testo, indice) {
  return testo.slice(0, indice).split('\n').length;
}

function controllaFamiglia(grezzo, file, testo, indice, violazioni) {
  for (const token of grezzo.split(',')) {
    const t = token.replace(/!important\s*$/, '').trim().replace(/^['"]+/, '').replace(/['"]+$/, '').trim();
    if (!t) continue;
    if (FAMIGLIE.has(t)) continue;
    if (/^var\(--font-(title|body|mono)\)$/.test(t)) continue;
    violazioni.push(`${file}:${rigaDi(testo, indice)} famiglia non ammessa: «${t}»`);
  }
}

test('tipografia: solo Pirata One e IM Fell English in tutta l\u2019app', () => {
  const violazioni = [];
  for (const f of FILE) {
    const rel = relative(ROOT, f);
    const s = readFileSync(f, 'utf8');
    // Dichiarazioni CSS font-family (anche negli @font-face)
    for (const m of s.matchAll(/font-family\s*:\s*([^;}]+)/g)) {
      controllaFamiglia(m[1], rel, s, m.index, violazioni);
    }
    // Proprieta' JSX fontFamily: '...' / "..." e attributo fontFamily="..."
    for (const m of s.matchAll(/fontFamily\s*[:=]\s*'([^']+)'/g)) {
      controllaFamiglia(m[1], rel, s, m.index, violazioni);
    }
    for (const m of s.matchAll(/fontFamily\s*[:=]\s*"([^"]+)"/g)) {
      controllaFamiglia(m[1], rel, s, m.index, violazioni);
    }
    // Attributi SVG nelle stringhe: font-family="..."
    for (const m of s.matchAll(/font-family\s*=\s*"([^"]+)"/g)) {
      controllaFamiglia(m[1], rel, s, m.index, violazioni);
    }
    // Shorthand CSS `font:`: la famiglia e' la parte dopo la misura
    for (const m of s.matchAll(/(?:^|[;{])\s*font\s*:\s*([^;}]+)/g)) {
      const dopo = m[1].replace(/^[^a-zA-Z'"]*?\d+(?:\.\d+)?(?:px|pt)(?:\/\S+)?\s*/, '');
      if (dopo && dopo !== m[1]) controllaFamiglia(dopo, rel, s, m.index, violazioni);
    }
    // Nomi vietati in qualsiasi contesto-dichiarazione font
    for (const m of s.matchAll(/^[^\n]*(?:font-family|fontFamily|@font-face|[{;\s]font\s*:)[^\n]*$/gm)) {
      if (VIETATI.test(m[0])) {
        violazioni.push(`${rel}:${rigaDi(s, m.index)} nome vietato in contesto font: ${m[0].trim().slice(0, 80)}`);
      }
    }
  }
  assert.deepEqual(violazioni, [], `Famiglie fuori sistema:\n${violazioni.join('\n')}`);
});

test('tipografia: grandezze solo dalla scala chiusa', () => {
  const violazioni = [];
  const inScala = (v, file, testo, indice, forma) => {
    if (!SCALA.has(Number(v))) {
      violazioni.push(`${file}:${rigaDi(testo, indice)} misura fuori scala (${forma}): ${v}`);
    }
  };
  for (const f of FILE) {
    const rel = relative(ROOT, f);
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/font-size\s*:\s*(\d+(?:\.\d+)?)px/g)) inScala(m[1], rel, s, m.index, 'font-size px');
    for (const m of s.matchAll(/font-size\s*:\s*\d+(?:\.\d+)?pt/g)) {
      violazioni.push(`${rel}:${rigaDi(s, m.index)} misura in pt vietata: ${m[0]}`);
    }
    for (const m of s.matchAll(/font-size\s*:\s*clamp\(/g)) {
      violazioni.push(`${rel}:${rigaDi(s, m.index)} clamp() vietato nelle grandezze`);
    }
    for (const m of s.matchAll(/font-size\s*:\s*\d+(?:\.\d+)?(?:em|rem)\b/g)) {
      violazioni.push(`${rel}:${rigaDi(s, m.index)} misura in em/rem vietata: ${m[0]}`);
    }
    for (const m of s.matchAll(/fontSize\s*:\s*(\d+(?:\.\d+)?)\s*[,}]/g)) inScala(m[1], rel, s, m.index, 'fontSize');
    for (const m of s.matchAll(/fontSize\s*:\s*'(\d+(?:\.\d+)?)px'/g)) inScala(m[1], rel, s, m.index, 'fontSize stringa');
    for (const m of s.matchAll(/fontSize\s*:[^,}\n]*?\?\s*(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)/g)) {
      inScala(m[1], rel, s, m.index, 'fontSize ternario');
      inScala(m[2], rel, s, m.index, 'fontSize ternario');
    }
    for (const m of s.matchAll(/fontSize\s*:\s*Math\.max\(\s*(\d+(?:\.\d+)?)/g)) inScala(m[1], rel, s, m.index, 'fontSize Math.max (minimo)');
    for (const m of s.matchAll(/(?:^|[;{])\s*font\s*:\s*[^;}]*?(\d+(?:\.\d+)?)px/g)) inScala(m[1], rel, s, m.index, 'shorthand font:');
    for (const m of s.matchAll(/(?:^|[;{])\s*font\s*:\s*[^;}]*?\d+(?:\.\d+)?pt/g)) {
      violazioni.push(`${rel}:${rigaDi(s, m.index)} shorthand font: in pt vietato`);
    }
  }
  assert.deepEqual(violazioni, [], `Grandezze fuori scala:\n${violazioni.join('\n')}`);
});
