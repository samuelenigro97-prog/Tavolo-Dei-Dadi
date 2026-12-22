import { test, expect } from '@playwright/test';
import { scrollaA } from '../e2e/helpers.js';

const URL_LIVE = 'https://samuelenigro97-prog.github.io/Tavolo-Dei-Dadi/';

test.use({ viewport: { width: 1470, height: 982 } });

async function apriLive(page) {
  await page.goto(URL_LIVE);
  await page.getByText(/Tavolo dei Dadi/i).first().waitFor();
  const benvenuto = page.getByRole('button', { name: /^Inizia( a giocare)?$/ });
  await benvenuto.waitFor({ timeout: 1500 }).then(() => benvenuto.click()).catch(() => {});
  for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
  await page.mouse.click(20, 300);
  await page.locator('[role="dialog"]:visible').first().waitFor({ state: 'detached', timeout: 1000 }).catch(() => {});
}

test('LIVE v4.141.13: giro completo', async ({ page }) => {
  await apriLive(page);
  await expect(page.locator('body')).toContainText('v4.141.13');

  // Sezione nome pannello
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-nome.png' });

  // Lingue: aperto e chiuso
  const campo = page.locator('.sezione', { hasText: 'COMPETENZE' }).getByText(/Comune, Sottocomune/).first();
  await campo.scrollIntoViewIfNeeded();
  await campo.click();
  const pannello = page.locator('.tendina-custom-pannello-portal').filter({ hasText: 'Gnomesco' });
  await expect(pannello).toBeVisible();
  const hit = await pannello.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const top = document.elementFromPoint(cx, r.top + 30);
    return { dentro: el.contains(top), bg: getComputedStyle(el).backgroundColor };
  });
  console.log('LIVE LINGUE HIT:', JSON.stringify(hit));
  expect(hit.dentro).toBe(true);
  await page.screenshot({ path: 'live-check/live-lingue-aperto.png' });
  await page.mouse.click(1400, 100);
  await expect(pannello).toHaveCount(0);
  await page.screenshot({ path: 'live-check/live-lingue-chiuso.png' });

  // Inventario + Equipaggiamento + Monete
  await scrollaA(page, 'h3', 'Inventario');
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-inventario.png' });

  // Azioni in una riga
  await scrollaA(page, 'h3', 'Azioni');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'live-check/live-azioni.png' });

  // Poteri / Araldi
  await scrollaA(page, 'h2', 'Poteri');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'live-check/live-poteri.png' });

  // Compagni due colonne
  await scrollaA(page, 'h3', 'Compagni, Famigli ed Evocazioni');
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'live-check/live-compagni.png' });

  // Sfondi a layer (preset casuale da profilo nuovo: layer presenti)
  const layer = await page.evaluate(() => ({
    glow: document.querySelectorAll('.sfondo-glow').length,
    particelle: document.querySelectorAll('.sfondo-particelle').length,
    interni: document.querySelectorAll('.particelle-interno').length,
    vignetta: document.querySelectorAll('.sfondo-vignetta').length,
  }));
  console.log('LIVE LAYER:', JSON.stringify(layer));
  expect(layer.glow).toBe(1);
  expect(layer.particelle).toBe(2);
  expect(layer.interni).toBe(2);
  expect(layer.vignetta).toBe(1);
});
