// Giro v4.141.17 — Poteri: niente spazio morto sotto le Soglie del
// Debito. La griglia sotto la riga Segreti/Debito e a pari altezza: il
// riquadro Soglie riempie la colonna sinistra e chiude dove chiude la
// griglia (e la colonna destra); la Panoramica sotto parte subito dopo,
// con distacco uniforme. Verifiche geometriche sul tema Notte Verde
// (quello dello screenshot di Samuele) e su un tema classico, piu
// controllo mobile senza buchi.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function attivaManualeAraldi(page) {
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch {}
  });
}

async function aggiungiModelloAraldi(page) {
  await page.getByRole('button', { name: 'Da modello' }).click();
  const elenco = page.getByTestId('modelli-poteri');
  await elenco.getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  await expect(page.getByTestId('araldi-pannello')).toBeVisible();
}

async function preparaPoteri(page, preset) {
  await attivaManualeAraldi(page);
  if (preset) {
    await page.addInitScript((p) => {
      localStorage.setItem('scheda-interattiva:preset-colori', p);
    }, preset);
  }
  await apriScheda(page);
  await aggiungiModelloAraldi(page);
}

// Geometria chiave: fondo del riquadro Soglie vs fondo griglia e fondo
// colonna destra; distacco della Panoramica dal fondo della griglia.
async function geometriaGriglia(page) {
  const bb = async (loc) => loc.boundingBox();
  return {
    sog: await bb(page.getByTestId('araldi-soglie')),
    colDx: await bb(page.locator('.poteri-colonna').nth(1)),
    griglia: await bb(page.locator('.poteri-griglia')),
    pan: await bb(page.getByTestId('araldi-privilegi')),
  };
}

function verificaNienteVuoto({ sog, colDx, griglia, pan }) {
  const fondoSoglie = sog.y + sog.height;
  const fondoGriglia = griglia.y + griglia.height;
  const fondoColDx = colDx.y + colDx.height;
  // Il riquadro Soglie chiude alla stessa altezza della griglia e della
  // colonna destra (tolleranza per arrotondamenti sub-pixel).
  expect(Math.abs(fondoSoglie - fondoGriglia)).toBeLessThan(3);
  expect(Math.abs(fondoSoglie - fondoColDx)).toBeLessThan(3);
  // La Panoramica parte subito sotto la griglia: distacco = gap del
  // pannello (10px) + eventuale margine, comunque piccolo (< 30px).
  const distacco = pan.y - fondoGriglia;
  expect(distacco).toBeGreaterThan(0);
  expect(distacco).toBeLessThan(30);
}

test.describe('Giro v4.141.17 — Poteri senza spazio morto sotto le Soglie', () => {
  test('Notte Verde (tema dello screenshot): colonne a pari altezza, Soglie riempie la colonna', async ({ page }) => {
    await preparaPoteri(page, 'hellfire-notte-verde');
    const preset = await page.evaluate(() => document.documentElement.dataset.preset);
    expect(preset).toBe('hellfire-notte-verde');
    const pannello = page.getByTestId('araldi-pannello');
    await pannello.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    verificaNienteVuoto(await geometriaGriglia(page));
    await page.screenshot({ path: 'test-results/giro-14117-notte-verde-poteri.png' });
  });

  test('Tema classico: stessa geometria, niente vuoto sotto le Soglie', async ({ page }) => {
    await preparaPoteri(page, null);
    const pannello = page.getByTestId('araldi-pannello');
    await pannello.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    verificaNienteVuoto(await geometriaGriglia(page));
    await page.screenshot({ path: 'test-results/giro-14117-classico-poteri.png' });
  });

  test('Mobile: impilamento in ordine di lettura e nessun buco tra i blocchi', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await preparaPoteri(page, 'hellfire-notte-verde');
    const bb = async (loc) => loc.boundingBox();
    const bSog = await bb(page.getByTestId('araldi-soglie'));
    const bCre = await bb(page.getByTestId('araldi-come-cresce'));
    const bPan = await bb(page.getByTestId('araldi-privilegi'));
    expect(bSog.y).toBeLessThan(bCre.y);
    expect(bCre.y).toBeLessThan(bPan.y);
    // Tra fondo Soglie e inizio del blocco successivo solo il gap (10px).
    const gapSoglie = bCre.y - (bSog.y + bSog.height);
    expect(gapSoglie).toBeGreaterThan(4);
    expect(gapSoglie).toBeLessThan(20);
    await page.getByTestId('araldi-pannello').scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14117-mobile-poteri.png' });
  });
});
