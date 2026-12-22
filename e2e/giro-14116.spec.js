// Giro v4.141.16 — Hellfire Club in stile «modulo TSR»: due varianti
// selezionabili (Modulo Pergamena / Modulo Notte Verde) su tutta l'app.
// Verifiche: preset e variante attivi, palette da copertina applicata,
// braci di famiglia, banda rossa, titoli a lastra, contrasti dei testi
// principali >= 4,5:1 calcolati sulle variabili reali, screenshot.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function impostaPreset(page, preset) {
  await page.addInitScript((p) => {
    localStorage.setItem('scheda-interattiva:preset-colori', p);
  }, preset);
  await apriScheda(page);
}

function rapportoContrasto(page) {
  return page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    const varr = (n) => cs.getPropertyValue(n).trim();
    const lum = (hex) => {
      const m = /^#?([0-9a-f]{6})$/i.exec(hex);
      if (!m) return null;
      const n = parseInt(m[1], 16);
      const f = (v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f((n >> 16) & 255) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255);
    };
    const ratio = (a, b) => {
      const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
      return l1 == null || l2 == null ? null : (l1 + 0.05) / (l2 + 0.05);
    };
    return {
      preset: document.documentElement.dataset.preset,
      variante: document.documentElement.dataset.hfVariante || null,
      panel: varr('--c-panel'),
      inkSuPanel: ratio(varr('--c-ink'), varr('--c-panel')),
      inkDimSuPanel: ratio(varr('--c-ink-dim'), varr('--c-panel')),
      inkDimSuPanelLight: ratio(varr('--c-ink-dim'), varr('--c-panel-light')),
      titleSuPanel: ratio(varr('--c-title'), varr('--c-panel')),
      redSuPanel: ratio(varr('--c-red'), varr('--c-panel')),
    };
  });
}

test.describe('Giro v4.141.16 — Hellfire modulo TSR', () => {
  test('Modulo Pergamena: variante attiva, palette pergamena, banda rossa, titoli bianchi su oro, contrasti ok', async ({ page }) => {
    await impostaPreset(page, 'hellfire-pergamena');
    const dati = await rapportoContrasto(page);
    expect(dati.preset).toBe('hellfire-pergamena');
    expect(dati.variante).toBe('pergamena');
    expect(dati.panel.toLowerCase()).toBe('#f5ead0');
    expect(dati.inkSuPanel).toBeGreaterThan(7);
    expect(dati.inkDimSuPanel).toBeGreaterThan(4.5);
    expect(dati.inkDimSuPanelLight).toBeGreaterThan(4.5);
    expect(dati.titleSuPanel).toBeGreaterThan(4.5);
    expect(dati.redSuPanel).toBeGreaterThan(4.5);
    // Braci di famiglia Hellfire.
    await expect(page.locator('.hellfire-braci')).toHaveCount(2);
    // Banda rossa in alto.
    const barra = await page.locator('.barra-superiore-fissa').first().evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(barra).toContain('rgb(176, 26, 36)');
    // Titolo di sezione a lastra: testo bianco su banda oro (un titolo
    // principale, non le etichette compatte della colonna sinistra).
    const titolo = page.locator('.sezione-titolo-testo', { hasText: 'Azioni' }).first();
    await titolo.scrollIntoViewIfNeeded();
    const stileTitolo = await titolo.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { color: cs.color, bg: cs.backgroundImage };
    });
    expect(stileTitolo.color).toBe('rgb(255, 248, 234)');
    expect(stileTitolo.bg).toContain('rgb(165, 133, 74)');
    // Bollino versione a starburst.
    const wm = await page.locator('.versione-watermark-discreta').evaluate((el) => {
      const cs = getComputedStyle(el);
      return { clip: cs.clipPath, bg: cs.backgroundColor, testo: el.textContent };
    });
    expect(wm.clip).toContain('polygon');
    expect(wm.bg).toBe('rgb(163, 22, 33)');
    expect(wm.testo).toMatch(/4.141.[0-9]+/); // versione corrente (era 4.141.16 al giro 14116)

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/giro-14116-pergamena-scheda.png' });
    await titolo.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'test-results/giro-14116-pergamena-sezione.png' });
  });

  test('Modulo Notte Verde: variante attiva, palette carbone, titoli verde acido, contrasti ok', async ({ page }) => {
    await impostaPreset(page, 'hellfire-notte-verde');
    const dati = await rapportoContrasto(page);
    expect(dati.preset).toBe('hellfire-notte-verde');
    expect(dati.variante).toBe('notte-verde');
    expect(dati.panel.toLowerCase()).toBe('#1d1d1b');
    expect(dati.inkSuPanel).toBeGreaterThan(7);
    expect(dati.inkDimSuPanel).toBeGreaterThan(4.5);
    expect(dati.inkDimSuPanelLight).toBeGreaterThan(4.5);
    expect(dati.titleSuPanel).toBeGreaterThan(4.5);
    expect(dati.redSuPanel).toBeGreaterThan(4.5);
    await expect(page.locator('.hellfire-braci')).toHaveCount(2);
    const barra = await page.locator('.barra-superiore-fissa').first().evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(barra).toContain('rgb(176, 26, 36)');
    const titolo = page.locator('.sezione-titolo-testo', { hasText: 'Azioni' }).first();
    await titolo.scrollIntoViewIfNeeded();
    const stileTitolo = await titolo.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { color: cs.color, bg: cs.backgroundImage, bordo: cs.borderTopWidth };
    });
    expect(stileTitolo.color).toBe('rgb(183, 240, 74)');
    // v4.141.18: via il riquadro intorno al titolo — niente sfondo ne bordo.
    expect(stileTitolo.bg).toBe('none');
    expect(stileTitolo.bordo).toBe('0px');
    const wm = await page.locator('.versione-watermark-discreta').evaluate((el) => {
      const cs = getComputedStyle(el);
      return { clip: cs.clipPath, bg: cs.backgroundColor };
    });
    expect(wm.clip).toContain('polygon');
    expect(wm.bg).toBe('rgb(163, 212, 38)');

    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/giro-14116-notte-verde-scheda.png' });
    await titolo.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'test-results/giro-14116-notte-verde-sezione.png' });
  });

  test('Mobile: le due varianti si applicano anche a 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await impostaPreset(page, 'hellfire-pergamena');
    let dati = await rapportoContrasto(page);
    expect(dati.variante).toBe('pergamena');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/giro-14116-pergamena-mobile.png' });
  });

  test('Mobile Notte Verde a 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await impostaPreset(page, 'hellfire-notte-verde');
    const dati = await rapportoContrasto(page);
    expect(dati.variante).toBe('notte-verde');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/giro-14116-notte-verde-mobile.png' });
  });

  test('Hellfire classico invariato: nessuna variante modulo attiva', async ({ page }) => {
    await impostaPreset(page, 'hellfire');
    const dati = await rapportoContrasto(page);
    expect(dati.preset).toBe('hellfire');
    expect(dati.variante).toBeNull();
    await expect(page.locator('.hellfire-braci')).toHaveCount(2);
    const titolo = page.locator('.sezione-titolo-testo', { hasText: 'Azioni' }).first();
    await titolo.scrollIntoViewIfNeeded();
    const bg = await titolo.evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(bg === 'none' || !bg.includes('rgb(165, 133, 74)')).toBeTruthy();
  });
});
