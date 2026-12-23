// Oggetto `styles` (stili inline) e CSS globale dell'app.
// Estratto da App.jsx: nessuna logica, solo presentazione.
import { C, COLORE_DADO } from './tema.js';

export const styles = {
  ambientBg: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100vw',
    height: '100vh',
    zIndex: -1,
    pointerEvents: 'none',
    transform: 'translate3d(0, 0, 0)',
    WebkitTransform: 'translate3d(0, 0, 0)',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    willChange: 'transform',
  },
  app: {
    minHeight: '100vh',
    background: 'transparent', // lo sfondo tematico vive nel layer fisso GPU
    color: C.ink,
    fontFamily: "var(--font-body)",
    paddingTop: 'max(8px, env(safe-area-inset-top))',
    paddingBottom: 'max(48px, env(safe-area-inset-bottom))',
    paddingLeft: 'max(14px, env(safe-area-inset-left))',
    paddingRight: 'max(14px, env(safe-area-inset-right))',
  },
  header: {
    maxWidth: 1080,
    margin: '0 auto 6px auto',
    padding: '12px 0 8px',
  },
  title: { margin: 0, fontSize: 22, letterSpacing: 1, color: 'var(--c-title)', fontFamily: 'var(--font-title)' },
  hint: { margin: '3px 0 0', color: C.inkDim, fontStyle: 'italic', fontSize: 12 },
  main: { maxWidth: 1080, margin: '0 auto' },
  panel: {
    background: C.panel,
    border: `1.5px solid var(--c-bordo-barra, ${C.border})`,
    // Raggio unico per TUTTE le sezioni (v4.140.3): 14px come blocchi
    // caratteristiche, riquadri vitali e PF (--raggio-m/--raggio-l).
    // Prima era 6 e, essendo inline, vinceva sul var(--raggio-l) della
    // classe .sezione: i pannelli delle sezioni (Competenze, Risorse,
    // Poteri...) restavano quasi squadrati mentre il resto era a 14.
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    boxSizing: 'border-box',
    boxShadow: 'var(--c-shadow-aura, 0 1px 3px rgba(60,50,30,0.06), 0 4px 12px rgba(60,50,30,0.04))',
    transition: 'box-shadow 0.2s ease, border-color 0.2s ease, transform 0.2s ease',
  },
  panelTitle: {
    margin: '0 0 12px',
    fontSize: 20,
    color: C.title,
    textAlign: 'center',
    fontWeight: 'bold',
    borderTop: 'none',
    borderBottom: 'none',
    paddingTop: 2,
    paddingBottom: 4,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontFamily: 'var(--font-title)',
  },
  // Titolo di sottosezione (COMBATTIMENTO, AZIONI BONUS, REAZIONI, livelli
  // incantesimo...): UN solo stile condiviso — 20px Pirata One — cosi le
  // grandezze dei titoli equivalenti non possono piu divergere.
  titoloSottosezione: {
    margin: 0,
    padding: 0,
    color: C.ink,
    textAlign: 'center',
    justifySelf: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    borderTop: 'none',
    borderBottom: 'none',
    fontFamily: 'var(--font-title)',
  },
  // campo in stile modulo: valore su riga con etichetta sotto
  moduloLabel: {
    fontSize: 10,
    color: C.inkDim,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginTop: 1,
    fontFamily: 'var(--font-mono)',
    fontWeight: 600,
  },
  moduloCampo: { border: `1px solid ${C.border}`, borderRadius: 3, background: 'transparent', minHeight: 28, padding: '3px 6px', width: '100%', display: 'flex', alignItems: 'center', boxSizing: 'border-box' },
  ritratto: {
    width: 132,
    height: 132,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: C.panelLight,
    border: `1px solid ${C.border}`,
    borderRadius: 4,
    cursor: 'pointer',
    overflow: 'hidden',
    userSelect: 'none',
  },
  scudo: {
    width: 76,
    height: 84,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: C.panelLight,
    clipPath: 'polygon(0% 0%, 100% 0%, 100% 62%, 50% 100%, 0% 62%)',
    border: `1px solid ${C.border}`,
  },
  // Barra del tiro (v4.141.3): occupa esattamente il box della barra superiore
  // al posto del menù (scivola dall'alto dentro .barra-superiore-fissa con
  // overflow: hidden). Layout orizzontale su singola riga allineata a sinistra
  // (v4.140.13): dado, etichetta ed esito sulla stessa riga, senza mai andare
  // a capo né sovrapporsi alla scheda sotto.
  rollBar: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'nowrap',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '4px 10px',
    boxSizing: 'border-box',
    padding: '0 10px',
  },
  dado: (rolling, crit, fumble, facce = 20) => {
    let clipPath = 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)'; // default d20 hexagon
    if (facce === 4) clipPath = 'polygon(50% 10%, 95% 90%, 5% 90%)'; // Triangle
    else if (facce === 6) clipPath = 'polygon(10% 10%, 90% 10%, 90% 90%, 10% 90%)'; // Square
    else if (facce === 8) clipPath = 'polygon(50% 5%, 95% 50%, 50% 95%, 5% 50%)'; // Diamond
    else if (facce === 10 || facce === 100) clipPath = 'polygon(50% 5%, 95% 35%, 50% 95%, 5% 35%)'; // Kite
    else if (facce === 12) clipPath = 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)'; // Dodecagon approximation (use hexagon for now)

    const bgDado = crit
      ? 'radial-gradient(circle at 35% 35%, #fff9db 0%, #ffd700 45%, #b8860b 85%, #7a5800 100%)'
      : fumble
      ? 'radial-gradient(circle at 35% 35%, #ffcdd2 0%, #e53935 50%, #880e4f 90%, #310000 100%)'
      : 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.15) 0%, var(--c-panel-light, #2f2a24) 60%, var(--c-panel, #1f1b18) 100%)';

    const textDado = crit ? '#2a1a00' : fumble ? '#ffffff' : C.ink;
    const borderDado = crit ? '#ffd700' : fumble ? '#ff1744' : (COLORE_DADO[facce] || COLORE_DADO[20]);
    const glowDado = crit
      ? '0 0 16px rgba(255, 215, 0, 0.8), 0 0 30px rgba(255, 215, 0, 0.4)'
      : fumble
      ? '0 0 16px rgba(255, 23, 68, 0.8), 0 0 28px rgba(183, 28, 28, 0.5)'
      : `0 0 8px ${COLORE_DADO[facce] || COLORE_DADO[20]}55`;

    return {
      width: 32,
      height: 32,
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: facce === 20 ? 16 : 14,
      fontWeight: 'bold',
      color: textDado,
      background: bgDado,
      border: `2px solid ${borderDado}`,
      boxShadow: glowDado,
      clipPath,
      animation: rolling ? 'd20-spin 0.5s linear infinite' : 'd20-settle 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      userSelect: 'none',
      paddingTop: facce === 4 ? 4 : 0,
      fontVariantNumeric: 'tabular-nums',
      textShadow: crit ? '0 1px 0 rgba(255,255,255,0.6)' : fumble ? '0 1px 3px rgba(0,0,0,0.9)' : 'none',
      transform: (crit || fumble) && !rolling ? 'scale(1.1)' : 'none',
      transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s ease',
    };
  },
  badge: (color) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
    padding: '2px 9px',
    borderRadius: 12,
    border: `1px solid ${color}88`,
    color,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: 0.5,
    marginLeft: 6,
    fontVariantNumeric: 'tabular-nums',
    background: `${color}18`,
    boxShadow: `0 0 8px ${color}33`,
    backdropFilter: 'blur(4px)',
  }),
  detail: { color: C.inkDim, fontSize: 13 },
  button: {
    padding: '7px 14px',
    background: C.panelLight,
    border: `1px solid ${C.border}`,
    borderRadius: 3,
    color: C.ink,
    fontFamily: 'inherit',
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: 0.5,
    cursor: 'pointer',
    transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  buttonPrimary: {
    padding: '8px 18px',
    background: C.gold,
    border: 'none',
    borderRadius: 3,
    color: C.onGold,
    fontFamily: 'inherit',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(184, 134, 11, 0.3)',
    transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  buttonDanger: {
    padding: '4px 10px',
    background: 'transparent',
    border: `1px solid ${C.red}`,
    borderRadius: 3,
    color: C.red,
    fontFamily: 'inherit',
    fontSize: 12,
    cursor: 'pointer',
    transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  buttonMini: {
    padding: '5px 9px',
    background: C.panelLight,
    border: `1px solid ${C.border}`,
    borderRadius: 3,
    color: C.ink,
    fontFamily: 'inherit',
    fontSize: 13,
    lineHeight: 1,
    cursor: 'pointer',
    flexShrink: 0,
    transition: 'all 0.12s ease',
  },
  // Pulsanti dentro una riga di Combattimento/Incantesimi (Usa, Prep., elimina,
  // Evoca…): stessa altezza e angoli dei badge di tiro, così la riga è allineata.
  buttonRiga: {
    padding: '2px 7px',
    background: 'transparent',
    border: `1px solid ${C.border}`,
    borderRadius: 4,
    color: C.ink,
    fontFamily: 'inherit',
    fontSize: 11,
    fontWeight: 700,
    lineHeight: 1,
    cursor: 'pointer',
    flexShrink: 0,
    whiteSpace: 'nowrap',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 3,
    transition: 'all 0.12s ease',
  },
  buttonDado: (facce) => ({
    padding: '5px 10px',
    background: COLORE_DADO[facce],
    border: 'none',
    borderRadius: 8,
    color: '#fff',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: `0 2px 6px ${COLORE_DADO[facce]}40`,
    transition: 'all 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  }),
  modeButton: (active) => ({
    padding: '5px 12px',
    background: active ? C.ink : 'transparent',
    border: `1px solid ${active ? C.ink : C.border}`,
    borderRadius: 6,
    color: active ? C.panel : C.inkDim,
    fontFamily: 'inherit',
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  }),
  vitalBox: {
    textAlign: 'center',
    background: C.panel,
    border: `1px solid ${C.border}`,
    borderRadius: 14,
    padding: '8px 8px 10px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    minHeight: 104,
    height: '100%',
    boxSizing: 'border-box',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(60,50,30,0.05)',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
  },
  vitalLabel: {
    fontSize: 11,
    color: C.title,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    fontWeight: 700,
    lineHeight: 1.2,
    textAlign: 'center',
    width: '100%',
    margin: 0,
    marginBottom: 6,
    flexShrink: 0,
    userSelect: 'none',
    display: 'block',
    fontFamily: 'var(--font-title)',
  },
  vitalValue: {
    fontSize: 22,
    fontWeight: 700,
    fontFamily: 'var(--font-body)',
    color: C.ink,
    display: 'flex',
    alignItems: 'baseline',
    justifyContent: 'center',
    lineHeight: 1.15,
    flexWrap: 'wrap',
    width: '100%',
    fontVariantNumeric: 'tabular-nums',
  },
  abilityBlock: {
    background: C.panel,
    border: `1px solid ${C.border}`,
    borderRadius: 4,
    padding: '6px 10px',
    // niente marginBottom: la colonna usa già `gap`, altrimenti lo spazio
    // fra i blocchi risultava doppio e la colonna sforava in basso.
    boxShadow: '0 1px 4px rgba(60,50,30,0.08)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  abilityHead: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  abilityMod: {
    fontSize: 26,
    fontWeight: 'bold',
    color: C.goldDark,
    cursor: 'pointer',
    padding: '0 8px',
    borderRadius: 8,
    fontVariantNumeric: 'tabular-nums',
    transition: 'transform 0.1s ease, color 0.15s ease',
  },
  skillRow: (rollable) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '2px 4px',
    borderRadius: 6,
    cursor: rollable ? 'pointer' : 'default',
    fontSize: 14,
    transition: 'background-color 0.12s ease',
  }),
  dot: (livello) => ({
    width: 16,
    height: 16,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: livello === 3 ? 16 : 14,
    // competenza nel giallo/oro della scheda (C.gold) per pallini e stelle (●, ★, ✦), tenue per non competente (○).
    color: livello > 0 ? C.gold : C.inkDim,
    textShadow: livello > 0 ? '0 0 5px color-mix(in srgb, var(--c-gold) 55%, transparent)' : 'none',
    filter: livello > 0 ? 'drop-shadow(0 1px 2px rgba(0,0,0,0.35))' : 'none',
    cursor: 'pointer',
    userSelect: 'none',
    transition: 'transform 0.15s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.15s ease, text-shadow 0.15s ease',
  }),
  editable: {
    borderBottom: `1px dashed ${C.inkDim}`,
    cursor: 'text',
    minWidth: 24,
    display: 'inline-block',
  },
  inlineInput: {
    background: C.panel,
    border: `1px solid ${C.border}`,
    borderRadius: 6,
    color: C.ink,
    fontFamily: 'inherit',
    fontSize: 'inherit',
    padding: '1px 4px',
  },
  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    background: C.panelLight,
    border: `1px solid ${C.border}`,
    borderRadius: 6,
    color: C.ink,
    fontFamily: 'inherit',
    fontSize: 14,
    padding: 8,
    resize: 'vertical',
  },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: 14 },
  th: {
    textAlign: 'left',
    color: C.inkDim,
    fontSize: 11,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    padding: '5px 8px',
    borderBottom: `1px solid ${C.border}`,
    fontVariantNumeric: 'tabular-nums',
  },
  td: { padding: '7px 8px', borderBottom: `1px solid ${C.border}`, verticalAlign: 'middle', fontVariantNumeric: 'tabular-nums' },
  pip: (attivo, colore) => ({
    width: 12,
    height: 12,
    display: 'inline-block',
    margin: '0 2px',
    borderRadius: 3,
    transform: 'rotate(45deg)',
    border: `2px solid ${colore}`,
    background: attivo ? colore : 'transparent',
    boxShadow: attivo ? `0 0 6px ${colore}88` : 'none',
    transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
    cursor: 'pointer',
  }),
};

