import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

// v4.141.13 — la sezione nome (barra nome + campi anagrafica) e' un
// pannello come le altre sezioni: fondo proprio, bordo, stesso raggio
// delle sezioni e stesso sollevamento hover (-2px) dei riquadri vicini.
test('sezione nome: pannello con fondo/bordo/raggio e hover che solleva come i riquadri', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await apriScheda(page);
  await page.waitForTimeout(900);

  const pannello = page.locator('.pm-anagrafica-pannello');
  await expect(pannello).toHaveCount(1);

  const base = await page.evaluate(() => {
    const el = document.querySelector('.pm-anagrafica-pannello');
    const cs = getComputedStyle(el);
    const sez = document.querySelector('.profilo-col-sinistra .sezione');
    const csSez = sez ? getComputedStyle(sez) : null;
    return {
      bg: cs.backgroundColor,
      raggio: cs.borderTopLeftRadius,
      raggioSezione: csSez ? csSez.borderTopLeftRadius : null,
      bordoW: cs.borderTopWidth,
      transizione: cs.transitionProperty,
    };
  });
  console.log('PANNELLO BASE:', JSON.stringify(base));
  // Fondo proprio non trasparente (sotto vetro scuro: alpha ~0.46).
  const m = base.bg.match(/rgba?\(([^)]+)\)/);
  const alpha = m && m[1].split(',').length === 4 ? parseFloat(m[1].split(',')[3]) : 1;
  expect(alpha).toBeGreaterThan(0.2);
  // Stesso raggio delle sezioni principali.
  expect(base.raggio).toBe(base.raggioSezione);
  // Bordo presente.
  expect(base.bordoW).not.toBe('0px');

  // Hover: il pannello si solleva di ~2px, come il riquadro Punti Ferita.
  const prima = await pannello.boundingBox();
  await page.mouse.move(prima.x + prima.width / 2, prima.y + prima.height / 2);
  await page.waitForTimeout(600);
  const dopo = await pannello.boundingBox();
  console.log('HOVER PANNELLO dy:', Math.round((dopo.y - prima.y) * 10) / 10);
  expect(prima.y - dopo.y).toBeGreaterThan(1);
  expect(prima.y - dopo.y).toBeLessThan(3.5);

  const pf = page.locator('.riquadro-pf').first();
  const pfPrima = await pf.boundingBox();
  await page.mouse.move(pfPrima.x + pfPrima.width / 2, pfPrima.y + pfPrima.height / 2);
  await page.waitForTimeout(600);
  const pfDopo = await pf.boundingBox();
  console.log('HOVER PF dy:', Math.round((pfPrima.y - pfDopo.y) * 10) / 10);
  expect(Math.abs((prima.y - dopo.y) - (pfPrima.y - pfDopo.y))).toBeLessThanOrEqual(1);

  // Screenshot di verifica: fascia alta con le tre colonne.
  await page.mouse.move(10, 10);
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'test-results/nome-pannello.png', clip: { x: 195, y: 55, width: 1080, height: 210 } });
  await pannello.hover();
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'test-results/nome-pannello-hover.png', clip: { x: 195, y: 55, width: 1080, height: 210 } });
});
