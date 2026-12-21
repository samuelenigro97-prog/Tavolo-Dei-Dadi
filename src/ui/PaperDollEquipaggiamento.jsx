// Pannello Equipaggiamento "paper doll" stile Baldur's Gate 3:
// al centro compare SEMPRE un manichino umano neutro e stilizzato (uguale per
// qualsiasi personaggio: niente ritratto, niente avatar, niente nome del PG),
// circondato dai 13 slot corporei interattivi.
import React, { useEffect, useState } from 'react';
import { SLOT_CORPO, SLOT_CORPO_MAPPA, slotCompatibileConOggetto } from '../rules/equipaggiamentoSlot.js';
import { IconaOggetto, IconaUI } from './IconaFantasy.jsx';
import { C } from './tema.js';
import { EFFETTI_OGGETTO, EFFETTI_OGGETTO_MAGICI, EFFETTI_OGGETTO_SINTONIA, utilizziOggettoNoto } from '../rules/regole.js';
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
      {/* Asse verticale e riferimenti anatomici leggeri da tavola tecnica */}
      <line x1="60" y1="14" x2="60" y2="256" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="3 4" />
      <ellipse cx="60" cy="256" rx="30" ry="6" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />

      {/* Testa (ovale neutro) */}
      <ellipse cx="60" cy="30" rx="14.5" ry="17.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.6" />

      {/* Collo */}
      <path d="M53.5 47 L53.5 56 L66.5 56 L66.5 47" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.48" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Spalle e busto (sagoma manichino sarto/armatura, neutra) */}
      <path
        d="M34 62 Q46 56 60 56 Q74 56 86 62 L92 73 L83 128 Q72 134 60 134 Q48 134 37 128 L28 73 Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Linea pettorale e cintura sul manichino */}
      <path d="M36 88 Q60 94 84 88" fill="none" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.1" />
      <path d="M39 124 Q60 128 81 124" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" />

      {/* Braccio sinistro e mano */}
      <path
        d="M33 64 L22 72 L15 112 L12 142 Q12 149 17 150 Q22 150 23 143 L27 115 L34 86"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Braccio destro e mano */}
      <path
        d="M87 64 L98 72 L105 112 L108 142 Q108 149 103 150 Q98 150 97 143 L93 115 L86 86"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Bacino e gambe */}
      <path
        d="M38 130 L34 152 L37 204 L34 246 Q34 253 43 253 Q50 253 51 246 L56 178 Q60 174 64 178 L69 246 Q70 253 77 253 Q86 253 86 246 L83 204 L86 152 L82 130"
        fill="currentColor"
        fillOpacity="0.11"
        stroke="currentColor"
        strokeOpacity="0.52"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Articolazioni stilizzate del manichino (spalle, gomiti, ginocchia) */}
      <circle cx="31" cy="70" r="2.2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="89" cy="70" r="2.2" fill="currentColor" fillOpacity="0.35" />
      <circle cx="21" cy="108" r="2" fill="currentColor" fillOpacity="0.3" />
      <circle cx="99" cy="108" r="2" fill="currentColor" fillOpacity="0.3" />
      <circle cx="44" cy="198" r="2" fill="currentColor" fillOpacity="0.3" />
      <circle cx="76" cy="198" r="2" fill="currentColor" fillOpacity="0.3" />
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
    const eMagico = Boolean(
      EFFETTI_OGGETTO_MAGICI.has(o.effettoMeccanico)
      || o.richiedeSintonia
      || isSintonizzato
      || o.categoria === 'Oggetto Magico',
    );
    const caLabel = etichettaCaOggetto(o);
    const nomeVis = nomeSenzaCa(traduciDato(o.nome) || o.nome);
    const matchRicerca = Boolean(qFiltro && (o.nome || '').toLowerCase().includes(qFiltro));

    return (
      <div
        key={slotDef.id}
        data-testid={`paperdoll-slot-${slotDef.id}`}
        data-slot-stato="pieno"
        className={`paperdoll-slot pieno${eMagico ? ' magico' : ''}${selezionato ? ' selezionato' : ''}${matchRicerca ? ' evidenziato' : ''}`}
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
              {isSintonizzato && (
                <span className="paperdoll-badge-sintonia" title={t('inv.sintonizzato')}>✦</span>
              )}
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
