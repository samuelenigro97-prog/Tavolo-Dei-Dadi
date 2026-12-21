// Ambientazione Underdark (v4.141.0): grotte e funghi luminosi, notte
// perenne — entrando il tema si forza su «scuro» e il tasto giorno/notte
// si disattiva; uscendo, la modalità precedente dell'utente torna.
import { test, expect } from '@playwright/test';
import { apriScheda, chiudiMenuIniziale } from './helpers.js';

test('Underdark forza la notte, disattiva il tasto giorno/notte e ripristina il tema uscendo', async ({ page }) => {
  await apriScheda(page);
  // L'utente parte in chiaro.
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:tema', 'chiaro');
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await page.reload();
  await chiudiMenuIniziale(page);
  // Tema forzato su scuro e ambientazione attiva.
  await expect.poll(() => page.evaluate(() => localStorage.getItem('scheda-interattiva:tema'))).toBe('scuro');
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.preset)).toBe('underdark');
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.tema)).toBe('scuro');
  // La modalità precedente è salvata per il ripristino.
  await expect.poll(() => page.evaluate(() => localStorage.getItem('scheda-interattiva:tema-pre-underdark'))).toBe('chiaro');
  // Il tasto giorno/notte in testata è disattivato, col motivo nel tooltip.
  const tastoTema = page.locator('.barra-superiore-fissa button[disabled]').filter({ hasText: '🌙' });
  await expect(tastoTema).toHaveCount(1);
  await expect(tastoTema).toHaveAttribute('title', /Underdark non c\u2019è ciclo del sole/);
  // Particelle: spore luminose dell'Underdark.
  await expect(page.locator('.sfondo-particelle.particelle-spore-luminose')).toHaveCount(1);
  // Uscendo dall'Underdark il tema torna «chiaro» e il tasto si riattiva.
  await page.evaluate(() => localStorage.setItem('scheda-interattiva:preset-colori', 'foresta'));
  await page.reload();
  await chiudiMenuIniziale(page);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('scheda-interattiva:tema'))).toBe('chiaro');
  await expect.poll(() => page.evaluate(() => localStorage.getItem('scheda-interattiva:tema-pre-underdark'))).toBeNull();
  await expect(page.locator('.barra-superiore-fissa button[disabled]').filter({ hasText: '🌙' })).toHaveCount(0);
});

test('Underdark: luminescenza sulle parti colorate della scheda (v4.141.2)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:tema', 'scuro');
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await page.reload();
  await chiudiMenuIniziale(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.preset)).toBe('underdark');
  // Card Caratteristiche: alone esterno nel colore della caratteristica,
  // all'intensità Underdark (alpha 0.45; la regola base per tutti i temi
  // si ferma a 0.18). Forza in scuro = #ff4757, Saggezza = #9b59b6.
  const ombraForza = await page.locator('.blocco-car.car-forza').evaluate((el) => getComputedStyle(el).boxShadow);
  expect(ombraForza).toContain('color(srgb 1 0.278431 0.341176 / 0.45)');
  const ombraSaggezza = await page.locator('.blocco-car.car-saggezza').evaluate((el) => getComputedStyle(el).boxShadow);
  expect(ombraSaggezza).toContain('color(srgb 0.607843 0.34902 0.713726 / 0.45)');
  // Barra dei Punti Ferita: alone verde (46, 213, 115).
  const ombraBarra = await page.locator('.profilo-barra-vita').evaluate((el) => getComputedStyle(el).boxShadow);
  expect(ombraBarra).toContain('46, 213, 115');
  // Pallini di competenza accesi: presenti e con alone (text-shadow non «none»).
  const palliniAccesi = page.locator('.pallino-acceso');
  await expect(palliniAccesi.first()).toBeAttached();
  const alonePallino = await palliniAccesi.first().evaluate((el) => getComputedStyle(el).textShadow);
  expect(alonePallino).not.toBe('none');
  // Pulsanti Danno/Cura: alone a riposo nei loro colori, all'intensità
  // Underdark (alpha 0.38; la regola base a riposo ha solo l'inset 0.15)
  // sincronizzati sui canali tema --c-danno-rgb / --c-cura-rgb (v4.141.7).
  const { dannoRgb, curaRgb } = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    return {
      dannoRgb: cs.getPropertyValue('--c-danno-rgb').trim(),
      curaRgb: cs.getPropertyValue('--c-cura-rgb').trim(),
    };
  });
  const ombraDanno = await page.locator('.btn-danno-pillola').first().evaluate((el) => getComputedStyle(el).boxShadow);
  expect(ombraDanno).toContain(`rgba(${dannoRgb}, 0.38)`);
  const ombraCura = await page.locator('.btn-cura-pillola').first().evaluate((el) => getComputedStyle(el).boxShadow);
  expect(ombraCura).toContain(`rgba(${curaRgb}, 0.38)`);
  // Fuori dall'Underdark la luminescenza piena non c'è.
  await page.evaluate(() => localStorage.setItem('scheda-interattiva:preset-colori', 'foresta'));
  await page.reload();
  await chiudiMenuIniziale(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.preset)).toBe('foresta');
  const ombraForzaFuori = await page.locator('.blocco-car.car-forza').evaluate((el) => getComputedStyle(el).boxShadow);
  expect(ombraForzaFuori).not.toContain('color(srgb 1 0.278431 0.341176 / 0.45)');
});

