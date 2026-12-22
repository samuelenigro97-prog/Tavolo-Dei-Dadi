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

test('LIVE v4.141.19: Zaino a vista e manichino in armatura', async ({ page }) => {
  await page.addInitScript(() => {
    try { localStorage.setItem('scheda-interattiva:preset-colori', 'underdark'); } catch {}
  });
  await apriLive(page);
  await expect(page.locator('body')).toContainText('v4.141.19');

  await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('h3')).find((e) => /Inventario/i.test(e.textContent));
    el?.scrollIntoView({ block: 'center' });
  });
  await page.waitForTimeout(400);

  const geo = await page.evaluate(() => {
    const pannello = document.querySelector('[data-testid="pannello-zaino"]');
    const wrap = pannello.querySelector('.inventario-wrap');
    const p = pannello.getBoundingClientRect();
    const fuori = Array.from(pannello.querySelectorAll('tr.inventario-riga')).some((tr) => {
      const r = tr.getBoundingClientRect();
      if (r.left < p.left - 2 || r.right > p.right + 2) return true;
      return Array.from(tr.children).some((td) => {
        const b = td.getBoundingClientRect();
        return b.left < p.left - 2 || b.right > p.right + 2;
      });
    });
    const nomeTagliato = Array.from(pannello.querySelectorAll('.oggetto-nome')).some(
      (n) => n.scrollWidth > n.clientWidth + 1,
    );
    return { fuori, nomeTagliato, wrapScrollW: wrap.scrollWidth, wrapClientW: wrap.clientWidth };
  });
  expect(geo.fuori).toBe(false);
  expect(geo.nomeTagliato).toBe(false);
  expect(geo.wrapScrollW).toBeLessThanOrEqual(geo.wrapClientW + 1);

  const manichino = page.getByTestId('paperdoll-manichino');
  await expect(manichino).toBeVisible();
  const haGradiente = await manichino.evaluate((svg) => Boolean(svg.querySelector('#manichino-metallo')));
  expect(haGradiente).toBe(true);

  await page.getByTestId('inventario-bg3-layout').screenshot({ path: 'live-check/live-14119-inventario.png' });
});
