import { test, expect } from '@playwright/test';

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

test('LIVE v4.141.17: Notte Verde, niente spazio morto sotto le Soglie in Poteri', async ({ page }) => {
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch { /* primo avvio: il reload sotto rilegge la chiave */ }
    try { localStorage.setItem('scheda-interattiva:preset-colori', 'hellfire-notte-verde'); } catch {}
  });
  await apriLive(page);
  if (await page.getByTestId('araldi-pannello').count() === 0) {
    await page.reload();
    await page.getByText(/Tavolo dei Dadi/i).first().waitFor();
    for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
    await page.mouse.click(20, 300);
  }
  await expect(page.locator('body')).toContainText('v4.141.17');
  const preset = await page.evaluate(() => document.documentElement.dataset.preset);
  expect(preset).toBe('hellfire-notte-verde');

  if (await page.getByTestId('araldi-pannello').count() === 0) {
    await page.getByRole('button', { name: 'Da modello' }).click();
    await page.getByTestId('modelli-poteri').getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  }
  const pannello = page.getByTestId('araldi-pannello');
  await expect(pannello).toBeVisible();
  await expect(pannello.getByTestId('araldi-soglie')).toBeVisible();

  const bb = async (loc) => loc.boundingBox();
  const sog = await bb(pannello.getByTestId('araldi-soglie'));
  const griglia = await bb(page.locator('.poteri-griglia'));
  const pan = await bb(page.getByTestId('araldi-privilegi'));
  const fondoSoglie = sog.y + sog.height;
  const fondoGriglia = griglia.y + griglia.height;
  expect(Math.abs(fondoSoglie - fondoGriglia)).toBeLessThan(3);
  const distacco = pan.y - fondoGriglia;
  expect(distacco).toBeGreaterThan(0);
  expect(distacco).toBeLessThan(30);

  await pannello.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-14117-poteri.png' });
});