test('Underdark: bagliore respirante sui funghi dello sfondo e rispetto di prefers-reduced-motion (v4.141.3)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:tema', 'scuro');
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await page.reload();
  await chiudiMenuIniziale(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.preset)).toBe('underdark');

  // Gli overlay dei funghi vivono dentro #ambient-bg-layer (z-index: -1, dietro i pannelli).
  const overlay = page.locator('#ambient-bg-layer .underdark-funghi-overlay');
  await expect(overlay).toHaveCount(1);
  await expect(page.locator('#ambient-bg-layer .underdark-funghi-gruppo')).toHaveCount(3);

  const stiliOverlay = await overlay.evaluate((el) => {
    const cs = getComputedStyle(el);
    const parentCs = getComputedStyle(el.parentElement);
    return {
      blend: cs.mixBlendMode,
      pointerEvents: cs.pointerEvents,
      parentZ: parentCs.zIndex,
    };
  });
  expect(stiliOverlay.blend).toBe('screen');
  expect(stiliOverlay.pointerEvents).toBe('none');
  expect(stiliOverlay.parentZ).toBe('-1');

  // Con animazioni normali: respiro lento (16s, 18s, 20s) attivo sui 3 gruppi.
  const animazioni = await page.locator('#ambient-bg-layer .underdark-funghi-gruppo').evaluateAll((els) =>
    els.map((el) => {
      const cs = getComputedStyle(el);
      return { name: cs.animationName, duration: cs.animationDuration, opacity: parseFloat(cs.opacity) };
    }),
  );
  expect(animazioni.map((a) => a.duration)).toEqual(['16s', '18s', '20s']);
  expect(animazioni[0].name).toBe('underdark-funghi-respiro');
  expect(animazioni[1].name).toBe('underdark-funghi-respiro');
  expect(animazioni[2].name).toBe('underdark-funghi-respiro-riva');

  // Con prefers-reduced-motion: reduce -> nessuna animazione, bagliore statico al livello base.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const animazioniRidotte = await page.locator('#ambient-bg-layer .underdark-funghi-gruppo').evaluateAll((els) =>
    els.map((el) => {
      const cs = getComputedStyle(el);
      return { name: cs.animationName, opacity: parseFloat(cs.opacity) };
    }),
  );
  for (const a of animazioniRidotte) {
    expect(a.name).toBe('none');
    expect(a.opacity).toBeGreaterThan(0.3);
    expect(a.opacity).toBeLessThan(0.5);
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  // Fuori dal preset Underdark gli overlay dei funghi non vengono montati.
  await page.evaluate(() => localStorage.setItem('scheda-interattiva:preset-colori', 'foresta'));
  await page.reload();
  await chiudiMenuIniziale(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.preset)).toBe('foresta');
  await expect(page.locator('.underdark-funghi-overlay')).toHaveCount(0);
});