export const GLOBAL_CSS = `
/* SISTEMA TIPOGRAFICO (v4.140.9, definitivo): in tutta l'app esistono
   SOLO due famiglie — Pirata One per i soli titoli, IM Fell English per
   tutto il resto (testi, numeri, chip, pulsanti, etichette, tooltip).
   Il maiuscoletto si ottiene con font-variant: small-caps su IM Fell
   English, non con un terzo carattere. Le grandezze vengono SOLO dalla
   scala chiusa (--fs-* in :root): 10, 11, 12, 13, 14, 16, 18, 20, 22,
   26, 30 e 54 (54 solo per glifi decorativi di sfondo). Un controllo
   automatico (test/tipografia.test.mjs, dentro npm run verifica)
   FALLISCE se compare una famiglia diversa o una misura fuori scala:
   per allargare la scala si modifica la scala, mai il componente.
   Font auto-ospitati, licenza SIL OFL 1.1: public/fonts/FONT-HELLFIRE-OFL.txt. */
@font-face {
  font-family: 'Pirata One';
  src: url('./fonts/pirata-one.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'IM Fell English';
  src: url('./fonts/im-fell-english.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'IM Fell English';
  src: url('./fonts/im-fell-english-italic.woff2') format('woff2');
  font-weight: 400;
  font-style: italic;
  font-display: swap;
}
:root {
  --c-bg: #f4f1ea; --c-panel: #ffffff; --c-panel-light: #f7f4ee;
  --c-border: #ddd5c6; --c-ink: #2b2620; --c-ink-dim: #6f6455;
  --c-gold: #b8860b; --c-gold-dark: #8a6508; --c-red: #b03a2e;
  --c-green: #3e7d32; --c-title: #9e2b25;
  --c-danno-rgb: 176, 58, 46; --c-cura-rgb: 62, 125, 50;
  --c-araldi: #6e3612; --c-araldi-border: #a45a2a; --c-araldi-bg: rgba(140, 74, 30, 0.10); --c-araldi-row-bg: rgba(184, 107, 51, 0.13);
  --c-araldi-glow: rgba(140, 74, 30, 0.25); --c-araldi-badge: #7a3e16;
  --c-magico: #2b64b4;
  --c-car-forza: #a8443a; --c-car-destrezza: #4f7d3a; --c-car-costituzione: #a0702a;
  --c-car-intelligenza: #3f6a9e; --c-car-saggezza: #7a5aa0; --c-car-carisma: #b06a74;
  --font-title: 'Pirata One';
  --font-body: 'IM Fell English';
  --font-mono: 'IM Fell English';
  /* Scala chiusa delle grandezze (v4.140.9): gli unici font-size ammessi in app. */
  --fs-micro: 10px; --fs-xs: 11px; --fs-sm: 12px; --fs-row: 13px; --fs-body: 14px;
  --fs-sub: 16px; --fs-value: 18px; --fs-title: 20px; --fs-num: 22px; --fs-display: 26px;
  --fs-hero: 30px; --fs-glyph: 54px;
}
:root[data-tema="scuro"] {
  --c-bg: #070607;
  --c-panel: #110f13;
  --c-panel-light: #19161c;
  --c-border: #2e2634;
  --c-ink: #f5f2eb;
  --c-ink-dim: #9e93a6;
  --c-gold: #e5b338;
  --c-gold-dark: #f3c759;
  --c-red: #ff3b56;
  --c-green: #00e676;
  --c-danno-rgb: 255, 59, 86;
  --c-cura-rgb: 0, 230, 118;
  --c-title: #f7be43;
  --c-araldi: #e08b4a; --c-araldi-border: #b86b33; --c-araldi-bg: rgba(184, 107, 51, 0.16); --c-araldi-row-bg: rgba(184, 107, 51, 0.16);
  --c-araldi-glow: rgba(184, 107, 51, 0.30); --c-araldi-badge: #d27d3c;
  --c-magico: #00d2ff;
  --c-car-forza: #ff4757; --c-car-destrezza: #2ed573; --c-car-costituzione: #ffa502;
  --c-car-intelligenza: #1e90ff; --c-car-saggezza: #9b59b6; --c-car-carisma: #ff6b81;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-tema="chiaro"]) {
    --c-bg: #070607;
    --c-panel: #110f13;
    --c-panel-light: #19161c;
    --c-border: #2e2634;
    --c-ink: #f5f2eb;
    --c-ink-dim: #9e93a6;
    --c-gold: #e5b338;
    --c-gold-dark: #f3c759;
    --c-red: #ff3b56;
    --c-green: #00e676;
    --c-danno-rgb: 255, 59, 86;
    --c-cura-rgb: 0, 230, 118;
    --c-title: #f7be43;
    --c-araldi: #e08b4a; --c-araldi-border: #b86b33; --c-araldi-bg: rgba(184, 107, 51, 0.16); --c-araldi-row-bg: rgba(184, 107, 51, 0.16);
    --c-araldi-glow: rgba(184, 107, 51, 0.30); --c-araldi-badge: #d27d3c;
    --c-magico: #00d2ff;
    --c-car-forza: #ff4757; --c-car-destrezza: #2ed573; --c-car-costituzione: #ffa502;
    --c-car-intelligenza: #1e90ff; --c-car-saggezza: #9b59b6; --c-car-carisma: #ff6b81;
  }
}
html {
  margin: 0;
  padding: 0;
  background: var(--c-bg, #f4f1ea);
  -webkit-text-size-adjust: 100%;
  max-width: 100vw;
  overflow-x: clip;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
body {
  margin: 0;
  padding: 0;
  background: transparent;
  max-width: 100vw;
  overflow-x: clip;
  -webkit-overflow-scrolling: touch;
}
#ambient-bg-layer {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  pointer-events: none;
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  transform: translate3d(0, 0, 0);
  -webkit-transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  will-change: transform;
}
/* box-sizing coerente: padding e bordi non allargano mai gli elementi
   (evita che i pannelli con width:100% sbordino a destra) */
*, *::before, *::after { box-sizing: border-box; }
/* touch: il doppio tap deve tirare il dado, non zoomare la pagina */
* {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}

/* Numeri tabulari per allineamento perfetto e zero layout shift */
.tabular-nums, input[type="number"], .badge, .pip, td[data-label="inv.qta"] {
  font-variant-numeric: tabular-nums;
  -moz-font-feature-settings: "tnum";
  -webkit-font-feature-settings: "tnum";
  font-feature-settings: "tnum";
}

/* Scrollbar personalizzate sottili a tema */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--c-border);
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--c-gold);
}

/* ===================== SISTEMA GRAFICO UNIFICATO (HUD TATTICO RPG) =====================
   Regole di base condivise da TUTTE le sezioni: angoli tecnici calibrati a 3-4px,
   micro-illuminazione neon/runica al passaggio del mouse e feedback tattile istantaneo. */
:root { --raggio-s: 3px; --raggio-m: 14px; --raggio-l: 14px; }

/* Campi modulo (tendine, input, aree di testo): angoli affilati, anello di focus laser dorato */
select, input[type="text"], input[type="number"], input[type="search"],
input[type="url"], input[type="tel"], input:not([type]), textarea {
  font-family: inherit;
  color: var(--c-ink);
  border-radius: var(--raggio-s);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}
/* Pulsanti e input: hover ad alto contrasto con glow */
button { font-family: inherit; border-radius: var(--raggio-s); }
option { font-size: 13px; }
select:hover, input:hover, textarea:hover {
  border-color: var(--c-gold);
  box-shadow: 0 0 8px rgba(212, 160, 23, 0.2);
}
select:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid var(--c-gold);
  outline-offset: 1px;
  box-shadow: 0 0 12px rgba(212, 160, 23, 0.35);
}

/* Menu a tendina: freccia personalizzata IDENTICA su ogni browser e sistema
   operativo (iOS/Safari/Chrome hanno frecce native diverse: qui le uniformiamo).
   !important per prevalere anche sugli sfondi impostati inline sui singoli select. */
select {
  appearance: none !important;
  -webkit-appearance: none !important;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1.5l5 5 5-5' fill='none' stroke='%23998f7a' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'/></svg>") !important;
  background-repeat: no-repeat !important;
  background-position: right 9px center !important;
  padding-right: 28px !important;
  cursor: pointer;
}

/* Bottoni: interazione coerente ovunque (focus da tastiera, hover, pressione morbida). */
button {
  font-family: inherit;
  cursor: pointer;
  transition: filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.08s ease, box-shadow 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
}
button:focus-visible { outline: 2px solid var(--c-gold); outline-offset: 1px; }
/* Link e intestazioni di sezione richiudibile: stesso anello di focus dei bottoni (prima invisibile da tastiera). */
a:focus-visible, summary:focus-visible { outline: 2px solid var(--c-gold); outline-offset: 1px; }
button:not(:disabled):hover { filter: brightness(1.06); }
button:not(:disabled):active { transform: scale(0.97); }
button:disabled { cursor: not-allowed; opacity: 0.5; }

/* Transizione morbida sulle righe delle tabelle */
tbody tr {
  transition: background-color 0.12s ease;
}
tbody tr:hover {
  background-color: rgba(184, 134, 11, 0.04);
}
:root[data-tema="scuro"] tbody tr:hover {
  background-color: rgba(201, 162, 39, 0.06);
}
/* ==================================================================== */
/* sezioni collassabili: niente marcatore nativo, freccia che ruota */
.sezione > summary::-webkit-details-marker { display: none; }
.sezione .freccia { display: inline-block; transition: transform 0.15s; font-size: 11px; color: var(--c-ink-dim); }
.sezione:not([open]) .freccia { transform: rotate(-90deg); }
.sezione-titolo {
  display: grid !important;
  grid-template-columns: minmax(28px, 1fr) auto minmax(28px, 1fr);
  align-items: center;
  column-gap: 6px;
  border-top: none !important;
  border-bottom: none !important;
  padding-top: 4px;
  padding-bottom: 4px;
}
.sezione-titolo-sinistra { justify-self: start; display: inline-flex; align-items: center; gap: 6px; }
.sezione-titolo-testo { justify-self: center; text-align: center; }
.sezione-titolo-azioni { justify-self: end; display: inline-flex; align-items: center; gap: 6px; }

/* Sottosezioni interne con più nomi centrali: linea sopra il nome */
.sottosezione-titolo {
  border-top: 1.5px solid var(--c-gold-dark, #b8860b) !important;
  border-bottom: none !important;
  padding-top: 10px;
  padding-bottom: 4px;
}

/* ===================== TEMI & CORNICI DI CLASSE (DELUXE FANTASY TOMO) ===================== */
.sezione, .profilo-sezione {
  position: relative;
  border-radius: var(--raggio-l, 6px);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
  border-color: var(--c-border-glow-min, var(--c-border));
  background: var(--c-panel);
  box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.55),
              inset 0 1px 0 rgba(255, 226, 150, 0.14),
              inset 0 0 0 1px rgba(229, 179, 56, 0.12),
              0 0 1px 1px var(--c-border);
}
:root[data-tema="scuro"] .sezione,
:root[data-tema="scuro"] .profilo-sezione {
  background: radial-gradient(ellipse 85% 45% at 50% 0%, rgba(229, 179, 56, 0.08) 0%, rgba(17, 15, 19, 0.98) 72%), var(--c-panel);
}
.sezione:hover, .profilo-sezione:hover {
  border-color: var(--c-border-glow-max, var(--c-gold));
  box-shadow: 0 8px 28px -2px rgba(0, 0, 0, 0.72),
              inset 0 1px 0 rgba(255, 230, 165, 0.28),
              inset 0 0 0 1px rgba(229, 179, 56, 0.24),
              0 0 18px 2px var(--c-aura-glow-min, rgba(229, 179, 56, 0.35));
}

/* Apertura fluida del contenuto delle sezioni collassabili */
@keyframes sezione-apri {
  0% { opacity: 0; transform: translateY(-4px); }
  100% { opacity: 1; transform: translateY(0); }
}
details.sezione[open] > *:not(summary) {
  animation: sezione-apri 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.sezione-titolo-testo {
  justify-self: center;
  text-align: center;
  color: var(--c-ink);
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8);
  letter-spacing: 0.6px;
  font-family: var(--font-title);
  text-transform: uppercase;
  font-size: 20px;
  font-weight: 700;
  transition: text-shadow 0.3s ease, color 0.3s ease, transform 0.25s ease;
}
:root[data-tema="chiaro"] .sezione-titolo-testo {
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
}
:root[data-tema="scuro"] .sezione:hover .sezione-titolo-testo,
:root[data-tema="scuro"] .profilo-sezione:hover .sezione-titolo-testo {
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8);
}

/* Scala titoli unificata (v4.141.5): lo stile che aveva solo MAGIA
   (20px Pirata One, colore inchiostro, spaziatura 0.6) ora e' la regola
   della classe .sezione-titolo-testo per TUTTI i titoli di sezione:
   niente piu' eccezione .sezione-magia e niente piu' titolo piccolo
   dorato (il «AZIONI» piccolo segnalato da Samuele il 2026-12-21). */

.angolo-ornamento {
  position: absolute;
  width: 26px;
  height: 26px;
  pointer-events: none;
  /* Forma e colore degli angoli seguono la classe (uno dei pochi accenti di classe). */
  background-color: var(--c-classe, var(--c-gold));
  -webkit-mask-size: contain;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  z-index: 2;
  opacity: 0.88;
  filter: drop-shadow(0 0 3px var(--c-aura-color, rgba(201, 162, 39, 0.45)));
  transition: opacity 0.3s ease, transform 0.3s ease, filter 0.3s ease;
}
.angolo-tl { top: 0; left: 0; }
.angolo-tr { top: 0; right: 0; }
.angolo-bl { bottom: 0; left: 0; }
.angolo-br { bottom: 0; right: 0; }

/* Sfondo vivo: lo sfondo (immagine dell'ambientazione, aure e vignetta) vaga piano su un
   percorso a più tappe (zoom e scivolamento di qualche punto percentuale, 50 s avanti e
   indietro), e sopra scorre una luce morbida, come nuvole che passano davanti al sole.
   Solo trasformazioni e opacità, quindi va sulla GPU e costa quasi nulla. Il livello parte
   ingrandito del 10%: ai bordi resta sempre più margine di quanto si sposti, non scopre mai
   il fondo. Si ferma con "riduci movimento" del sistema. */
@keyframes sfondo-respiro {
  0%   { transform: translate3d(0, 0, 0) scale(1.10); }
  25%  { transform: translate3d(-3%, -1.5%, 0) scale(1.13); }
  50%  { transform: translate3d(-1%, 2.5%, 0) scale(1.11); }
  75%  { transform: translate3d(2.5%, 0.5%, 0) scale(1.14); }
  100% { transform: translate3d(1%, -2%, 0) scale(1.10); }
}
@keyframes sfondo-luce {
  0%   { transform: translate3d(-18%, -8%, 0) scale(1); opacity: 0.35; }
  50%  { transform: translate3d(14%, 6%, 0) scale(1.25); opacity: 0.9; }
  100% { transform: translate3d(-6%, 12%, 0) scale(1.1); opacity: 0.5; }
}
#ambient-bg-layer {
  animation: sfondo-respiro 50s ease-in-out infinite alternate;
  transform-origin: 50% 40%;
  overflow: hidden;
}
#ambient-bg-layer::before {
  content: '';
  position: absolute;
  inset: -15%;
  pointer-events: none;
  background:
    radial-gradient(circle 340px at 18% 28%, var(--c-aura-glow-1, rgba(229, 179, 56, 0.10)), transparent 70%),
    radial-gradient(circle 420px at 82% 72%, var(--c-aura-glow-2, rgba(229, 179, 56, 0.08)), transparent 72%);
  animation: sfondo-luce 42s ease-in-out infinite alternate-reverse;
  will-change: transform, opacity;
}
#ambient-bg-layer::after {
  content: '';
  position: absolute;
  inset: -20%;
  pointer-events: none;
  background:
    radial-gradient(ellipse 38% 30% at 35% 35%, rgba(255, 240, 210, 0.12), transparent 70%),
    radial-gradient(ellipse 30% 26% at 70% 65%, rgba(255, 230, 190, 0.09), transparent 70%);
  animation: sfondo-luce 34s ease-in-out infinite alternate;
  will-change: transform, opacity;
}
@media (prefers-reduced-motion: reduce) {
  #ambient-bg-layer { animation: none; transform: none; }
  #ambient-bg-layer::before,
  #ambient-bg-layer::after { animation: none; display: none; }
}
:root[data-animazioni="statico"] #ambient-bg-layer { animation: none; }
:root[data-animazioni="statico"] #ambient-bg-layer::before,
:root[data-animazioni="statico"] #ambient-bg-layer::after { animation: none; display: none; }

/* Reattività Hover & Focus luminoso (sobrio e morbido) */
.sezione:hover,
.profilo-sezione:hover {
  border-color: var(--c-border-glow-max, var(--c-gold)) !important;
  box-shadow: 0 4px 18px -2px var(--c-aura-glow-pulse-1, rgba(201, 162, 39, 0.12)),
              0 0 6px 1px var(--c-aura-glow-min, rgba(201, 162, 39, 0.08)),
              0 1px 4px rgba(0, 0, 0, 0.35) !important;
}

.sezione:hover .sezione-titolo-testo,
.profilo-sezione:hover .sezione-titolo-testo {
  color: var(--c-ink);
}

/* .angolo-ornamento ora è fratello (successivo) di <details class="sezione">,
   non più figlio: da qui il combinatore ~ invece del discendente diretto. */
.sezione:hover ~ .angolo-ornamento,
.profilo-sezione:hover .angolo-ornamento {
  opacity: 0.95;
  filter: drop-shadow(0 0 3px var(--c-aura-color, rgba(201, 162, 39, 0.45)));
  transform: scale(1.04);
}

/* Modalità Animazione: 1. Respiro Magico (Default) */
:root:not([data-animazioni="statico"]):not([data-animazioni="hover"]):not([data-animazioni="brillante"]) .sezione,
:root:not([data-animazioni="statico"]):not([data-animazioni="hover"]):not([data-animazioni="brillante"]) .profilo-sezione,
[data-animazioni="respiro"] .sezione,
[data-animazioni="respiro"] .profilo-sezione,
:root:not([data-animazioni="statico"]):not([data-animazioni="hover"]):not([data-animazioni="brillante"]) .barra-superiore-fissa.barra-con-tiro,
:root:not([data-animazioni="statico"]):not([data-animazioni="hover"]):not([data-animazioni="brillante"]) .barra-superiore-fissa:has(.barra-tiro),
[data-animazioni="respiro"] .barra-superiore-fissa.barra-con-tiro,
[data-animazioni="respiro"] .barra-superiore-fissa:has(.barra-tiro) {
  animation: aura-respiro-magico 6.5s ease-in-out infinite alternate;
}

:root:not([data-animazioni="statico"]):not([data-animazioni="hover"]):not([data-animazioni="brillante"]) .angolo-ornamento,
[data-animazioni="respiro"] .angolo-ornamento {
  animation: angoli-respiro-magico 6.5s ease-in-out infinite alternate;
}

/* Modalità Animazione: 2. Luminescenza Intensa */
[data-animazioni="brillante"] .sezione,
[data-animazioni="brillante"] .profilo-sezione,
[data-animazioni="brillante"] .barra-superiore-fissa.barra-con-tiro,
[data-animazioni="brillante"] .barra-superiore-fissa:has(.barra-tiro) {
  animation: aura-brillante 4s ease-in-out infinite alternate !important;
}

[data-animazioni="brillante"] .angolo-ornamento {
  animation: angoli-brillante 4s ease-in-out infinite alternate !important;
}

/* Modalità Animazione: 3. Statica / Solo al tocco */
[data-animazioni="statico"] .sezione,
[data-animazioni="statico"] .profilo-sezione,
[data-animazioni="statico"] .angolo-ornamento,
[data-animazioni="hover"] .sezione,
[data-animazioni="hover"] .profilo-sezione,
[data-animazioni="hover"] .angolo-ornamento,
[data-animazioni="statico"] .barra-superiore-fissa.barra-con-tiro,
[data-animazioni="statico"] .barra-superiore-fissa:has(.barra-tiro),
[data-animazioni="hover"] .barra-superiore-fissa.barra-con-tiro,
[data-animazioni="hover"] .barra-superiore-fissa:has(.barra-tiro) {
  animation: none !important;
}

/* Keyframes di Respiro & Pulsazione Luminosa Morbida */
@keyframes aura-respiro-magico {
  0% {
    box-shadow: 0 4px 16px -3px var(--c-aura-glow-1, rgba(60,50,30,0.06)),
                inset 0 1px 0 rgba(255, 226, 150, 0.12),
                0 1px 3px rgba(0, 0, 0, 0.25);
    border-color: var(--c-border-glow-min, var(--c-border));
  }
  100% {
    box-shadow: 0 6px 24px -2px var(--c-aura-glow-pulse-1, rgba(201, 162, 39, 0.18)),
                0 0 10px 1px var(--c-aura-glow-min, rgba(201, 162, 39, 0.10)),
                inset 0 1px 0 rgba(255, 230, 165, 0.22),
                0 1px 3px rgba(0, 0, 0, 0.30);
    border-color: var(--c-border-glow-max, var(--c-gold));
  }
}

@keyframes angoli-respiro-magico {
  0% {
    filter: drop-shadow(0 0 1.5px var(--c-aura-color, rgba(201, 162, 39, 0.28)));
    opacity: 0.72;
    transform: scale(1);
  }
  100% {
    filter: drop-shadow(0 0 5px var(--c-aura-color, rgba(201, 162, 39, 0.65)));
    opacity: 0.96;
    transform: scale(1.04);
  }
}

@keyframes aura-brillante {
  0% {
    box-shadow: 0 4px 16px -3px var(--c-aura-glow-pulse-1, rgba(201, 162, 39, 0.14)),
                inset 0 1px 0 rgba(255, 226, 150, 0.16),
                0 1px 3px rgba(0, 0, 0, 0.25);
    border-color: var(--c-border-glow-min, var(--c-border));
  }
  100% {
    box-shadow: 0 6px 28px -2px var(--c-aura-glow-max, rgba(201, 162, 39, 0.26)),
                0 0 14px 2px var(--c-aura-glow-pulse-1, rgba(201, 162, 39, 0.16)),
                inset 0 1px 0 rgba(255, 235, 175, 0.28),
                0 1px 3px rgba(0, 0, 0, 0.32);
    border-color: var(--c-border-glow-max, var(--c-gold));
  }
}

@keyframes angoli-brillante {
  0% {
    filter: drop-shadow(0 0 2.5px var(--c-aura-color, rgba(201, 162, 39, 0.38)));
    opacity: 0.80;
    transform: scale(1);
  }
  100% {
    filter: drop-shadow(0 0 6.5px var(--c-aura-color, rgba(201, 162, 39, 0.75)));
    opacity: 1;
    transform: scale(1.06);
  }
}

/* Animazione Ispirazione Attiva */
@keyframes ispirazione-magica {
  0% {
    box-shadow: 0 0 8px rgba(240, 196, 63, 0.55), 0 0 2px #f0c43f;
    border-color: #f0c43f;
  }
  100% {
    box-shadow: 0 0 18px rgba(240, 196, 63, 0.95), 0 0 28px rgba(255, 215, 0, 0.5), inset 0 0 8px rgba(240, 196, 63, 0.4);
    border-color: #fff3b0;
    transform: scale(1.03);
  }
}
.ispirazione-attiva-glow {
  animation: ispirazione-magica 2.2s ease-in-out infinite alternate !important;
}

/* Effetti visivi RPG Combat: Numeri Danno Fluttuanti & Critico Screen-Shake */
@keyframes fluttua-numero-combat {
  0% {
    opacity: 0;
    transform: translate(-50%, 0) scale(0.7);
  }
  15% {
    opacity: 1;
    transform: translate(-50%, -10px) scale(1.15);
  }
  75% {
    opacity: 1;
    transform: translate(-50%, -28px) scale(1);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -42px) scale(0.85);
  }
}
.floating-combat-number {
  position: absolute;
  left: 50%;
  top: -12px;
  transform: translate(-50%, 0);
  pointer-events: none;
  font-family: var(--font-title);
  font-weight: 900;
  font-size: 22px;
  letter-spacing: 0.5px;
  z-index: 100;
  animation: fluttua-numero-combat 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  user-select: none;
  filter: drop-shadow(0 2px 6px rgba(0,0,0,0.9));
}
.floating-combat-danno {
  color: var(--c-red);
  text-shadow: 0 0 10px rgba(var(--c-danno-rgb), 0.7);
}
.floating-combat-cura {
  color: var(--c-green);
  text-shadow: 0 0 10px rgba(var(--c-cura-rgb), 0.7);
}

@keyframes critico-shake-flash {
  0% { transform: scale(1); filter: brightness(1); }
  20% { transform: scale(1.03) rotate(-1deg); filter: brightness(1.4) drop-shadow(0 0 18px rgba(214,169,15,0.9)); }
  40% { transform: scale(0.98) rotate(1deg); filter: brightness(1.2) drop-shadow(0 0 14px rgba(214,169,15,0.8)); }
  60% { transform: scale(1.02) rotate(-0.5deg); }
  80% { transform: scale(0.99) rotate(0.5deg); }
  100% { transform: scale(1); filter: brightness(1); }
}
.critico-animato {
  animation: critico-shake-flash 0.65s ease-out forwards;
}

/* Micro-Animazioni Tattiche RPG (Badge, Bottoni, Riquadri e Interazioni) */
.badge-tiro {
  position: relative;
  overflow: hidden;
  transition: transform 0.12s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s ease, border-color 0.15s ease, background 0.15s ease !important;
}
.badge-tiro:hover {
  transform: translateY(-1.5px) scale(1.03);
  box-shadow: 0 0 10px currentColor, 0 2px 6px rgba(0,0,0,0.4);
}
.badge-tiro:active {
  transform: scale(0.96);
}

/* Scintilla sweep luminosa sui badge di tiro all'hover */
.badge-tiro::after {
  content: '';
  position: absolute;
  top: 0; left: -100%; width: 60%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
  transform: skewX(-20deg);
  pointer-events: none;
}
.badge-tiro:hover::after {
  animation: badge-sweep 0.6s ease-out forwards;
}
@keyframes badge-sweep {
  0% { left: -100%; }
  100% { left: 200%; }
}

/* Animazione riga combattimento e incantesimi al passaggio mouse */
tbody tr, .riga-azione {
  transition: transform 0.12s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}
tbody tr:hover, .riga-azione:hover {
  transform: translateX(2px);
  box-shadow: inset 2px 0 0 var(--c-gold, #d4a017);
}

/* Chip e Tag (Resistenze, Visione, Condizioni, Proprietà) micro-hover animato */
.chip-condizione, .chip-tempo, .chip-gittata, .chip-area, .chip-concentrazione, .chip-rituale, .btn-aggiungi-chip {
  transition: transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;
}
.chip-condizione:hover, .chip-tempo:hover, .chip-gittata:hover, .chip-area:hover, .chip-concentrazione:hover, .chip-rituale:hover {
  transform: translateY(-1px) scale(1.04);
  box-shadow: 0 2px 8px rgba(0,0,0,0.4);
}
.btn-aggiungi-chip:hover {
  transform: translateY(-1px) scale(1.08);
  box-shadow: 0 2px 8px rgba(0,0,0,0.4), 0 0 6px var(--c-gold, rgba(229,179,56,0.4));
  border-color: var(--c-gold, #e5b338) !important;
  color: var(--c-gold-dark, #f3c759) !important;
}

/* Battito / Pulsazione su Turno Corrente e Attività in Combattimento */
@keyframes pulse-combat-glow {
  0%, 100% { box-shadow: 0 0 4px rgba(0, 230, 118, 0.4); }
  50% { box-shadow: 0 0 14px 2px rgba(0, 230, 118, 0.85); }
}
.in-combattimento-glow {
  animation: pulse-combat-glow 2s ease-in-out infinite;
}

/* Pulsanti Danno e Cura con personalità Fantasy GDR (gemma cesellata) */
.btn-danno-pillola {
  background: rgba(var(--c-danno-rgb), 0.08) !important;
  border-color: rgba(var(--c-danno-rgb), 0.5) !important;
  color: var(--c-red) !important;
  box-shadow: inset 0 0 4px rgba(var(--c-danno-rgb), 0.15) !important;
  transition: all 0.15s ease !important;
}
[data-tema="chiaro"] .btn-danno-pillola {
  border-color: rgba(var(--c-danno-rgb), 0.45) !important;
}
.btn-danno-pillola:hover {
  background: rgba(var(--c-danno-rgb), 0.22) !important;
  border-color: var(--c-red) !important;
  color: #fff !important;
  box-shadow: 0 0 8px rgba(var(--c-danno-rgb), 0.55), inset 0 0 6px rgba(var(--c-danno-rgb), 0.3) !important;
  transform: translateY(-1px) scale(1.05);
}
[data-tema="chiaro"] .btn-danno-pillola:hover {
  color: var(--c-red) !important;
}
.btn-danno-pillola:active {
  transform: scale(0.95);
}

.btn-cura-pillola {
  background: rgba(var(--c-cura-rgb), 0.08) !important;
  border-color: rgba(var(--c-cura-rgb), 0.5) !important;
  color: var(--c-green) !important;
  box-shadow: inset 0 0 4px rgba(var(--c-cura-rgb), 0.15) !important;
  transition: all 0.15s ease !important;
}
[data-tema="chiaro"] .btn-cura-pillola {
  border-color: rgba(var(--c-cura-rgb), 0.45) !important;
}
.btn-cura-pillola:hover {
  background: rgba(var(--c-cura-rgb), 0.22) !important;
  border-color: var(--c-green) !important;
  color: #fff !important;
  box-shadow: 0 0 8px rgba(var(--c-cura-rgb), 0.55), inset 0 0 6px rgba(var(--c-cura-rgb), 0.3) !important;
  transform: translateY(-1px) scale(1.05);
}
[data-tema="chiaro"] .btn-cura-pillola:hover {
  color: var(--c-green) !important;
}
.btn-cura-pillola:active {
  transform: scale(0.95);
}

.btn-danno-azione {
  background: linear-gradient(135deg, rgba(var(--c-danno-rgb), 0.16) 0%, rgba(var(--c-danno-rgb), 0.3) 100%) !important;
  border-color: var(--c-red) !important;
  color: var(--c-red) !important;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4), inset 0 0 6px rgba(var(--c-danno-rgb), 0.2) !important;
  font-family: var(--font-title) !important;
  letter-spacing: 0.5px !important;
  text-transform: uppercase !important;
}
.btn-danno-azione:hover {
  background: linear-gradient(135deg, rgba(var(--c-danno-rgb), 0.35) 0%, rgba(var(--c-danno-rgb), 0.55) 100%) !important;
  box-shadow: 0 0 10px rgba(var(--c-danno-rgb), 0.6), inset 0 0 8px rgba(var(--c-danno-rgb), 0.35) !important;
  color: #fff !important;
  transform: translateY(-1px);
}

.btn-cura-azione {
  background: linear-gradient(135deg, rgba(var(--c-cura-rgb), 0.16) 0%, rgba(var(--c-cura-rgb), 0.3) 100%) !important;
  border-color: var(--c-green) !important;
  color: var(--c-green) !important;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4), inset 0 0 6px rgba(var(--c-cura-rgb), 0.2) !important;
  font-family: var(--font-title) !important;
  letter-spacing: 0.5px !important;
  text-transform: uppercase !important;
}
.btn-cura-azione:hover {
  background: linear-gradient(135deg, rgba(var(--c-cura-rgb), 0.35) 0%, rgba(var(--c-cura-rgb), 0.55) 100%) !important;
  box-shadow: 0 0 10px rgba(var(--c-cura-rgb), 0.6), inset 0 0 8px rgba(var(--c-cura-rgb), 0.35) !important;
  color: #fff !important;
  transform: translateY(-1px);
}

[data-tema="chiaro"] .btn-danno-azione {
  background: linear-gradient(135deg, rgba(var(--c-danno-rgb), 0.14) 0%, rgba(var(--c-danno-rgb), 0.26) 100%) !important;
  border-color: rgba(var(--c-danno-rgb), 0.65) !important;
  color: var(--c-red) !important;
  box-shadow: 0 1px 3px rgba(var(--c-danno-rgb), 0.18), inset 0 0 6px rgba(var(--c-danno-rgb), 0.12) !important;
}
[data-tema="chiaro"] .btn-danno-azione:hover {
  background: linear-gradient(135deg, rgba(var(--c-danno-rgb), 0.30) 0%, rgba(var(--c-danno-rgb), 0.45) 100%) !important;
  color: var(--c-red) !important;
}
[data-tema="chiaro"] .btn-cura-azione {
  background: linear-gradient(135deg, rgba(var(--c-cura-rgb), 0.14) 0%, rgba(var(--c-cura-rgb), 0.26) 100%) !important;
  border-color: rgba(var(--c-cura-rgb), 0.65) !important;
  color: var(--c-green) !important;
  box-shadow: 0 1px 3px rgba(var(--c-cura-rgb), 0.18), inset 0 0 6px rgba(var(--c-cura-rgb), 0.12) !important;
}
[data-tema="chiaro"] .btn-cura-azione:hover {
  background: linear-gradient(135deg, rgba(var(--c-cura-rgb), 0.30) 0%, rgba(var(--c-cura-rgb), 0.45) 100%) !important;
  color: var(--c-green) !important;
}

/* Riflesso energetico scorrevole nella Barra della Vita */
@keyframes pf-energia-scorre {
  0%   { transform: translateX(-120%) skewX(-22deg); opacity: 0; }
  12%  { opacity: 0.55; }
  38%  { opacity: 0.55; }
  50%  { transform: translateX(260%) skewX(-22deg); opacity: 0; }
  100% { transform: translateX(260%) skewX(-22deg); opacity: 0; }
}
.profilo-barra-vita::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 36%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.24), transparent);
  pointer-events: none;
  z-index: 2;
  animation: pf-energia-scorre 5.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .sezione, .profilo-sezione, .angolo-ornamento, .ispirazione-attiva-glow, .floating-combat-number, .critico-animato, .in-combattimento-glow, .badge-tiro:hover::after, .btn-danno-pillola:hover, .btn-cura-pillola:hover, .profilo-barra-vita::after, .ritratto-box, .ritratto-box::before, .blocco-car::before, details.sezione[open] > *:not(summary) {
    animation: none !important;
  }
}
:root[data-animazioni="statico"] .profilo-barra-vita::after,
:root[data-animazioni="statico"] .ritratto-box,
:root[data-animazioni="statico"] .ritratto-box::before,
:root[data-animazioni="statico"] .blocco-car::before {
  animation: none !important;
}

/* Default / Generico D&D Gold Corners */
.angolo-tl { -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M3 3h14M3 3v14M3 3l8 8M7 3v6M3 7h6'/><circle cx='5' cy='5' r='1.8' fill='%23dcb84f'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M3 3h14M3 3v14M3 3l8 8M7 3v6M3 7h6'/><circle cx='5' cy='5' r='1.8' fill='%23dcb84f'/></svg>"); }
.angolo-tr { -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M25 3H11M25 3v14M25 3l-8 8M21 3v6M25 7h-6'/><circle cx='23' cy='5' r='1.8' fill='%23dcb84f'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M25 3H11M25 3v14M25 3l-8 8M21 3v6M25 7h-6'/><circle cx='23' cy='5' r='1.8' fill='%23dcb84f'/></svg>"); }
.angolo-bl { -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M3 25h14M3 25V11M3 25l8-8M7 25v-6M3 21h6'/><circle cx='5' cy='23' r='1.8' fill='%23dcb84f'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M3 25h14M3 25V11M3 25l8-8M7 25v-6M3 21h6'/><circle cx='5' cy='23' r='1.8' fill='%23dcb84f'/></svg>"); }
.angolo-br { -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M25 25H11M25 25V11M25 25l-8-8M21 25v-6M25 21h-6'/><circle cx='23' cy='23' r='1.8' fill='%23dcb84f'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23c9a227' stroke-width='1.8'><path d='M25 25H11M25 25V11M25 25l-8-8M21 25v-6M25 21h-6'/><circle cx='23' cy='23' r='1.8' fill='%23dcb84f'/></svg>"); }

/* 1. Druido: Rami intrecciati, foglie, nodi silvestri 🌿 */
[data-classe="druido"] {
  --c-aura-color: #40916c;
  --c-aura-glow-1: rgba(46, 125, 50, 0.20);
  --c-aura-glow-2: rgba(27, 67, 50, 0.14);
  --c-aura-glow-pulse-1: rgba(46, 125, 50, 0.34);
  --c-aura-glow-pulse-2: rgba(27, 67, 50, 0.22);
  --c-aura-glow-min: rgba(64, 145, 108, 0.15);
  --c-aura-glow-max: rgba(64, 145, 108, 0.35);
  --c-border-glow-min: rgba(64, 145, 108, 0.45);
  --c-border-glow-max: rgba(82, 183, 136, 0.85);
}
[data-classe="druido"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 24C3 12 12 3 24 3M3 3c6 0 10 4 10 10M3 3c0 6 4 10 10 10'/><circle cx='18' cy='7' r='2' fill='%2352b788'/><circle cx='7' cy='18' r='2' fill='%2352b788'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 24C3 12 12 3 24 3M3 3c6 0 10 4 10 10M3 3c0 6 4 10 10 10'/><circle cx='18' cy='7' r='2' fill='%2352b788'/><circle cx='7' cy='18' r='2' fill='%2352b788'/></svg>");
}
[data-classe="druido"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M25 24C25 12 16 3 4 3M25 3c-6 0-10 4-10 10M25 3c0 6-4 10-10 10'/><circle cx='10' cy='7' r='2' fill='%2352b788'/><circle cx='21' cy='18' r='2' fill='%2352b788'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M25 24C25 12 16 3 4 3M25 3c-6 0-10 4-10 10M25 3c0 6-4 10-10 10'/><circle cx='10' cy='7' r='2' fill='%2352b788'/><circle cx='21' cy='18' r='2' fill='%2352b788'/></svg>");
}
[data-classe="druido"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 4C3 16 12 25 24 25M3 25c6 0 10-4 10-10M3 25c0-6 4-10 10-10'/><circle cx='18' cy='21' r='2' fill='%2352b788'/><circle cx='7' cy='10' r='2' fill='%2352b788'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 4C3 16 12 25 24 25M3 25c6 0 10-4 10-10M3 25c0-6 4-10 10-10'/><circle cx='18' cy='21' r='2' fill='%2352b788'/><circle cx='7' cy='10' r='2' fill='%2352b788'/></svg>");
}
[data-classe="druido"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M25 4C25 16 16 25 4 25M25 25c-6 0-10-4-10-10M25 25c0-6-4-10-10-10'/><circle cx='10' cy='21' r='2' fill='%2352b788'/><circle cx='21' cy='10' r='2' fill='%2352b788'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2340916c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M25 4C25 16 16 25 4 25M25 25c-6 0-10-4-10-10M25 25c0-6-4-10-10-10'/><circle cx='10' cy='21' r='2' fill='%2352b788'/><circle cx='21' cy='10' r='2' fill='%2352b788'/></svg>");
}

/* 2. Mago: Rune arcanee, cerchi cosmici, stelle ✦ 🔮 */
[data-classe="mago"] {
  --c-aura-color: #9d4edd;
  --c-aura-glow-1: rgba(157, 78, 221, 0.22);
  --c-aura-glow-2: rgba(94, 96, 206, 0.15);
  --c-aura-glow-pulse-1: rgba(157, 78, 221, 0.38);
  --c-aura-glow-pulse-2: rgba(94, 96, 206, 0.25);
  --c-aura-glow-min: rgba(157, 78, 221, 0.16);
  --c-aura-glow-max: rgba(157, 78, 221, 0.40);
  --c-border-glow-min: rgba(157, 78, 221, 0.45);
  --c-border-glow-max: rgba(199, 125, 255, 0.85);
}
[data-classe="mago"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M3 3h12M3 3v12M3 3l12 12M8 8l5-5M8 8l-5 5'/><circle cx='5' cy='5' r='2' fill='%239d4edd'/><circle cx='18' cy='3' r='1.2' fill='%234cc9f0'/><circle cx='3' cy='18' r='1.2' fill='%234cc9f0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M3 3h12M3 3v12M3 3l12 12M8 8l5-5M8 8l-5 5'/><circle cx='5' cy='5' r='2' fill='%239d4edd'/><circle cx='18' cy='3' r='1.2' fill='%234cc9f0'/><circle cx='3' cy='18' r='1.2' fill='%234cc9f0'/></svg>");
}
[data-classe="mago"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M25 3H13M25 3v12M25 3L13 15M20 8l-5-5M20 8l5 5'/><circle cx='23' cy='5' r='2' fill='%239d4edd'/><circle cx='10' cy='3' r='1.2' fill='%234cc9f0'/><circle cx='25' cy='18' r='1.2' fill='%234cc9f0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M25 3H13M25 3v12M25 3L13 15M20 8l-5-5M20 8l5 5'/><circle cx='23' cy='5' r='2' fill='%239d4edd'/><circle cx='10' cy='3' r='1.2' fill='%234cc9f0'/><circle cx='25' cy='18' r='1.2' fill='%234cc9f0'/></svg>");
}
[data-classe="mago"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M3 25h12M3 25V13M3 25l12-12M8 20l5 5M8 20l-5-5'/><circle cx='5' cy='23' r='2' fill='%239d4edd'/><circle cx='18' cy='25' r='1.2' fill='%234cc9f0'/><circle cx='3' cy='10' r='1.2' fill='%234cc9f0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M3 25h12M3 25V13M3 25l12-12M8 20l5 5M8 20l-5-5'/><circle cx='5' cy='23' r='2' fill='%239d4edd'/><circle cx='18' cy='25' r='1.2' fill='%234cc9f0'/><circle cx='3' cy='10' r='1.2' fill='%234cc9f0'/></svg>");
}
[data-classe="mago"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M25 25H13M25 25V13M25 25L13 13M20 20l-5 5M20 20l5-5'/><circle cx='23' cy='23' r='2' fill='%239d4edd'/><circle cx='10' cy='25' r='1.2' fill='%234cc9f0'/><circle cx='25' cy='10' r='1.2' fill='%234cc9f0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%239d4edd' stroke-width='1.8'><path d='M25 25H13M25 25V13M25 25L13 13M20 20l-5 5M20 20l5-5'/><circle cx='23' cy='23' r='2' fill='%239d4edd'/><circle cx='10' cy='25' r='1.2' fill='%234cc9f0'/><circle cx='25' cy='10' r='1.2' fill='%234cc9f0'/></svg>");
}

/* 3. Guerriero: Lame d'acciaio, borchie da scudo, ferro ⚔️ */
[data-classe="guerriero"] {
  --c-aura-color: #d98a5a;
  --c-aura-glow-1: rgba(140, 58, 43, 0.18);
  --c-aura-glow-2: rgba(90, 40, 30, 0.12);
  --c-aura-glow-pulse-1: rgba(140, 58, 43, 0.32);
  --c-aura-glow-pulse-2: rgba(90, 40, 30, 0.20);
  --c-aura-glow-min: rgba(140, 58, 43, 0.14);
  --c-aura-glow-max: rgba(140, 58, 43, 0.32);
  --c-border-glow-min: rgba(140, 58, 43, 0.45);
  --c-border-glow-max: rgba(217, 138, 90, 0.85);
}
[data-classe="guerriero"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M3 3h16M3 3v16M3 3l14 14M8 3v5M3 8h5'/><rect x='4' y='4' width='4' height='4' fill='%23adb5bd'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M3 3h16M3 3v16M3 3l14 14M8 3v5M3 8h5'/><rect x='4' y='4' width='4' height='4' fill='%23adb5bd'/></svg>");
}
[data-classe="guerriero"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M25 3H9M25 3v16M25 3L11 17M20 3v5M25 8h-5'/><rect x='20' y='4' width='4' height='4' fill='%23adb5bd'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M25 3H9M25 3v16M25 3L11 17M20 3v5M25 8h-5'/><rect x='20' y='4' width='4' height='4' fill='%23adb5bd'/></svg>");
}
[data-classe="guerriero"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M3 25h16M3 25V9M3 25l14-14M8 25v-5M3 20h5'/><rect x='4' y='20' width='4' height='4' fill='%23adb5bd'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M3 25h16M3 25V9M3 25l14-14M8 25v-5M3 20h5'/><rect x='4' y='20' width='4' height='4' fill='%23adb5bd'/></svg>");
}
[data-classe="guerriero"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M25 25H9M25 25V9M25 25L11 11M20 25v-5M25 20h-5'/><rect x='20' y='20' width='4' height='4' fill='%23adb5bd'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%236c757d' stroke-width='2' stroke-linecap='square'><path d='M25 25H9M25 25V9M25 25L11 11M20 25v-5M25 20h-5'/><rect x='20' y='20' width='4' height='4' fill='%23adb5bd'/></svg>");
}

/* 4. Ladro: Pugnali nascosti, ombre, angoli acuti 🗡️ */
[data-classe="ladro"] {
  --c-aura-color: #6c757d;
  --c-aura-glow-1: rgba(35, 25, 55, 0.28);
  --c-aura-glow-2: rgba(15, 12, 25, 0.22);
  --c-aura-glow-pulse-1: rgba(45, 35, 70, 0.42);
  --c-aura-glow-pulse-2: rgba(25, 20, 40, 0.32);
  --c-aura-glow-min: rgba(73, 80, 87, 0.15);
  --c-aura-glow-max: rgba(73, 80, 87, 0.35);
  --c-border-glow-min: rgba(73, 80, 87, 0.45);
  --c-border-glow-max: rgba(160, 160, 160, 0.80);
}
[data-classe="ladro"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M3 18L3 3l15 0M3 3l16 16M6 6l4-2 2 4-4 2z' fill='rgba(73,80,87,0.3)'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M3 18L3 3l15 0M3 3l16 16M6 6l4-2 2 4-4 2z' fill='rgba(73,80,87,0.3)'/></svg>");
}
[data-classe="ladro"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M25 18L25 3l-15 0M25 3L9 19M22 6l-4-2-2 4 4 2z' fill='rgba(73,80,87,0.3)'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M25 18L25 3l-15 0M25 3L9 19M22 6l-4-2-2 4 4 2z' fill='rgba(73,80,87,0.3)'/></svg>");
}
[data-classe="ladro"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M3 10L3 25l15 0M3 25l16-16M6 22l4 2 2-4-4-2z' fill='rgba(73,80,87,0.3)'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M3 10L3 25l15 0M3 25l16-16M6 22l4 2 2-4-4-2z' fill='rgba(73,80,87,0.3)'/></svg>");
}
[data-classe="ladro"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M25 10L25 25l-15 0M25 25L9 9M22 22l-4 2-2-4 4-2z' fill='rgba(73,80,87,0.3)'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23495057' stroke-width='1.8' stroke-linecap='round'><path d='M25 10L25 25l-15 0M25 25L9 9M22 22l-4 2-2-4 4-2z' fill='rgba(73,80,87,0.3)'/></svg>");
}

/* 5. Chierico: Raggi solari, croci sacre, aureola ☀️ 📿 */
[data-classe="chierico"] {
  --c-aura-color: #e09f3e;
  --c-aura-glow-1: rgba(224, 159, 62, 0.20);
  --c-aura-glow-2: rgba(168, 115, 0, 0.13);
  --c-aura-glow-pulse-1: rgba(224, 159, 62, 0.36);
  --c-aura-glow-pulse-2: rgba(168, 115, 0, 0.22);
  --c-aura-glow-min: rgba(224, 159, 62, 0.16);
  --c-aura-glow-max: rgba(224, 159, 62, 0.38);
  --c-border-glow-min: rgba(224, 159, 62, 0.50);
  --c-border-glow-max: rgba(255, 208, 74, 0.90);
}
[data-classe="chierico"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M3 3h14M3 3v14M3 3l12 12M7 7a6 6 0 0 1 6-4M7 7a6 6 0 0 0-4 6'/><circle cx='8' cy='8' r='2' fill='%23fff3b0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M3 3h14M3 3v14M3 3l12 12M7 7a6 6 0 0 1 6-4M7 7a6 6 0 0 0-4 6'/><circle cx='8' cy='8' r='2' fill='%23fff3b0'/></svg>");
}
[data-classe="chierico"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M25 3H11M25 3v14M25 3L13 15M21 7a6 6 0 0 0-6-4M21 7a6 6 0 0 1 4 6'/><circle cx='20' cy='8' r='2' fill='%23fff3b0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M25 3H11M25 3v14M25 3L13 15M21 7a6 6 0 0 0-6-4M21 7a6 6 0 0 1 4 6'/><circle cx='20' cy='8' r='2' fill='%23fff3b0'/></svg>");
}
[data-classe="chierico"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M3 25h14M3 25V11M3 25l12-12M7 21a6 6 0 0 0 6 4M7 21a6 6 0 0 1-4-6'/><circle cx='8' cy='20' r='2' fill='%23fff3b0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M3 25h14M3 25V11M3 25l12-12M7 21a6 6 0 0 0 6 4M7 21a6 6 0 0 1-4-6'/><circle cx='8' cy='20' r='2' fill='%23fff3b0'/></svg>");
}
[data-classe="chierico"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M25 25H11M25 25V11M25 25L13 13M21 21a6 6 0 0 1-6 4M21 21a6 6 0 0 0 4-6'/><circle cx='20' cy='20' r='2' fill='%23fff3b0'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23e09f3e' stroke-width='2' stroke-linecap='round'><path d='M25 25H11M25 25V11M25 25L13 13M21 21a6 6 0 0 1-6 4M21 21a6 6 0 0 0 4-6'/><circle cx='20' cy='20' r='2' fill='%23fff3b0'/></svg>");
}

/* 6. Paladino: Scudo sacro, purezza, bordi solenni 🛡️ */
[data-classe="paladino"] {
  --c-aura-color: #b8860b;
  --c-aura-glow-1: rgba(184, 134, 11, 0.20);
  --c-aura-glow-2: rgba(140, 100, 8, 0.14);
  --c-aura-glow-pulse-1: rgba(184, 134, 11, 0.36);
  --c-aura-glow-pulse-2: rgba(140, 100, 8, 0.24);
  --c-aura-glow-min: rgba(184, 134, 11, 0.16);
  --c-aura-glow-max: rgba(184, 134, 11, 0.38);
  --c-border-glow-min: rgba(184, 134, 11, 0.50);
  --c-border-glow-max: rgba(255, 215, 0, 0.90);
}
[data-classe="paladino"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M3 3h14M3 3v14M3 3l14 14M3 11l8-8M3 17l14-14'/><polygon points='4,4 10,4 4,10' fill='%23ffd700'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M3 3h14M3 3v14M3 3l14 14M3 11l8-8M3 17l14-14'/><polygon points='4,4 10,4 4,10' fill='%23ffd700'/></svg>");
}
[data-classe="paladino"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M25 3H11M25 3v14M25 3L11 17M25 11l-8-8M25 17L11 3'/><polygon points='24,4 18,4 24,10' fill='%23ffd700'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M25 3H11M25 3v14M25 3L11 17M25 11l-8-8M25 17L11 3'/><polygon points='24,4 18,4 24,10' fill='%23ffd700'/></svg>");
}
[data-classe="paladino"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M3 25h14M3 25V11M3 25L17 11M3 17l8 8M3 11l14 14'/><polygon points='4,24 10,24 4,18' fill='%23ffd700'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M3 25h14M3 25V11M3 25L17 11M3 17l8 8M3 11l14 14'/><polygon points='4,24 10,24 4,18' fill='%23ffd700'/></svg>");
}
[data-classe="paladino"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M25 25H11M25 25V11M25 25L11 11M25 17l-8 8M25 11L11 25'/><polygon points='24,24 18,24 24,18' fill='%23ffd700'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b8860b' stroke-width='2'><path d='M25 25H11M25 25V11M25 25L11 11M25 17l-8 8M25 11L11 25'/><polygon points='24,24 18,24 24,18' fill='%23ffd700'/></svg>");
}

/* 7. Bardo: Volute liriche, curve melodiche, note 🎵 🪕 */
[data-classe="bardo"] {
  --c-aura-color: #b5179e;
  --c-aura-glow-1: rgba(181, 23, 158, 0.20);
  --c-aura-glow-2: rgba(114, 9, 183, 0.14);
  --c-aura-glow-pulse-1: rgba(181, 23, 158, 0.36);
  --c-aura-glow-pulse-2: rgba(114, 9, 183, 0.24);
  --c-aura-glow-min: rgba(181, 23, 158, 0.16);
  --c-aura-glow-max: rgba(181, 23, 158, 0.38);
  --c-border-glow-min: rgba(181, 23, 158, 0.45);
  --c-border-glow-max: rgba(247, 37, 133, 0.85);
}
[data-classe="bardo"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M3 21C3 9 9 3 21 3M3 13c0-6 4-10 10-10M3 3l14 14'/><circle cx='8' cy='8' r='2' fill='%23f72585'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M3 21C3 9 9 3 21 3M3 13c0-6 4-10 10-10M3 3l14 14'/><circle cx='8' cy='8' r='2' fill='%23f72585'/></svg>");
}
[data-classe="bardo"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M25 21C25 9 19 3 7 3M25 13c0-6-4-10-10-10M25 3L11 17'/><circle cx='20' cy='8' r='2' fill='%23f72585'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M25 21C25 9 19 3 7 3M25 13c0-6-4-10-10-10M25 3L11 17'/><circle cx='20' cy='8' r='2' fill='%23f72585'/></svg>");
}
[data-classe="bardo"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M3 7C3 19 9 25 21 25M3 15c0 6 4 10 10 10M3 25L17 11'/><circle cx='8' cy='20' r='2' fill='%23f72585'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M3 7C3 19 9 25 21 25M3 15c0 6 4 10 10 10M3 25L17 11'/><circle cx='8' cy='20' r='2' fill='%23f72585'/></svg>");
}
[data-classe="bardo"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M25 7C25 19 19 25 7 25M25 15c0 6-4 10-10 10M25 25L11 11'/><circle cx='20' cy='20' r='2' fill='%23f72585'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5179e' stroke-width='2' stroke-linecap='round'><path d='M25 7C25 19 19 25 7 25M25 15c0 6-4 10-10 10M25 25L11 11'/><circle cx='20' cy='20' r='2' fill='%23f72585'/></svg>");
}

/* 8. Barbaro: Graffi selvaggi, zanne, asce primordiali 🪓 */
[data-classe="barbaro"] {
  --c-aura-color: #d00000;
  --c-aura-glow-1: rgba(208, 0, 0, 0.22);
  --c-aura-glow-2: rgba(157, 2, 8, 0.15);
  --c-aura-glow-pulse-1: rgba(208, 0, 0, 0.38);
  --c-aura-glow-pulse-2: rgba(157, 2, 8, 0.25);
  --c-aura-glow-min: rgba(208, 0, 0, 0.16);
  --c-aura-glow-max: rgba(208, 0, 0, 0.40);
  --c-border-glow-min: rgba(208, 0, 0, 0.45);
  --c-border-glow-max: rgba(255, 107, 94, 0.85);
}
[data-classe="barbaro"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M3 3l14 6M3 3l6 14M3 3l18 18M7 3l4 12M3 7l12 4'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M3 3l14 6M3 3l6 14M3 3l18 18M7 3l4 12M3 7l12 4'/></svg>");
}
[data-classe="barbaro"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M25 3l-14 6M25 3l-6 14M25 3L7 21M21 3l-4 12M25 7l-12 4'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M25 3l-14 6M25 3l-6 14M25 3L7 21M21 3l-4 12M25 7l-12 4'/></svg>");
}
[data-classe="barbaro"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M3 25l14-6M3 25l6-14M3 25L21 7M7 25l4-12M3 21l12-4'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M3 25l14-6M3 25l6-14M3 25L21 7M7 25l4-12M3 21l12-4'/></svg>");
}
[data-classe="barbaro"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M25 25l-14-6M25 25l-6-14M25 25L7 7M21 25l-4-12M25 21l-12-4'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23d00000' stroke-width='2.2' stroke-linecap='round'><path d='M25 25l-14-6M25 25l-6-14M25 25L7 7M21 25l-4-12M25 21l-12-4'/></svg>");
}

/* 9. Ranger: Nodi da cacciatore e frecce intagliate 🏹 */
[data-classe="ranger"] {
  --c-aura-color: #2b9348;
  --c-aura-glow-1: rgba(43, 147, 72, 0.20);
  --c-aura-glow-2: rgba(0, 114, 0, 0.13);
  --c-aura-glow-pulse-1: rgba(43, 147, 72, 0.35);
  --c-aura-glow-pulse-2: rgba(0, 114, 0, 0.22);
  --c-aura-glow-min: rgba(43, 147, 72, 0.15);
  --c-aura-glow-max: rgba(43, 147, 72, 0.35);
  --c-border-glow-min: rgba(43, 147, 72, 0.45);
  --c-border-glow-max: rgba(122, 183, 79, 0.85);
}
[data-classe="ranger"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M3 3h12M3 3v12M3 3l14 14M7 13l6-6'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M3 3h12M3 3v12M3 3l14 14M7 13l6-6'/></svg>");
}
[data-classe="ranger"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M25 3H13M25 3v12M25 3L11 17M21 13l-6-6'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M25 3H13M25 3v12M25 3L11 17M21 13l-6-6'/></svg>");
}
[data-classe="ranger"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M3 25h12M3 25V13M3 25L17 11M7 15l6 6'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M3 25h12M3 25V13M3 25L17 11M7 15l6 6'/></svg>");
}
[data-classe="ranger"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M25 25H13M25 25V13M25 25L11 11M21 15l-6 6'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%232b9348' stroke-width='2' stroke-linecap='round'><path d='M25 25H13M25 25V13M25 25L11 11M21 15l-6 6'/></svg>");
}

/* 10. Stregone: Mana grezzo e fulmini elementali ⚡ */
[data-classe="stregone"] {
  --c-aura-color: #f72585;
  --c-aura-glow-1: rgba(247, 37, 133, 0.22);
  --c-aura-glow-2: rgba(181, 23, 158, 0.15);
  --c-aura-glow-pulse-1: rgba(247, 37, 133, 0.38);
  --c-aura-glow-pulse-2: rgba(181, 23, 158, 0.25);
  --c-aura-glow-min: rgba(247, 37, 133, 0.16);
  --c-aura-glow-max: rgba(247, 37, 133, 0.40);
  --c-border-glow-min: rgba(247, 37, 133, 0.45);
  --c-border-glow-max: rgba(247, 37, 133, 0.85);
}
[data-classe="stregone"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M3 3l10 0-5 7 7 0-10 9'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M3 3l10 0-5 7 7 0-10 9'/></svg>");
}
[data-classe="stregone"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M25 3l-10 0 5 7-7 0 10 9'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M25 3l-10 0 5 7-7 0 10 9'/></svg>");
}
[data-classe="stregone"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M3 25l10 0-5-7 7 0-10-9'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M3 25l10 0-5-7 7 0-10-9'/></svg>");
}
[data-classe="stregone"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M25 25l-10 0 5-7-7 0 10-9'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23f72585' stroke-width='2' stroke-linecap='round'><path d='M25 25l-10 0 5-7-7 0 10-9'/></svg>");
}

/* 11. Warlock: Spire eldritch, occhi occulti e abisso 👁️ */
[data-classe="warlock"] {
  --c-aura-color: #7209b7;
  --c-aura-glow-1: rgba(114, 9, 183, 0.25);
  --c-aura-glow-2: rgba(58, 12, 163, 0.18);
  --c-aura-glow-pulse-1: rgba(114, 9, 183, 0.42);
  --c-aura-glow-pulse-2: rgba(58, 12, 163, 0.28);
  --c-aura-glow-min: rgba(114, 9, 183, 0.18);
  --c-aura-glow-max: rgba(114, 9, 183, 0.42);
  --c-border-glow-min: rgba(114, 9, 183, 0.50);
  --c-border-glow-max: rgba(138, 74, 158, 0.88);
}
[data-classe="warlock"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M3 3c7 0 12 5 12 12M3 3c0 7 5 12 12 12'/><circle cx='8' cy='8' r='2.2' fill='%234361ee'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M3 3c7 0 12 5 12 12M3 3c0 7 5 12 12 12'/><circle cx='8' cy='8' r='2.2' fill='%234361ee'/></svg>");
}
[data-classe="warlock"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M25 3c-7 0-12 5-12 12M25 3c0 7-5 12-12 12'/><circle cx='20' cy='8' r='2.2' fill='%234361ee'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M25 3c-7 0-12 5-12 12M25 3c0 7-5 12-12 12'/><circle cx='20' cy='8' r='2.2' fill='%234361ee'/></svg>");
}
[data-classe="warlock"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M3 25c7 0 12-5 12-12M3 25c0-7 5-12 12-12'/><circle cx='8' cy='20' r='2.2' fill='%234361ee'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M3 25c7 0 12-5 12-12M3 25c0-7 5-12 12-12'/><circle cx='8' cy='20' r='2.2' fill='%234361ee'/></svg>");
}
[data-classe="warlock"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M25 25c-7 0-12-5-12-12M25 25c0-7-5-12-12-12'/><circle cx='20' cy='20' r='2.2' fill='%234361ee'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%237209b7' stroke-width='2'><path d='M25 25c-7 0-12-5-12-12M25 25c0-7-5-12-12-12'/><circle cx='20' cy='20' r='2.2' fill='%234361ee'/></svg>");
}

/* 12. Monaco: Cerchio Zen (Enso) e giada ☯️ */
[data-classe="monaco"] {
  --c-aura-color: #c48a1a;
  --c-aura-glow-1: rgba(196, 138, 26, 0.18);
  --c-aura-glow-2: rgba(140, 95, 15, 0.12);
  --c-aura-glow-pulse-1: rgba(196, 138, 26, 0.32);
  --c-aura-glow-pulse-2: rgba(140, 95, 15, 0.20);
  --c-aura-glow-min: rgba(196, 138, 26, 0.15);
  --c-aura-glow-max: rgba(196, 138, 26, 0.35);
  --c-border-glow-min: rgba(196, 138, 26, 0.45);
  --c-border-glow-max: rgba(255, 232, 163, 0.85);
}
[data-classe="monaco"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M3 15A12 12 0 0 1 15 3'/><circle cx='11' cy='11' r='2.5' fill='%2370e000'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M3 15A12 12 0 0 1 15 3'/><circle cx='11' cy='11' r='2.5' fill='%2370e000'/></svg>");
}
[data-classe="monaco"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M25 15A12 12 0 0 0 15 3'/><circle cx='17' cy='11' r='2.5' fill='%2370e000'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M25 15A12 12 0 0 0 15 3'/><circle cx='17' cy='11' r='2.5' fill='%2370e000'/></svg>");
}
[data-classe="monaco"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M3 13A12 12 0 0 0 15 25'/><circle cx='11' cy='17' r='2.5' fill='%2370e000'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M3 13A12 12 0 0 0 15 25'/><circle cx='11' cy='17' r='2.5' fill='%2370e000'/></svg>");
}
[data-classe="monaco"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M25 13A12 12 0 0 1 15 25'/><circle cx='17' cy='17' r='2.5' fill='%2370e000'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%2338b000' stroke-width='2.2' stroke-linecap='round'><path d='M25 13A12 12 0 0 1 15 25'/><circle cx='17' cy='17' r='2.5' fill='%2370e000'/></svg>");
}

/* 13. Artefice: Ingranaggi di bronzo e ottone ⚙️ */
[data-classe="artefice"] {
  --c-aura-color: #b5651d;
  --c-aura-glow-1: rgba(181, 101, 29, 0.20);
  --c-aura-glow-2: rgba(130, 70, 20, 0.13);
  --c-aura-glow-pulse-1: rgba(181, 101, 29, 0.35);
  --c-aura-glow-pulse-2: rgba(130, 70, 20, 0.22);
  --c-aura-glow-min: rgba(181, 101, 29, 0.15);
  --c-aura-glow-max: rgba(181, 101, 29, 0.35);
  --c-border-glow-min: rgba(181, 101, 29, 0.45);
  --c-border-glow-max: rgba(212, 160, 106, 0.85);
}
[data-classe="artefice"] .angolo-tl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='3' y='3' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='9' cy='9' r='2.5' fill='%23d4a373'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='3' y='3' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='9' cy='9' r='2.5' fill='%23d4a373'/></svg>");
}
[data-classe="artefice"] .angolo-tr {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='13' y='3' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='19' cy='9' r='2.5' fill='%23d4a373'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='13' y='3' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='19' cy='9' r='2.5' fill='%23d4a373'/></svg>");
}
[data-classe="artefice"] .angolo-bl {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='3' y='13' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='9' cy='19' r='2.5' fill='%23d4a373'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='3' y='13' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='9' cy='19' r='2.5' fill='%23d4a373'/></svg>");
}
[data-classe="artefice"] .angolo-br {
  -webkit-mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='13' y='13' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='19' cy='19' r='2.5' fill='%23d4a373'/></svg>"); mask-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28' fill='none' stroke='%23b5651d' stroke-width='2'><rect x='13' y='13' width='12' height='12' rx='2' fill='rgba(181,101,29,0.15)'/><circle cx='19' cy='19' r='2.5' fill='%23d4a373'/></svg>");
}

/* Disattivazione bordi speciali */
[data-classe="nessuna"] .angolo-ornamento {
  display: none !important;
}

/* Identità fissa "vecchio manuale" sui pannelli — texture carta leggerissima
   (solo gradienti CSS, nessuna immagine) + doppio filetto come le cornici dei
   manuali Editrice Giochi/TSR. Sempre presente, indipendente dall'Ambientazione
   scelta (quella cambia solo colori/scena). Usa outline (non box-shadow)
   apposta: box-shadow è animato dal "respiro magico" e verrebbe sovrascritto
   ad ogni fotogramma. Non tocca gli angoli ornamentali di classe: restano
   quelli, qui è solo sfondo + cornice interna. */
.sezione,
.profilo-sezione {
  background-image:
    repeating-linear-gradient(0deg, rgba(0,0,0,0.015) 0px, transparent 1px, transparent 2px, rgba(0,0,0,0.015) 3px),
    repeating-linear-gradient(90deg, rgba(0,0,0,0.012) 0px, transparent 1px, transparent 2px, rgba(0,0,0,0.012) 3px);
  outline: none;
}
/* Blocchi delle caratteristiche (Forza, Destrezza...): bordo singolo con alone,
   senza doppio filetto interno. */
.blocco-car {
  border-radius: var(--raggio-m, 4px) !important;
  border-color: var(--c-border-glow-min, var(--c-border)) !important;
  background: var(--c-panel) !important;
  box-shadow: 0 4px 14px -2px rgba(0, 0, 0, 0.45),
              inset 0 1px 0 rgba(255, 224, 140, 0.10),
              inset 0 0 0 1px rgba(255, 215, 0, 0.04) !important;
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
.blocco-car::before {
  content: '';
  position: absolute;
  top: 0;
  left: -110%;
  width: 55%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
  transform: skewX(-22deg);
  pointer-events: none;
  z-index: 1;
}
.blocco-car:hover::before {
  animation: badge-sweep 0.7s ease-out forwards;
}
:root[data-tema="scuro"] .blocco-car {
  background: radial-gradient(ellipse 90% 45% at 50% 0%, rgba(229, 179, 56, 0.06) 0%, rgba(17, 15, 19, 0.98) 82%), var(--c-panel) !important;
}
.blocco-car:hover {
  transform: translateY(-2px);
  border-color: var(--c-border-glow-max, var(--c-gold)) !important;
  box-shadow: 0 7px 22px -2px rgba(0, 0, 0, 0.65),
              inset 0 1px 0 rgba(255, 230, 160, 0.22),
              inset 0 0 0 1px rgba(255, 215, 0, 0.14),
              0 0 14px 2px var(--c-aura-glow-min, rgba(229, 179, 56, 0.32)) !important;
}
.blocco-car .car-modificatore {
  transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), text-shadow 0.25s ease;
}
.blocco-car:hover .car-modificatore {
  transform: scale(1.06);
}
.car-header-label {
  font-family: var(--font-title) !important;
  letter-spacing: 0.8px !important;
  text-transform: uppercase !important;
}
/* Ogni caratteristica ha il suo colore: Forza rosso mattone, Destrezza verde muschio,
   Costituzione ocra, Intelligenza blu, Saggezza viola, Carisma oro rosato. Bordo da 1,5 px
   quasi pieno a riposo, colore pieno con l'alone al passaggio del cursore. */
.blocco-car.car-forza { --car: var(--c-car-forza); }
.blocco-car.car-destrezza { --car: var(--c-car-destrezza); }
.blocco-car.car-costituzione { --car: var(--c-car-costituzione); }
.blocco-car.car-intelligenza { --car: var(--c-car-intelligenza); }
.blocco-car.car-saggezza { --car: var(--c-car-saggezza); }
.blocco-car.car-carisma { --car: var(--c-car-carisma); }
/* Modificatore e punteggio (4 → 19) nel colore del bordo del riquadro, un filo scurito/schiarito
   verso l'inchiostro del tema perché restino leggibili su ogni ambientazione. */
.blocco-car.car-colore .car-modificatore { color: color-mix(in srgb, var(--car) 80%, var(--c-ink)) !important; }
/* Il punteggio è piccolo (14 px): più inchiostro, per il contrasto 4,5:1 anche col Carisma rosato. */
.blocco-car.car-colore .car-punteggio,
.blocco-car.car-colore .car-punteggio button { color: color-mix(in srgb, var(--car) 65%, var(--c-ink)) !important; }
.blocco-car.car-colore {
  border-color: color-mix(in srgb, var(--car) 85%, var(--c-border)) !important;
  border-width: 1.5px !important;
  box-shadow: 0 4px 14px -2px rgba(0, 0, 0, 0.45),
              inset 0 1px 0 color-mix(in srgb, var(--car) 24%, transparent),
              0 0 8px -2px color-mix(in srgb, var(--car) 18%, transparent) !important;
}
.blocco-car.car-colore:hover {
  border-color: var(--car) !important;
  box-shadow: 0 7px 22px -2px color-mix(in srgb, var(--car) 48%, transparent),
              inset 0 1px 0 color-mix(in srgb, var(--car) 42%, transparent),
              inset 0 0 0 1px color-mix(in srgb, var(--car) 28%, transparent),
              0 0 16px 2px color-mix(in srgb, var(--car) 32%, transparent) !important;
}
:root[data-tema="scuro"] .blocco-car.car-colore:hover .car-modificatore {
  text-shadow: 0 0 12px color-mix(in srgb, var(--car) 65%, transparent);
}
/* Riquadri statistica (CA, Competenza, Iniziativa, Velocità, Sfinimento, Visione...):
   - etichetta sempre alta due righe e centrata, così i valori stanno alla stessa
     altezza in tutta la riga e i titoli lunghi ("Bonus di competenza") non
     escono dal riquadro;
   - bordo luminoso singolo (senza il doppio filetto delle sezioni grandi). */
.vital-box > div:first-child {
  color: var(--c-title) !important;
  font-family: var(--font-title) !important;
  font-weight: 700 !important;
  text-transform: uppercase !important;
  min-height: 2.4em;
  display: flex !important;
  align-items: center;
  justify-content: center;
  overflow-wrap: anywhere;
  font-size: 11px !important;
  letter-spacing: 0.6px !important;
  padding: 0;
  box-sizing: border-box;
  /* un filo più largo del contenuto del riquadro: il padding laterale non toglie spazio alle parole lunghe */
  width: calc(100% + 8px) !important;
  margin: 0 -4px 6px !important;
}
@media (max-width: 1100px) {
  .vital-box > div:first-child { font-size: 10px !important; letter-spacing: 0.3px !important; }
}
.vital-box {
  border-radius: var(--raggio-m, 4px) !important;
  border-color: var(--c-border-glow-min, var(--c-border)) !important;
  background: var(--c-panel) !important;
  box-shadow: 0 3px 12px -1px rgba(0, 0, 0, 0.42),
              inset 0 1px 0 rgba(255, 224, 140, 0.10),
              inset 0 0 0 1px rgba(255, 215, 0, 0.04) !important;
  transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
:root[data-tema="scuro"] .vital-box {
  background: radial-gradient(circle at 50% 10%, rgba(229, 179, 56, 0.07) 0%, rgba(17, 15, 19, 0.98) 82%), var(--c-panel) !important;
}
/* Al passaggio del cursore si illumina come le sezioni e le caratteristiche
   (anche il riquadro Punti Ferita, che non è un .vital-box: ha un'altra struttura). */
.riquadro-pf {
  border-radius: var(--raggio-m, 4px) !important;
  background: var(--c-panel) !important;
  box-shadow: 0 4px 16px -1px rgba(0, 0, 0, 0.48),
              inset 0 1px 0 rgba(255, 224, 140, 0.12),
              inset 0 0 0 1px rgba(255, 215, 0, 0.05) !important;
  transition: border-color 0.22s ease, box-shadow 0.22s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
:root[data-tema="scuro"] .riquadro-pf {
  background: radial-gradient(ellipse 85% 45% at 50% 5%, rgba(229, 179, 56, 0.07) 0%, rgba(17, 15, 19, 0.98) 82%), var(--c-panel) !important;
}
.vital-box:hover,
.riquadro-pf:hover {
  transform: translateY(-2px);
  border-color: var(--c-border-glow-max, var(--c-gold)) !important;
  box-shadow: 0 7px 22px -1px rgba(0, 0, 0, 0.65),
              inset 0 1px 0 rgba(255, 230, 165, 0.24),
              inset 0 0 0 1px rgba(255, 215, 0, 0.14),
              0 0 14px 2px var(--c-aura-glow-min, rgba(229, 179, 56, 0.32)) !important;
}
/* Contenuto solo per tecnologie assistive (visivamente nascosto ma raggiungibile da tastiera). */
.solo-sr {
  position: absolute !important;
  width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
}
.solo-sr:focus-visible {
  clip: auto; width: auto; height: auto; margin: 0; padding: 4px 8px; z-index: 5;
  background: var(--c-panel); color: var(--c-ink); border: 2px solid var(--c-gold);
}
/* Corpo scheda: le sezioni ora sono a PIENA LARGHEZZA, impilate in verticale.
   L'ordine è controllato con 'order' (Combattimento/Magia prima, poi il resto). */
.griglia-scheda {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.griglia-scheda > * { min-width: 0; }
/* Blocco "Privilegi & Talenti" sotto la Magia: i due box privilegi affiancati,
   Talenti sotto. Su schermi stretti tornano in colonna singola. */
.privilegi-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: stretch; }
.privilegi-duo > * { min-width: 0; }
.privilegi-talenti > .sezione, .privilegi-duo > .sezione { margin-bottom: 0 !important; }
@media (max-width: 720px) { .privilegi-duo { grid-template-columns: 1fr; } }
/* Intestazione dei Poteri: su schermi stretti il titolo resta centrato e i pulsanti vanno a capo. */
@media (max-width: 560px) {
  .poteri-intestazione { grid-template-columns: 1fr !important; row-gap: 6px; }
  .poteri-intestazione > button:first-child { justify-self: center !important; }
  .poteri-intestazione > div:last-child { justify-self: center !important; }
}
/* Profilo: caratteristiche (colonna sinistra) e riquadri vitali (colonna
   centrale) vivono nella STESSA griglia. */
.profilo-griglia {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr) 310px;
  /* La colonna sinistra occupa anche una seconda riga elastica: se è più lunga
     (es. con il riquadro Poteri) scende sotto, senza stirare i riquadri delle
     altre due colonne, che restano alla loro altezza naturale e allineate fra loro. */
  grid-template-rows: auto minmax(0, 1fr);
  column-gap: 12px;
  row-gap: 12px;
  align-items: stretch;
}
.profilo-col-sinistra {
  grid-column: 1;
  grid-row: 1 / span 2;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}
.profilo-col-sinistra .profilo-poteri-box {
  flex: 0 1 auto;
  display: flex;
  flex-direction: column;
}
.profilo-col-sinistra .profilo-poteri-box > .sezione {
  flex: 0 1 auto;
  margin-bottom: 0 !important;
}
.profilo-main {
  grid-column: 2;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 12px;
  min-width: 0;
  height: 100%;
}
.profilo-caratteristiche {
  grid-column: 3;
  grid-row: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 12px;
  min-width: 0;
  height: 100%;
}

/* Spaziature uniformi nella Scheda (v4.140.5): dentro le griglie della
   scheda le sezioni NON sommano il loro margin-bottom (8px) al gap della
   colonna — un solo valore di distanza ovunque: 12px, in verticale e in
   orizzontale, tra sezioni e tra card. */
.profilo-griglia .sezione, .griglia-scheda > .sezione { margin-bottom: 0 !important; }

/* Tier 1: Sinistra (Ritratto con proporzione verticale rettangolare 3:4), Centro (Anagrafica + Punti Vita), Destra (Forza + Des + Cos) */
.ritratto-tier-1 {
  display: flex;
  flex-direction: column;
  min-width: 0;
  width: 100%;
}
@keyframes ritratto-aura-respiro {
  0% {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6),
                0 0 8px var(--c-aura-glow-1, rgba(212, 160, 23, 0.18)),
                inset 0 0 0 1px rgba(212, 160, 23, 0.45);
  }
  100% {
    box-shadow: 0 6px 26px rgba(0, 0, 0, 0.72),
                0 0 20px var(--c-aura-glow-pulse-1, rgba(212, 160, 23, 0.42)),
                inset 0 0 0 1px rgba(243, 199, 89, 0.75);
  }
}
.ritratto-box {
  width: 100%;
  aspect-ratio: 3 / 4;
  height: auto;
  min-height: 280px;
  max-height: 380px;
  border-radius: 14px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid var(--c-gold-dark, #b8860b);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(212, 160, 23, 0.4);
  animation: ritratto-aura-respiro 5.5s ease-in-out infinite alternate;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease;
}
.ritratto-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: -130%;
  width: 55%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 244, 210, 0.22), transparent);
  transform: skewX(-20deg);
  pointer-events: none;
  z-index: 2;
}
.ritratto-box:hover::before {
  animation: badge-sweep 0.85s ease-out forwards;
}
.ritratto-box:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.75),
              0 0 24px var(--c-aura-color, rgba(201, 162, 39, 0.55)),
              inset 0 0 0 1px rgba(243, 199, 89, 0.9);
}
.ritratto-box::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 4px;
  box-shadow: inset 0 0 24px rgba(0, 0, 0, 0.65), inset 0 -42px 30px -10px rgba(0, 0, 0, 0.8);
  pointer-events: none;
  z-index: 1;
  transition: opacity 0.25s ease;
}
.ritratto-box img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), filter 0.35s ease;
}
.ritratto-box:hover img {
  transform: scale(1.04);
  filter: contrast(1.04) saturate(1.06);
}
.ritratto-toggle {
  width: 100%; margin: 0 0 6px; padding: 5px 8px; border: 1px solid var(--c-border);
  border-radius: 7px; background: var(--c-panel-light); color: var(--c-title);
  font: 700 12px 'IM Fell English'; letter-spacing: 1px; text-align: left; cursor: pointer;
}

.pm-tier-1 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}
.pm-anagrafica, .pm-pf, .pm-gruppo { min-width: 0; }
/* Sezione nome come pannello (v4.141.13): la sezione centrale in alto
   (barra del nome + campi anagrafica) non e' piu' testo piatto sullo
   sfondo: e' un pannello come le altre sezioni della scheda — fondo
   proprio, bordo, stesso raggio (--raggio-l) e stessa ombra della
   regola .sezione — e al passaggio del cursore si solleva come i
   riquadri vicini (ritratto, Punti Ferita, caratteristiche):
   translateY(-2px) con ombra piena e bordo luminoso, stessa
   transizione delle sezioni. Valori copiati dalle regole esistenti
   (.sezione e .vital-box/.riquadro-pf:hover), nessun token nuovo. */
.pm-anagrafica-pannello {
  border: 1px solid var(--c-border-glow-min, var(--c-border));
  border-radius: var(--raggio-l, 6px);
  background: var(--c-panel);
  box-shadow: 0 4px 20px -2px rgba(0, 0, 0, 0.55),
              inset 0 1px 0 rgba(255, 226, 150, 0.14),
              inset 0 0 0 1px rgba(229, 179, 56, 0.12),
              0 0 1px 1px var(--c-border);
  padding: 10px 12px;
  transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.2s ease;
}
:root[data-tema="scuro"] .pm-anagrafica-pannello {
  background: radial-gradient(ellipse 85% 45% at 50% 0%, rgba(229, 179, 56, 0.08) 0%, rgba(17, 15, 19, 0.98) 72%), var(--c-panel);
}
.pm-anagrafica-pannello:hover {
  transform: translateY(-2px);
  border-color: var(--c-border-glow-max, var(--c-gold));
  box-shadow: 0 8px 28px -2px rgba(0, 0, 0, 0.72),
              inset 0 1px 0 rgba(255, 230, 165, 0.28),
              inset 0 0 0 1px rgba(229, 179, 56, 0.24),
              0 0 18px 2px var(--c-aura-glow-min, rgba(229, 179, 56, 0.35));
}

.pm-anagrafica { display: flex; flex-direction: column; }
.pm-anagrafica > .campi-anagrafica { flex: 1 1 auto; align-content: space-between; }
.pm-pf { display: flex; flex-direction: column; flex: 1 1 auto; }
.pm-pf > * { width: 100%; flex: 1 1 auto; }

.car-col-fisiche, .car-col-mentali { display: contents; }
.selettore-riga-1, .selettore-riga-2 { display: contents; }
.selettore-divisore {
  display: inline-block;
  width: 1.5px;
  height: 22px;
  background: var(--c-border);
  opacity: 0.6;
  margin: 0 2px;
  flex-shrink: 0;
  align-self: center;
  border-radius: 1px;
}

.car-tier-1 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  height: 100%;
}
.car-tier-1 > .blocco-car {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6px 12px;
  min-width: 0;
}
.car-tier-1 > .blocco-car:nth-child(2) {
  flex: 1.3 1 auto;
}
.car-tier-1 > .blocco-car:not(:nth-child(2)) {
  flex: 1 1 auto;
}

/* Tier 2: Competenze, CA/Riposo/Vitali, Intelligenza/Saggezza */
.competenze-tier-2 {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.pm-tier-2 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.pm-gruppo { display: flex; flex-direction: column; flex: 1 1 auto; }
.pm-gruppo > .vitali { flex: 1 1 auto; height: 100%; }

.car-tier-2 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  height: 100%;
}
.car-tier-2 > .blocco-car {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6px 12px;
  min-width: 0;
  flex: 1 1 auto;
}

/* Tier 3: Risorse, 3 Box Vitali, Carisma */
.risorse-tier-3 {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.pm-tier-3 {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.car-tier-3 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  height: 100%;
}
.car-tier-3 > .blocco-car {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6px 12px;
  min-width: 0;
  flex: 1 1 auto;
}

.profilo-col-sinistra .sezione { margin-bottom: 0 !important; }
.profilo-col-sinistra .sezione > summary { font-size: 11px !important; letter-spacing: 0.7px !important; white-space: nowrap !important; overflow: hidden; text-overflow: ellipsis; }
.profilo-col-sinistra .sezione-titolo-testo,
.competenze-tier-2 .sezione-titolo-testo,
.risorse-tier-3 .sezione-titolo-testo,
.profilo-competenze-box .sezione-titolo-testo,
.profilo-risorse-box .sezione-titolo-testo {
  color: var(--c-ink) !important;
  text-shadow: none !important;
  transition: none !important;
  filter: none !important;
}
.profilo-col-sinistra .sezione:hover .sezione-titolo-testo,
.competenze-tier-2:hover .sezione-titolo-testo,
.risorse-tier-3:hover .sezione-titolo-testo,
.profilo-competenze-box:hover .sezione-titolo-testo,
.profilo-risorse-box:hover .sezione-titolo-testo {
  color: var(--c-ink) !important;
  text-shadow: none !important;
  filter: none !important;
}
.profilo-griglia {
  display: grid;
  grid-template-columns: minmax(220px, 280px) minmax(340px, 1fr) minmax(180px, 310px);
  grid-template-rows: auto minmax(0, 1fr);
  column-gap: 12px;
  row-gap: 12px;
  align-items: stretch;
}
@media (max-width: 1100px) and (min-width: 840px) {
  .profilo-griglia {
    grid-template-columns: minmax(190px, 240px) minmax(300px, 1fr) minmax(150px, 220px);
    grid-template-rows: auto minmax(0, 1fr);
    column-gap: 10px;
    row-gap: 10px;
  }
}
@media (max-width: 839px) and (min-width: 660px) {
  .profilo-griglia {
    grid-template-columns: minmax(170px, 210px) minmax(260px, 1fr) minmax(130px, 180px);
    grid-template-rows: auto minmax(0, 1fr);
    column-gap: 8px;
    row-gap: 8px;
  }
}
@media (max-width: 780px) {
  /* Layout Mobile: ordine esatto richiesto (Nome -> Immagine -> Sesso/Razza/Taglia -> PF -> Quadretti CA/Riposo -> Caratteristiche -> Competenze -> Risorse) */
  .profilo-griglia {
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 12px !important;
  }
  .profilo-col-sinistra {
    display: contents !important;
  }
  .profilo-main {
    display: contents !important;
  }
  .pm-tier-1 {
    display: contents !important;
  }
  .pm-anagrafica {
    display: contents !important;
  }

  /* 1. Nome del PG (con selettore) */
  .profilo-nome-box {
    order: 1 !important;
    width: 100% !important;
  }
  /* 2. Immagine / Ritratto sotto il nome (rettangolare verso il basso) */
  .profilo-ritratto-box {
    order: 2 !important;
    width: 100% !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
  }
  /* 3. Sezione Anagrafica (Sesso, Razza/Specie, Taglia, Allineamento, Background, Classe, Sottoclasse, PE, Multiclasse) */
  .profilo-anagrafica-campi {
    order: 3 !important;
    width: 100% !important;
  }
  /* 4. Sezione Punti Ferita (Barra vita, PF temp, Danni/Cura, Dadi vita, TS Morte) */
  .profilo-pf-box {
    order: 4 !important;
    width: 100% !important;
  }
  /* 5. Altri quadretti vitali (CA, Riposo, Velocità, Iniziativa, Bonus Comp, Sfinimento, Visione, Condizioni, ecc.) */
  .profilo-vitali-box,
  .pm-vitali-container,
  .pm-tier-2,
  .pm-tier-3 {
    order: 5 !important;
    width: 100% !important;
  }
  /* 6. Punteggi Caratteristica (FOR, DES, COS a SX | INT, SAG, CAR a DX) */
  .profilo-caratteristiche-box {
    order: 6 !important;
    width: 100% !important;
    max-width: 100% !important;
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) !important;
    gap: 6px !important;
    align-items: stretch !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
  }
  .car-col-fisiche,
  .car-col-mentali {
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    height: 100% !important;
  }
  .car-col-fisiche .car-tier-1 {
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    height: 100% !important;
    flex: 1 1 auto !important;
  }
  .car-col-mentali .car-tier-2,
  .car-col-mentali .car-tier-3 {
    display: flex !important;
    flex-direction: column !important;
    gap: 6px !important;
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    height: auto !important;
  }
  .car-col-fisiche .blocco-car,
  .car-col-mentali .blocco-car {
    width: 100% !important;
    max-width: 100% !important;
    min-width: 0 !important;
    padding: 5px 6px !important;
    box-sizing: border-box !important;
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    flex: 1 1 auto !important;
  }
  .car-col-fisiche .blocco-car:nth-child(2) {
    flex: 1.25 1 auto !important;
  }
  .car-col-fisiche .blocco-car > div:first-of-type,
  .car-col-mentali .blocco-car > div:first-of-type {
    gap: 4px !important;
  }
  .car-header-label {
    font-size: 11px !important;
    letter-spacing: 0px !important;
  }
  .blocco-car div[role="button"] {
    font-size: 12px !important;
    gap: 5px !important;
  }
  .blocco-car .skill-nome {
    font-size: 11px !important;
  }
  /* 7. Competenze (Armature, Armi, Strumenti, Lingue) */
  .profilo-competenze-box {
    order: 7 !important;
    width: 100% !important;
  }
  /* 8. Risorse di classe */
  .profilo-risorse-box {
    order: 8 !important;
    width: 100% !important;
  }

  .ritratto-box { width: 100% !important; max-width: 290px !important; aspect-ratio: 3 / 4 !important; height: auto !important; min-height: 350px !important; max-height: 420px !important; border-radius: 14px !important; margin: 0 auto !important; }
  .car-coppia { gap: 8px; }
}
.vitali { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 8px; align-items: stretch; }
/* 2 riquadri vitali superiori per Difesa e Riposo (CA e Riposo) */
.vitali-difesa { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; align-items: stretch; width: 100%; }
.vitali-difesa > * { min-width: 0; }
/* Copertura e tipo di armatura nel riquadro CA: stessa larghezza (88%); su telefono a tutta
   larghezza, così il testo non si taglia. */
.ca-select { width: 88%; }
@media (max-width: 780px) { .ca-select { width: 100%; } }
/* 4 riquadri vitali separati (Comp, Iniziativa, Velocità, Sfinimento / Visione, Perc. Passiva, Resistenze, Condizioni) */
.vitali-sezioni-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 1fr; gap: 8px; align-items: stretch; width: 100%; }
.vitali-sezioni-4 > * { min-width: 0; }
@media (max-width: 768px) {
  .vitali-difesa { grid-template-columns: 1fr; }
  .vitali-sezioni-4 { grid-template-columns: repeat(2, 1fr); }
}
/* consente ai riquadri di stringersi sotto la larghezza del contenuto (niente overflow) */
.vitali > *, .vitali-difesa > *, .vitali-sezioni-4 > * { min-width: 0; }
.vitali > * > *, .vitali-difesa > * > *, .vitali-sezioni-4 > * > * { min-width: 0; }
/* Fascia dettagli incantesimo: scorre in orizzontale su una riga senza barre visibili. */
.spell-chips { scrollbar-width: none !important; -ms-overflow-style: none !important; }
.spell-chips::-webkit-scrollbar { display: none !important; width: 0 !important; height: 0 !important; }
/* Riga incantesimo degli Araldi del Segreto (v4.141.12): sfondo arancione tenue sull'intera riga */
.spell-riga-araldi:not(.incantesimo-in-eccesso) {
  background: linear-gradient(var(--c-araldi-row-bg, var(--c-araldi-bg, rgba(184, 107, 51, 0.13))), var(--c-araldi-row-bg, var(--c-araldi-bg, rgba(184, 107, 51, 0.13)))), var(--c-panel-light);
}
/* i campi anagrafica (con le tendine): font uniforme, padding compatto, allineati in basso.
   Colori dei campi modulo scambiati (v4.141.11): etichette nel colore chiaro (--c-ink),
   valori nel colore tenue (--c-ink-dim), governati da questo punto unico. */
.campo-modulo-box { color: var(--c-ink-dim) !important; }
.campo-modulo-label { color: var(--c-ink) !important; }
.campi-anagrafica > * { min-width: 0; display: flex; flex-direction: column; justify-content: flex-end; }
.campi-anagrafica select { max-width: 100%; font-size: 12px !important; font-family: inherit !important; font-weight: 600 !important; color: var(--c-ink-dim) !important; padding: 1px 13px 1px 0 !important; height: 100% !important; line-height: 1.2; background-position: right 1px center !important; background-size: 7px !important; }
.campi-anagrafica .campo-modulo-box { padding: 0 !important; min-height: 26px !important; height: auto; display: flex; align-items: center; overflow: visible; font-size: 12px; font-weight: 600 !important; color: var(--c-ink-dim) !important; font-family: inherit !important; border: none !important; background: transparent !important; box-shadow: none !important; }
.campi-anagrafica .campo-modulo-box * { font-size: inherit; font-family: inherit; font-weight: 600; }
.campi-anagrafica .campo-modulo-box > div { padding-left: 0 !important; }
.campi-anagrafica .campo-modulo-box.testo-compatto, .campi-anagrafica .campo-modulo-box.testo-compatto * { font-size: 11px !important; letter-spacing: -0.2px; }
/* Anagrafica: le due righe hanno le stesse quattro colonne, quindi Sesso sta sopra
   Background, Razza sopra Classe, Taglia sopra Sottoclasse e Allineamento sopra i PE. */
.anagrafica-riga-1, .anagrafica-riga-2 { grid-template-columns: minmax(0, 19%) minmax(0, 25%) minmax(0, 1fr) minmax(112px, 23%); }
.anagrafica-riga-1 > :nth-child(2), .anagrafica-riga-2 > :nth-child(2) { padding-left: 8px; }
@media (max-width: 900px) {
  .regole-magia-forma-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
}
@media (max-width: 520px) {
  .regole-magia-forma-grid { grid-template-columns: 1fr !important; }
}
/* Tablet: colonna centrale stretta, una colonna PE larga taglierebbe la Sottoclasse.
   Si torna alle colonne proporzionate, con i PE a filo destro come Allineamento. */
@media (max-width: 1100px) and (min-width: 781px) {
  .anagrafica-riga-1 { grid-template-columns: 16% 26% minmax(56px, 0.6fr) minmax(110px, 1.45fr); }
  .anagrafica-riga-2 { grid-template-columns: 22% 17% minmax(110px, 1.5fr) minmax(104px, 0.95fr); }
  .campi-anagrafica > .campo-pe { justify-self: stretch; width: auto; }
  .campi-anagrafica > .campo-pe .campo-modulo-box > div > div:first-child { flex-wrap: wrap; gap: 2px 4px; }
}
/* Etichette e valori si leggono SEMPRE per intero: se lo spazio è poco vanno a capo (e le
   etichette si rimpiccioliscono con la larghezza del blocco), non si tagliano con "…". */
.profilo-anagrafica-campi { container-type: inline-size; }
.campi-anagrafica .campo-modulo-label { font-size: 11px !important; margin-top: 0; margin-bottom: 2px; font-weight: 700 !important; letter-spacing: 0.1px !important; white-space: nowrap; overflow: visible; text-overflow: clip; overflow-wrap: normal; word-break: normal; line-height: 1.15; padding: 0 !important; }
.campi-anagrafica .campo-modulo-box > div { white-space: normal !important; overflow: visible !important; text-overflow: clip !important; overflow-wrap: break-word; word-break: normal; line-height: 1.2; }
/* Sottoclasse con più classi (multiclasse): una riga per classe, l'altezza fissa
    da campo singolo taglierebbe via le righe in più. */
.campi-anagrafica .campo-modulo-box.sottoclasse-multi { height: auto !important; align-items: flex-start !important; overflow: visible !important; padding-top: 2px !important; padding-bottom: 2px !important; }
/* Classe con multiclasse (triclasse): "Guerriero + Ranger + Ladro" è lungo e andrebbe troncato */
.campi-anagrafica .campo-modulo-box.classe-multi { height: auto !important; min-height: 26px !important; overflow: visible !important; padding-top: 2px !important; padding-bottom: 2px !important; align-items: flex-start !important; }
.campi-anagrafica .campo-modulo-box.classe-multi div { white-space: normal !important; word-break: break-word; line-height: 1.3; }
.selettore-personaggio {
  width: 100%;
  margin: 0 0 8px 0 !important;
}
.barra-superiore-fissa {
  position: sticky !important;
  top: 0 !important;
  z-index: 1200 !important;
  backdrop-filter: blur(14px) saturate(140%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(140%) !important;
  /* Tema del personaggio: fondo e bordo dai colori della sua classe (--c-bordo-barra, qui sotto),
     gli stessi del combat tracker. Il menu iniziale invece resta sul tema generico. */
  background: color-mix(in srgb, var(--c-panel) 96%, transparent) !important;
  border: 1.5px solid var(--c-bordo-barra, var(--c-border)) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.16), 0 1px 4px rgba(0, 0, 0, 0.08) !important;
  border-radius: 12px !important;
  margin-top: 0 !important;
  overflow-x: auto !important;
  overflow-y: hidden !important;
  scrollbar-width: none;
}
/* Menu iniziale: sotto la barra fissa e tutto nello schermo, senza barra di scorrimento. */
.menu-iniziale-sfondo { padding: 58px 12px 12px; }
.menu-iniziale::-webkit-scrollbar { display: none; }
@media (max-width: 480px) {
  .menu-iniziale-sfondo { padding: 50px 8px 8px; }
  .menu-iniziale h1 { font-size: 20px !important; }
  .menu-iniziale button, .menu-iniziale a { font-size: 13px !important; }
}
@media (max-height: 660px) {
  .menu-iniziale button:not([data-testid="continua-ultimo-pg"]), .menu-iniziale a { min-height: 30px !important; padding-top: 3px !important; padding-bottom: 3px !important; }
  .menu-iniziale { padding: 8px 10px !important; }
  .menu-iniziale h1 { font-size: 18px !important; margin-bottom: 4px !important; }
  .menu-iniziale-sfondo { padding-top: 47px; padding-bottom: 6px; }
}
/* Barra a scomparsa (computer col mouse): resta in vista solo una striscia con una piccola
   maniglia; avvicinando il cursore alla cima dello schermo (o passando col Tab) la barra
   scende con un'animazione, e risale poco dopo che il cursore se ne va. La scheda sale a
   occupare lo spazio liberato. Su telefono e tablet resta sempre visibile. */
:root { --c-bordo-barra: color-mix(in srgb, var(--c-ink) 38%, var(--c-border)); }
.barra-zona-apertura { display: none; }
@media (hover: hover) and (pointer: fine) and (min-width: 681px) {
  :root[data-barra-a-scomparsa="si"] .barra-zona-apertura {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 18px;
    z-index: 1199;
  }
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa {
    margin-bottom: -30px !important;
    transform: translateY(calc(-100% + 10px));
    will-change: transform, opacity, box-shadow;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    /* Apertura fluida e naturale con curva ergonomica */
    transition: transform 0.26s cubic-bezier(0.16, 1, 0.3, 1) 0s, box-shadow 0.26s ease 0s !important;
    box-shadow: none !important;
  }
  :root[data-barra-a-scomparsa="si"] .barra-zona-apertura:hover + .barra-superiore-fissa,
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:hover,
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:focus-within {
    transform: translateY(0);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0s, box-shadow 0.3s ease 0s !important;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.28), 0 2px 8px rgba(0, 0, 0, 0.12) !important;
  }
  /* A barra chiusa il contenuto è nascosto: nella striscia resta solo la maniglia. */
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa > * {
    opacity: 0;
    transition: opacity 0.16s ease 0s !important;
  }
  :root[data-barra-a-scomparsa="si"] .barra-zona-apertura:hover + .barra-superiore-fissa > *,
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:hover > *,
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:focus-within > * {
    opacity: 1;
    transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1) 0.04s !important;
  }
  /* Maniglia: si vede solo a barra chiusa. */
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa::before {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 3px;
    width: 40px;
    height: 3px;
    margin-left: -20px;
    border-radius: 3px;
    background: var(--c-gold, var(--c-bordo-barra, var(--c-border)));
    transition: opacity 0.1s ease 0s;
    pointer-events: none;
  }
  :root[data-barra-a-scomparsa="si"] .barra-zona-apertura:hover + .barra-superiore-fissa::before,
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:hover::before,
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:focus-within::before {
    opacity: 0;
    transition-delay: 0s;
  }
  /* Il banner del tiro vive DENTRO la barra (v4.140.5): quando la barra
     si nasconde/mostra lo segue da solo, nessuna regola propria. */
  /* ...ma con un esito presente la barra scende da sola (v4.140.12):
     da chiusa il banner restava invisibile (barra traslata in alto e
     figli a opacita' 0) e il risultato del tiro non si leggeva. Ora la
     presenza del banner tiene la barra aperta come al passaggio del
     mouse, finche' l'esito non viene chiuso (click sul banner o fuori):
     il risultato si legge dentro la barra unica, sotto il logo. */
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:has(.barra-tiro) {
    transform: translateY(0);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0s, box-shadow 0.3s ease 0s !important;
    /* Bordo/ombra da sezione standard anche in discesa (v4.141.14). */
    box-shadow: var(--c-shadow-aura, 0 1px 3px rgba(60,50,30,0.06), 0 4px 12px rgba(60,50,30,0.04)) !important;
  }
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:has(.barra-tiro) > .barra-tiro {
    opacity: 1;
    transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1) 0.04s !important;
  }
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa:has(.barra-tiro)::before {
    opacity: 0;
    transition-delay: 0s;
  }
}
@keyframes tiro-da-barra {
  0% { opacity: 0; transform: translateY(-100%); }
  100% { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  :root[data-barra-a-scomparsa="si"] .barra-superiore-fissa { transition: none !important; }
}
.barra-superiore-fissa::-webkit-scrollbar {
  display: none;
}
.barra-superiore-fissa .selettore-personaggio-azioni {
  flex-wrap: nowrap !important;
  white-space: nowrap !important;
}

/* Combat Tracker a scomparsa (computer col mouse, identico alla barra in alto):
   Quando APERTO (combat-aperto): compare ed è completamente visibile sul fondo
   con bordo dorato radioso, aura luminosa e piena reattività;
   Quando RIDOTTO/CHIUSO (combat-chiuso): resta in vista solo la striscia con maniglia (10px / 14px),
   e avvicinando il cursore o passando col Tab fa capolino e sale in modo fluido;
   Cliccando sulla maniglia o sul pulsante ⚔️ si auto-apre completamente da sotto e resta aperto. */
.combat-zona-apertura {
  display: block;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 28px);
  max-width: 1080px;
  height: 22px;
  z-index: 1499;
  pointer-events: auto;
}

.combat-spacer {
  transition: height 0.14s cubic-bezier(0, 0, 0.2, 1);
}

.combat-tracker-fisso {
  position: fixed;
  left: 50%;
  transform: translate3d(-50%, 0, 0);
  bottom: 14px;
  /* Larghezza e forma identica alla barra in alto (14 px di margine per lato) */
  width: calc(100% - 28px);
  max-width: 1080px;
  z-index: 1500;
  will-change: transform, opacity, box-shadow, bottom;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  backdrop-filter: blur(14px) saturate(140%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(140%) !important;
  background: color-mix(in srgb, var(--c-panel) 96%, transparent) !important;
  border: 1.5px solid var(--c-bordo-barra, var(--c-border)) !important;
  border-radius: 12px !important;
  box-shadow: 0 10px 36px rgba(0, 0, 0, 0.4), 0 2px 10px rgba(0, 0, 0, 0.18) !important;
  box-sizing: border-box !important;
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease, border-color 0.2s ease, bottom 0.28s cubic-bezier(0.16, 1, 0.3, 1) !important;
}

.combat-tracker-fisso.combat-aperto {
  bottom: 14px !important;
  transform: translate3d(-50%, 0, 0) !important;
  backdrop-filter: blur(14px) saturate(140%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(140%) !important;
  background: color-mix(in srgb, var(--c-panel) 96%, transparent) !important;
  border: 1.5px solid var(--c-bordo-barra, var(--c-border)) !important;
  border-radius: 12px !important;
  box-shadow: 0 12px 42px rgba(0, 0, 0, 0.45), 0 3px 12px rgba(0, 0, 0, 0.2) !important;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.2s ease, bottom 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
}
.combat-tracker-fisso.combat-aperto > * {
  opacity: 1 !important;
  transition: opacity 0.22s cubic-bezier(0.16, 1, 0.3, 1) 0.04s !important;
}
.combat-tracker-fisso.combat-aperto::before {
  display: none !important;
}

/* Quando è chiuso (minimizzato): linguetta a filo in basso con maniglia dorata */
.combat-tracker-fisso.combat-chiuso {
  bottom: 0 !important;
  transform: translate3d(-50%, calc(100% - 14px), 0) !important;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.15) !important;
  cursor: pointer;
  border: 1.5px solid var(--c-bordo-barra, var(--c-border)) !important;
  border-bottom: 0 !important;
  border-bottom-left-radius: 0 !important;
  border-bottom-right-radius: 0 !important;
  border-top-left-radius: 12px !important;
  border-top-right-radius: 12px !important;
  transition: transform 0.24s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease, border-color 0.2s ease, bottom 0.24s cubic-bezier(0.4, 0, 0.2, 1) !important;
}
.combat-tracker-fisso.combat-chiuso > * {
  opacity: 0 !important;
  pointer-events: none !important;
  transition: opacity 0.14s ease 0s !important;
}
.combat-tracker-fisso.combat-chiuso::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 4px;
  width: 44px;
  height: 3.5px;
  margin-left: -22px;
  border-radius: 3px;
  background: var(--c-gold-dark, var(--c-bordo-barra, var(--c-border)));
  box-shadow: 0 0 5px rgba(201, 162, 39, 0.35);
  pointer-events: none;
  transition: background 0.15s ease, transform 0.15s ease;
}
.combat-tracker-fisso.combat-chiuso:hover::before {
  background: var(--c-gold, #f1c40f);
  transform: scaleX(1.15);
}

@media (hover: hover) and (pointer: fine) and (min-width: 681px) {
  :root[data-barra-a-scomparsa="si"] .combat-zona-apertura {
    display: block;
  }
  :root[data-barra-a-scomparsa="si"] .combat-tracker-fisso.combat-chiuso:hover {
    transform: translate3d(-50%, calc(100% - 18px), 0) !important;
    border-color: var(--c-gold-dark, var(--c-border)) !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root[data-barra-a-scomparsa="si"] .combat-tracker-fisso { transition: none !important; }
}
/* Esito del tiro (v4.141.3, richiesta di Samuele: «la sezione del tiro
   deve apparire da sopra al posto del menù»): occupa esattamente il box
   della barra superiore, scivola dall'alto dentro il contenitore con
   overflow hidden e sostituisce visivamente il menù finché non viene
   chiuso. Il menù resta nel flusso ma nascosto (visibility: hidden), così
   la barra mantiene altezza identica al pixel, la scheda sotto non si
   sposta mai e non c'è alcun overlap con l'intestazione della scheda. */
.barra-superiore-fissa.barra-con-tiro,
.barra-superiore-fissa:has(.barra-tiro) {
  overflow: hidden !important;
}
/* Pannello del tiro (v4.141.14): quando mostra il risultato, la barra usa
   il bordo standard delle sezioni (styles.panel) — stesso colore/spessore
   (1.5px solid var(--c-bordo-barra)), stesso raggio (14) e stessa ombra
   (--c-shadow-aura) — anche agli angoli di aggancio alla barra. Prima
   aveva raggio 12 e ombra propri. La .barra-tiro eredita il raggio
   (border-radius: inherit), quindi segue in apertura e in chiusura. */
.barra-superiore-fissa.barra-con-tiro,
.barra-superiore-fissa:has(.barra-tiro) {
  border: 1.5px solid var(--c-bordo-barra, var(--c-border)) !important;
  border-radius: 14px !important;
  box-shadow: var(--c-shadow-aura, 0 1px 3px rgba(60,50,30,0.06), 0 4px 12px rgba(60,50,30,0.04)) !important;
}
.barra-superiore-fissa.barra-con-tiro > .selettore-personaggio-desktop,
.barra-superiore-fissa.barra-con-tiro > .selettore-personaggio-mobile,
.barra-superiore-fissa:has(.barra-tiro) > .selettore-personaggio-desktop,
.barra-superiore-fissa:has(.barra-tiro) > .selettore-personaggio-mobile {
  visibility: hidden !important;
  opacity: 0 !important;
  pointer-events: none !important;
}
/* Icona spell cliccabile per aggiungere dal catalogo (v4.141.3): sostituisce il tasto «Aggiungi». */
.icona-aggiungi { transition: transform 0.12s ease, filter 0.12s ease; }
.icona-aggiungi:hover { transform: scale(1.12); filter: brightness(1.25); }
.icona-aggiungi:focus-visible { outline: 2px solid var(--c-gold, #c9a227); outline-offset: 2px; }

.barra-tiro {
  position: absolute;
  inset: 0;
  z-index: 30;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: transparent;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  animation: tiro-in-barra 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}
.barra-tiro.critico-animato {
  animation: critico-shake-flash 0.65s ease-out forwards;
}
.barra-tiro::-webkit-scrollbar {
  display: none;
}
.barra-tiro > * {
  flex-shrink: 0;
  white-space: nowrap;
}
.barra-tiro-btn-danni {
  padding: 4px 12px !important;
  font-size: 12px !important;
  line-height: 1.2 !important;
  border-radius: 6px !important;
}
@keyframes tiro-in-barra {
  from { opacity: 0; transform: translateY(-100%); }
  to { opacity: 1; transform: translateY(0); }
}

/* Banner di Forma Selvatica / Metamorfosi aperta: bordi, raggio e ombre allineati alla barra in alto */
.forma-selvatica-banner {
  border: none !important;
  border-radius: 12px !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.16), 0 1px 4px rgba(0, 0, 0, 0.08) !important;
  backdrop-filter: blur(14px) saturate(140%) !important;
  -webkit-backdrop-filter: blur(14px) saturate(140%) !important;
  background: color-mix(in srgb, var(--c-panel) 96%, transparent) !important;
  animation: banner-apri-dolce 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  will-change: transform, opacity;
}
/* testata: titolo centrato in alto, i due gruppi di pulsanti sotto (ciascuno una
   griglia ordinata). Su desktop MOLTO largo i pulsanti passano in colonna a
   sinistra (vedi @media min-width:1440px), lasciando spazio verticale in cima. */
.app-header { display: flex; flex-direction: column; align-items: center; gap: 8px; }
.app-header-title {
  text-align: center; white-space: nowrap; margin: 0;
  display: inline-flex; align-items: center; justify-content: center; gap: 9px;
}
.app-header-title-desktop { display: inline; }
.app-header-title-mobile { display: none; }
/* Il titolo sta sopra la FOTO dell'ambientazione, non sopra un pannello: una
   sola ombra da 1px non bastava e il testo spariva sui punti scuri della foto
   (tronchi, rocce). Un alone del colore del pannello, ripetuto su più raggi,
   stacca le lettere da qualunque sfondo in entrambi i temi. */
.app-header-nome {
  padding: 3px 14px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--c-panel) 88%, transparent);
  border: 1px solid color-mix(in srgb, var(--c-border) 65%, transparent);
  text-shadow: 0 1px 0 color-mix(in srgb, var(--c-panel) 70%, transparent);
}
.app-version {
  display: inline-block;
  margin-left: 5px;
  padding: 0;
  border: none !important;
  border-radius: 0 !important;
  background: transparent !important;
  /* Attaccata alla "i" finale del titolo (niente spazio prima nel markup): stesso font
     (Pirata One/IM Fell) e stessa linea di base, così il numero poggia in basso come le lettere */
  color: var(--c-ink-dim);
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .4px;
  line-height: 1;
  vertical-align: baseline;
}
/* Simboli di sfondo ed emoji opachi nei riquadri vitali e caratteristiche */
.sfondo-vit-emoji {
  position: absolute;
  right: -2px;
  bottom: -8px;
  font-size: 54px;
  line-height: 1;
  pointer-events: none;
  user-select: none;
  transform: rotate(-8deg);
  opacity: 0.24;
  filter: grayscale(10%);
  transition: opacity 0.2s ease, filter 0.2s ease;
}
[data-tema="chiaro"] .sfondo-vit-emoji {
  opacity: 0.32 !important;
  filter: grayscale(0%) saturate(1.15) !important;
}
[data-tema="scuro"] .sfondo-vit-emoji {
  opacity: 0.18 !important;
  filter: grayscale(15%) !important;
}
.sfondo-car-emoji {
  position: absolute;
  right: 2px;
  bottom: -4px;
  font-size: 54px;
  line-height: 1;
  pointer-events: none;
  user-select: none;
  transform: rotate(-8deg);
  opacity: 0.22;
  filter: grayscale(10%);
  transition: opacity 0.2s ease, filter 0.2s ease;
}
[data-tema="chiaro"] .sfondo-car-emoji {
  opacity: 0.30 !important;
  filter: grayscale(0%) saturate(1.15) !important;
}
[data-tema="scuro"] .sfondo-car-emoji {
  opacity: 0.18 !important;
  filter: grayscale(15%) !important;
}
/* Tutti i tasti su UNA riga sotto il titolo: i gruppi si sciolgono con
   display:contents, così i bottoni sono figli diretti della riga. */
.app-header-side {
  display: flex; flex-wrap: wrap; gap: 6px;
  justify-content: center; align-items: stretch; width: 100%;
}
.app-header-side .app-header-group,
.app-header-side .app-header-language,
.app-header-side .game-actions-dock { display: contents; }
.app-header-side .app-header-group > button,
.app-header-side .game-actions-btn {
  flex: 1 1 0; min-width: 92px; width: auto; max-width: none; min-height: 32px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
/* Freccia per ridurre il ritratto: dentro l'immagine, in alto a sinistra. */
.ritratto-collassa {
  position: absolute; top: 6px; left: 6px; z-index: 2;
  width: 24px; height: 24px; padding: 0; line-height: 1;
  display: flex; align-items: center; justify-content: center;
  border-radius: 6px; cursor: pointer;
  border: 1px solid var(--c-gold-dark);
  background: rgba(0,0,0,0.45); color: #fff; font-size: 13px;
}
.ritratto-collassa:hover { background: rgba(0,0,0,0.65); }
.app-header-group { display: grid; gap: 6px; min-width: 0; align-content: start; }
.app-header-group:first-of-type { grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; max-width: 380px; }
.app-header-language { grid-template-columns: 1fr; width: 100%; max-width: 100px; }
.app-header-group > button {
  width: 100%; display: inline-flex; align-items: center; justify-content: center;
  gap: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  background: var(--c-panel-light) !important; color: var(--c-ink) !important;
  border-color: var(--c-gold-dark) !important;
  border-radius: 8px !important;
  box-shadow: 0 1px 3px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.09);
  transition: filter .15s ease, transform .1s ease, box-shadow .15s ease;
}
/* schermata di caricamento dal cloud: nuvola che pulsa e barra che scorre */
.cloud-spinner { animation: cloud-bob 1.4s ease-in-out infinite; }
@keyframes cloud-bob { 0%,100% { transform: translateY(0); opacity: 0.85; } 50% { transform: translateY(-8px); opacity: 1; } }
.cloud-bar { width: 40%; animation: cloud-slide 1.1s ease-in-out infinite; }
@keyframes cloud-slide { 0% { margin-left: -40%; } 100% { margin-left: 100%; } }
.app-header-group { flex: 0 0 auto; }
.game-actions-dock {
  width: 100%; max-width: 380px;
  display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px;
}
.game-actions-btn {
  width: 100%; min-width: 0;
  min-height: 32px; padding: 5px 12px;
  border: 1px solid var(--c-gold-dark); background: var(--c-panel-light);
  color: var(--c-ink); font-family: inherit; font-size: 13px; font-weight: normal;
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  cursor: pointer;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.09);
  transition: filter .15s ease, transform .1s ease, box-shadow .15s ease;
}
.game-actions-btn:hover { filter: brightness(1.08); }
.app-header-group > button:not(:disabled):active,
.game-actions-btn:not(:disabled):active { box-shadow: inset 0 1px 3px rgba(0,0,0,.2); }
.game-action-combat-short { display: none; }
.ts-morte-box { align-items: center; }
.ts-morte-controlli {
  display: grid; gap: 5px; width: max-content; margin: 2px auto 0;
  font-size: 11px;
}
.ts-morte-riga {
  display: grid; grid-template-columns: 14px repeat(3, 15px);
  align-items: center; justify-items: center; column-gap: 5px;
}
.ts-morte-riga input[type="checkbox"] {
  width: 14px; height: 14px; margin: 0;
}
.ts-morte-reset { display: block !important; margin: 5px auto 0 !important; }
@media (max-width: 780px) {
  .app-header-title-desktop { display: none !important; }
  .app-header-title-mobile { display: inline !important; font-weight: 800; }
  .spell-filters { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  .spell-filters > input:first-child { grid-column: 1 / -1; }
  /* schermo medio: titolo centrato in prima riga, poi i due gruppi di bottoni
     allineati sulle due righe successive ciascuno a piena larghezza */
  .app-header { display: flex; flex-direction: column; align-items: stretch; }
  .app-header-title { order: -1; text-align: center; margin-bottom: 4px !important; }
  .app-header-group:first-of-type,
  .app-header-language { max-width: none !important; width: 100% !important; justify-self: stretch !important; }
  .app-header-group:first-of-type { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .app-header-language { grid-template-columns: 1fr; max-width: 100px !important; align-self: center; }
}
/* Tabella attacchi (Combattimento/Reazioni): stesso linguaggio visivo delle
   righe di Incantesimi — nome + badge che scorrono in un'unica riga con
   wrap, niente etichette maiuscole (le icone bastano da sole), e la stessa
   "scheda" bordata/con sfondo di ogni riga di Incantesimi (non solo un
   separatore in basso: un riquadro completo, uguale). */
.attacchi-table, .attacchi-table tbody { display: flex; flex-direction: column; gap: 4px; width: 100%; }
.attacchi-table thead { display: none; }
.attacchi-table .attacchi-riga {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 8px;
  row-gap: 4px;
  padding: 4px 8px;
  margin: 0;
  border: 1px solid var(--c-border);
  border-radius: 6px;
  background: var(--c-panel-light);
  box-shadow: none;
}
.attacchi-table .attacchi-riga.attacco-multiplo-riga {
  border-left: 3.5px solid var(--c-gold, #c9a227) !important;
  background: color-mix(in srgb, var(--c-panel-light) 94%, var(--c-gold, #c9a227)) !important;
}
.attacchi-table .attacchi-riga > td {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  padding: 0 !important;
  border: 0 !important;
}
/* Ordine visivo (indipendente dall'ordine delle colonne nel markup):
   nome → badge/note (che si espandono e spingono il resto a destra) →
   tiro per colpire → tiro danni → azioni, come nelle righe di Incantesimi
   (nome+badge a sinistra, poi i bottoni dado, poi le azioni finali). */
.attacchi-table .attacchi-riga > .attacchi-nome {
  order: 1;
  font-weight: 700;
  flex-shrink: 0;
}
.attacchi-table .attacchi-riga > .attacchi-note {
  order: 2;
  flex: 1 1 auto;
}
.attacchi-table .attacchi-riga > .attacchi-bonus {
  order: 3;
  flex-shrink: 0;
}
.attacchi-table .attacchi-riga > .attacchi-danno {
  order: 4;
  flex-shrink: 0;
}
.attacchi-table .attacchi-riga > .attacchi-azioni {
  order: 5;
  margin-left: auto;
  flex-shrink: 0;
}
@media (max-width: 560px) {
  /* Magia: il selettore della caratteristica non condivide più la riga del
     titolo. Prima la griglia a tre colonne lo faceva sovrapporre a “Magia”. */
  .sezione-magia > .sezione-titolo {
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
  }
  .sezione-magia .sezione-titolo-sinistra { grid-column: 1; grid-row: 1; }
  .sezione-magia .sezione-titolo-testo { grid-column: 2; grid-row: 1; justify-self: center; }
  .sezione-magia .sezione-titolo-azioni {
    grid-column: 1 / -1; grid-row: 2; justify-self: stretch; width: 100%;
  }
  .magia-caratteristica { justify-content: space-between; width: 100%; }
  .magia-caratteristica select { flex: 1 1 150px; min-width: 0; max-width: 210px; }
  /* su schermi stretti: titolo su una riga sopra, poi ciascun gruppo di pulsanti
     su una propria riga a piena larghezza, centrata e ordinata */
  .app-header { display: flex; flex-direction: column; align-items: stretch; }
  .app-header-title { grid-column: auto; justify-self: auto; order: -1; margin-bottom: 6px !important; }
  /* Telefono: tutti i tasti in alto in una sola riga compatta da 7 pulsanti, solo icone. */
  .app-header-side {
    display: grid; grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 4px; align-items: stretch; width: 100%;
  }
  .app-header-side .app-header-group,
  .app-header-side .app-header-language,
  .app-header-side .game-actions-dock { display: contents; }
  .app-header-side .header-label { display: none; }
  .app-header-side .app-header-group > button,
  .app-header-side .game-actions-btn {
    width: 100%; min-width: 0 !important; max-width: none; box-sizing: border-box;
    min-height: 32px; padding: 4px 1px !important; font-size: 16px !important;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .app-shell { padding-left: 8px !important; padding-right: 8px !important; overflow-x: clip; }
  .game-action-combat-full { display: none; }
  .game-action-combat-short { display: inline; }
  /* dadi: pulsanti compatti e leggibili su telefono in riga singola */
  .dadi-riga { justify-content: space-between; flex-wrap: wrap !important; gap: 4px !important; }
  .dadi-riga .dado-btn { flex: 0 0 auto; min-width: 28px !important; width: 28px !important; height: 28px !important; padding: 0 !important; text-align: center; }
  .dadi-riga .dadi-espressione { flex: 1 1 90px !important; max-width: none !important; margin-left: 0 !important; }
  /* modalità di tiro: riga intera a 4 colonne uguali a tutta larghezza */
  .dadi-riga .dadi-modi {
    display: grid !important;
    grid-template-columns: repeat(4, 1fr) !important;
    flex: 1 1 100% !important;
    width: 100% !important;
    max-width: 100% !important;
    margin-left: 0 !important;
    gap: 4px !important;
    box-sizing: border-box !important;
  }
  .dadi-riga .dadi-modi button {
    width: 100% !important;
    min-width: 0 !important;
    box-sizing: border-box !important;
    font-size: 11px !important;
    font-weight: 600 !important;
    padding: 6px 2px !important;
    text-align: center !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }
  /* tabelle incantesimi più compatte sul telefono: celle strette così i
     tasti azione (✎ 🗑) restano visibili senza scorrere in orizzontale */
  .spell-table { font-size: 12px; }
  .spell-table th, .spell-table td { padding: 5px 4px !important; }
  .spell-row { flex-wrap: wrap !important; min-width: 0; }
  .spell-row > button:first-child { max-width: calc(100% - 88px); overflow: hidden; text-overflow: ellipsis; }
  .spell-row .spell-chips { order: 5; flex: 1 1 100% !important; width: 100%; }
  .spell-rolls { order: 3; margin-left: auto; max-width: 100%; }
  .spell-actions { order: 4; }
  /* nomi lunghi (es. "Prestidigitazione") vanno a capo invece di allargare
     la tabella e spingere i tasti azione fuori schermo */
  .spell-table td:first-child button { white-space: normal !important; overflow-wrap: anywhere; }
  /* monete: su telefono 5 colonne sarebbero illeggibili, si passa a 3 */
  .griglia-monete { grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }
  /* Inventario: sul telefono ogni oggetto diventa una scheda leggibile e ordinata */
  .inventario-wrap { overflow-x: visible !important; }
  .inventario-table, .inventario-table tbody { display: block; width: 100%; }
  .inventario-table thead { display: none; }
  .inventario-table .inventario-riga {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr) auto auto;
    align-items: center; gap: 6px 10px;
    margin: 0 0 8px; padding: 10px 12px;
    border: 1px solid var(--c-border); border-radius: 9px;
    background: color-mix(in srgb, var(--c-panel-light) 84%, transparent);
    box-shadow: 0 1px 3px rgba(0,0,0,.1);
  }
  .inventario-table .inventario-riga > td {
    display: flex; align-items: center; min-width: 0;
    padding: 2px 0 !important; border: 0 !important;
  }
  .inventario-table .inventario-riga > td:nth-child(1) { grid-column: 1; grid-row: 1; justify-content: center; }
  .inventario-table .inventario-riga > td:nth-child(2) { grid-column: 2 / -1; grid-row: 1; font-weight: 700; }
  .inventario-table .inventario-riga > td:nth-child(2) > * { max-width: 100%; }
  .inventario-table .inventario-riga > td:nth-child(3) { grid-column: 1 / 3; grid-row: 2; justify-content: flex-start; }
  .inventario-table .inventario-riga > td:nth-child(4) { grid-column: 3; grid-row: 2; justify-content: center; }
  .inventario-table .inventario-riga > td:nth-child(5) { grid-column: 4; grid-row: 2; justify-content: flex-end; }
  .inventario-table .inventario-riga > .inventario-azioni {
    grid-column: 1 / -1; grid-row: 3; justify-content: flex-end; gap: 6px;
    padding-top: 6px !important; border-top: 1px solid var(--c-border) !important;
  }
  .inventario-table .inventario-riga > td:nth-child(n+3):not(.inventario-azioni)::before {
    content: attr(data-label); margin-right: 5px; color: var(--c-ink-dim);
    font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .4px;
    flex-shrink: 0;
  }
  .inventario-table .inventario-riga > .inventario-azioni button { min-width: 34px; min-height: 30px; }
  .inventario-table tr:not(.inventario-riga) { display: block; margin: -8px 0 8px; }
  .inventario-table tr:not(.inventario-riga) td[colspan] { display: block; width: auto; padding: 8px 12px !important; }
}

/* ============================================================================
   INVENTARIO STILE BG3 (v4.141.10):
   Desktop: Zaino a SINISTRA, Equipaggiamento (paper doll + manichino generico) a DESTRA.
   Mobile / stretto: Equipaggiamento SOPRA, Zaino SOTTO.
   ============================================================================ */
/* Azioni (v4.141.13): Movimento, tattiche e Copertura in UNA riga —
   contenitore unico con divisori sobri fra i gruppi; sotto i 900px i
   gruppi si impilano in ordine. */
.azioni-riga-unica {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: nowrap;
  background: var(--c-panel);
  border: 1px solid var(--c-border);
  border-radius: 8px;
  padding: 6px 10px;
}
.azioni-riga-unica .azioni-gruppo + .azioni-gruppo {
  border-left: 1px solid color-mix(in srgb, var(--c-border) 80%, transparent);
  padding-left: 10px;
}
@media (max-width: 900px) {
  .azioni-riga-unica { flex-direction: column; align-items: stretch; }
  .azioni-riga-unica .azioni-gruppo + .azioni-gruppo {
    border-left: none;
    border-top: 1px solid color-mix(in srgb, var(--c-border) 80%, transparent);
    padding-left: 0;
    padding-top: 6px;
  }
}
/* Compagni (v4.141.13): attivi a sinistra, catalogo a destra, pari
   larghezza; sotto i 900px tornano impilati (compagni sopra). */
.compagni-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
  align-items: start;
}
@media (max-width: 900px) {
  .compagni-layout { grid-template-columns: minmax(0, 1fr); }
}
/* Araldi (v4.141.13): «Come cresce il Debito» e «Spendere i Segreti»
   affiancati a pari larghezza; sotto i 900px tornano impilati. */
.araldi-duo {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
  align-items: start;
}
@media (max-width: 900px) {
  .araldi-duo { grid-template-columns: minmax(0, 1fr); }
}
/* Sezione Poteri (v4.141.16, ritocco della griglia v4.141.15 su
   screenshot annotato di Samuele): riga 1 = Segreti (sx) e Debito (dx)
   compatti sulla stessa riga; sotto, Soglie a sinistra e «Come cresce» +
   «Spendere i Segreti» impilati a destra; Panoramica a tutta larghezza
   in coda. Il blocco «Altri poteri» non si mostra piu nella sezione.
   Sotto i 900px una colonna sola, in ordine di lettura: Segreti, Debito,
   Soglie, Come cresce, Spendere, Panoramica.
   v4.141.17: niente spazio morto sotto le Soglie — la griglia sotto la
   riga contatori e a pari altezza (stretch): la colonna sinistra chiude
   dove chiude la destra e il riquadro Soglie la riempie (righe delle
   soglie distribuite al suo interno, vedi AraldiSoglie). Nessuna altezza
   fissa: regge se i contenuti delle due colonne cambiano. */
.poteri-riga-contatori {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
}
@media (max-width: 380px) {
  .poteri-riga-contatori { grid-template-columns: minmax(0, 1fr); }
}
.poteri-griglia {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 10px;
  align-items: stretch;
}
.poteri-colonna {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}
@media (max-width: 900px) {
  .poteri-griglia { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 700px) {
  /* Riga 1 Privilegi su mobile: una colonna, ordine naturale. */
  .riga-privilegi-1 { grid-template-columns: minmax(0, 1fr); }
}
/* Icona-oggetto azionabile (v4.141.14): l'icona È l'azione (usa/equipaggia);
   deve leggersi cliccabile: anello oro e leggero sollevamento. */
.icona-oggetto-azione { transition: transform 0.12s ease, box-shadow 0.12s ease; }
.icona-oggetto-azione:hover { box-shadow: 0 0 0 2px var(--c-gold, #c9a227); transform: translateY(-1px); }
.icona-oggetto-azione:focus-visible { outline: 2px solid var(--c-gold, #c9a227); outline-offset: 1px; }
/* Voci cliccabili di «Come cresce il Debito»: un click = un uso = il
   Debito indicato. Aspetto da riga di elenco, evidenziazione al passaggio
   e al focus da tastiera. */
.araldi-voce-debito {
  display: block;
  text-align: left;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 4px 6px;
  margin: 0 -6px;
  width: calc(100% + 12px);
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}
.araldi-voce-debito:hover {
  background: rgba(255, 159, 26, 0.10);
  border-color: rgba(255, 159, 26, 0.45);
}
.araldi-voce-debito:focus-visible {
  outline: 2px solid rgba(255, 159, 26, 0.8);
  outline-offset: 1px;
}
.inventario-bg3-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 14px;
  align-items: start;
}
.inventario-pannello {
  background: color-mix(in srgb, var(--c-panel-light) 74%, transparent);
  border: 1px solid var(--c-border);
  border-radius: 12px;
  padding: 12px 14px;
  min-width: 0;
  box-sizing: border-box;
}
:root[data-tema="scuro"] .inventario-pannello {
  background: color-mix(in srgb, var(--c-panel) 54%, transparent);
  backdrop-filter: blur(10px) saturate(1.2);
  -webkit-backdrop-filter: blur(10px) saturate(1.2);
}
:root[data-tema="chiaro"] .inventario-pannello {
  background: color-mix(in srgb, var(--c-panel-light) 78%, transparent);
  backdrop-filter: blur(8px) saturate(1.1);
  -webkit-backdrop-filter: blur(8px) saturate(1.1);
}
.inventario-pannello-zaino {
  grid-column: 1;
  order: 1;
}
.inventario-pannello-zaino .inventario-table {
  width: 100%;
  table-layout: fixed;
}
/* Righe Zaino sempre A VISTA (v4.141.19, Samuele 22/12: «devono entrare
   a vista, anziche scorrere a destra»): con la tabella a layout fisso le
   colonne stanno dentro il pannello e il NOME va a capo invece di spingere
   fuori quantita, peso e azioni. Niente scroll orizzontale della lista. */
.inventario-pannello-zaino .inventario-table th,
.inventario-pannello-zaino .inventario-table td {
  min-width: 0;
}
.inventario-pannello-zaino .inventario-table th:last-child {
  width: 96px;
}
.inventario-pannello-zaino .inventario-riga > td:nth-child(2) > div {
  flex-wrap: wrap !important;
  min-width: 0;
}
.inventario-pannello-zaino .inventario-table .oggetto-nome {
  white-space: normal !important;
  overflow-wrap: break-word;
  min-width: 0;
}
.inventario-pannello-zaino .inventario-riga > td:nth-child(5) {
  white-space: normal !important;
}
.inventario-pannello-zaino .inventario-table .inventario-azioni {
  white-space: normal !important;
}
.inventario-pannello-zaino .inventario-table th,
.inventario-pannello-zaino .inventario-table td {
  padding: 3px 4px;
}
.inventario-pannello-zaino .inventario-table select[aria-label="Effetto"],
.inventario-pannello-zaino .inventario-table select[aria-label="Effect"] {
  width: 220px;
  max-width: 100% !important;
  min-width: 0;
  text-overflow: ellipsis;
}
.inventario-pannello-equip {
  grid-column: 2;
  order: 2;
}
@media (min-width: 981px) {
  .inventario-pannello-equip {
    position: sticky;
    top: 68px;
  }
}
.inventario-pannello-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  margin-bottom: 10px;
  border-bottom: 1px solid color-mix(in srgb, var(--c-border) 85%, var(--c-gold-dark));
  flex-wrap: wrap;
}
.inventario-pannello-meta {
  font-size: 12px;
  color: var(--c-ink-dim);
  white-space: nowrap;
}

/* Griglia interna della Paper Doll: 5 slot SX | Manichino centrale | 5 slot DX */
.paperdoll-griglia {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 92px minmax(0, 1fr);
  grid-template-rows: repeat(5, 1fr);
  gap: 7px 8px;
  align-items: stretch;
}
/* Riga condivisa fra i due lati (v4.141.13): gli slot sono figli diretti
   della griglia con riga esplicita, cosi' la riga N a sinistra e la riga N
   a destra hanno SEMPRE la stessa altezza — slot vuoto e slot pieno non
   possono piu' sfasare le due colonne. */
.paperdoll-griglia > .paperdoll-slot {
  height: 100%;
  min-height: 52px;
}
.paperdoll-centro {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px 2px;
  border-radius: 10px;
  background:
    radial-gradient(ellipse 78% 46% at center 88%, color-mix(in srgb, var(--c-gold) 10%, transparent) 0%, transparent 70%),
    radial-gradient(ellipse at center, color-mix(in srgb, var(--c-gold) 17%, transparent) 0%, transparent 72%);
  color: var(--c-gold-dark);
  min-height: 250px;
}
:root[data-tema="scuro"] .paperdoll-centro {
  color: var(--c-gold);
}
.paperdoll-manichino-svg {
  width: 100%;
  max-width: 112px;
  height: auto;
  max-height: 272px;
  display: block;
}

/* Fascia armi / focus in basso */
.paperdoll-mani {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
  margin-top: 9px;
  padding-top: 9px;
  border-top: 1px dashed color-mix(in srgb, var(--c-border) 85%, var(--c-gold-dark));
}

/* Singolo slot della Paper Doll */
.paperdoll-slot {
  position: relative;
  display: flex;
  align-items: stretch;
  min-width: 0;
  min-height: 52px;
  border-radius: 9px;
  box-sizing: border-box;
  font-family: var(--font-body);
  transition: border-color 0.16s ease, background-color 0.16s ease;
}
.paperdoll-slot.vuoto {
  appearance: none;
  width: 100%;
  cursor: pointer;
  align-items: center;
  justify-content: center;
  padding: 6px 8px;
  border: 1px dashed color-mix(in srgb, var(--c-border) 75%, var(--c-gold-dark));
  background: color-mix(in srgb, var(--c-panel) 45%, transparent);
  color: var(--c-ink-dim);
  text-align: center;
}
.paperdoll-slot.vuoto:hover,
.paperdoll-slot.vuoto:focus-visible {
  border-color: var(--c-gold-dark);
  color: var(--c-ink);
  background: color-mix(in srgb, var(--c-gold) 10%, var(--c-panel));
  outline: 2px solid var(--c-gold);
  outline-offset: 1px;
}
.paperdoll-slot.vuoto.disponibile {
  border-style: dashed;
  border-color: color-mix(in srgb, var(--c-gold-dark) 72%, var(--c-border));
}
.paperdoll-slot-vuoto-corpo {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-width: 0;
}
.paperdoll-slot-siluetta {
  opacity: 0.65;
  flex-shrink: 0;
}
.paperdoll-slot-vuoto-label {
  font-size: 11px;
  line-height: 1.15;
  overflow-wrap: anywhere;
}
.paperdoll-slot-disponibili {
  position: absolute;
  top: 4px;
  right: 5px;
  font-size: 10px;
  font-weight: 700;
  color: var(--c-gold-dark);
}

.paperdoll-slot.pieno {
  border: 1.5px solid color-mix(in srgb, var(--c-gold-dark) 75%, var(--c-border));
  background: color-mix(in srgb, var(--c-panel) 84%, transparent);
}
.paperdoll-slot.pieno.magico {
  border-color: color-mix(in srgb, var(--c-magico) 72%, var(--c-gold-dark));
  background: color-mix(in srgb, var(--c-magico) 16%, var(--c-panel));
}
.paperdoll-slot.selezionato {
  border-color: var(--c-gold);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--c-gold) 36%, transparent);
}
.paperdoll-slot.evidenziato {
  box-shadow: 0 0 0 2px var(--c-gold);
}
.paperdoll-slot-trigger {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--c-ink);
  font-family: var(--font-body);
  text-align: left;
  cursor: pointer;
  width: 100%;
  min-width: 0;
  padding: 5px 22px 6px 7px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  border-radius: 8px;
}
.paperdoll-slot-trigger:focus-visible {
  outline: 2px solid var(--c-gold);
  outline-offset: -2px;
}
.paperdoll-slot-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  min-width: 0;
}
.paperdoll-slot-etichetta {
  font-size: 10px;
  color: var(--c-ink-dim);
  letter-spacing: 0.3px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.paperdoll-slot-indicatori {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}
.paperdoll-badge-sintonia {
  font-size: 11px;
  line-height: 1;
  color: var(--c-gold-dark);
}
.paperdoll-badge-attivo {
  font-size: 11px;
  line-height: 1;
}
.paperdoll-slot-oggetto {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.paperdoll-slot-testo {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.paperdoll-slot-nome {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.2;
  color: var(--c-ink);
  overflow-wrap: break-word;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.paperdoll-slot-ca {
  font-size: 10px;
  color: var(--c-ink-dim);
  line-height: 1.15;
}
.paperdoll-slot-togli {
  position: absolute;
  top: 3px;
  right: 3px;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--c-ink-dim);
  font-size: 11px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.paperdoll-slot-togli:hover,
.paperdoll-slot-togli:focus-visible {
  color: var(--c-red);
  background: color-mix(in srgb, var(--c-red) 14%, transparent);
  outline: none;
}

/* Dettaglio / picker inline sotto la paper doll */
.paperdoll-dettaglio {
  margin-top: 10px;
  padding: 10px 12px;
  border-radius: 9px;
  border: 1px solid color-mix(in srgb, var(--c-gold-dark) 65%, var(--c-border));
  background: color-mix(in srgb, var(--c-panel) 92%, transparent);
}
.paperdoll-dettaglio-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.paperdoll-picker-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 7px 9px;
  border-radius: 7px;
  border: 1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-panel-light) 80%, transparent);
  color: var(--c-ink);
  font-family: var(--font-body);
  cursor: pointer;
  text-align: left;
  min-height: 40px;
}
.paperdoll-picker-item:hover,
.paperdoll-picker-item:focus-visible {
  border-color: var(--c-gold-dark);
  background: color-mix(in srgb, var(--c-gold) 12%, var(--c-panel-light));
  outline: none;
}

/* Etichetta compatta dello slot destinazione nella lista Zaino */
.zaino-slot-tag {
  font-size: 10px;
  color: var(--c-ink-dim);
  border: 1px solid color-mix(in srgb, var(--c-border) 80%, transparent);
  border-radius: 5px;
  padding: 1px 5px;
  white-space: nowrap;
}

/* Breakpoint intermedio e mobile: Equipaggiamento SOPRA, Zaino SOTTO */
@media (max-width: 980px) {
  .inventario-bg3-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  .inventario-pannello-equip {
    grid-column: 1;
    order: 1;
  }
  .inventario-pannello-zaino {
    grid-column: 1;
    order: 2;
  }
}
@media (max-width: 560px) {
  .inventario-pannello {
    padding: 10px 10px;
  }
  .paperdoll-griglia {
    grid-template-columns: minmax(0, 1fr) 68px minmax(0, 1fr);
    gap: 6px;
  }
  .paperdoll-centro {
    min-height: 210px;
    padding: 4px 0;
  }
  .paperdoll-manichino-svg {
    max-width: 66px;
  }
  .paperdoll-slot {
    min-height: 48px;
  }
  .paperdoll-slot-togli {
    width: 24px;
    height: 24px;
  }
  .paperdoll-mani {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 5px;
  }
}
.selettore-personaggio-desktop {
  display: flex !important;
}
.selettore-personaggio-mobile {
  display: none !important;
}

@media (max-width: 820px) {
  .griglia-scheda { grid-template-columns: 1fr; }
  .selettore-personaggio { width: 100%; }
}
@media (max-width: 680px) {
  .selettore-personaggio-desktop {
    display: none !important;
  }
  .selettore-personaggio-mobile {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    width: 100% !important;
    box-sizing: border-box !important;
    gap: 4px !important;
  }
  .barra-superiore-fissa {
    padding: 3px 6px !important;
    margin-bottom: 6px !important;
    overflow: hidden !important;
    border-radius: 10px !important;
    min-height: 36px !important;
    box-sizing: border-box !important;
  }
  .barra-tiro {
    padding: 0 6px !important;
    gap: 4px 6px !important;
  }
  .barra-tiro-dado {
    width: 26px !important;
    height: 26px !important;
    font-size: 13px !important;
  }
  .barra-tiro-etichetta {
    font-size: 11px !important;
  }
  .barra-tiro-totale,
  .barra-tiro-rolling {
    font-size: 16px !important;
  }
  .barra-tiro-dettaglio {
    font-size: 11px !important;
  }
  .barra-tiro-btn-danni {
    padding: 3px 8px !important;
    font-size: 11px !important;
  }
  .anagrafica > div:last-child > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
  .anagrafica > div:last-child > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
  /* su telefono i riquadri anagrafica e vitali passano a 2 colonne (leggibili,
     niente 5 colonne schiacciate); le altezze non sono più forzate uguali */
  .campi-anagrafica { grid-template-columns: repeat(2, 1fr) !important; gap: 8px 10px !important; }
  .campi-anagrafica .campo-modulo-box { min-height: 32px !important; height: auto !important; overflow: visible !important; }
  .vitali { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: auto !important; }
  .vitali-difesa { grid-template-columns: repeat(2, 1fr) !important; grid-auto-rows: auto !important; }
  /* niente riquadri a doppia colonna su mobile: griglia 2×N perfettamente uniforme */
  .vitali > *, .vitali-difesa > * { grid-column: auto !important; }
}
/* su mobile i campi con font < 16px fanno zoomare iOS al focus */
@media (max-width: 820px) {
  input, select, textarea { font-size: 16px !important; }
}
@keyframes d20-spin {
  0% { transform: rotate(0deg) scale(1); }
  50% { transform: rotate(180deg) scale(1.12); }
  100% { transform: rotate(360deg) scale(1); }
}
@keyframes d20-settle {
  0% { transform: scale(1.25); }
  60% { transform: scale(0.95); }
  100% { transform: scale(1); }
}
/* elementi tirabili: tenendo premuto NON deve partire la selezione del testo
   (React non aggiunge i prefissi, Safari iOS/Mac richiede -webkit-user-select) */
.tirabile {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
/* elemento "in carica" mentre tieni premuto: trema come un dado in mano */
.carica { animation: carica-dado 0.4s ease-in-out infinite; color: ${C.goldDark} !important; }
@keyframes carica-dado {
  0% { transform: rotate(-4deg) scale(1.08); }
  50% { transform: rotate(4deg) scale(1.14); }
  100% { transform: rotate(-4deg) scale(1.08); }
}
/* pulsante "Aggiorna" quando c'è una nuova versione: lampeggia di verde */
.aggiorna-pronto {
  animation: aggiorna-lampeggia 1.1s ease-in-out infinite;
  font-weight: bold;
}
@keyframes aggiorna-lampeggia {
  0%, 100% { background: transparent; border-color: #2e8b57; color: #2e8b57; box-shadow: 0 0 0 rgba(46,139,87,0); }
  50% { background: #2e8b57; border-color: #2e8b57; color: #fff; box-shadow: 0 0 12px 2px rgba(46,139,87,0.75); }
}

/* Pulsante Notifiche lampeggiante e scintillante con colore Oro/Ambra */
.btn-notifiche-lampeggia {
  animation: notifiche-oro-lampeggia 1.5s ease-in-out infinite !important;
  color: var(--c-gold-dark, #c07718) !important;
  border-color: var(--c-gold, #e5a50a) !important;
  position: relative;
}
.btn-notifiche-lampeggia .icona-campanello,
.btn-notifiche-lampeggia > span:first-child {
  display: inline-block;
  animation: campanello-drin 1.5s ease-in-out infinite;
  filter: drop-shadow(0 0 5px rgba(255, 200, 50, 0.9));
}
@keyframes campanello-drin {
  0%, 60%, 100% { transform: rotate(0deg) scale(1); }
  10% { transform: rotate(-14deg) scale(1.15); }
  20% { transform: rotate(14deg) scale(1.15); }
  30% { transform: rotate(-10deg) scale(1.1); }
  40% { transform: rotate(10deg) scale(1.1); }
  50% { transform: rotate(0deg) scale(1); }
}
@keyframes notifiche-oro-lampeggia {
  0%, 100% {
    border-color: var(--c-gold-dark, #c07718);
    box-shadow: 0 0 0 0 rgba(229, 165, 10, 0);
  }
  50% {
    border-color: #ffd700;
    box-shadow: 0 0 14px 3px rgba(255, 215, 0, 0.75), 0 0 22px 6px rgba(240, 196, 63, 0.45);
    background: rgba(255, 215, 0, 0.18);
  }
}
@media (prefers-reduced-motion: reduce) {
  .btn-notifiche-lampeggia,
  .btn-notifiche-lampeggia .icona-campanello,
  .btn-notifiche-lampeggia > span:first-child { animation: none !important; }
}

/* Puntino di notifica sul pulsante Avvisi: lampeggia finché c'è qualcosa da
   vedere (promemoria di backup, controlli sulla scheda, novità non lette). */
.avvisi-pallino {
  /* In linea dentro il pulsante e non in posizione assoluta fuori dal bordo:
     i pulsanti dell'intestazione hanno overflow:hidden per l'ellissi, quindi
     un pallino sporgente veniva tagliato a metà. */
  min-width: 16px; height: 16px; padding: 0 4px;
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: 999px; flex-shrink: 0;
  background: var(--c-gold-dark, #c07718); color: #fff;
  font: 700 10px/1 'IM Fell English';
  animation: avvisi-lampeggia 1.4s ease-in-out infinite;
}
@keyframes avvisi-lampeggia {
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(192, 119, 24, 0.6); }
  50% { transform: scale(1.15); box-shadow: 0 0 0 5px rgba(192, 119, 24, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .avvisi-pallino { animation: none; }
}

/* Nuvoletta / Tooltip Globale al passaggio del cursore */
.nuvoletta-tooltip {
  position: fixed;
  z-index: 999999;
  pointer-events: none;
  background: var(--c-panel-light, #261c14);
  color: var(--c-title, #f6efe2);
  border: 1.5px solid var(--c-gold-dark, #c07718);
  box-shadow: 0 6px 20px rgba(0,0,0,0.65), 0 0 0 1px rgba(0,0,0,0.3);
  border-radius: 8px;
  padding: 8px 12px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
  max-width: min(380px, calc(100vw - 32px));
  white-space: pre-wrap;
  text-align: left;
  user-select: none;
}
:root[data-tema="chiaro"] .nuvoletta-tooltip {
  background: #fcf6eb;
  color: #2b1f13;
  box-shadow: 0 6px 20px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.08);
}
/* Due animazioni distinte in base al lato (sopra/sotto): usare le stesse
   keyframes per entrambi i lati faceva "atterrare" il transform animato su
   translate(-100%) anche quando il tooltip stava sotto, creando un salto
   visibile da sopra a sotto a fine animazione. */
.nuvoletta-tooltip--top {
  animation: nuvoletta-anim-top 0.12s cubic-bezier(0.16, 1, 0.3, 1);
}
.nuvoletta-tooltip--bottom {
  animation: nuvoletta-anim-bottom 0.12s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes nuvoletta-anim-top {
  from { opacity: 0; transform: translate(-50%, -85%) scale(0.95); }
  to { opacity: 1; transform: translate(-50%, -100%) scale(1); }
}
@keyframes nuvoletta-anim-bottom {
  from { opacity: 0; transform: translate(-50%, 15%) scale(0.95); }
  to { opacity: 1; transform: translate(-50%, 0) scale(1); }
}

/* Animazione di apertura fluida e organica per finestre a comparsa, modali e menu */
.menu-iniziale-sfondo,
.modal-backdrop {
  animation: backdrop-fade-in 0.22s ease-out forwards;
}

@keyframes backdrop-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.anim-modal-rapida,
.menu-iniziale {
  animation: modal-scivola-su 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  will-change: transform, opacity;
}

@keyframes modal-scivola-su {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.975);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes apparizioneDolce {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes banner-apri-dolce {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.99);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Nuvoletta "Bonus dato da": tooltip INVERTITO rispetto al tema, così
   risalta sempre. Un fondo scuro su tema scuro spariva contro lo sfondo
   della pagina (contrasto 1.02) proprio quando la nuvoletta cadeva nello
   spazio fra due riquadri: sembrava trasparente. */
.popover-fonte {
  background: #241c12;
  color: #f6efe2;
  border: 1px solid #241c12;
  box-shadow: 0 8px 22px rgba(0,0,0,0.45);
}
.popover-fonte .popover-titolo { color: #cbbfa6; }
:root[data-tema="scuro"] .popover-fonte {
  background: #f3ead9;
  color: #241c12;
  border-color: #f3ead9;
  box-shadow: 0 8px 22px rgba(0,0,0,0.75);
}
:root[data-tema="scuro"] .popover-fonte .popover-titolo { color: #6b5c42; }

/* Feedback visivo Incantesimi: In Eccesso (Rosso). Per i mancanti nessun
   riquadro: solo il contatore rosso pulsante qui sotto. */
.incantesimo-in-eccesso {
  border: 2px solid #ef4444 !important;
  background: rgba(239, 68, 68, 0.12) !important;
  box-shadow: 0 0 10px rgba(239, 68, 68, 0.35) !important;
  animation: pulsazione-rossa 2s ease-in-out infinite;
}
/* Contatore Preparati/Trucchetti sotto il massimo: solo il testo pulsa
   (il colore rosso lo mette lo stile inline dal tema), niente riquadri. */
.contatore-incantesimi-mancante {
  animation: contatore-incantesimi-pulse 1.6s ease-in-out infinite;
}
@keyframes contatore-incantesimi-pulse {
  0%, 100% { opacity: 1; }
  /* Fondo 0.85 e non 0.4: a 0.4 il testo rosso del contatore scendeva
     sotto il contrasto minimo leggibile (verifica accessibilita'). */
  50% { opacity: 0.85; }
}
@keyframes pulsazione-rossa {
  0%, 100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.5); border-color: #ef4444; }
  50% { box-shadow: 0 0 0 6px rgba(239, 68, 68, 0.15); border-color: #f87171; }
}
@media (prefers-reduced-motion: reduce) {
  .incantesimo-in-eccesso, .contatore-incantesimi-mancante,
  .anim-modal-rapida, .menu-iniziale, .modal-backdrop, .menu-iniziale-sfondo,
  .barra-tiro, .forma-selvatica-banner { animation: none !important; }
}

/* STAMPA / PDF: produce la sola scheda ottimizzata per carta */
@media print {
  /* Sempre fondo bianco e testo nero, anche se a schermo è notte.
     Le variabili sono impostate inline su :root da App.jsx (style.setProperty),
     quindi qui serve !important: un foglio di stile non batte uno stile inline. */
  :root, :root[data-tema="scuro"], :root[data-tema="chiaro"] {
    --c-bg: #ffffff !important; --c-panel: #ffffff !important; --c-panel-light: #fbfbfb !important;
    --c-border: #888888 !important; --c-ink: #000000 !important; --c-ink-dim: #333333 !important;
    --c-gold: #4a3900 !important; --c-gold-dark: #2a2000 !important; --c-title: #000000 !important;
    --c-green: #1a6b2a !important; --c-red: #8b0000 !important;
    --c-cura-rgb: 26, 107, 42 !important; --c-danno-rgb: 139, 0, 0 !important;
  }
  html, body {
    background: #fff !important;
    color: #000 !important;
    font-size: 14px !important;
    line-height: 1.35 !important;
  }
  /* Gli sfondi a tema vivono su pseudo-elementi del body: via anche quelli. */
  body::before, body::after { display: none !important; }
  .app-shell { padding: 0 !important; max-width: 100% !important; }

  /* Comandi, barre, dock, modali e overlay non hanno senso su carta. */
  .no-stampa,
  .app-header,
  .app-header-side,
  .dadi-riga,
  .barra-tiro,
  .cloud-bar,
  .game-actions-dock,
  .app-version,
  .inventario-azioni,
  .col-azioni,
  .add-spell,
  .ts-morte-reset,
  .inc-prep-toggle,
  .tag-rapidi-diario,
  button:not(.stampa-inclusa) { display: none !important; }

  /* Impaginazione pulita: nessun pannello spezzato a metà */
  .scheda-sezione,
  .blocco-car,
  .blocco-sezione,
  .inventario-wrap,
  .inventario-riga,
  .privilegi-duo,
  .inc-livello-box,
  .attacco-card {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    box-shadow: none !important;
  }

  .profilo-card {
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    margin-bottom: 12px !important;
  }

  .app-shell * {
    box-shadow: none !important;
    text-shadow: none !important;
  }

  /* Tabelle nitide con bordi chiari */
  table {
    border-collapse: collapse !important;
    width: 100% !important;
  }
  th, td {
    border-color: #999 !important;
    padding: 3px 6px !important;
  }

  /* I campi editabili, su carta, sono testo normale e non caselle. */
  input, select, textarea {
    border: none !important;
    background: transparent !important;
    color: #000 !important;
    -webkit-appearance: none;
    appearance: none;
    padding: 0 !important;
  }

  @page {
    size: A4 portrait;
    margin: 10mm 12mm;
  }
}
/* COMPENDIO: tab delle categorie con scorrimento orizzontale su schermi stretti */
.compendio-tabs {
  flex-wrap: nowrap;
  overflow-x: auto;
}
@media (min-width: 640px) {
  .compendio-tabs {
    flex-wrap: wrap;
    overflow-x: visible;
  }
}

/* Elimina sulle righe (incantesimi): neutro, rosso solo al passaggio/focus */
.btn-elimina-riga:hover, .btn-elimina-riga:focus-visible {
  color: var(--c-red) !important; border-color: var(--c-red) !important;
}

.btn-header-azione {
  border: 1px solid var(--c-border);
  border-radius: 6px;
  box-sizing: border-box;
 display: inline-flex; align-items: center; justify-content: center; line-height: 1; }
.btn-header-azione:hover {
  border-color: var(--c-gold-dark);
}
/* Tasti della barra in alto: sempre il fondo della barra (quello della scheda del PG) e un
   sottile bordo del colore del bordo della barra, qualunque stato abbiano. Gli stati (sincronizzazione,
   combattimento in corso) sono un pallino nell'angolo; gli avvisi fanno suonare il campanello. */
.barra-superiore-fissa .btn-header-azione {
  background: var(--c-panel) !important;
  border: 1px solid var(--c-bordo-barra, var(--c-border)) !important;
  box-shadow: none !important;
  color: var(--c-ink) !important;
}
.barra-superiore-fissa .btn-header-azione:hover {
  border-color: color-mix(in srgb, var(--c-bordo-barra, var(--c-border)) 50%, var(--c-ink)) !important;
}
.barra-superiore-fissa .btn-notifiche-lampeggia { animation: none !important; }
.barra-superiore-fissa .btn-notifiche-lampeggia .icona-campanello,
.barra-superiore-fissa .btn-notifiche-lampeggia > span:first-child { filter: none; }
.btn-con-stato { position: relative; }
.btn-con-stato::after {
  content: '';
  position: absolute;
  top: 3px;
  right: 3px;
  width: 6.5px;
  height: 6.5px;
  border-radius: 50%;
  background: var(--stato-pallino, transparent);
  box-shadow: var(--stato-glow, none);
  transition: background 0.25s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
}
/* Il contorno di focus da tastiera della barra è neutro, non dorato: il doppio anello dorato
   sembrava un tasto "acceso" (come ⚔️ col combattimento attivo). Resta visibile per l'accessibilità. */
.btn-header-azione:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--c-ink) 55%, transparent);
  outline-offset: 1px;
}

/* Bersagli touch più grandi sui dispositivi touch (pulsanti piccoli e vicini
   sono la prima causa di tocchi sbagliati, es. Elimina al posto di Prep.) */
@media (pointer: coarse) {
  .btn-header-azione,
  .inventario-table .inventario-riga > .inventario-azioni button {
    min-height: 38px;
    min-width: 38px;
  }
  .spell-azioni { gap: 8px !important; }
  .spell-azioni button {
    min-height: 36px;
    min-width: 44px;
    padding-left: 10px !important;
    padding-right: 10px !important;
  }
}

/* ===== Tema «Hellfire Club» (ambientazione hellfire) =====
   Palette e caratteri arrivano dalle variabili (tema.js / App.jsx): qui solo
   ciò che la palette non esprime: i fondi speciali dei riquadri vitali, che in
   scuro hanno un gradiente scuro dedicato, e lo stemma di classe in testata. */
:root[data-preset="hellfire"] .riquadro-pf,
:root[data-preset="hellfire"] .vital-box {
  background: radial-gradient(ellipse 90% 60% at 50% 0%, #f9f0da 0%, var(--c-panel) 80%) !important;
}
/* I blocchi caratteristica in scuro ricevono un gradiente quasi nero
   (!important) pensato per testi chiari: con la pergamena Hellfire va
   sostituito da un alone brace che svanisce sul pannello, altrimenti nomi
   abilità e punteggi in inchiostro seppia spariscono sul nero. */
:root[data-preset="hellfire"] .blocco-car {
  background: radial-gradient(ellipse 90% 45% at 50% 0%, rgba(255, 138, 42, 0.13) 0%, rgba(249, 240, 218, 0) 78%), var(--c-panel) !important;
}
:root[data-preset="hellfire"] .riquadro-pf:hover,
:root[data-preset="hellfire"] .vital-box:hover {
  box-shadow: 0 7px 22px -1px rgba(0, 0, 0, 0.55),
              inset 0 1px 0 rgba(255, 240, 200, 0.5),
              inset 0 0 0 1px rgba(163, 22, 33, 0.18),
              0 0 14px 2px rgba(255, 84, 20, 0.25) !important;
}
/* Stemma Hellfire nell'intestazione della scheda: medaglione pergamena con
   l'emblema della classe nel suo colore, nome classe da locandina e richiamo
   alla specie in maiuscoletto da vecchio manuale. */
.hellfire-stemma {
  display: flex; align-items: center; gap: 10px;
  width: 100%; box-sizing: border-box; margin: 0 0 8px;
}
.hellfire-stemma-medaglione {
  flex: 0 0 auto; width: 42px; height: 42px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: var(--hf-acc, #8c2b1d);
  background: radial-gradient(circle at 50% 32%, #f9f0da 0%, #e9d5a9 80%);
  border: 1.5px solid var(--hf-acc, #8c2b1d);
  box-shadow: 0 0 10px rgba(255, 84, 20, 0.25), inset 0 0 6px rgba(125, 90, 51, 0.35);
}
.hellfire-stemma-linea {
  flex: 1 1 auto; height: 2px; min-width: 12px;
  background: linear-gradient(90deg, transparent, var(--hf-acc, #8c2b1d), transparent);
  opacity: 0.75;
}
.hellfire-stemma-testo { display: flex; flex-direction: column; align-items: center; line-height: 1.15; }
.hellfire-stemma-specie {
  font-family: 'IM Fell English';
  font-variant: small-caps;
  font-size: 13px; color: var(--c-ink-dim); white-space: nowrap;
}

/* Stemma in tutti i temi (v4.138.0): stemma e nome della classe stanno su
   una targa, cosi gli accenti di classe restano leggibili (>= 4,5:1)
   anche sui pannelli scuri degli altri temi e di Hellfire Notte. Il nome
   usa l'accento scurito con inchiostro seppia: gli accenti piu chiari
   (Paladino, Monaco, Chierico) sulla pergamena pura stavano a ~3,5-3,9:1;
   cosi salgono sopra 5:1. Lo stemma nel medaglione mantiene il colore
   di classe puro. Dalla v4.140.9 (scelta di Samuele) lo sfondo della
   targa non e piu la pergamena #f3e7c6: e var(--c-panel-light), lo
   stesso colore interno dei pulsanti Breve/Lungo del riquadro Riposo
   (styles.buttonMini), cosi barra del nome e pulsanti sono in tinta
   per costruzione, in ogni tema. */
.hellfire-stemma {
  background: var(--c-panel-light);
  border: 1px solid var(--hf-acc);
  border-radius: 999px;
  padding: 4px 16px 4px 5px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
}
/* Barra selettore personaggio (v4.139.0): la barra stemma ospita anche il
   nome del PG (selettore) e l'edizione; dal v4.140.7 la scritta della
   classe non compare più nella barra (resta l'emblema nel medaglione).
   La targa e pergamena in tutti i temi,
   quindi i testi usano l'inchiostro seppia. */
.hellfire-stemma-medaglione-box { display: flex; align-items: center; gap: 7px; flex: 0 0 auto; }
.hellfire-stemma-nome { flex: 1 1 auto; min-width: 0; display: flex; align-items: center; }
.hellfire-stemma-nome-selettore { position: relative; width: 100%; display: flex; }
.hellfire-stemma-nome select {
  flex: 1 1 auto; min-width: 0; width: 100%;
  background: transparent; border: none; outline: none; cursor: pointer;
  font-family: var(--font-title);
  font-size: 18px; font-weight: bold; color: #2d1b0d;
  text-align: center; text-overflow: ellipsis; padding: 2px 4px;
}
.hellfire-stemma-nome-input {
  flex: 1 1 auto; min-width: 0; width: 100%;
  background: transparent; border: none; outline: none;
  border-bottom: 1.5px solid var(--hf-acc, #8c2b1d);
  font-family: var(--font-title);
  font-size: 18px; font-weight: bold; color: #2d1b0d; text-align: center;
  padding: 2px 4px;
}
.hellfire-stemma-nome-testo {
  width: 100%; text-align: center; overflow: hidden;
  text-overflow: ellipsis; white-space: nowrap;
  font-family: var(--font-title);
  font-size: 18px; font-weight: bold; color: #2d1b0d;
}
.hellfire-stemma-edizione {
  flex: 0 0 auto; user-select: none;
  font-family: var(--font-title);
  font-weight: 800; font-size: 16px; color: #2d1b0d; opacity: 0.85;
  letter-spacing: 0.6px;
}

/* Nome esattamente al centro della barra selettore (v4.140.5): griglia
   minmax(0,1fr) auto minmax(0,1fr) — medaglione+classe a sinistra, badge
   edizione a destra, nome nella colonna centrale: il centro del nome e'
   il centro vero della barra, qualunque sia la larghezza dei due lati,
   su desktop e su mobile. La linea decorativa in questa barra sparisce:
   stava fra medaglione e nome e con la griglia non ha una colonna sua. */
.hellfire-stemma-selettore {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
}
.hellfire-stemma-selettore .hellfire-stemma-medaglione-box { justify-self: start; }
.hellfire-stemma-selettore .hellfire-stemma-linea { display: none; }
.hellfire-stemma-selettore .hellfire-stemma-nome { justify-self: center; max-width: min(520px, 54vw); }
.hellfire-stemma-selettore .hellfire-stemma-edizione { justify-self: end; }

/* Barra selettore (v4.140.7): la scritta della classe non sta più
   nella barra a nessuna larghezza — in v4.140.6 era nascosta solo sotto
   i 700px, ora l'elemento non viene proprio renderizzato. Nella barra
   restano medaglione con l'emblema di classe, nome del personaggio
   esattamente al centro, freccia del selettore ed edizione; la classe
   si legge nei campi della scheda subito sotto la barra. */


/* Hellfire Club Notte: riquadri vitali e blocchi caratteristica in vetro
   scuro, come i pannelli (v4.140.0). La regola pergamena chiara di
   Hellfire (.riquadro-pf/.vital-box col gradiente #f9f0da, !important)
   vinceva su questa per la cascata e lasciava i riquadri lattiginosi
   anche in Notte: qui il fondo torna marrone-nero traslucido al 60% con
   blur da vetro smerigliato e l'!important pareggia la cascata. */
:root[data-preset="hellfire"][data-tema="scuro"] .riquadro-pf,
:root[data-preset="hellfire"][data-tema="scuro"] .vital-box {
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(255, 110, 40, 0.14), rgba(0, 0, 0, 0) 55%),
    color-mix(in srgb, var(--c-panel) 60%, transparent) !important;
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}
:root[data-preset="hellfire"][data-tema="scuro"] .blocco-car {
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(255, 110, 40, 0.14), rgba(0, 0, 0, 0) 55%),
    color-mix(in srgb, var(--c-panel) 60%, transparent) !important;
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}

/* Medaglione personaggio in Hellfire Notte (v4.140.1): la targa stemma
   lascia la pergamena chiara e prende lo stesso vetro scuro smerigliato
   dei pannelli Notte (fondo pannello al 60% + blur), cosi l'intestazione
   della scheda e coerente col resto della schermata. Il bordo resta
   quello dorato/di classe invariato; i testi passano a crema pergamena
   e l'accento di classe viene schiarito per restare leggibile sul
   fondo scuro. In Hellfire Giorno la targa resta pergamena, coerente
   coi pannelli chiari del tema giorno. */
:root[data-preset="hellfire"][data-tema="scuro"] .hellfire-stemma {
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(255, 110, 40, 0.14), rgba(0, 0, 0, 0) 55%),
    color-mix(in srgb, var(--c-panel) 60%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}
:root[data-preset="hellfire"][data-tema="scuro"] .hellfire-stemma-medaglione {
  background: radial-gradient(circle at 50% 32%, rgba(249, 240, 218, 0.18) 0%, rgba(0, 0, 0, 0.28) 80%);
  color: color-mix(in srgb, var(--hf-acc, #8c2b1d) 50%, #f9f0da);
}
:root[data-preset="hellfire"][data-tema="scuro"] .hellfire-stemma-nome select,
:root[data-preset="hellfire"][data-tema="scuro"] .hellfire-stemma-nome-testo,
:root[data-preset="hellfire"][data-tema="scuro"] .hellfire-stemma-nome-input,
:root[data-preset="hellfire"][data-tema="scuro"] .hellfire-stemma-edizione {
  color: #f6ead0;
}
/* Temi scuri, tutti i preset (v4.140.9): con lo sfondo della targa
   passato a var(--c-panel-light) — scuro nei temi notte — i testi della
   barra (nome ed edizione) usano l'inchiostro chiaro del tema invece
   della seppia da pergamena, che sul fondo scuro non si leggerebbe.
   Hellfire Notte conserva la sua crema dedicata (regola piu' specifica). */
:root[data-tema="scuro"] .hellfire-stemma-nome select,
:root[data-tema="scuro"] .hellfire-stemma-nome-testo,
:root[data-tema="scuro"] .hellfire-stemma-nome-input,
:root[data-tema="scuro"] .hellfire-stemma-edizione {
  color: var(--c-ink);
}
/* Etichette piccole e funzionali in maiuscoletto (font-variant:
   small-caps su IM Fell English) con Hellfire e Hellfire Notte;
   Pirata One resta solo ai titoli grandi (nome del personaggio,
   classe nel medaglione, titoli principali). */
:root[data-preset="hellfire"] .car-header-label,
:root[data-preset="hellfire"][data-tema="scuro"] .car-header-label,
:root[data-preset="hellfire"] .vital-box > div:first-child,
:root[data-preset="hellfire"][data-tema="scuro"] .vital-box > div:first-child,
:root[data-preset="hellfire"] .btn-danno-azione,
:root[data-preset="hellfire"][data-tema="scuro"] .btn-danno-azione,
:root[data-preset="hellfire"] .btn-cura-azione,
:root[data-preset="hellfire"][data-tema="scuro"] .btn-cura-azione,
:root[data-preset="hellfire"] .campo-modulo-label,
:root[data-preset="hellfire"][data-tema="scuro"] .campo-modulo-label,
:root[data-preset="hellfire"] .sottosezione-titolo,
:root[data-preset="hellfire"][data-tema="scuro"] .sottosezione-titolo {
  font-family: 'IM Fell English' !important;
  font-variant: small-caps;
  letter-spacing: 0.02em;
}

/* Indicatore di versione: con gli sfondi scuri di Hellfire (giorno e
   Notte) testo pergamena su velo scuro, cosi resta sempre leggibile —
   colore opposto a cio che ha dietro, in ogni tema. */
:root[data-preset="hellfire"] .versione-watermark-discreta,
:root[data-preset="hellfire"][data-tema="scuro"] .versione-watermark-discreta {
  color: #f3e7c6;
  background: rgba(21, 13, 8, 0.55);
  opacity: 0.9;
}

/* Pannelli semi-trasparenti sopra gli sfondi fotografici/animati (tutti i
   preset con immagine): pannelli chiari al 72%, pannelli scuri al 69%
   (v4.139.0: trasparenza piu visibile, specie su Hellfire Notte dove al
   78% i pannelli sembravano pieni), blur 4px invariato. Contrasto del
   testo principale ricalcolato sul caso peggiore reale (pannello composto
   sul punto piu sfavorevole dello sfondo velato): Hellfire giorno ≈ 7:1
   (inchiostro seppia su pergamena composta, fondo quasi nero), Hellfire
   Notte ≈ 11,7:1, temi scuri ≈ 12,4:1, temi chiari ≈ 7,1:1. Il preset
   piatto (default) resta invariato. */
:root:not([data-preset="default"]):not([data-tema="scuro"]) .sezione,
:root:not([data-preset="default"]):not([data-tema="scuro"]) .profilo-sezione {
  background: color-mix(in srgb, var(--c-panel) 72%, transparent);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}
:root:not([data-preset="default"])[data-tema="scuro"] .sezione,
:root:not([data-preset="default"])[data-tema="scuro"] .profilo-sezione {
  background: color-mix(in srgb, var(--c-panel) 69%, transparent);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
}

/* ===== Hellfire Club: pannelli in vetro smerigliato (v4.140.0) =====
   Niente piu effetto latte: i pannelli Hellfire diventano vetro come su
   macOS/iOS — blur forte (16px) e saturazione 1.2, cosi lo sfondo si
   vede attraverso e colora il vetro invece di sparire sotto una lastra
   chiara piatta.
   - Giorno: pergamena al 65% con sopra un velo luminoso da vetro (20%);
     il velo tiene il contrasto dell'inchiostro seppia sul caso peggiore
     reale (sfondo velato e sfocato a 16px, misurato sull'immagine
     hellfire.jpg): testo principale >= 7,1:1.
   - Notte: vetro scuro — marrone-nero (#1d130c) al 60%, bordo sottile
     chiaro rgba(255,255,255,0.12); testo pergamena invariato, contrasto
     sul caso peggiore reale (hellfire-notte.jpg) >= 12,7:1 per il testo
     principale e >= 7,1:1 per il secondario.
   Le regole generiche sopra restano per gli altri preset. */
:root[data-preset="hellfire"]:not([data-tema="scuro"]) .sezione,
:root[data-preset="hellfire"]:not([data-tema="scuro"]) .profilo-sezione {
  background:
    linear-gradient(rgba(255, 246, 222, 0.20), rgba(255, 246, 222, 0.20)),
    color-mix(in srgb, var(--c-panel) 65%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
}
:root[data-preset="hellfire"][data-tema="scuro"] .sezione,
:root[data-preset="hellfire"][data-tema="scuro"] .profilo-sezione {
  background: color-mix(in srgb, var(--c-panel) 60%, transparent);
  -webkit-backdrop-filter: blur(16px) saturate(1.2);
  backdrop-filter: blur(16px) saturate(1.2);
  border-color: rgba(255, 255, 255, 0.12);
  outline: 1px solid rgba(255, 255, 255, 0.12);
  outline-offset: -1px;
}

/* ===== Underdark: pannelli piu traslucidi (v4.141.1) =====
   Solo per questo preset i pannelli scendono al 46% con blur forte,
   cosi la grotta e i funghi luminosi si intravedono anche dietro la
   scheda. L'inchiostro e quasi bianco (#e6e2f2) e la scena dietro,
   sfocata a 14px, resta scura: il contrasto del testo principale
   resta alto (caso peggiore sui bagliori dei funghi ~8:1). */
:root[data-preset="underdark"][data-tema="scuro"] .sezione,
:root[data-preset="underdark"][data-tema="scuro"] .profilo-sezione {
  /* !important: la sezione Profilo porta il fondo pieno inline
     (styles.panel) e senza perderebbe contro lo stile inline. */
  background: color-mix(in srgb, var(--c-panel) 46%, transparent) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
}
:root[data-preset="underdark"][data-tema="scuro"] .blocco-car,
:root[data-preset="underdark"][data-tema="scuro"] .riquadro-pf,
:root[data-preset="underdark"][data-tema="scuro"] .vital-box {
  background: color-mix(in srgb, var(--c-panel) 46%, transparent) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
}

/* ===== Vetro smerigliato su TUTTI i temi (v4.141.5) =====
   Richiesta di Samuele (2026-12-21): il trattamento dei pannelli
   dell'Underdark notte — traslucidi e smerigliati sopra lo sfondo
   ambientale — vale per ogni ambientazione, giorno e notte. Ogni tema
   tiene i suoi colori: il vetro usa il --c-panel del tema stesso.
   Leggibilita': di notte vetro scuro al 46% come l'Underdark (testo
   chiaro su scena sfocata); di giorno vetro chiaro piu' coprente
   (62%) perche' dietro ci sono scene luminose. Le regole specifiche
   di preset (Underdark 46%, Hellfire notte 60%) hanno specificita'
   maggiore e restano invariate; i pannelli con fondo inline pieno
   vengono coperti dal !important, come gia' per l'Underdark. */
:root[data-tema="scuro"] .sezione,
:root[data-tema="scuro"] .profilo-sezione,
:root[data-tema="scuro"] .pm-anagrafica-pannello {
  background: color-mix(in srgb, var(--c-panel) 46%, transparent) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
}
:root[data-tema="scuro"] .blocco-car,
:root[data-tema="scuro"] .riquadro-pf,
:root[data-tema="scuro"] .vital-box {
  background: color-mix(in srgb, var(--c-panel) 46%, transparent) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.3);
  backdrop-filter: blur(14px) saturate(1.3);
}
:root[data-tema="chiaro"] .sezione,
:root[data-tema="chiaro"] .profilo-sezione,
:root[data-tema="chiaro"] .pm-anagrafica-pannello {
  background: color-mix(in srgb, var(--c-panel) 62%, transparent) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.15);
  backdrop-filter: blur(14px) saturate(1.15);
}
:root[data-tema="chiaro"] .blocco-car,
:root[data-tema="chiaro"] .riquadro-pf,
:root[data-tema="chiaro"] .vital-box {
  background: color-mix(in srgb, var(--c-panel) 62%, transparent) !important;
  -webkit-backdrop-filter: blur(14px) saturate(1.15);
  backdrop-filter: blur(14px) saturate(1.15);
}

/* ===== Underdark: luminescenza sulle parti colorate (v4.141.2) =====
   Richiesta di Samuele: in questo tema anche le parti colorate della
   scheda brillano come organismi bioluminescenti, ognuna nel suo
   colore. Solo preset Underdark in tema scuro (la notte perenne che
   il preset forza da solo): gli altri temi non cambiano, e le parti
   non colorate (testi normali, fondi dei pannelli) restano come sono.
   Niente pulsazione sulle ombre dei riquadri: le ombre base sono
   !important e una keyframe su box-shadow verrebbe ignorata dal
   browser; l'unica pulsazione, lentissima (6s) e appena percettibile,
   e sul text-shadow dei titoli di sezione, spenta con le animazioni
   statiche e con prefers-reduced-motion. */
/* Card Caratteristiche: alone esterno nel colore della caratteristica
   (--car, gia impostata per-card dalle regole .car-colore) e alone
   anche sul modificatore grande. Al passaggio del cursore l'alone
   cresce, come da regola base. */
:root[data-preset="underdark"][data-tema="scuro"] .blocco-car.car-colore {
  box-shadow: 0 4px 14px -2px rgba(0, 0, 0, 0.45),
              inset 0 1px 0 color-mix(in srgb, var(--car) 30%, transparent),
              0 0 14px -2px color-mix(in srgb, var(--car) 45%, transparent),
              0 0 34px -4px color-mix(in srgb, var(--car) 26%, transparent) !important;
}
:root[data-preset="underdark"][data-tema="scuro"] .blocco-car.car-colore:hover {
  box-shadow: 0 7px 22px -2px color-mix(in srgb, var(--car) 48%, transparent),
              inset 0 1px 0 color-mix(in srgb, var(--car) 42%, transparent),
              inset 0 0 0 1px color-mix(in srgb, var(--car) 28%, transparent),
              0 0 22px 0 color-mix(in srgb, var(--car) 55%, transparent),
              0 0 48px -4px color-mix(in srgb, var(--car) 30%, transparent) !important;
}
:root[data-preset="underdark"][data-tema="scuro"] .blocco-car.car-colore .car-modificatore {
  text-shadow: 0 0 12px color-mix(in srgb, var(--car) 60%, transparent);
}
/* Barra dei Punti Ferita: alone verde da fungo luminoso intorno alla
   barra (l'ombra della barra e inline: serve !important). */
:root[data-preset="underdark"][data-tema="scuro"] .profilo-barra-vita {
  box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.85), 0 2px 8px rgba(0, 0, 0, 0.35),
              0 0 16px 1px rgba(46, 213, 115, 0.45),
              0 0 38px 2px rgba(46, 213, 115, 0.20) !important;
}
/* Pulsanti colorati Danno/Cura (pillole nella barra PF e bottoni nelle
   Azioni): alone a riposo nel loro colore; al passaggio del cursore
   restano le regole base, gia piu forti. */
:root[data-preset="underdark"][data-tema="scuro"] .btn-danno-pillola:not(:hover) {
  box-shadow: 0 0 10px rgba(var(--c-danno-rgb), 0.38), inset 0 0 4px rgba(var(--c-danno-rgb), 0.15) !important;
}
:root[data-preset="underdark"][data-tema="scuro"] .btn-cura-pillola:not(:hover) {
  box-shadow: 0 0 10px rgba(var(--c-cura-rgb), 0.38), inset 0 0 4px rgba(var(--c-cura-rgb), 0.15) !important;
}
:root[data-preset="underdark"][data-tema="scuro"] .btn-danno-azione:not(:hover) {
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4), 0 0 12px rgba(var(--c-danno-rgb), 0.35), inset 0 0 6px rgba(var(--c-danno-rgb), 0.2) !important;
}
:root[data-preset="underdark"][data-tema="scuro"] .btn-cura-azione:not(:hover) {
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4), 0 0 12px rgba(var(--c-cura-rgb), 0.35), inset 0 0 6px rgba(var(--c-cura-rgb), 0.2) !important;
}
/* Pallini di competenza accesi (●/★/✦: la classe .pallino-acceso la
   mette il componente solo quando la competenza e attiva): alone
   dorato piu forte di quello base. */
:root[data-preset="underdark"][data-tema="scuro"] .pallino-acceso {
  text-shadow: 0 0 7px color-mix(in srgb, var(--c-gold) 85%, transparent),
               0 0 15px color-mix(in srgb, var(--c-gold) 45%, transparent) !important;
}
/* Titoli di sezione ed etichette dei riquadri vitali: alone dorato
   lieve; sui titoli di sezione respira lentissimo (vedi nota sopra). */
:root[data-preset="underdark"][data-tema="scuro"] .sezione-titolo-testo {
  text-shadow: 0 0 10px color-mix(in srgb, var(--c-gold) 38%, transparent), 0 1px 6px rgba(0, 0, 0, 0.8);
}
:root[data-preset="underdark"][data-tema="scuro"] .vital-box > div:first-child {
  text-shadow: 0 0 9px color-mix(in srgb, var(--c-gold) 35%, transparent);
}
:root[data-preset="underdark"][data-tema="scuro"]:not([data-animazioni="statico"]) .sezione-titolo-testo {
  animation: underdark-lume-titoli 6s ease-in-out infinite alternate;
}
@keyframes underdark-lume-titoli {
  from { text-shadow: 0 0 8px color-mix(in srgb, var(--c-gold) 28%, transparent), 0 1px 6px rgba(0, 0, 0, 0.8); }
  to { text-shadow: 0 0 14px color-mix(in srgb, var(--c-gold) 50%, transparent), 0 1px 6px rgba(0, 0, 0, 0.8); }
}
@media (prefers-reduced-motion: reduce) {
  :root[data-preset="underdark"][data-tema="scuro"] .sezione-titolo-testo { animation: none !important; }
}

/* ===== Underdark: bioluminescenza respirante sui funghi dello sfondo (v4.141.3) =====
   Solo preset Underdark (sia underdark.jpg sia underdark-notte.jpg, stesse
   coordinate relative 16:9 in cover): overlay radiali morbidi in blend screen
   allineati ai gruppi di funghi in basso a sinistra, basso a destra e lungo
   cengia/lago/riva. Restano dentro #ambient-bg-layer (z-index: -1), sempre
   dietro i pannelli della scheda. Livello base gia piu luminoso dello sfondo
   nudo; respiro lento (16s / 18s / 20s) che aumenta gradualmente e poi torna
   stabile al livello base. Intensita ridotta in v4.141.4 su richiesta di Samuele
   («un po' meno luminosita»): base 0.38, picco 0.65 (riva 0.36/0.62). Con prefers-reduced-motion (o animazioni statiche)
   il bagliore resta statico al livello base. */
.underdark-funghi-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100vw, calc(100vh * 16 / 9));
  height: max(100vh, calc(100vw * 9 / 16));
  transform: translate(-50%, -50%);
  pointer-events: none;
  mix-blend-mode: screen;
}
.underdark-funghi-gruppo {
  position: absolute;
  inset: 0;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0.38;
  will-change: opacity;
}
.underdark-funghi-sx {
  background-image:
    radial-gradient(ellipse 13% 15% at 5.4% 66.5%, rgba(198, 96, 255, 0.72) 0%, rgba(154, 62, 245, 0.36) 36%, rgba(110, 40, 210, 0.12) 66%, transparent 100%),
    radial-gradient(ellipse 9% 12% at 2.5% 73.5%, rgba(182, 82, 255, 0.56) 0%, rgba(136, 52, 225, 0.24) 42%, transparent 100%),
    radial-gradient(ellipse 11% 14% at 8.6% 76.2%, rgba(72, 246, 232, 0.74) 0%, rgba(38, 206, 200, 0.36) 38%, rgba(24, 155, 175, 0.12) 68%, transparent 100%),
    radial-gradient(ellipse 9% 11% at 14.5% 84.5%, rgba(78, 242, 238, 0.54) 0%, rgba(36, 195, 205, 0.22) 45%, transparent 100%),
    radial-gradient(ellipse 21% 24% at 7% 75%, rgba(130, 140, 255, 0.18) 0%, rgba(70, 195, 220, 0.08) 52%, transparent 100%);
}
.underdark-funghi-dx {
  background-image:
    radial-gradient(ellipse 13% 15% at 93.2% 71%, rgba(196, 92, 255, 0.72) 0%, rgba(150, 58, 240, 0.36) 36%, rgba(108, 38, 208, 0.12) 66%, transparent 100%),
    radial-gradient(ellipse 10% 12% at 96.4% 78%, rgba(180, 78, 252, 0.54) 0%, rgba(132, 48, 220, 0.24) 44%, transparent 100%),
    radial-gradient(ellipse 12% 15% at 90.2% 82.2%, rgba(68, 245, 228, 0.74) 0%, rgba(34, 204, 198, 0.36) 38%, rgba(22, 152, 174, 0.12) 68%, transparent 100%),
    radial-gradient(ellipse 10% 11% at 83.5% 92.5%, rgba(76, 225, 255, 0.52) 0%, rgba(40, 175, 235, 0.20) 46%, transparent 100%),
    radial-gradient(ellipse 22% 25% at 91% 79%, rgba(120, 145, 255, 0.18) 0%, rgba(64, 195, 220, 0.08) 52%, transparent 100%);
}
.underdark-funghi-riva {
  background-image:
    radial-gradient(ellipse 9% 11% at 24.2% 62%, rgba(176, 110, 255, 0.52) 0%, rgba(78, 224, 235, 0.24) 40%, transparent 100%),
    radial-gradient(ellipse 9.5% 11.5% at 36.3% 77.5%, rgba(178, 96, 255, 0.52) 0%, rgba(98, 175, 245, 0.20) 44%, transparent 100%),
    radial-gradient(ellipse 8.5% 10% at 43.5% 69%, rgba(70, 238, 228, 0.44) 0%, rgba(38, 185, 200, 0.16) 48%, transparent 100%),
    radial-gradient(ellipse 8% 9.5% at 52.5% 71.5%, rgba(174, 108, 255, 0.44) 0%, rgba(116, 70, 220, 0.16) 46%, transparent 100%),
    radial-gradient(ellipse 8.5% 9% at 61% 81.5%, rgba(82, 235, 230, 0.40) 0%, rgba(48, 170, 205, 0.14) 48%, transparent 100%),
    radial-gradient(ellipse 9.5% 11.5% at 81.2% 69.2%, rgba(74, 240, 232, 0.54) 0%, rgba(150, 96, 245, 0.22) 44%, transparent 100%),
    radial-gradient(ellipse 9% 11% at 88.8% 56.8%, rgba(188, 96, 255, 0.50) 0%, rgba(130, 62, 225, 0.20) 44%, transparent 100%);
}
:root[data-preset="underdark"]:not([data-animazioni="statico"]) .underdark-funghi-sx {
  animation: underdark-funghi-respiro 16s cubic-bezier(0.37, 0, 0.63, 1) infinite;
}
:root[data-preset="underdark"]:not([data-animazioni="statico"]) .underdark-funghi-dx {
  animation: underdark-funghi-respiro 18s cubic-bezier(0.37, 0, 0.63, 1) -6s infinite;
}
:root[data-preset="underdark"]:not([data-animazioni="statico"]) .underdark-funghi-riva {
  animation: underdark-funghi-respiro-riva 20s cubic-bezier(0.37, 0, 0.63, 1) -11s infinite;
}
@keyframes underdark-funghi-respiro {
  0%, 24% { opacity: 0.38; }
  50% { opacity: 0.65; }
  76%, 100% { opacity: 0.38; }
}
@keyframes underdark-funghi-respiro-riva {
  0%, 26% { opacity: 0.36; }
  52% { opacity: 0.62; }
  78%, 100% { opacity: 0.36; }
}
@media (prefers-reduced-motion: reduce) {
  .underdark-funghi-gruppo {
    animation: none !important;
    opacity: 0.38;
  }
}

/* Azioni: i chip informativi (tempo, gittata, concentrazione, rituale)
   non si mostrano piu nella vista chiusa: i loro dati stanno nella riga
   riassuntiva sotto il nome. Restano i controlli funzionali (combo
   multiattacco e munizioni col suo pulsante). */
.attacchi-chips .chip-tempo,
.attacchi-chips .chip-gittata,
.attacchi-chips .chip-concentrazione,
.attacchi-chips .chip-rituale { display: none !important; }
.attacchi-riga { border-radius: 12px; }
.inventario-riga { border-radius: 12px; }

/* Braci animate sullo sfondo Hellfire (giorno e Notte): puntini di brace
   che salgono, stesso principio degli altri sfondi animati (solo
   transform/position animate, nessun repaint pesante). Spente con le
   animazioni statiche e con prefers-reduced-motion. */
.hellfire-braci {
  position: fixed; inset: 0; z-index: -1; pointer-events: none; opacity: 0.5;
  background-image:
    radial-gradient(2px 2px at 24px 40px, rgba(255, 150, 60, 0.85) 50%, rgba(255, 150, 60, 0) 52%),
    radial-gradient(1.6px 1.6px at 140px 110px, rgba(255, 110, 45, 0.8) 50%, rgba(255, 110, 45, 0) 52%),
    radial-gradient(2.4px 2.4px at 80px 190px, rgba(255, 185, 95, 0.7) 50%, rgba(255, 185, 95, 0) 52%),
    radial-gradient(1.6px 1.6px at 210px 230px, rgba(255, 125, 55, 0.8) 50%, rgba(255, 125, 55, 0) 52%),
    radial-gradient(2px 2px at 255px 70px, rgba(255, 165, 75, 0.7) 50%, rgba(255, 165, 75, 0) 52%);
  background-size: 220px 220px; background-repeat: repeat;
}
:root:not([data-animazioni="statico"]) .hellfire-braci {
  animation: braci-salgono 8s linear infinite, braci-luce 3.4s ease-in-out infinite alternate;
}
@keyframes braci-salgono { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -220px, 0); } }
@keyframes braci-salgono-vicine { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -300px, 0); } }
@keyframes braci-luce { from { opacity: 0.35; } to { opacity: 0.6; } }
@media (prefers-reduced-motion: reduce) {
  .hellfire-braci { animation: none !important; }
}

/* Particelle ambientali per tutte le ambientazioni (v4.140.5): un solo
   livello fisso a tutto schermo, stesso principio leggero delle braci
   Hellfire (solo background-position e opacity animate, nessun repaint
   pesante). Ogni ambientazione ha il suo tipo, coerente con la scena.
   Spente con le animazioni statiche e con prefers-reduced-motion. */
.sfondo-particelle {
  position: fixed; inset: 0; z-index: -1; pointer-events: none; background-repeat: repeat;
}
.particelle-braci {
  opacity: 0.45; background-size: 220px 220px;
  background-image:
    radial-gradient(2px 2px at 24px 40px, rgba(255, 150, 60, 0.85) 50%, rgba(255, 150, 60, 0) 52%),
    radial-gradient(1.6px 1.6px at 140px 110px, rgba(255, 110, 45, 0.8) 50%, rgba(255, 110, 45, 0) 52%),
    radial-gradient(2.4px 2.4px at 80px 190px, rgba(255, 185, 95, 0.7) 50%, rgba(255, 185, 95, 0) 52%),
    radial-gradient(1.6px 1.6px at 210px 230px, rgba(255, 125, 55, 0.8) 50%, rgba(255, 125, 55, 0) 52%),
    radial-gradient(2px 2px at 255px 70px, rgba(255, 165, 75, 0.7) 50%, rgba(255, 165, 75, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(255, 150, 60, 0.8) 50%, rgba(255, 150, 60, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(255, 150, 60, 0.8) 50%, rgba(255, 150, 60, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(255, 150, 60, 0.8) 50%, rgba(255, 150, 60, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(255, 150, 60, 0.8) 50%, rgba(255, 150, 60, 0) 52%);
}
.particelle-polvere {
  opacity: 0.35; background-size: 220px 220px;
  background-image:
    radial-gradient(1.6px 1.6px at 30px 60px, rgba(235, 215, 175, 0.8) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.2px 1.2px at 120px 150px, rgba(235, 215, 175, 0.7) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.8px 1.8px at 200px 90px, rgba(235, 215, 175, 0.75) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.2px 1.2px at 260px 210px, rgba(235, 215, 175, 0.7) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.5px 1.5px at 90px 250px, rgba(235, 215, 175, 0.75) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(235, 215, 175, 0.8) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(235, 215, 175, 0.8) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(235, 215, 175, 0.8) 50%, rgba(235, 215, 175, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(235, 215, 175, 0.8) 50%, rgba(235, 215, 175, 0) 52%);
}
.particelle-lucciole {
  opacity: 0.55; background-size: 220px 220px;
  background-image:
    radial-gradient(2px 2px at 40px 80px, rgba(190, 255, 130, 0.9) 50%, rgba(190, 255, 130, 0) 52%),
    radial-gradient(1.6px 1.6px at 150px 200px, rgba(255, 240, 150, 0.85) 50%, rgba(255, 240, 150, 0) 52%),
    radial-gradient(2.2px 2.2px at 230px 120px, rgba(170, 255, 120, 0.8) 50%, rgba(170, 255, 120, 0) 52%),
    radial-gradient(1.6px 1.6px at 90px 260px, rgba(255, 240, 150, 0.8) 50%, rgba(255, 240, 150, 0) 52%),
    radial-gradient(2px 2px at 275px 40px, rgba(190, 255, 130, 0.85) 50%, rgba(190, 255, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(190, 255, 130, 0.8) 50%, rgba(190, 255, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(190, 255, 130, 0.8) 50%, rgba(190, 255, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(190, 255, 130, 0.8) 50%, rgba(190, 255, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(190, 255, 130, 0.8) 50%, rgba(190, 255, 130, 0) 52%);
}
.particelle-spore {
  opacity: 0.4; background-size: 220px 220px;
  background-image:
    radial-gradient(2px 2px at 50px 100px, rgba(160, 220, 130, 0.8) 50%, rgba(160, 220, 130, 0) 52%),
    radial-gradient(1.6px 1.6px at 170px 60px, rgba(190, 230, 150, 0.75) 50%, rgba(190, 230, 150, 0) 52%),
    radial-gradient(2.4px 2.4px at 240px 180px, rgba(150, 210, 120, 0.7) 50%, rgba(150, 210, 120, 0) 52%),
    radial-gradient(1.6px 1.6px at 110px 230px, rgba(190, 230, 150, 0.75) 50%, rgba(190, 230, 150, 0) 52%),
    radial-gradient(2px 2px at 285px 270px, rgba(160, 220, 130, 0.8) 50%, rgba(160, 220, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(160, 220, 130, 0.8) 50%, rgba(160, 220, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(160, 220, 130, 0.8) 50%, rgba(160, 220, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(160, 220, 130, 0.8) 50%, rgba(160, 220, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(160, 220, 130, 0.8) 50%, rgba(160, 220, 130, 0) 52%);
}
.particelle-bolle {
  opacity: 0.4; background-size: 220px 220px;
  background-image:
    radial-gradient(2.2px 2.2px at 35px 120px, rgba(170, 235, 255, 0.85) 50%, rgba(170, 235, 255, 0) 52%),
    radial-gradient(1.6px 1.6px at 130px 40px, rgba(200, 245, 255, 0.8) 50%, rgba(200, 245, 255, 0) 52%),
    radial-gradient(2.6px 2.6px at 215px 200px, rgba(170, 235, 255, 0.75) 50%, rgba(170, 235, 255, 0) 52%),
    radial-gradient(1.6px 1.6px at 265px 90px, rgba(200, 245, 255, 0.8) 50%, rgba(200, 245, 255, 0) 52%),
    radial-gradient(2px 2px at 95px 275px, rgba(170, 235, 255, 0.8) 50%, rgba(170, 235, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(170, 235, 255, 0.8) 50%, rgba(170, 235, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(170, 235, 255, 0.8) 50%, rgba(170, 235, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(170, 235, 255, 0.8) 50%, rgba(170, 235, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(170, 235, 255, 0.8) 50%, rgba(170, 235, 255, 0) 52%);
}
.particelle-neve {
  opacity: 0.55; background-size: 220px 220px;
  background-image:
    radial-gradient(2.2px 2.2px at 25px 30px, rgba(255, 255, 255, 0.9) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.6px 1.6px at 110px 130px, rgba(255, 255, 255, 0.85) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(2.6px 2.6px at 190px 70px, rgba(255, 255, 255, 0.9) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.6px 1.6px at 250px 190px, rgba(255, 255, 255, 0.85) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(2px 2px at 70px 240px, rgba(255, 255, 255, 0.9) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.8px 1.8px at 285px 285px, rgba(255, 255, 255, 0.85) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(255, 255, 255, 0.8) 50%, rgba(255, 255, 255, 0) 52%);
}
.particelle-sabbia {
  opacity: 0.4; background-size: 220px 220px;
  background-image:
    radial-gradient(1.8px 1.8px at 20px 90px, rgba(230, 195, 110, 0.85) 50%, rgba(230, 195, 110, 0) 52%),
    radial-gradient(1.3px 1.3px at 100px 170px, rgba(230, 195, 110, 0.8) 50%, rgba(230, 195, 110, 0) 52%),
    radial-gradient(2px 2px at 180px 50px, rgba(240, 210, 130, 0.8) 50%, rgba(240, 210, 130, 0) 52%),
    radial-gradient(1.3px 1.3px at 240px 230px, rgba(230, 195, 110, 0.8) 50%, rgba(230, 195, 110, 0) 52%),
    radial-gradient(1.6px 1.6px at 285px 140px, rgba(240, 210, 130, 0.85) 50%, rgba(240, 210, 130, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(230, 195, 110, 0.8) 50%, rgba(230, 195, 110, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(230, 195, 110, 0.8) 50%, rgba(230, 195, 110, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(230, 195, 110, 0.8) 50%, rgba(230, 195, 110, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(230, 195, 110, 0.8) 50%, rgba(230, 195, 110, 0) 52%);
}
.particelle-pioggia {
  opacity: 0.35; background-size: 100px 220px;
  background-image:
    radial-gradient(1px 7px at 15px 40px, rgba(190, 215, 245, 0.85) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1px 6px at 55px 150px, rgba(190, 215, 245, 0.8) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1px 7px at 95px 90px, rgba(190, 215, 245, 0.85) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1px 6px at 35px 230px, rgba(190, 215, 245, 0.8) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1px 7px at 110px 265px, rgba(190, 215, 245, 0.85) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(190, 215, 245, 0.8) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(190, 215, 245, 0.8) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(190, 215, 245, 0.8) 50%, rgba(190, 215, 245, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(190, 215, 245, 0.8) 50%, rgba(190, 215, 245, 0) 52%);
}
.particelle-arcane {
  opacity: 0.5; background-size: 220px 220px;
  background-image:
    radial-gradient(2px 2px at 45px 70px, rgba(200, 150, 255, 0.9) 50%, rgba(200, 150, 255, 0) 52%),
    radial-gradient(1.6px 1.6px at 145px 170px, rgba(170, 110, 255, 0.85) 50%, rgba(170, 110, 255, 0) 52%),
    radial-gradient(2.4px 2.4px at 225px 100px, rgba(215, 170, 255, 0.8) 50%, rgba(215, 170, 255, 0) 52%),
    radial-gradient(1.6px 1.6px at 105px 255px, rgba(170, 110, 255, 0.85) 50%, rgba(170, 110, 255, 0) 52%),
    radial-gradient(2px 2px at 270px 215px, rgba(200, 150, 255, 0.9) 50%, rgba(200, 150, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 60px 30px, rgba(200, 150, 255, 0.8) 50%, rgba(200, 150, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 155px 205px, rgba(200, 150, 255, 0.8) 50%, rgba(200, 150, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 205px 150px, rgba(200, 150, 255, 0.8) 50%, rgba(200, 150, 255, 0) 52%),
    radial-gradient(1.7px 1.7px at 275px 95px, rgba(200, 150, 255, 0.8) 50%, rgba(200, 150, 255, 0) 52%);
}
.particelle-spore-luminose {
  /* Spore dell'Underdark (v4.141.0): più dense delle altre, bagliori
     viola/teal/ciano come i funghi luminosi dello sfondo. */
  opacity: 0.65; background-size: 220px 220px;
  background-image:
    radial-gradient(2.2px 2.2px at 30px 50px, rgba(190, 130, 255, 0.95) 50%, rgba(190, 130, 255, 0) 52%),
    radial-gradient(1.8px 1.8px at 90px 130px, rgba(90, 240, 220, 0.9) 50%, rgba(90, 240, 220, 0) 52%),
    radial-gradient(2.6px 2.6px at 150px 70px, rgba(120, 200, 255, 0.85) 50%, rgba(120, 200, 255, 0) 52%),
    radial-gradient(1.8px 1.8px at 200px 180px, rgba(190, 130, 255, 0.9) 50%, rgba(190, 130, 255, 0) 52%),
    radial-gradient(2.2px 2.2px at 55px 200px, rgba(90, 240, 220, 0.85) 50%, rgba(90, 240, 220, 0) 52%),
    radial-gradient(1.8px 1.8px at 120px 260px, rgba(160, 110, 255, 0.9) 50%, rgba(160, 110, 255, 0) 52%),
    radial-gradient(2.4px 2.4px at 185px 285px, rgba(120, 200, 255, 0.9) 50%, rgba(120, 200, 255, 0) 52%),
    radial-gradient(1.8px 1.8px at 250px 40px, rgba(90, 240, 220, 0.9) 50%, rgba(90, 240, 220, 0) 52%),
    radial-gradient(2px 2px at 275px 150px, rgba(190, 130, 255, 0.85) 50%, rgba(190, 130, 255, 0) 52%),
    radial-gradient(1.8px 1.8px at 20px 290px, rgba(120, 200, 255, 0.85) 50%, rgba(120, 200, 255, 0) 52%),
    radial-gradient(2px 2px at 230px 240px, rgba(160, 110, 255, 0.9) 50%, rgba(160, 110, 255, 0) 52%),
    radial-gradient(1.8px 1.8px at 300px 300px, rgba(90, 240, 220, 0.85) 50%, rgba(90, 240, 220, 0) 52%);
}
:root:not([data-animazioni="statico"]) .particelle-spore-luminose { animation: particelle-sali 18s linear infinite, particelle-luce 3.6s ease-in-out infinite alternate; }
:root:not([data-animazioni="statico"]) .particelle-braci { animation: particelle-sali 9s linear infinite, particelle-luce 3.4s ease-in-out infinite alternate; }
:root:not([data-animazioni="statico"]) .particelle-polvere { animation: particelle-sali 26s linear infinite; }
:root:not([data-animazioni="statico"]) .particelle-lucciole { animation: particelle-sali 19s linear infinite, particelle-luce 2.8s ease-in-out infinite alternate; }
:root:not([data-animazioni="statico"]) .particelle-spore { animation: particelle-sali 21s linear infinite, particelle-luce 4.2s ease-in-out infinite alternate; }
:root:not([data-animazioni="statico"]) .particelle-bolle { animation: particelle-sali 12s linear infinite; }
:root:not([data-animazioni="statico"]) .particelle-neve { animation: particelle-scendi 11s linear infinite; }
:root:not([data-animazioni="statico"]) .particelle-sabbia { animation: particelle-vento 7s linear infinite; }
:root:not([data-animazioni="statico"]) .particelle-pioggia { animation: particelle-pioggia 0.9s linear infinite; }
:root:not([data-animazioni="statico"]) .particelle-arcane { animation: particelle-sali 16s linear infinite, particelle-luce 3.8s ease-in-out infinite alternate; }
@keyframes particelle-sali { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, -220px, 0); } }
@keyframes particelle-scendi { from { transform: translate3d(0, -220px, 0); } to { transform: translate3d(0, 0, 0); } }
@keyframes particelle-vento { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(220px, 0, 0); } }
@keyframes particelle-pioggia { from { transform: translate3d(-100px, -220px, 0); } to { transform: translate3d(0, 0, 0); } }
@keyframes particelle-luce { from { opacity: 0.3; } to { opacity: 0.6; } }
@media (prefers-reduced-motion: reduce) {
  .sfondo-particelle { animation: none !important; }
}

/* Sfondi a layer (v4.141.13, richiesta di Samuele: «in tutti gli sfondi
   dove possibile»): sopra l'immagine di base — che resta INTATTA come
   piano lontano — stanno tre piani animati indipendenti: il glow
   dell'ambientazione che pulsa lento (fonti di luce/magia), un secondo
   piano di particelle piu' vicino (stesso tipo del lontano, piastrelle
   ingrandite con transform: scale e animazione piu' veloce) e la
   vignettatura di primo piano con deriva lentissima. Parallasse leggero:
   le variabili --par-mx/--par-my (mouse) e --par-sy (scroll), scritte da
   App.jsx, entrano nei transform con ampiezze diverse per piano (lontano
   quasi fermo, vicino piu' mobile). Solo transform/opacity (GPU),
   pointer-events: none, nessun impatto su layout e interazioni. Pausa a
   tab nascosta (data-pagina-nascosta); con animazioni statiche restano
   solo i piani fermi; con prefers-reduced-motion tutto spento. */
.sfondo-glow {
  position: fixed; inset: -30px; z-index: -1; pointer-events: none; opacity: 0.55;
  translate: calc(var(--par-mx, 0px) * 0.5) calc(var(--par-my, 0px) * 0.5);
}
:root:not([data-animazioni="statico"]) .sfondo-glow { animation: sfondo-glow-pulsa 7s ease-in-out infinite alternate; }
@keyframes sfondo-glow-pulsa { from { opacity: 0.36; } to { opacity: 0.74; } }
.sfondo-particelle {
  inset: -30px;
  translate: calc(var(--par-mx, 0px) * 0.3) calc(var(--par-my, 0px) * 0.3 + var(--par-sy, 0px));
}
.sfondo-particelle.particelle-vicine {
  translate: var(--par-mx, 0px) var(--par-my, 0px);
  scale: 1.35;
}
/* Il moto delle particelle sta sull'elemento interno: transform animata
   (GPU) invece di background-position (repaint continuo). L'interno e'
   piu' grande del piano di 240px per lato: le traslazioni da una
   piastrella (220px) restano sempre coperte e il loop e' senza cuciture. */
.particelle-interno {
  position: absolute; inset: -240px; background-repeat: repeat; pointer-events: none;
}
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-spore-luminose { animation-duration: 10s, 2.6s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-braci { animation-duration: 5.5s, 2.4s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-polvere { animation-duration: 15s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-lucciole { animation-duration: 11s, 2s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-spore { animation-duration: 12s, 3s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-bolle { animation-duration: 7s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-neve { animation-duration: 6.5s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-sabbia { animation-duration: 4.5s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-pioggia { animation-duration: 0.6s; }
:root:not([data-animazioni="statico"]) .particelle-vicine .particelle-arcane { animation-duration: 9s, 2.7s; }
.hellfire-braci {
  inset: -270px;
  translate: calc(var(--par-mx, 0px) * 0.3) calc(var(--par-my, 0px) * 0.3 + var(--par-sy, 0px));
}
.hellfire-braci-vicine {
  background-size: 300px 300px; opacity: 0.4;
  translate: var(--par-mx, 0px) var(--par-my, 0px);
  scale: 1.3;
}
:root:not([data-animazioni="statico"]) .hellfire-braci-vicine { animation-name: braci-salgono-vicine, braci-luce; animation-duration: 5.5s, 2.4s; }
.sfondo-vignetta {
  position: fixed; inset: -30px; z-index: -1; pointer-events: none;
  background:
    radial-gradient(115% 88% at 50% 42%, transparent 58%, rgba(0, 0, 0, 0.20) 100%),
    linear-gradient(to top, rgba(0, 0, 0, 0.15), transparent 24%);
  translate: calc(var(--par-mx, 0px) * -0.2) calc(var(--par-my, 0px) * -0.2);
}
:root:not([data-animazioni="statico"]) .sfondo-vignetta { animation: sfondo-deriva 30s ease-in-out infinite alternate; }
@keyframes sfondo-deriva { from { transform: translate3d(-5px, -3px, 0); } to { transform: translate3d(5px, 4px, 0); } }
:root[data-pagina-nascosta="si"] .sfondo-particelle,
:root[data-pagina-nascosta="si"] .hellfire-braci,
:root[data-pagina-nascosta="si"] .sfondo-glow,
:root[data-pagina-nascosta="si"] .sfondo-vignetta { animation-play-state: paused !important; }
@media (max-width: 700px) {
  .sfondo-particelle.particelle-vicine { scale: 1.2; }
}
@media (prefers-reduced-motion: reduce) {
  .sfondo-glow, .sfondo-vignetta { animation: none !important; }
  .sfondo-particelle, .hellfire-braci, .sfondo-glow, .sfondo-vignetta { transform: none !important; translate: none !important; scale: none !important; }
}

/* ===== Hellfire Club · stile «modulo TSR» (v4.141.16) =====
   Le due varianti selezionabili ispirate alle copertine Goodman Games
   di «Against the Cult of the Reptile God»: PERGAMENA (carta invecchiata
   oro-oliva, titoli a lastra bianchi su oro) e NOTTE VERDE (carbone e
   verde acido). Palette in tema.js (TEMA_MODULO_*), applicata da
   App.jsx; qui la materia da copertina: texture carta discreta, cornice
   interna a doppio bordo, banda rossa in alto, titoli a lastra, sigillo
   di classe a doppio anello, bollino versione a starburst. I selettori
   usano data-hf-variante (impostato solo per le due varianti), cosi
   Hellfire classico e gli altri temi non cambiano di una virgola. */

/* --- Pannelli: vetro su carta (Pergamena) / carbone (Notte Verde) --- */
:root[data-hf-variante="pergamena"] .sezione,
:root[data-hf-variante="pergamena"] .profilo-sezione {
  background:
    repeating-linear-gradient(0deg, rgba(125, 90, 51, 0.025) 0 2px, transparent 2px 5px),
    repeating-linear-gradient(90deg, rgba(125, 90, 51, 0.02) 0 2px, transparent 2px 6px),
    radial-gradient(120% 90% at 50% 0%, rgba(255, 246, 222, 0.35), rgba(255, 246, 222, 0) 55%),
    color-mix(in srgb, var(--c-panel) 88%, transparent);
  -webkit-backdrop-filter: blur(10px) saturate(1.1);
  backdrop-filter: blur(10px) saturate(1.1);
}
:root[data-hf-variante="notte-verde"] .sezione,
:root[data-hf-variante="notte-verde"] .profilo-sezione {
  background:
    repeating-linear-gradient(0deg, rgba(242, 241, 227, 0.014) 0 2px, transparent 2px 5px),
    radial-gradient(120% 90% at 50% 0%, rgba(163, 212, 38, 0.05), rgba(163, 212, 38, 0) 55%),
    color-mix(in srgb, var(--c-panel) 88%, transparent);
  -webkit-backdrop-filter: blur(10px) saturate(1.1);
  backdrop-filter: blur(10px) saturate(1.1);
}

/* --- Cornice interna a doppio bordo, da copertina di modulo --- */
:root[data-hf-variante] .sezione,
:root[data-hf-variante] .profilo-sezione {
  outline: 1px solid color-mix(in srgb, var(--c-border) 75%, transparent);
  outline-offset: -6px;
}
:root[data-hf-variante] .ritratto-box {
  border-radius: 6px;
  outline: 1.5px solid color-mix(in srgb, var(--c-gold-dark) 80%, transparent);
  outline-offset: -9px;
}

/* --- Riquadri vitali e blocchi caratteristica in tinta variante --- */
:root[data-hf-variante="pergamena"] .riquadro-pf,
:root[data-hf-variante="pergamena"] .vital-box {
  background: radial-gradient(ellipse 90% 60% at 50% 0%, #fbf3dd 0%, var(--c-panel) 80%) !important;
}
:root[data-hf-variante="pergamena"] .blocco-car {
  background: radial-gradient(ellipse 90% 45% at 50% 0%, rgba(255, 138, 42, 0.12) 0%, rgba(249, 240, 218, 0) 78%), var(--c-panel) !important;
}
:root[data-hf-variante="notte-verde"] .riquadro-pf,
:root[data-hf-variante="notte-verde"] .vital-box,
:root[data-hf-variante="notte-verde"] .blocco-car {
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(163, 212, 38, 0.07), rgba(0, 0, 0, 0) 55%),
    color-mix(in srgb, var(--c-panel) 72%, transparent) !important;
  -webkit-backdrop-filter: blur(12px) saturate(1.15);
  backdrop-filter: blur(12px) saturate(1.15);
}

/* --- Banda rossa in alto, stile logo classico --- */
:root[data-hf-variante] .barra-superiore-fissa {
  background: linear-gradient(180deg, #b01a24 0%, #96131d 55%, #7d1019 100%) !important;
  border-color: #d8b25c !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 240, 200, 0.35), inset 0 -1px 0 rgba(0, 0, 0, 0.35) !important;
}
:root[data-hf-variante] .barra-superiore-fissa { --c-bordo-barra: rgba(247, 234, 210, 0.55); }
:root[data-hf-variante] .barra-superiore-fissa .hellfire-stemma {
  background: rgba(21, 13, 8, 0.28);
  border-color: rgba(247, 234, 210, 0.65);
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
:root[data-hf-variante] .barra-superiore-fissa .hellfire-stemma-nome select,
:root[data-hf-variante] .barra-superiore-fissa .hellfire-stemma-nome-testo,
:root[data-hf-variante] .barra-superiore-fissa .hellfire-stemma-nome-input,
:root[data-hf-variante] .barra-superiore-fissa .hellfire-stemma-edizione {
  color: #fdf6e3;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
}

/* --- Titoli di sezione: «a lastra» in Pergamena, puliti in Notte Verde --- */
:root[data-hf-variante="pergamena"] .sezione-titolo-testo {
  background: linear-gradient(180deg, #a5854a 0%, #8a6d3b 70%, #7d6234 100%);
  color: #fff8ea;
  padding: 3px 18px 4px;
  border: 1px solid #6e5626;
  border-radius: 3px;
  text-shadow: 0 1px 2px rgba(43, 30, 8, 0.6);
  box-shadow: inset 0 0 0 1px rgba(255, 248, 234, 0.35), 0 1px 3px rgba(43, 30, 8, 0.35);
}
/* Notte Verde (v4.141.18): via il riquadro intorno al titolo — la
   lastra carbone con bordo verde acido sembrava un tasto (Samuele,
   22/12: «Togli il riquadro, resta solo il titolo»). Resta solo il
   titolo pulito, testo font e colore invariati, come le altre
   sezioni: niente sfondo, bordo, ombra ne imbottitura da lastra. */
:root[data-hf-variante="notte-verde"] .sezione-titolo-testo {
  color: #b7f04a;
}
:root[data-hf-variante] .sezione:hover .sezione-titolo-testo,
:root[data-hf-variante] .profilo-sezione:hover .sezione-titolo-testo {
  color: inherit;
}
:root[data-hf-variante="pergamena"] .sezione:hover .sezione-titolo-testo,
:root[data-hf-variante="pergamena"] .profilo-sezione:hover .sezione-titolo-testo { color: #fff8ea; }
:root[data-hf-variante="notte-verde"] .sezione:hover .sezione-titolo-testo,
:root[data-hf-variante="notte-verde"] .profilo-sezione:hover .sezione-titolo-testo { color: #b7f04a; }

/* Le sezioni compatte della colonna sinistra (Competenze, Risorse)
   tengono i loro titoli piatti in inchiostro, senza lastra: sono
   etichette piccole, la banda le appesantirebbe e in Pergamena
   l'inchiostro scuro sulla banda oro scenderebbe sotto il contrasto. */
:root[data-hf-variante] .profilo-col-sinistra .sezione-titolo-testo,
:root[data-hf-variante] .competenze-tier-2 .sezione-titolo-testo,
:root[data-hf-variante] .risorse-tier-3 .sezione-titolo-testo,
:root[data-hf-variante] .profilo-competenze-box .sezione-titolo-testo,
:root[data-hf-variante] .profilo-risorse-box .sezione-titolo-testo {
  background: none !important;
  border-color: transparent !important;
  box-shadow: none !important;
  text-shadow: none !important;
  padding: 0 !important;
}

/* --- Etichette piccole in maiuscoletto da vecchio manuale --- */
:root[data-hf-variante] .car-header-label,
:root[data-hf-variante] .vital-box > div:first-child,
:root[data-hf-variante] .btn-danno-azione,
:root[data-hf-variante] .btn-cura-azione,
:root[data-hf-variante] .campo-modulo-label,
:root[data-hf-variante] .sottosezione-titolo {
  font-family: 'IM Fell English' !important;
  font-variant: small-caps;
  letter-spacing: 0.02em;
}

/* --- Sigillo di classe a doppio anello --- */
:root[data-hf-variante] .hellfire-stemma-medaglione {
  box-shadow: 0 0 0 2px var(--c-panel), 0 0 0 3.5px var(--hf-acc, #8c2b1d), inset 0 0 6px rgba(125, 90, 51, 0.35), 0 0 10px rgba(255, 84, 20, 0.22);
}
:root[data-hf-variante="notte-verde"] .hellfire-stemma-medaglione {
  background: radial-gradient(circle at 50% 32%, rgba(183, 240, 74, 0.16) 0%, rgba(0, 0, 0, 0.3) 80%);
  color: color-mix(in srgb, var(--hf-acc, #8c2b1d) 45%, #e9f5c8);
}

/* --- Stemma fuori dalla banda (scheda) in Notte Verde: vetro carbone --- */
:root[data-hf-variante="notte-verde"] .hellfire-stemma {
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(163, 212, 38, 0.07), rgba(0, 0, 0, 0) 55%),
    color-mix(in srgb, var(--c-panel) 72%, transparent);
}
:root[data-hf-variante="notte-verde"] .hellfire-stemma-nome select,
:root[data-hf-variante="notte-verde"] .hellfire-stemma-nome-testo,
:root[data-hf-variante="notte-verde"] .hellfire-stemma-nome-input,
:root[data-hf-variante="notte-verde"] .hellfire-stemma-edizione {
  color: #f2f1e3;
}

/* --- Bollino versione a starburst «edizione espansa» (con misura) --- */
:root[data-hf-variante] .versione-watermark-discreta {
  padding: 9px 7px !important;
  font-weight: 700;
  letter-spacing: 0.3px;
  transform: rotate(-6deg);
  clip-path: polygon(50% 0%, 59% 12%, 72% 6%, 76% 19%, 90% 16%, 90% 30%, 100% 36%, 94% 48%, 100% 59%, 89% 65%, 90% 79%, 77% 80%, 74% 94%, 62% 89%, 54% 100%, 45% 90%, 32% 97%, 29% 84%, 15% 86%, 15% 72%, 3% 66%, 9% 55%, 2% 43%, 13% 36%, 13% 22%, 26% 22%, 31% 8%, 42% 14%);
}
:root[data-hf-variante="pergamena"] .versione-watermark-discreta {
  background: #a31621 !important;
  color: #fff8ea !important;
  opacity: 0.95;
}
:root[data-hf-variante="notte-verde"] .versione-watermark-discreta {
  background: #a3d426 !important;
  color: #171713 !important;
  opacity: 0.95;
}


`;
