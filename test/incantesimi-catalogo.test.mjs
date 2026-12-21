import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalogoIncantesimiPerClasse, catalogoIncantesimiPreparabili, ordinaIncantesimiGruppo } from '../src/rules/regole.js';
import { INCANTESIMI_DB, VARIANTI_EDIZIONE_INCANTESIMI, datiIncantesimo } from '../src/data/incantesimi.js';
import { INCANTESIMI_NOMI, spiegaIncantesimo, setEdizioneAttuale } from '../src/data/spiegazioni.js';
import { INCANTESIMI_TASHA } from '../src/dati/incantesimi-tasha.js';
import { INCANTESIMI_XANATHAR } from '../src/dati/incantesimi-xanathar.js';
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

test('candidati sceglibili: per ogni classe che prepara, il catalogo copre tutta la lista di classe', () => {
  // Regressione segnalata da Samuele: nel gruppo di livello vedeva solo i
  // suoi incantesimi e non gli altri sceglibili. I candidati mostrati sotto
  // il cap di preparazione vengono da catalogoIncantesimiPerClasse: deve
  // contenere TUTTA la lista di classe (database + liste curate).
  const chiave = (s) => `${Number(s.livello || 0)}:${String(s.nome || '').trim().toLocaleLowerCase('it')}`;
  for (const classe of ['Druido', 'Mago', 'Chierico', 'Paladino', 'Artefice']) {
    const candidati = new Set(catalogoIncantesimiPerClasse([], classe).map(chiave));
    for (const s of catalogoIncantesimiPreparabili(classe)) {
      assert.ok(candidati.has(chiave(s)), `${classe}: «${s.nome}» (liv. ${s.livello}) manca dai candidati sceglibili`);
    }
  }
});

