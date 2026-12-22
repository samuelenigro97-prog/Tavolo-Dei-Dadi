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

async function stile(el) {
  return el.evaluate((n) => {
    const cs = getComputedStyle(n);
    return { color: cs.color, bg: cs.backgroundImage, bordoW: cs.borderTopWidth, shadow: cs.boxShadow };
  });
}

test('LIVE v4.141.18: Notte Verde, titoli di sezione senza riquadro', async ({ page }) => {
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
  await expect(page.locator('body')).toContainText('v4.141.18');
  const preset = await page.evaluate(() => document.documentElement.dataset.preset);
  expect(preset).toBe('hellfire-notte-verde');

  // Un titolo di sezione qualsiasi (Azioni): pulito, solo verde acido.
  const azioni = page.locator('.sezione-titolo-testo', { hasText: 'Azioni' }).first();
  await azioni.scrollIntoViewIfNeeded();
  const sAz = await stile(azioni);
  expect(sAz.color).toBe('rgb(183, 240, 74)');
  expect(sAz.bg).toBe('none');
  expect(sAz.bordoW).toBe('0px');
  expect(sAz.shadow).toBe('none');

  if (await page.getByTestId('araldi-pannello').count() === 0) {
    await page.getByRole('button', { name: 'Da modello' }).click();
    await page.getByTestId('modelli-poteri').getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  }
  const pannello = page.getByTestId('araldi-pannello');
  await expect(pannello).toBeVisible();

  // Il titolo POTERI della sezione: niente riquadro, colore invariato.
  const titoloPoteri = page.getByTestId('poteri-titolo').locator('.sezione-titolo-testo');
  await titoloPoteri.scrollIntoViewIfNeeded();
  const sPo = await stile(titoloPoteri);
  expect(sPo.color).toBe('rgb(183, 240, 74)');
  expect(sPo.bg).toBe('none');
  expect(sPo.bordoW).toBe('0px');
  expect(sPo.shadow).toBe('none');

  await pannello.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-14118-poteri.png' });
});
