// Giro v4.141.19 — Inventario: (1) le righe dello Zaino entrano A VISTA,
// senza scorrere a destra (Samuele, 22/12: i nomi erano tagliati sul bordo
// e i controlli uscivano dal pannello): tabella a layout fisso, nome a
// capo, quantita/sintonia/peso/azioni sempre dentro il pannello.
// (2) Manichino piu curato: figura generica in armatura completa con
// finitura metallica a gradiente (elmo con visiera, spallacci a lame,
// medaglione, mantello, pedana) — mai le sembianze di un PG specifico.
import { test, expect } from '@playwright/test';
import { apriScheda, scrollaA } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function apriInventario(page) {
  await apriScheda(page);
  await scrollaA(page, 'h3', 'Inventario');
}

async function geometriaZaino(page) {
  return page.evaluate(() => {
    const pannello = document.querySelector('[data-testid="pannello-zaino"]');
    const wrap = pannello.querySelector('.inventario-wrap');
    const p = pannello.getBoundingClientRect();
    const righe = Array.from(pannello.querySelectorAll('tr.inventario-riga')).map((tr) => {
      const r = tr.getBoundingClientRect();
      const celle = Array.from(tr.children).map((td) => {
        const b = td.getBoundingClientRect();
        return { sinistra: b.left, destra: b.right };
      });
      const nome = tr.querySelector('.oggetto-nome');
      const nb = nome ? nome.getBoundingClientRect() : null;
      return {
        sinistra: r.left,
        destra: r.right,
        celle,
        nomeTesto: nome ? nome.textContent.trim() : '',
        nomeSinistra: nb ? nb.left : null,
        nomeDestra: nb ? nb.right : null,
        nomeScrollW: nome ? nome.scrollWidth : 0,
        nomeClientW: nome ? nome.clientWidth : 0,
      };
    });
    return {
      pannelloSinistra: p.left,
      pannelloDestra: p.right,
      wrapScrollW: wrap.scrollWidth,
      wrapClientW: wrap.clientWidth,
      righe,
    };
  });
}

function verificaRigheDentro(geo) {
  expect(geo.righe.length).toBeGreaterThan(0);
  // Il contenitore della lista non deve poter scorrere in orizzontale.
  expect(geo.wrapScrollW).toBeLessThanOrEqual(geo.wrapClientW + 1);
  for (const riga of geo.righe) {
    expect(riga.sinistra).toBeGreaterThanOrEqual(geo.pannelloSinistra - 2);
    expect(riga.destra).toBeLessThanOrEqual(geo.pannelloDestra + 2);
    for (const cella of riga.celle) {
      expect(cella.sinistra).toBeGreaterThanOrEqual(geo.pannelloSinistra - 2);
      expect(cella.destra).toBeLessThanOrEqual(geo.pannelloDestra + 2);
    }
    // Il nome e interamente dentro il pannello e non e tagliato in orizzontale.
    expect(riga.nomeSinistra).toBeGreaterThanOrEqual(geo.pannelloSinistra - 2);
    expect(riga.nomeDestra).toBeLessThanOrEqual(geo.pannelloDestra + 2);
    expect(riga.nomeScrollW).toBeLessThanOrEqual(riga.nomeClientW + 1);
  }
}

test.describe('Giro v4.141.19 — Zaino a vista e manichino in armatura', () => {
  test('Desktop: ogni riga dello Zaino sta dentro il pannello, nomi interi', async ({ page }) => {
    await apriInventario(page);
    const geo = await geometriaZaino(page);
    verificaRigheDentro(geo);
    // Nomi lunghi noti del PG di esempio: devono esserci per intero.
    const nomi = geo.righe.map((r) => r.nomeTesto);
    expect(nomi.some((n) => n.includes('Mantello della Protezione'))).toBe(true);
    expect(nomi.some((n) => n.includes('Perla del Potere'))).toBe(true);
    await page.getByTestId('pannello-zaino').screenshot({ path: 'test-results/giro-14119-zaino.png' });
  });

  test('Desktop: anche con le azioni espanse (⋯) la riga resta nel pannello', async ({ page }) => {
    await apriInventario(page);
    const zaino = page.getByTestId('pannello-zaino');
    await zaino.locator('tr.inventario-riga').first().locator('td.inventario-azioni button').first().click();
    await page.waitForTimeout(200);
    verificaRigheDentro(await geometriaZaino(page));
  });

  test('Manichino in armatura: visibile, con finitura a gradiente, slot non sovrapposti', async ({ page }) => {
    await apriInventario(page);
    const manichino = page.getByTestId('paperdoll-manichino');
    await expect(manichino).toBeVisible();
    const dettagli = await manichino.evaluate((svg) => ({
      gradiente: Boolean(svg.querySelector('#manichino-metallo')),
      aura: Boolean(svg.querySelector('#manichino-aura')),
      pezzi: svg.querySelectorAll('path, circle, ellipse').length,
    }));
    expect(dettagli.gradiente).toBe(true);
    expect(dettagli.aura).toBe(true);
    // Figura ricca: ben piu pezzi della vecchia sagoma filiforme (~30).
    expect(dettagli.pezzi).toBeGreaterThan(45);

    const centro = await page.locator('.paperdoll-centro').boundingBox();
    expect(centro).not.toBeNull();
    for (const slot of ['paperdoll-slot-testa', 'paperdoll-slot-mantello', 'paperdoll-slot-collana']) {
      const box = await page.getByTestId(slot).boundingBox();
      expect(box).not.toBeNull();
      const sovrapposto = box.x < centro.x + centro.width && box.x + box.width > centro.x
        && box.y < centro.y + centro.height && box.y + box.height > centro.y;
      expect(sovrapposto).toBe(false);
    }
    await page.getByTestId('pannello-equipaggiamento').screenshot({ path: 'test-results/giro-14119-manichino.png' });
  });

  test('Manichino visibile e colorato dal tema in Notte Verde, Pergamena e Underdark', async ({ page }) => {
    for (const preset of ['hellfire-notte-verde', 'hellfire-pergamena', 'underdark']) {
      await page.addInitScript((p) => {
        localStorage.setItem('scheda-interattiva:preset-colori', p);
      }, preset);
      await apriInventario(page);
      const manichino = page.getByTestId('paperdoll-manichino');
      await expect(manichino).toBeVisible();
      const colore = await manichino.evaluate((svg) => getComputedStyle(svg.closest('.paperdoll-centro')).color);
      expect(colore).toMatch(/^rgb\(/);
      await page.evaluate(() => localStorage.removeItem('scheda-interattiva:preset-colori'));
    }
  });

  test('Mobile: le righe dello Zaino non traboccano in orizzontale', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await apriInventario(page);
    // Solo righe e celle della lista (la striscia dei filtri categoria e
    // scorrevole in orizzontale per disegno, non e un trabocco).
    verificaRigheDentro(await geometriaZaino(page));
  });
});