test('druido: i candidati di 1° livello sono la lista completa del database (22 incantesimi)', () => {
  const nomi = catalogoIncantesimiPerClasse([], 'Druido').filter((s) => s.livello === 1).map((s) => s.nome);
  assert.equal(nomi.length, 22);
  for (const atteso of ['Luminescenza', 'Bacche Benefiche', 'Parlare con gli Animali', 'Saltare']) {
    assert.ok(nomi.includes(atteso), `manca «${atteso}» tra i candidati di 1° livello del druido`);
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

const RESIDUI_IMPORTAZIONE_INCANTESIMI = [
  ['intestazione pagina SRD', /System Reference Document|5\.2\.1/i],
  ['riga metadati nel corpo', /(?:^|\n)\s*[-*]?\s*\*\*(?:Tempo di lancio|Gittata|Raggio|Componenti|Durata)\s*:?\s*\*\*\s*:?/i],
  ['intestazione scuola/livello', /^(?:Abiurazione|Ammaliamento|Divinazione|Evocazione|Illusione|Invocazione|Necromanzia|Trasmutazione|Trucchetto)\s+di\s+/i],
  ['coda metadati Durata iniziale', /^(?:ora|ore|minuto|minuti|giorno|giorni|non viene dissolto|fino a \d+\s+(?:minuto|minuti|ora|ore|giorno|giorni|round))\s/i],
  ['tag Foundry Compendium/macro', /@Compendium\[|\[\[\/|\*\*(?:Nota(?: per)? Foundry|Foundry Note)\*\*/i],
  ['graffe residue di arricchimento', /\{[A-Za-zÀ-ÿ\s']+\}/],
  ['entità HTML non decodificata', /&(?:rsquo|lsquo|nbsp|quot|amp|lt|gt|#\d+);/i],
  ['trattino invisibile da PDF', /\u00AD/],
];

test('descrizioni incantesimi: nessun residuo SRD/metadati/Foundry e inizio pulito su tutte le fonti', () => {
  const voci = [];
  for (const [nome, d] of Object.entries(INCANTESIMI_DB)) {
    voci.push([`INCANTESIMI_DB[${nome}]`, d.desc]);
  }
  for (const [nome, varianti] of Object.entries(VARIANTI_EDIZIONE_INCANTESIMI)) {
    for (const [ed, d] of Object.entries(varianti)) {
      if (d.desc !== undefined) voci.push([`VARIANTI_EDIZIONE[${nome}][${ed}]`, d.desc]);
    }
  }
  for (const inc of [...INCANTESIMI_TASHA, ...INCANTESIMI_XANATHAR]) {
    voci.push([`ESPANSIONI[${inc.nome}]`, inc.desc]);
  }

  assert.ok(Object.keys(INCANTESIMI_DB).length >= 300, 'il catalogo principale deve contenere almeno 300 incantesimi');

  const difetti = [];
  for (const [id, testo] of voci) {
    if (typeof testo !== 'string' || !testo.trim()) {
      difetti.push(`${id}: descrizione vuota`);
      continue;
    }
    if (/^\s|\s$/.test(testo)) {
      difetti.push(`${id}: spazi iniziali o finali`);
    }
    if (!/^[A-ZÀÈÉÌÒÙ]/.test(testo)) {
      difetti.push(`${id}: non inizia con maiuscola (${JSON.stringify(testo.slice(0, 40))})`);
    }
    for (const [etichetta, re] of RESIDUI_IMPORTAZIONE_INCANTESIMI) {
      if (re.test(testo)) {
        difetti.push(`${id}: contiene ${etichetta}`);
      }
    }
  }
  assert.deepEqual(difetti, []);

  // Verifica anche tutte le descrizioni restituite da spiegaIncantesimo (entrambe le edizioni).
  const nomiTutti = new Set([...INCANTESIMI_NOMI, ...Object.keys(INCANTESIMI_DB)]);
  const difettiSpieg = [];
  for (const ed of ['2014', '2024']) {
    setEdizioneAttuale(ed);
    for (const nome of nomiTutti) {
      const testo = spiegaIncantesimo(nome);
      if (!testo) continue;
      if (/^[a-zàèéìòù\-*]/.test(testo)) {
        difettiSpieg.push(`spiegaIncantesimo(${nome}, ${ed}): inizio sospetto (${JSON.stringify(testo.slice(0, 40))})`);
      }
      for (const [etichetta, re] of RESIDUI_IMPORTAZIONE_INCANTESIMI) {
        if (re.test(testo)) {
          difettiSpieg.push(`spiegaIncantesimo(${nome}, ${ed}): contiene ${etichetta}`);
        }
      }
    }
  }
  setEdizioneAttuale('2024');
  assert.deepEqual(difettiSpieg, []);

  // Controllo puntuale sui casi segnalati
  assert.ok(INCANTESIMI_DB['Libertà di Movimento'].desc.startsWith("L'incantatore tocca una creatura consenziente."));
  assert.ok(INCANTESIMI_DB['Arma Magica'].desc.startsWith("L'incantatore tocca un'arma non magica"));
  assert.ok(INCANTESIMI_DB['Pelle Coriacea'].desc.startsWith("L'incantatore tocca una creatura consenziente."));
});

test('ordinaIncantesimiGruppo: le spell Araldi stanno in fondo ai preparati, catalogo alfabetico pieno (v4.141.5)', () => {
  const lista = [
    { nome: 'Parola Guaritrice', livello: 1, preparato: true },
    { nome: 'Charme su Persone', livello: 1, preparato: true, bonus: true, id: 'araldi-charme' },
    { nome: 'Bacche Benefiche', livello: 1, preparato: true },
    { nome: 'Dominare Persone', livello: 5, preparato: true, bonus: true, note: 'Araldi' },
    { nome: 'Cura Ferite', livello: 1, preparato: true },
    { nome: 'Aiuto', livello: 2, catalogo: true },
    { nome: 'Charme su Persone', livello: 1, catalogo: true },
  ];
  const ordinati = ordinaIncantesimiGruppo(lista);
  const nomi = ordinati.map((s) => s.nome + (s.catalogo ? ' (cat)' : ''));
  // Preparati normali alfabetici, poi le Araldi (alfabetiche tra loro),
  // poi il catalogo in ordine alfabetico pieno.
  assert.deepEqual(nomi, [
    'Bacche Benefiche', 'Cura Ferite', 'Parola Guaritrice',
    'Charme su Persone', 'Dominare Persone',
    'Aiuto (cat)', 'Charme su Persone (cat)',
  ]);
});

test('catalogo: Guarigione e Rigenerazione sono cure (tipoDanno Guarigione), Investitura della Pietra presente, Libertà di Movimento con Componenti e Durata (v4.141.5)', () => {
  assert.equal(INCANTESIMI_DB['Guarigione'].tipoDanno, 'Guarigione');
  assert.equal(INCANTESIMI_DB['Rigenerazione'].tipoDanno, 'Guarigione');
  const pietra = INCANTESIMI_DB['Investitura della Pietra'];
  assert.ok(pietra, 'Investitura della Pietra deve esistere in catalogo');
  assert.equal(pietra.livello, 6);
  assert.ok(pietra.desc.length > 200, 'descrizione ufficiale presente');
  assert.equal(pietra.componenti, 'V, S');
  assert.equal(pietra.durata, 'Concentrazione, fino a 10 minuti');
  const liberta = datiIncantesimo('Libertà di Movimento');
  assert.equal(liberta.componenti, "V, S, M (una cinghia di cuoio legata intorno al braccio o un'appendice simile)");
  assert.equal(liberta.durata, '1 ora');
  // Nessuna voce del catalogo senza descrizione.
  const senzaDesc = Object.entries(INCANTESIMI_DB).filter(([, v]) => !v.desc || v.desc.trim().length < 40);
  assert.deepEqual(senzaDesc.map(([n]) => n), []);
});
