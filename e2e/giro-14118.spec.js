// Giro v4.141.18 — Hellfire «Modulo Notte Verde»: via il riquadro
// intorno ai titoli di sezione (Samuele, 22/12: «Togli il riquadro,
// resta solo il titolo» — la lastra carbone con bordo verde acido
// sembrava un tasto). I titoli .sezione-titolo-testo in Notte Verde
// sono testo pulito verde acido: niente sfondo, bordo ne ombra da
// lastra, colore invariato. Pergamena invariata: titolo bianco su
// banda oro piena (non un riquadro vuoto con bordo).
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function impostaPreset(page, preset) {
  await page.addInitScript((p) => {
    localStorage.setItem('scheda-interattiva:preset-colori', p);
  }, preset);
  await apriScheda(page);
}

async function attivaManualeAraldi(page) {
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch {}
  });
}

async function stileTitolo(page, testo) {
  const titolo = page.locator('.sezione-titolo-testo', { hasText: testo }).first();
  await titolo.scrollIntoViewIfNeeded();
  return titolo.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      color: cs.color,
      bg: cs.backgroundImage,
      bordoW: cs.borderTopWidth,
      shadow: cs.boxShadow,
      pad: cs.paddingTop,
    };
  });
}

test.describe('Giro v4.141.18 — Notte Verde senza riquadro sui titoli', () => {
  test('Titoli puliti in Notte Verde: niente sfondo, bordo ne ombra; colore invariato', async ({ page }) => {
    await impostaPreset(page, 'hellfire-notte-verde');
    expect(await page.evaluate(() => document.documentElement.dataset.hfVariante)).toBe('notte-verde');
    // Piu titoli di sezione diversi: la classe e condivisa, la pulizia
    // deve valere per tutti.
    for (const testo of ['Azioni', 'Magia']) {
      const s = await stileTitolo(page, testo);
      expect(s.color).toBe('rgb(183, 240, 74)');
      expect(s.bg).toBe('none');
      expect(s.bordoW).toBe('0px');
      expect(s.shadow).toBe('none');
      expect(s.pad).toBe('0px');
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/giro-14118-notte-verde-scheda.png' });
  });

  test('Sezione Poteri in Notte Verde: titolo POTERI senza riquadro (screenshot)', async ({ page }) => {
    await attivaManualeAraldi(page);
    await page.addInitScript((p) => {
      localStorage.setItem('scheda-interattiva:preset-colori', p);
    }, 'hellfire-notte-verde');
    await apriScheda(page);
    await page.getByRole('button', { name: 'Da modello' }).click();
    const elenco = page.getByTestId('modelli-poteri');
    await elenco.getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
    await expect(page.getByTestId('araldi-pannello')).toBeVisible();
    // Il titolo della sezione Poteri vero e proprio (data-testid
    // poteri-titolo): un locator generico prenderebbe prima il box
    // compatto POTERI della colonna sinistra, che e un altro titolo.
    const titoloPoteri = page.getByTestId('poteri-titolo').locator('.sezione-titolo-testo');
    await titoloPoteri.scrollIntoViewIfNeeded();
    const s = await titoloPoteri.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { color: cs.color, bg: cs.backgroundImage, bordoW: cs.borderTopWidth, shadow: cs.boxShadow, pad: cs.paddingTop };
    });
    expect(s.color).toBe('rgb(183, 240, 74)');
    expect(s.bg).toBe('none');
    expect(s.bordoW).toBe('0px');
    await page.getByTestId('araldi-pannello').scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await page.screenshot({ path: 'test-results/giro-14118-notte-verde-poteri.png' });
  });

  test('Pergamena invariata: titolo bianco su banda oro piena', async ({ page }) => {
    await impostaPreset(page, 'hellfire-pergamena');
    const s = await stileTitolo(page, 'Azioni');
    expect(s.color).toBe('rgb(255, 248, 234)');
    expect(s.bg).toContain('rgb(165, 133, 74)');
  });
});
