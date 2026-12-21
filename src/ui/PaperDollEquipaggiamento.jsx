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
      </defs>

      {/* Pedana da esposizione */}
      <ellipse cx="60" cy="258" rx="34" ry="6" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1" />

      <g filter="url(#manichino-glow)">
        {/* Testa: ovale liscio, nessun volto (sagoma generica) */}
        <ellipse cx="60" cy="28" rx="13" ry="16" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.8" />
        {/* Gorgiera / colletto dell'armatura */}
        <path d="M47 44 L73 44 L77 54 Q60 59 43 54 Z" fill="currentColor" fillOpacity="0.34" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.7" strokeLinejoin="round" />

        {/* Spallacci (pauldrons) con bordo rinforzato */}
        <path d="M18 66 Q20 54 34 52 Q42 52 43 60 Q40 70 30 72 Q20 72 18 66 Z" fill="currentColor" fillOpacity="0.36" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M102 66 Q100 54 86 52 Q78 52 77 60 Q80 70 90 72 Q100 72 102 66 Z" fill="currentColor" fillOpacity="0.36" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M21 62 Q30 58 40 60" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />
        <path d="M99 62 Q90 58 80 60" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.1" />

        {/* Corazza: pettorale con costola centrale, segmenti addominali, falde */}
        <path
          d="M41 56 Q60 51 79 56 L84 96 Q83 108 79 116 L41 116 Q37 108 36 96 Z"
          fill="currentColor"
          fillOpacity="0.3"
          stroke="currentColor"
          strokeOpacity="0.92"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M60 58 L60 114" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
        <path d="M40 76 Q60 83 80 76" fill="none" stroke="currentColor" strokeOpacity="0.42" strokeWidth="1.2" />
        <path d="M39 92 Q60 98 81 92" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.1" />
        <path d="M40 104 Q60 109 80 104" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.1" />
        {/* Falde (faulds) a lame sovrapposte */}
        <path d="M40 118 Q60 124 80 118 L82 126 Q60 132 38 126 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.75" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M39 128 Q60 134 81 128 L83 136 Q60 142 37 136 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.7" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Braccio sinistro: braccio + bracciale segmentato + guanto */}
        <path d="M30 72 L21 76 L16 108 L20 112 L27 92 L32 82 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M16 108 L14 138 Q14 145 19 146 L24 146 Q27 145 26 139 L25 114 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M15 122 L26 122 M15 132 L26 132" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" />
        <path d="M14 146 L13 158 Q13 164 18 164 Q24 164 25 158 L26 146 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Braccio destro (speculare) */}
        <path d="M90 72 L99 76 L104 108 L100 112 L93 92 L88 82 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M104 108 L106 138 Q106 145 101 146 L96 146 Q93 145 94 139 L95 114 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M105 122 L94 122 M105 132 L94 132" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.1" />
        <path d="M106 146 L107 158 Q107 164 102 164 Q96 164 95 158 L94 146 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" />

        {/* Cintura con fibbia a rombo */}
        <path d="M40 138 L80 138 L80 146 L40 146 Z" fill="currentColor" fillOpacity="0.36" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.3" />
        <path d="M60 137 L65 142 L60 147 L55 142 Z" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeOpacity="0.9" strokeWidth="1.2" strokeLinejoin="round" />

        {/* Gambe: cosciali, ginocchiere, schinieri con costola, sabaton */}
        <path d="M41 146 L38 196 L40 200 L54 200 L57 168 L58 146 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M79 146 L82 196 L80 200 L66 200 L63 168 L62 146 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="47" cy="203" r="6.5" fill="currentColor" fillOpacity="0.34" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.5" />
        <circle cx="73" cy="203" r="6.5" fill="currentColor" fillOpacity="0.34" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.5" />
        <path d="M40 210 L39 240 Q39 246 45 246 L52 246 Q55 246 55 240 L54 210 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M80 210 L81 240 Q81 246 75 246 L68 246 Q65 246 65 240 L66 210 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M47 212 L47 244 M73 212 L73 244" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1.1" />
        <path d="M39 246 L55 246 L58 254 Q47 257 38 254 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M81 246 L65 246 L62 254 Q73 257 82 254 Z" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.4" strokeLinejoin="round" />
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
