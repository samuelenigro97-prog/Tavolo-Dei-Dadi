// Lista ampliata degli incantesimi del manuale Araldi del Segreto (Player 1.3):
// si usano quando il personaggio sblocca il relativo cerchio e si lanciano senza
// slot, spendendo 1 Segreto per livello dell'incantesimo (+1 Debito). Qui sono
// pronti da aggiungere agli incantesimi conosciuti della scheda.
// Sblocco per livello del personaggio (manuale): cerchio 1 dal 1°, 2 dal 3°,
// 3 dal 5°, 4 dal 7°, 5 dal 9°. I nomi sono quelli ufficiali italiani
// 2014 del catalogo dell'app (audit v4.140.10): anche l'incantesimo di 5°
// usa «Conoscenza delle Leggende», come nel manuale 1.3.
import { datiIncantesimo } from './incantesimi.js';

/** [nome nel catalogo, cerchio]: due incantesimi per cerchio, dal 1° al 5°. */
export const INCANTESIMI_ARALDI = [
  ['Charme su Persone', 1], ['Camuffare Se Stesso', 1],
  ['Individuazione dei Pensieri', 2], ['Cecità/Sordità', 2],
  ['Parlare con i Morti', 3], ['Chiaroveggenza', 3],
  ['Occhio Arcano', 4], ['Localizza Creatura', 4],
  ['Dominare Persone', 5], ['Conoscenza delle Leggende', 5],
];

export const NOTA_INCANTESIMO_ARALDI = 'Lista ampliata Araldi: 1 Segreto/liv (+1 Debito)';

/**
 * Riconosce se una riga incantesimo e' taggata «Araldi» (stesso criterio usato
 * per chip «✦ Araldi», icona, nota Segreti/Debito, ordinamento in fondo ai
 * preparati e sfondo arancione tenue sulla riga): id `araldi-...`, nota che
 * cita gli Araldi oppure flag `bonus` su un incantesimo della lista ampliata.
 */
export function eIncantesimoAraldi(s) {
  if (!s || typeof s !== 'object') return false;
  return Boolean(
    String(s.id ?? '').startsWith('araldi-') ||
    /araldi/i.test(s.note || '') ||
    (s.bonus && INCANTESIMI_ARALDI.some(([n]) => n.toLowerCase() === String(s.nome || '').trim().toLowerCase()))
  );
}

/**
 * Un incantesimo e' uno dei BONUS del manuale «Araldi del Segreto» (lista
 * ampliata)? Vero se ha il flag `bonus`, se il suo id e' `araldi-...`, se la
 * nota cita gli Araldi o se il nome e' uno dei dieci della lista ampliata.
 * Serve a NON contarli mai nel limite di incantesimi conosciuti/preparati:
 * si lanciano con Segreti/Debito, non con gli slot. Il flag da solo non
 * basta: import e ricostruzioni della scheda lo perdevano, e i bonus
 * tornavano «normali» gonfiando il contatore (Vaelion: 25 invece di 15).
 */
export function eIncantesimoBonusManuale(s) {
  if (!s || typeof s !== 'object') return false;
  if (s.bonus) return true;
  if (String(s.id ?? '').startsWith('araldi-')) return true;
  if (/araldi/i.test(s.note || '')) return true;
  return INCANTESIMI_ARALDI.some(([n]) => n.toLowerCase() === String(s.nome || '').trim().toLowerCase());
}

/** Cerchio più alto per cui la scheda ha slot (0 se non ne ha). */
function cerchioMassimo(scheda) {
  let max = 0;
  for (const [liv, v] of Object.entries(scheda?.slotIncantesimo || {})) {
    if ((Number(v?.totale) || 0) > 0) max = Math.max(max, Number(liv) || 0);
  }
  return max;
}

/**
 * Incantesimi della lista ampliata che la scheda non ha ancora, solo dei cerchi
 * già sbloccati (cerchio massimo degli slot). Sono segnati `bonus`: non contano
 * fra gli incantesimi conosciuti/preparati del limite di classe.
 */
export function incantesimiAraldiMancanti(scheda) {
  const presenti = new Set((scheda?.incantesimiLista || []).map((s) => String(datiIncantesimo(s.nome)?.nome || s.nome || '').trim().toLowerCase()));
  const sbloccato = cerchioMassimo(scheda);
  const out = [];
  for (const [nome, liv] of INCANTESIMI_ARALDI) {
    if (liv > sbloccato || presenti.has(nome.toLowerCase())) continue;
    const d = datiIncantesimo(nome) || {};
    out.push({
      id: `araldi-${liv}-${nome.toLowerCase().replace(/[^a-z]+/g, '-')}-${Math.random().toString(36).slice(2, 6)}`,
      livello: liv,
      nome,
      tempo: d.tempo || '1 Azione',
      gittata: d.gittata || '',
      note: NOTA_INCANTESIMO_ARALDI,
      scuola: d.scuola || '',
      area: d.area || '',
      danno: d.danno || '',
      tipoDanno: d.tipoDanno || '',
      preparato: true,
      bonus: true,
      conc: Boolean(d.conc),
    });
  }
  return out;
}
