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

test('LIVE v4.141.14: giro completo', async ({ page }) => {
  // Manuale Araldi attivo (come nella scheda reale di Samuele): i box
  // Debito/Segreti/Soglie in Privilegi compaiono solo con il manuale attivo.
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch { /* primo avvio: il seed crea la chiave, il reload sotto la rilegge */ }
  });
  await apriLive(page);
  if (await page.getByTestId('araldi-box-debito').count() === 0) {
    await page.reload();
    await page.getByText(/Tavolo dei Dadi/i).first().waitFor();
    for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
    await page.mouse.click(20, 300);
  }
  await expect(page.locator('body')).toContainText('v4.141.14');

  // Blocco info: etichetta sopra, valore sotto (TAGLIA sopra "Media").
  const blocco = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('.campi-anagrafica').forEach((row) => {
      row.querySelectorAll(':scope > div').forEach((col) => {
        const label = col.querySelector('.campo-modulo-label');
        const box = col.querySelector('.campo-modulo-box');
        if (!label || !box) return;
        const lr = label.getBoundingClientRect();
        const br = box.getBoundingClientRect();
        out.push({ etichetta: (label.textContent || '').trim().toLowerCase(), sopra: lr.bottom <= br.top + 1 });
      });
    });
    return out;
  });
  const taglia = blocco.find((c) => c.etichetta === 'taglia');
  expect(taglia?.sopra).toBe(true);
  expect(blocco.every((c) => c.sopra)).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-14114-blocco-info.png' });

  // Inventario: Perla con sfondo azzurro (sintonia), nessuna stellina, niente Bevi.
  await scrollaA(page, 'h3', 'Inventario');
  await page.waitForTimeout(400);
  // Riga principale = quella con la cella nome (.nome-oggetto): le righe
  // dettaglio di altri oggetti possono citare la Perla nel testo effetto.
  const sfondoDi = (nome) => page.evaluate((n) => {
    // Riga principale: 6+ celle e testo che inizia col nome oggetto.
    const tr = [...document.querySelectorAll('tr')].find((el) => el.cells.length >= 6 && el.textContent.trim().startsWith(n));
    return tr ? getComputedStyle(tr).backgroundColor : null;
  }, nome);
  const sfondoPerla = await sfondoDi('Perla del Potere');
  const sfondoBorsa = await sfondoDi('Borsa Conservante');
  expect(sfondoPerla).toBeTruthy();
  console.log('LIVE SFONDI:', sfondoPerla, '|', sfondoBorsa);
  expect(sfondoPerla).not.toBe(sfondoBorsa);
  expect(sfondoPerla).not.toBe('rgba(0, 0, 0, 0)');
  // Niente stellina ✦ nelle righe inventario (il segno sintonia è lo sfondo).
  const stellaInInventario = await page.evaluate(() => [...document.querySelectorAll('table')].some((t) => (t.textContent || '').includes('✦')));
  expect(stellaInInventario).toBe(false);
  await expect(page.getByRole('button', { name: 'Bevi', exact: true })).toHaveCount(0);
  await page.screenshot({ path: 'live-check/live-14114-inventario.png' });

  // Privilegi: come nel test locale, i box Araldi compaiono dopo aver
  // aggiunto i poteri del modello Araldi (crea i contatori Segreti/Debito).
  await scrollaA(page, 'h2', 'Poteri');
  await page.getByRole('button', { name: 'Da modello' }).click();
  await page.getByTestId('modelli-poteri').getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  await expect(page.getByTestId('araldi-pannello')).toBeVisible();
  await scrollaA(page, 'h2', 'Privilegi, tratti e talenti');
  await expect(page.getByTestId('araldi-box-debito')).toBeVisible();
  await expect(page.getByTestId('araldi-box-segreti')).toBeVisible();
  await expect(page.getByTestId('araldi-soglie')).toBeVisible();
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'live-check/live-14114-privilegi.png' });
  await expect(page.locator('body')).not.toContainText('(regole homebrew)');
});
