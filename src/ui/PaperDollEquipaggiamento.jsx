// Pannello Equipaggiamento "paper doll" stile Baldur's Gate 3:
// al centro compare SEMPRE un manichino umano neutro e stilizzato (uguale per
// qualsiasi personaggio: niente ritratto, niente avatar, niente nome del PG),
// circondato dai 13 slot corporei interattivi.
import React, { useEffect, useState } from 'react';
import { SLOT_CORPO, SLOT_CORPO_MAPPA, slotCompatibileConOggetto } from '../rules/equipaggiamentoSlot.js';
import { IconaOggetto, IconaUI } from './IconaFantasy.jsx';
import { C } from './tema.js';
import { EFFETTI_OGGETTO, EFFETTI_OGGETTO_SINTONIA, utilizziOggettoNoto } from '../rules/regole.js';
import { t } from '../i18n.js';

/** Sagoma umana neutra e stilizzata (manichino generico, uguale per ogni PG). */
function ManichinoGenerico() {
  return (
    <svg
      viewBox="0 0 120 270"
      className="paperdoll-manichino-svg"
      data-testid="paperdoll-manichino"
      role="img"
      aria-label="Manichino equipaggiamento"
    >
      <defs>
        <filter id="manichino-glow" x="-40%" y="-20%" width="180%" height="140%">
          <feGaussianBlur stdDeviation="3.2" result="bagliore" />
          <feMerge>
            <feMergeNode in="bagliore" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Finitura metallica guidata dal colore del tema (currentColor):
            stesse tinte della vecchia sagoma, ma con luce dall'alto e
            riflesso centrale, cosi l'armatura ha volume in ogni tema. */}
        <linearGradient id="manichino-metallo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.78" />
          <stop offset="0.35" stopColor="currentColor" stopOpacity="0.44" />
          <stop offset="0.58" stopColor="currentColor" stopOpacity="0.62" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id="manichino-metallo-orizz" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="currentColor" stopOpacity="0.7" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.28" />
        </linearGradient>
        <radialGradient id="manichino-aura" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.2" />
          <stop offset="0.7" stopColor="currentColor" stopOpacity="0.07" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Alone da esposizione + anello punteggiato da vetrina */}
      <ellipse cx="60" cy="132" rx="58" ry="118" fill="url(#manichino-aura)" />
      <ellipse cx="60" cy="132" rx="54" ry="112" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 5" />
      <circle cx="60" cy="20" r="1.6" fill="currentColor" fillOpacity="0.4" />
      <circle cx="60" cy="244" r="1.6" fill="currentColor" fillOpacity="0.4" />
      <circle cx="6" cy="132" r="1.6" fill="currentColor" fillOpacity="0.4" />
      <circle cx="114" cy="132" r="1.6" fill="currentColor" fillOpacity="0.4" />

      {/* Mantello dietro la figura: da' presenza senza caratterizzare il PG */}
      <path
        d="M44 48 Q27 110 29 232 Q30 252 42 258 L78 258 Q90 252 91 232 Q93 110 76 48 Q60 40 44 48 Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Pedana da esposizione a due gradini */}
      <ellipse cx="60" cy="261" rx="41" ry="6.5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <ellipse cx="60" cy="256" rx="30" ry="4.6" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1" />

      <g filter="url(#manichino-glow)">
        {/* Elmo integrale liscio: nessun volto, solo la fessura della visiera */}
        <path
          d="M60 8 C49 8 44 17 44 27 L44 40 Q44 47 50 48 L70 48 Q76 47 76 40 L76 27 C76 17 71 8 60 8 Z"
          fill="url(#manichino-metallo)"
          stroke="currentColor"
          strokeOpacity="0.95"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M60 10 L60 29" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M49 31 Q60 34.5 71 31" fill="none" stroke="currentColor" strokeOpacity="0.62" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M47 38 Q52 43 57 44" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.1" />
        <path d="M73 38 Q68 43 63 44" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.1" />
        <path d="M44 41 Q60 46 76 41" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />

        {/* Gorgiera / colletto dell'armatura */}
        <path d="M45 47 L75 47 L79 58 Q60 64 41 58 Z" fill="url(#manichino-metallo-orizz)" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M44 54 Q60 59 76 54" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" />

        {/* Spallacci a lame sovrapposte, con rivetti */}
        <path d="M16 70 Q17 55 33 52 Q44 52 45 62 Q43 74 31 76 Q19 76 16 70 Z" fill="url(#manichino-metallo-orizz)" stroke="currentColor" strokeOpacity="0.92" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M102 70 Q103 55 87 52 Q76 52 75 62 Q77 74 89 76 Q101 76 102 70 Z" fill="url(#manichino-metallo-orizz)" stroke="currentColor" strokeOpacity="0.92" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M18 78 Q30 83 43 77 L44 85 Q31 90 20 86 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M102 78 Q90 83 77 77 L76 85 Q89 90 100 86 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M21 88 Q31 91 42 87 L42 93 Q31 97 23 94 Z" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M99 88 Q89 91 78 87 L78 93 Q89 97 97 94 Z" fill="currentColor" fillOpacity="0.26" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.1" strokeLinejoin="round" />
        <circle cx="26" cy="60" r="1.3" fill="currentColor" fillOpacity="0.55" />
        <circle cx="36" cy="58" r="1.3" fill="currentColor" fillOpacity="0.55" />
        <circle cx="94" cy="60" r="1.3" fill="currentColor" fillOpacity="0.55" />
        <circle cx="84" cy="58" r="1.3" fill="currentColor" fillOpacity="0.55" />

        {/* Corazza: pettorale metallico con costola centrale, medaglione
            generico al petto, segmenti addominali e cuciture laterali */}
        <path
          d="M42 57 Q60 51 78 57 L84 97 Q83 109 79 117 L41 117 Q37 109 36 97 Z"
          fill="url(#manichino-metallo)"
          stroke="currentColor"
          strokeOpacity="0.95"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M60 59 L60 115" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M41 77 Q60 84 79 77" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <circle cx="60" cy="88" r="5.5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.2" />
        <circle cx="60" cy="88" r="2" fill="currentColor" fillOpacity="0.6" />
        <path d="M40 95 Q60 101 80 95" fill="none" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.1" />
        <path d="M40 106 Q60 111 80 106" fill="none" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.1" />
        <path d="M38 66 Q36 84 37 100" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.1" />
        <path d="M82 66 Q84 84 83 100" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.1" />
        {/* Falde (faulds) a lame sovrapposte */}
        <path d="M40 118 Q60 124 80 118 L82 125 Q60 131 38 125 Z" fill="url(#manichino-metallo-orizz)" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M39 127 Q60 133 81 127 L82 133 Q60 139 38 133 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.68" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M39 134 Q60 139 81 134 L82 139 Q60 144 38 139 Z" fill="currentColor" fillOpacity="0.27" stroke="currentColor" strokeOpacity="0.62" strokeWidth="1.1" strokeLinejoin="round" />

        {/* Braccio sinistro: bracciale, gomito a coppa, avambraccio segmentato, guanto */}
        <path d="M31 74 L21 78 L16 108 L21 113 L28 92 L33 84 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="17.5" cy="116" r="5" fill="currentColor" fillOpacity="0.34" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.3" />
        <path d="M16 113 L14 139 Q14 146 19 147 L25 147 Q28 146 27 140 L26 116 Z" fill="url(#manichino-metallo)" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M15 123 L27 123 M15 133 L27 133" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
        <path d="M14 147 L13 161 Q13 168 19 168 Q25 168 26 161 L27 147 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M17 155 L17 165 M21 156 L21 166 M25 155 L25 164" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />
        {/* Braccio destro (speculare) */}
        <path d="M89 74 L99 78 L104 108 L99 113 L92 92 L87 84 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="102.5" cy="116" r="5" fill="currentColor" fillOpacity="0.34" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.3" />
        <path d="M104 113 L106 139 Q106 146 101 147 L95 147 Q92 146 93 140 L94 116 Z" fill="url(#manichino-metallo)" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M105 123 L93 123 M105 133 L93 133" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
        <path d="M106 147 L107 161 Q107 168 101 168 Q95 168 94 161 L93 147 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M103 155 L103 165 M99 156 L99 166 M95 155 L95 164" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />

        {/* Cintura con fibbia a rombo */}
        <path d="M40 141 L80 141 L80 148 L40 148 Z" fill="currentColor" fillOpacity="0.36" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.3" />
        <path d="M60 140 L65 144.5 L60 149 L55 144.5 Z" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.2" strokeLinejoin="round" />
        {/* Cosciali pendenti (tassets) ai lati della cintura */}
        <path d="M41 148 L55 148 L53 163 Q47 166 42 162 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M79 148 L65 148 L67 163 Q73 166 78 162 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.72" strokeWidth="1.2" strokeLinejoin="round" />

        {/* Gambe: cosciali, ginocchiere con rivetto, schinieri con costola, sabaton a punta */}
        <path d="M41 148 L38 196 L40 200 L54 200 L57 168 L58 148 Z" fill="url(#manichino-metallo)" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M79 148 L82 196 L80 200 L66 200 L63 168 L62 148 Z" fill="url(#manichino-metallo)" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M44 154 L42 194" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.1" />
        <path d="M76 154 L78 194" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.1" />
        <circle cx="47" cy="203" r="6.5" fill="currentColor" fillOpacity="0.36" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.5" />
        <circle cx="73" cy="203" r="6.5" fill="currentColor" fillOpacity="0.36" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.5" />
        <circle cx="47" cy="203" r="1.5" fill="currentColor" fillOpacity="0.6" />
        <circle cx="73" cy="203" r="1.5" fill="currentColor" fillOpacity="0.6" />
        <path d="M40 210 L39 240 Q39 246 45 246 L52 246 Q55 246 55 240 L54 210 Z" fill="url(#manichino-metallo)" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M80 210 L81 240 Q81 246 75 246 L68 246 Q65 246 65 240 L66 210 Z" fill="url(#manichino-metallo)" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M47 212 L47 244 M73 212 L73 244" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
        <path d="M39 246 L55 246 L61 255 Q48 259 37 254 Z" fill="currentColor" fillOpacity="0.33" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M81 246 L65 246 L59 255 Q72 259 83 254 Z" fill="currentColor" fillOpacity="0.33" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Sagoma vettoriale pulita per gli slot vuoti (identifica il punto corpo). */
function SiluettaSlot({ slotId }) {
  const props = {
    viewBox: '0 0 24 24',
    width: 18,
    height: 18,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
    className: 'paperdoll-slot-siluetta',
  };
  switch (slotId) {
    case 'testa':
      return (
        <svg {...props}>
          <path d="M5 13a7 7 0 0 1 14 0v5l-3 1.5v-4.5H8v4.5L5 18v-5Z" />
          <path d="M12 6v5" />
        </svg>
      );
    case 'mantello':
      return (
        <svg {...props}>
          <path d="M8 4h8l3 4-1.5 12H6.5L5 8l3-4Z" />
          <path d="M9.5 4.5 Q12 8.5 14.5 4.5" />
        </svg>
      );
    case 'collana':
      return (
        <svg {...props}>
          <path d="M6 5c0 4.5 2.7 7.5 6 7.5s6-3 6-7.5" />
          <polygon points="12,13 15,16.5 12,20 9,16.5" />
        </svg>
      );
    case 'armatura':
      return (
        <svg {...props}>
          <path d="M7 4l5 2 5-2 3 3-2 4v8l-6 2-6-2v-8L4 7l3-3Z" />
          <path d="M12 6v14" />
        </svg>
      );
    case 'veste':
      return (
        <svg {...props}>
          <path d="M8 4l4 3 4-3 4 4-2.5 3 1.5 9H5l1.5-9L4 8l4-4Z" />
          <path d="M8.5 13h7" />
        </svg>
      );
    case 'guanti':
      return (
        <svg {...props}>
          <path d="M7 13V7.5a1.2 1.2 0 0 1 2.4 0V11V5.8a1.2 1.2 0 0 1 2.4 0V11V6.5a1.2 1.2 0 0 1 2.4 0V11V8.2a1.2 1.2 0 0 1 2.4 0V15a5 5 0 0 1-5 5h-1.2A4.4 4.4 0 0 1 7 15.6V13Z" />
        </svg>
      );
    case 'cintura':
      return (
        <svg {...props}>
          <rect x="3" y="9" width="18" height="6" rx="2" />
          <rect x="9.5" y="8" width="5" height="8" rx="1" />
          <line x1="12" y1="10.5" x2="12" y2="13.5" />
        </svg>
      );
    case 'stivali':
      return (
        <svg {...props}>
          <path d="M7 4h5v9l5 2.5V19H6.5V12L7 4Z" />
          <line x1="6.5" y1="16.5" x2="17" y2="16.5" />
        </svg>
      );
    case 'anello1':
    case 'anello2':
      return (
        <svg {...props}>
          <circle cx="12" cy="14" r="5.5" />
          <polygon points="12,4 14.8,7.5 12,9.5 9.2,7.5" />
        </svg>
      );
    case 'manoPrincipale':
      return (
        <svg {...props}>
          <path d="M18.5 4.5l-9.5 9.5" />
          <path d="M15 4.5h3.5V8" />
          <path d="M7 12l5 5" />
          <path d="M8.5 15.5L5 19" />
        </svg>
      );
    case 'manoSecondaria':
      return (
        <svg {...props}>
          <path d="M12 3.5L5.5 6.5v5.3c0 4.2 2.8 7.4 6.5 8.7 3.7-1.3 6.5-4.5 6.5-8.7V6.5L12 3.5Z" />
        </svg>
      );
    case 'aDistanza':
      return (
        <svg {...props}>
          <path d="M6.5 5.5c5.5 2 9.5 6 11.5 11.5" />
          <path d="M6.5 5.5L18 17" />
          <path d="M5 19L19 5" />
          <path d="M15 5h4v4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="6" />
        </svg>
      );
  }
}

export function PaperDollEquipaggiamento({
  perSlot,
  inZaino = [],
  lingua = 'it',
  styles,
  pesoEquipTot = 0,
  filtroTesto = '',
  indiceSintonia,
  toggleSintonia,
  onEquipaggiaInSlot,
  onDisequipaggia,
  onModificaItem,
  onEliminaItem,
  onMostraInfo,
  etichettaCaOggetto,
  nomeSenzaCa,
  traduciDato,
  spiegaIncantesimo,
  sottoContenuto = null,
}) {
  const [slotSelezionato, setSlotSelezionato] = useState(null);
  const isEn = lingua === 'en';
  const tr = (it, en) => (isEn ? en : it);

  useEffect(() => {
    if (!slotSelezionato) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSlotSelezionato(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slotSelezionato]);

  const slotSinistra = SLOT_CORPO.filter((s) => s.colonna === 'sinistra');
  const slotDestra = SLOT_CORPO.filter((s) => s.colonna === 'destra');
  const slotMani = SLOT_CORPO.filter((s) => s.colonna === 'mani');
  const occupatiCount = SLOT_CORPO.reduce((acc, s) => acc + (perSlot[s.id] ? 1 : 0), 0);
  const qFiltro = String(filtroTesto || '').trim().toLowerCase();

  const renderSlot = (slotDef, stileCella) => {
    const o = perSlot[slotDef.id] || null;
    const labelSlot = isEn ? slotDef.en : slotDef.it;
    const selezionato = slotSelezionato === slotDef.id;
    const compatibiliInZaino = !o ? inZaino.filter((it) => slotCompatibileConOggetto(it, slotDef.id)) : [];

    if (!o) {
      return (
        <button
          key={slotDef.id}
          type="button"
          data-testid={`paperdoll-slot-${slotDef.id}`}
          data-slot-stato="vuoto"
          aria-expanded={selezionato}
          aria-label={`${labelSlot}: ${tr('vuoto', 'empty')}`}
          className={`paperdoll-slot vuoto${selezionato ? ' selezionato' : ''}${compatibiliInZaino.length > 0 ? ' disponibile' : ''}`}
          style={stileCella}
          onClick={() => setSlotSelezionato((prev) => (prev === slotDef.id ? null : slotDef.id))}
          title={
            compatibiliInZaino.length > 0
              ? tr(`${labelSlot} (vuoto · ${compatibiliInZaino.length} nello zaino)`, `${labelSlot} (empty · ${compatibiliInZaino.length} in backpack)`)
              : tr(`${labelSlot} (vuoto)`, `${labelSlot} (empty)`)
          }
        >
          <span className="paperdoll-slot-vuoto-corpo">
            <SiluettaSlot slotId={slotDef.id} />
            <span className="paperdoll-slot-vuoto-label">{labelSlot}</span>
          </span>
          {compatibiliInZaino.length > 0 && (
            <span className="paperdoll-slot-disponibili" aria-hidden="true">+{compatibiliInZaino.length}</span>
          )}
        </button>
      );
    }

    const isSintonizzato = indiceSintonia(o.nome) >= 0;
    const effettoAttivo = Boolean(o.effettoMeccanico && (!o.richiedeSintonia || isSintonizzato));
    // Azzurro = sintonia attiva (v4.141.14): la classe .magico (sfondo blu)
    // si applica SOLO agli oggetti sintonizzati, come nelle righe zaino.
    // Prima scattava per qualsiasi oggetto magico/effetto (es. gli Stivali
    // Elfici, che NON richiedono sintonia, risultavano azzurri).
    const caLabel = etichettaCaOggetto(o);
    const nomeVis = nomeSenzaCa(traduciDato(o.nome) || o.nome);
    const matchRicerca = Boolean(qFiltro && (o.nome || '').toLowerCase().includes(qFiltro));

    return (
      <div
        key={slotDef.id}
        data-testid={`paperdoll-slot-${slotDef.id}`}
        data-slot-stato="pieno"
        className={`paperdoll-slot pieno${isSintonizzato ? ' magico' : ''}${selezionato ? ' selezionato' : ''}${matchRicerca ? ' evidenziato' : ''}`}
        style={stileCella}
      >
        <button
          type="button"
          className="paperdoll-slot-trigger"
          aria-expanded={selezionato}
          aria-label={`${labelSlot}: ${nomeVis}`}
          onClick={() => setSlotSelezionato((prev) => (prev === slotDef.id ? null : slotDef.id))}
        >
          <span className="paperdoll-slot-meta">
            <span className="paperdoll-slot-etichetta">{labelSlot}</span>
            <span className="paperdoll-slot-indicatori">
              {Boolean(o.effettoMeccanico) && Boolean(o.richiedeSintonia) && (
                <span
                  className="paperdoll-badge-attivo"
                  style={{ color: effettoAttivo ? C.green : C.inkDim }}
                  title={effettoAttivo ? t('inv.effetto_attivo') : t('inv.effetto_inattivo')}
                >
                  {effettoAttivo ? '●' : '○'}
                </span>
              )}
            </span>
          </span>
          <span className="paperdoll-slot-oggetto">
            <IconaOggetto nome={o.nome} categoria={o.categoria} dimensione={22} stileBadge={true} />
            <span className="paperdoll-slot-testo">
              <span className="oggetto-nome paperdoll-slot-nome">{nomeVis}</span>
              {caLabel && (
                <span data-testid="oggetto-ca" className="paperdoll-slot-ca">({caLabel})</span>
              )}
            </span>
          </span>
        </button>
        <button
          type="button"
          className="paperdoll-slot-togli"
          aria-label={tr(`Disequipaggia ${nomeVis}`, `Unequip ${nomeVis}`)}
          title={tr('Togli e rimetti nello zaino', 'Unequip and move to backpack')}
          onClick={(e) => {
            e.stopPropagation();
            onDisequipaggia(o);
            if (slotSelezionato === slotDef.id) setSlotSelezionato(null);
          }}
        >
          ✕
        </button>
      </div>
    );
  };

  const slotDefSel = slotSelezionato ? SLOT_CORPO_MAPPA[slotSelezionato] : null;
  const itemSel = slotSelezionato ? perSlot[slotSelezionato] : null;
  const compatibiliSel = slotSelezionato && !itemSel
    ? inZaino.filter((it) => slotCompatibileConOggetto(it, slotSelezionato))
    : [];

  return (
    <div className="inventario-pannello inventario-pannello-equip" data-testid="pannello-equipaggiamento">
      <div className="inventario-pannello-header">
        <div style={{ ...styles.titoloSottosezione, marginBottom: 0 }}>
          {tr('Equipaggiamento', 'Equipment')}
        </div>
        <span className="inventario-pannello-meta">
          {occupatiCount}/{SLOT_CORPO.length} · {pesoEquipTot.toFixed(1)} kg
        </span>
      </div>

      {/* Griglia Paper Doll stile BG3: 5 slot sinistra | Manichino generico | 5 slot destra */}
      <div className="paperdoll-griglia">
        {slotSinistra.map((s, i) => renderSlot(s, { gridColumn: 1, gridRow: i + 1 }))}

        <div className="paperdoll-centro" style={{ gridColumn: 2, gridRow: '1 / -1' }}>
          <ManichinoGenerico />
        </div>

        {slotDestra.map((s, i) => renderSlot(s, { gridColumn: 3, gridRow: i + 1 }))}
      </div>

      {/* Fascia inferiore: Mano principale, Mano secondaria, A distanza */}
      <div className="paperdoll-mani">
        {slotMani.map((s) => renderSlot(s))}
      </div>

      {/* Pannello dettaglio / selezione rapida per lo slot toccato */}
      {slotDefSel && (
        <div className="paperdoll-dettaglio" data-testid="paperdoll-dettaglio">
          {itemSel ? (() => {
            const o = itemSel;
            const isSintonizzato = indiceSintonia(o.nome) >= 0;
            const effettoAttivo = Boolean(o.effettoMeccanico && (!o.richiedeSintonia || isSintonizzato));
            const caLabel = etichettaCaOggetto(o);
            const nomeVis = nomeSenzaCa(traduciDato(o.nome) || o.nome);
            const spItem = o.descrizione || o.effetto || spiegaIncantesimo(o.nome)
              || (EFFETTI_OGGETTO.find(([id]) => id === o.effettoMeccanico)?.[isEn ? 2 : 1]);

            return (
              <>
                <div className="paperdoll-dettaglio-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                    <IconaOggetto nome={o.nome} categoria={o.categoria} dimensione={22} stileBadge={true} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span>{nomeVis}</span>
                        {caLabel && <span style={{ fontSize: 12, color: C.inkDim, fontWeight: 400 }}>({caLabel})</span>}
                      </div>
                      <div style={{ fontSize: 11, color: C.inkDim }}>
                        {isEn ? slotDefSel.en : slotDefSel.it} · {(Number(o.peso) || 0).toFixed(1)} kg
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    <button
                      type="button"
                      style={{ ...styles.buttonMini, fontSize: 11, padding: '4px 9px', borderColor: C.goldDark, color: C.goldDark, fontWeight: 700 }}
                      onClick={() => {
                        onDisequipaggia(o);
                        setSlotSelezionato(null);
                      }}
                    >
                      {tr('Togli (zaino)', 'Unequip')}
                    </button>
                    <button
                      type="button"
                      style={{ ...styles.buttonMini, fontSize: 11, padding: '4px 7px' }}
                      aria-label={tr('Chiudi dettaglio slot', 'Close slot details')}
                      onClick={() => setSlotSelezionato(null)}
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {spItem && (
                  <p style={{ margin: '6px 0 8px', fontSize: 12, color: C.inkDim, lineHeight: 1.4 }}>{spItem}</p>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {/* Sintonia + azioni rapide */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      aria-pressed={isSintonizzato}
                      onClick={() => toggleSintonia(o)}
                      style={{
                        ...styles.buttonMini,
                        fontSize: 12,
                        padding: '3px 8px',
                        borderColor: isSintonizzato ? C.goldDark : C.border,
                        color: isSintonizzato ? C.goldDark : C.ink,
                        background: isSintonizzato ? 'rgba(201,162,39,0.14)' : C.panel,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <span style={{ fontSize: 14, lineHeight: 1 }}>{isSintonizzato ? '✦' : '◇'}</span>
                      <span>{isSintonizzato ? tr('Sintonizzato', 'Attuned') : tr('Sintonizza', 'Attune')}</span>
                    </button>

                    <button
                      type="button"
                      style={{ ...styles.buttonMini, fontSize: 11, padding: '3px 8px' }}
                      aria-label={tr("Rinomina l'oggetto", 'Rename the item')}
                      onClick={() => {
                        const nuovo = prompt(tr("Nuovo nome dell'oggetto", 'New name for the item'), o.nome || '');
                        if (nuovo && nuovo.trim() && nuovo.trim() !== o.nome) onModificaItem(o.id, { nome: nuovo.trim() });
                      }}
                    >
                      ✎ {tr('Rinomina', 'Rename')}
                    </button>

                    <button
                      type="button"
                      style={{ ...styles.buttonMini, fontSize: 11, padding: '3px 8px', color: o.usiMax > 0 ? C.goldDark : C.inkDim, borderColor: o.usiMax > 0 ? C.goldDark : C.border }}
                      onClick={() => {
                        if (o.usiMax > 0) {
                          onModificaItem(o.id, { usi: undefined, usiMax: 0, ricarica: '', effetto: '' });
                        } else {
                          const noto = utilizziOggettoNoto(o.nome);
                          const defMax = noto ? noto.usiMax : 1;
                          const defUsi = noto ? noto.usi : defMax;
                          onModificaItem(o.id, { usi: defUsi, usiMax: defMax, ricarica: noto ? noto.ricarica : 'manuale', effetto: noto ? noto.effetto : '' });
                        }
                      }}
                    >
                      <IconaUI nome="fulmine" dimensione={12} color="currentColor" /> {tr('Utilizzi', 'Uses')}
                    </button>

                    {spItem && (
                      <button
                        type="button"
                        style={{ ...styles.buttonMini, fontSize: 11, padding: '3px 8px' }}
                        onClick={() => onMostraInfo({
                          titolo: traduciDato(o.nome) || o.nome,
                          iconaProps: { nome: o.nome, tipo: o.categoria || 'oggetto', dimensione: 22 },
                          testo: spItem,
                        })}
                      >
                        ⓘ {tr('Info', 'Info')}
                      </button>
                    )}

                    <button
                      type="button"
                      style={{ ...styles.buttonMini, fontSize: 11, padding: '3px 8px', color: C.red, borderColor: C.red, marginLeft: 'auto' }}
                      title={t('modal.elimina')}
                      onClick={() => {
                        onEliminaItem(o);
                        setSlotSelezionato(null);
                      }}
                    >
                      <IconaUI nome="cestino" dimensione={12} color={C.red} />
                    </button>
                  </div>

                  {/* Riga Effetto meccanico */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontSize: 12 }}>
                    <span style={{ fontWeight: 700, color: C.goldDark, fontSize: 12 }}>{t('inv.effetto')}:</span>
                    <select
                      aria-label={t('inv.effetto')}
                      value={o.effettoMeccanico || ''}
                      onChange={(e) => {
                        const idEff = e.target.value;
                        onModificaItem(o.id, { effettoMeccanico: idEff, richiedeSintonia: EFFETTI_OGGETTO_SINTONIA.has(idEff) });
                      }}
                      style={{ ...styles.inlineInput, padding: '3px 6px', fontSize: 12, flex: 1, minWidth: 160, maxWidth: '100%' }}
                    >
                      <option value="">{EFFETTI_OGGETTO[0][isEn ? 2 : 1]}</option>
                      {EFFETTI_OGGETTO.slice(1).sort((a, b) => a[isEn ? 2 : 1].localeCompare(b[isEn ? 2 : 1], lingua)).map(([id, labelIt, labelEn]) => (
                        <option key={id} value={id}>{isEn ? labelEn : labelIt}</option>
                      ))}
                    </select>
                    {Boolean(o.effettoMeccanico) && Boolean(o.richiedeSintonia) && (
                      <span style={{ ...styles.detail, fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 3 }} title={t('inv.richiede_sintonia_tip')}>
                        <span>{t('inv.richiede_sintonia')}</span>
                        <span style={{ color: effettoAttivo ? C.green : C.inkDim, fontSize: 13, lineHeight: 1 }}>
                          {effettoAttivo ? '●' : '○'}
                        </span>
                      </span>
                    )}
                  </div>

                  {/* Utilizzi (se attivi) */}
                  {o.usiMax > 0 && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontSize: 12 }}>
                      <span style={{ fontWeight: 700, color: C.goldDark, fontSize: 12 }}>{t('inv.utilizzi')}:</span>
                      <button
                        type="button"
                        style={{ ...styles.buttonMini, padding: '1px 6px', fontSize: 11 }}
                        onClick={() => {
                          const maxU = Number(o.usiMax) || 1;
                          const curUsi = o.usi != null ? Number(o.usi) : maxU;
                          onModificaItem(o.id, { usi: Math.max(0, curUsi - 1) });
                        }}
                      >−</button>
                      <strong style={{ fontSize: 12 }}>
                        {Math.min(o.usi != null ? Number(o.usi) : (Number(o.usiMax) || 1), Number(o.usiMax) || 1)} / {o.usiMax}
                      </strong>
                      <button
                        type="button"
                        style={{ ...styles.buttonMini, padding: '1px 6px', fontSize: 11 }}
                        onClick={() => {
                          const maxU = Number(o.usiMax) || 1;
                          const curUsi = o.usi != null ? Number(o.usi) : maxU;
                          onModificaItem(o.id, { usi: Math.min(maxU, curUsi + 1) });
                        }}
                      >＋</button>
                      <select
                        aria-label={t('inv.ricarica')}
                        value={o.ricarica || 'manuale'}
                        onChange={(e) => onModificaItem(o.id, { ricarica: e.target.value })}
                        style={{ ...styles.inlineInput, padding: '3px 6px', fontSize: 12 }}
                      >
                        {['alba', 'breve', 'lungo', 'manuale', 'consumabile'].sort((a, b) => t(`inv.${a}`).localeCompare(t(`inv.${b}`), 'it')).map((r) => (
                          <option key={r} value={r}>{t(`inv.${r}`)}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </>
            );
          })() : (
            <>
              <div className="paperdoll-dettaglio-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <SiluettaSlot slotId={slotDefSel.id} />
                  <strong style={{ fontSize: 13, color: C.ink }}>{isEn ? slotDefSel.en : slotDefSel.it}</strong>
                </div>
                <button
                  type="button"
                  style={{ ...styles.buttonMini, fontSize: 11, padding: '3px 7px' }}
                  aria-label={tr('Chiudi', 'Close')}
                  onClick={() => setSlotSelezionato(null)}
                >
                  ✕
                </button>
              </div>
              {compatibiliSel.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 6 }}>
                  <div style={{ fontSize: 11, color: C.inkDim }}>
                    {tr('Equipaggia dallo zaino:', 'Equip from backpack:')}
                  </div>
                  {compatibiliSel.map((cand) => {
                    const caCand = etichettaCaOggetto(cand);
                    return (
                      <button
                        key={cand.id}
                        type="button"
                        className="paperdoll-picker-item"
                        onClick={() => onEquipaggiaInSlot(cand, slotDefSel.id)}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                          <IconaOggetto nome={cand.nome} categoria={cand.categoria} dimensione={20} stileBadge={true} />
                          <span style={{ fontWeight: 700, fontSize: 12, color: C.ink }}>
                            {nomeSenzaCa(traduciDato(cand.nome) || cand.nome)}
                          </span>
                          {caCand && <span style={{ fontSize: 11, color: C.inkDim }}>({caCand})</span>}
                        </span>
                        <span style={{ fontSize: 11, fontWeight: 700, color: C.goldDark }}>
                          {tr('Indossa', 'Equip')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div style={{ fontSize: 12, color: C.inkDim, marginTop: 6 }}>
                  {tr(
                    `Nessun oggetto compatibile per ${slotDefSel.it} nello zaino. Aggiungilo dallo zaino per equipaggiarlo qui.`,
                    `No compatible item for ${slotDefSel.en} in the backpack. Add one in the backpack to equip it here.`,
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {sottoContenuto}
    </div>
  );
}
