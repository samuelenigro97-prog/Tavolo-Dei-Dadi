// Sfondi a layer (v4.141.13): sopra l'immagine di base (intatta) glow
// pulsante, secondo piano di particelle vicino e vignettatura, con
// parallasse leggero da mouse. Pointer-events none ovunque.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function impostaPreset(page, preset) {
  await page.addInitScript((p) => {
    localStorage.setItem('scheda-interattiva:preset-colori', p);
  }, preset);
  await apriScheda(page);
}

test('Underdark: layer attivi sopra la base, parallasse col mouse', async ({ page }) => {
  await impostaPreset(page, 'underdark');
  await expect(page.locator('#ambient-bg-layer')).toHaveCount(1);
  await expect(page.locator('.sfondo-glow')).toHaveCount(1);
  await expect(page.locator('.sfondo-particelle')).toHaveCount(2);
  await expect(page.locator('.sfondo-particelle.particelle-vicine .particelle-interno.particelle-spore-luminose')).toHaveCount(1);
  const motoInterno = await page.locator('.particelle-interno.particelle-spore-luminose').first().evaluate((el) => getComputedStyle(el).animationName);
  expect(motoInterno).toContain('particelle-sali');
  await expect(page.locator('.sfondo-vignetta')).toHaveCount(1);
  const glowAnim = await page.locator('.sfondo-glow').evaluate((el) => getComputedStyle(el).animationName);
  expect(glowAnim).toContain('sfondo-glow-pulsa');
  const pe = await page.evaluate(() => ['.sfondo-glow', '.sfondo-particelle', '.sfondo-vignetta']
    .map((s) => getComputedStyle(document.querySelector(s)).pointerEvents));
  expect(pe).toEqual(['none', 'none', 'none']);
  // Parallasse: mouse all'estrema destra → --par-mx positiva e transform del piano lontano spostata.
  await page.mouse.move(1450, 500);
  await page.waitForTimeout(1300);
  const par = await page.evaluate(() => ({
    mx: parseFloat(document.documentElement.style.getPropertyValue('--par-mx')),
    farT: getComputedStyle(document.querySelector('.sfondo-particelle:not(.particelle-vicine)')).translate,
    nearT: getComputedStyle(document.querySelector('.particelle-vicine')).translate,
    nearS: getComputedStyle(document.querySelector('.particelle-vicine')).scale,
  }));
  console.log('PARALLASSE:', JSON.stringify(par));
  expect(par.mx).toBeGreaterThan(5);
  // Piano lontano: ~0.3x del mouse; piano vicino: 1x e scala 1.35.
  expect(parseFloat(par.farT)).toBeGreaterThan(1);
  expect(parseFloat(par.farT)).toBeLessThan(par.mx);
  expect(parseFloat(par.nearT)).toBeGreaterThan(5);
  expect(par.nearS).toBe('1.35');
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'test-results/giro-sfondo-underdark.png' });
});

test('Taverna: stessi layer con la polvere', async ({ page }) => {
  await impostaPreset(page, 'taverna');
  await expect(page.locator('.sfondo-glow')).toHaveCount(1);
  await expect(page.locator('.particelle-interno.particelle-polvere')).toHaveCount(2);
  await expect(page.locator('.sfondo-vignetta')).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'test-results/giro-sfondo-taverna.png' });
});

test('Profilo nuovo: la Classica non parte mai da sola (preset scenografico a caso, con i suoi layer)', async ({ page }) => {
  // Per design dell'app (v4.140.x) un profilo senza preset salvato carica
  // un'ambientazione scenografica a caso invece della Classica piatta:
  // qualsiasi preset attivo ha glow + due piani di particelle + vignetta.
  await apriScheda(page);
  const attivo = await page.evaluate(() => localStorage.getItem('scheda-interattiva:preset-colori'));
  expect(attivo).not.toBe('default');
  await expect(page.locator('.sfondo-glow')).toHaveCount(1);
  await expect(page.locator('.sfondo-particelle')).toHaveCount(2);
  await expect(page.locator('.sfondo-vignetta')).toHaveCount(1);
});

test('Hellfire: braci su due piani + glow + vignetta', async ({ page }) => {
  await impostaPreset(page, 'hellfire');
  await expect(page.locator('.hellfire-braci')).toHaveCount(2);
  await expect(page.locator('.hellfire-braci-vicine')).toHaveCount(1);
  await expect(page.locator('.sfondo-glow')).toHaveCount(1);
  await expect(page.locator('.sfondo-vignetta')).toHaveCount(1);
});
