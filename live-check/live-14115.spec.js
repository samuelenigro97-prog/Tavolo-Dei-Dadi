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

test('LIVE v4.141.15: Araldi di nuovo in Poteri (griglia 3+3), Privilegi com\u2019era', async ({ page }) => {
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch { /* primo avvio: il reload sotto rilegge la chiave */ }
  });
  await apriLive(page);
  if (await page.getByTestId('araldi-pannello').count() === 0) {
    await page.reload();
    await page.getByText(/Tavolo dei Dadi/i).first().waitFor();
    for (let i = 0; i < 3; i++) await page.keyboard.press('Escape');
    await page.mouse.click(20, 300);
  }
  await expect(page.locator('body')).toContainText('v4.141.15');
  // Come nello spec live precedente: sul seed live il pannello Araldi compare
  // dopo aver aggiunto i poteri del modello (crea i contatori Segreti/Debito).
  if (await page.getByTestId('araldi-pannello').count() === 0) {
    await page.getByRole('button', { name: 'Da modello' }).click();
    await page.getByTestId('modelli-poteri').getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  }

  // Privilegi: nessun riquadro Araldi, riga 1 con le sole due card.
  await expect(page.getByTestId('araldi-vista-privilegi')).toHaveCount(0);
  await expect(page.locator('.riga-privilegi-1').getByTestId('araldi-box-debito')).toHaveCount(0);
  await expect(page.locator('.riga-privilegi-1 > div')).toHaveCount(2);

  // Poteri: i box stanno dentro il pannello Poteri, in due colonne 3+3.
  const pannello = page.getByTestId('araldi-pannello');
  await expect(pannello).toBeVisible();
  const seg = pannello.getByTestId('araldi-box-segreti');
  const deb = pannello.getByTestId('araldi-box-debito');
  const sog = pannello.getByTestId('araldi-soglie');
  const cre = pannello.getByTestId('araldi-come-cresce');
  await expect(seg).toBeVisible();
  await expect(deb).toBeVisible();
  await expect(sog).toBeVisible();
  const bb = async (loc) => loc.boundingBox();
  const [bSeg, bDeb, bSog, bCre] = await Promise.all([bb(seg), bb(deb), bb(sog), bb(cre)]);
  expect(Math.abs(bSeg.x - bDeb.x)).toBeLessThan(5);
  expect(Math.abs(bSeg.x - bSog.x)).toBeLessThan(5);
  expect(bSeg.y).toBeLessThan(bDeb.y);
  expect(bDeb.y).toBeLessThan(bSog.y);
  expect(bCre.x).toBeGreaterThan(bSeg.x + 100);
  expect(Math.abs(bSeg.width - bCre.width)).toBeLessThan(8);
  // Barra e Prossima solo nel box Debito.
  await expect(deb).toContainText(/Prossima: 15/);
  await expect(pannello.getByTestId('araldi-anteprima-incanto')).toContainText(/^Debito dopo il lancio: \d+$/);

  await pannello.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-14115-poteri.png' });
  await page.locator('.cella-classe').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: 'live-check/live-14115-privilegi.png' });
});
