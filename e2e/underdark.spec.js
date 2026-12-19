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
