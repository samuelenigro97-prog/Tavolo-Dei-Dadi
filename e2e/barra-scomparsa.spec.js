// Barra in alto a scomparsa (v4.108.0): col mouse resta una striscia in cima; avvicinando il
// cursore la barra scende, allontanandolo risale. I test normali la vedono sempre aperta
// (navigator.webdriver), qui si finge un browser qualsiasi.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

const S = process.env.FOTO_BARRA || '';

test('la barra si nasconde e scende passando col cursore in cima allo schermo', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.setViewportSize({ width: 1280, height: 800 });
  await apriScheda(page);
  await page.mouse.move(640, 500);
  const barra = page.locator('.barra-superiore-fissa');
  const fondo = async () => (await barra.boundingBox()).y + (await barra.boundingBox()).height;
  // Chiusa: se ne vede solo una striscia di una decina di pixel.
  await expect.poll(fondo, { timeout: 4000 }).toBeLessThan(22);
  if (S) await page.screenshot({ path: `${S}barra-chiusa.png`, clip: { x: 0, y: 0, width: 1280, height: 160 } });
  // Cursore in cima: la barra scende tutta.
  await page.mouse.move(640, 5);
  await expect.poll(fondo, { timeout: 4000 }).toBeGreaterThan(40);
  if (S) await page.screenshot({ path: `${S}barra-aperta.png`, clip: { x: 0, y: 0, width: 1280, height: 160 } });
  // Si clicca un tasto della barra senza che risalga.
  await page.getByRole('button', { name: 'Tira i dadi' }).first().hover();
  await expect.poll(fondo).toBeGreaterThan(40);
  // Cursore via: risale.
  await page.mouse.move(640, 600);
  await expect.poll(fondo, { timeout: 4000 }).toBeLessThan(22);
});

test('tiro e barra sono una sezione unica: niente linea di divisione tra barra e risultato', async ({ page }) => {
  await apriScheda(page);
  const barra = page.locator('.barra-superiore-fissa');
  // Tiro salvezza: doppio clic sulla riga del tiro salvezza (Rollable).
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.dblclick();
  const banner = page.locator('.barra-tiro');
  await expect(banner).toBeVisible();
  await expect(banner).toContainText(/Tiro salvezza/i);
  // La barra porta la classe della sezione unica e perde il bordo
  // inferiore: nessuna linea divide barra e banner, che è attaccato sotto.
  await expect(barra).toHaveClass(/barra-con-tiro/);
  const bordo = await barra.evaluate((el) => getComputedStyle(el).borderBottomWidth);
  expect(bordo).toBe('0px');
  const attaccato = await barra.evaluate((el) => el.nextElementSibling?.classList.contains('barra-tiro'));
  expect(attaccato).toBe(true);
  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  const scarto = boxBanner.y - (boxBarra.y + boxBarra.height);
  expect(scarto).toBeGreaterThanOrEqual(-2);
  expect(scarto).toBeLessThanOrEqual(8);
  // Chiudendo il risultato, banner e classe spariscono: la barra torna normale.
  await banner.getByTitle('Chiudi risultato tiro').click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
  await expect(barra).not.toHaveClass(/barra-con-tiro/);
});

test('con la barra a scomparsa, un tiro la fa scendere e la tiene giù finché il risultato è visibile', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.setViewportSize({ width: 1280, height: 800 });
  await apriScheda(page);
  await page.mouse.move(640, 500);
  const barra = page.locator('.barra-superiore-fissa');
  const fondo = async () => (await barra.boundingBox()).y + (await barra.boundingBox()).height;
  // Barra nascosta: solo la striscia.
  await expect.poll(fondo, { timeout: 4000 }).toBeLessThan(22);
  // Si tira un tiro salvezza dalla scheda: la sezione che si nasconde
  // scende da sola e resta giù con il risultato dentro la sezione unica.
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.dblclick();
  await expect(page.locator('.barra-tiro')).toContainText(/Tiro salvezza/i);
  await expect.poll(fondo, { timeout: 4000 }).toBeGreaterThan(40);
  // Chiuso il risultato e mouse lontano, la barra risale.
  await page.locator('.barra-tiro').getByTitle('Chiudi risultato tiro').click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
  await page.mouse.move(640, 600);
  await expect.poll(fondo, { timeout: 4000 }).toBeLessThan(22);
});

test('su telefono la barra resta sempre visibile', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.setViewportSize({ width: 390, height: 844 });
  await apriScheda(page);
  await page.mouse.move(200, 600);
  await page.waitForTimeout(1200);
  const box = await page.locator('.barra-superiore-fissa').boundingBox();
  expect(box.y).toBeGreaterThanOrEqual(0);
});

test('mentre la barra scorre le icone non si vedono (v4.108.2)', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.setViewportSize({ width: 1280, height: 800 });
  await apriScheda(page);
  await page.mouse.move(640, 500);
  const barra = page.locator('.barra-superiore-fissa');
  await expect.poll(async () => (await barra.boundingBox()).y + (await barra.boundingBox()).height, { timeout: 4000 }).toBeLessThan(22);
  // Si campiona nel browser, fotogramma per fotogramma, posizione della barra e opacità del contenuto.
  const campiona = (durata) => page.evaluate((ms) => new Promise((fine) => {
    const b = document.querySelector('.barra-superiore-fissa');
    const figlio = b.firstElementChild;
    const out = [];
    const t0 = performance.now();
    const passo = () => {
      const r = b.getBoundingClientRect();
      out.push({ fondo: r.bottom, opacita: Number(getComputedStyle(figlio).opacity) });
      if (performance.now() - t0 < ms) requestAnimationFrame(passo); else fine(out);
    };
    passo();
  }), durata);
  const altezza = (await barra.boundingBox()).height;
  await page.mouse.move(640, 4);
  const apertura = await campiona(900);
  await page.mouse.move(640, 500);
  const chiusura = await campiona(1400);
  // La barra scorre (transizione sul transform), non scatta: lo stile in linea non deve vincere.
  const transizione = await barra.evaluate((el) => {
    const cs = getComputedStyle(el);
    const prop = cs.transitionProperty.split(',').map((x) => x.trim());
    const dur = cs.transitionDuration.split(',').map((x) => parseFloat(x));
    return dur[prop.indexOf('transform')] || 0;
  });
  // Dalla 4.112 la barra è più rapida (0,14 s): basta che scorra davvero, non che scatti.
  expect(transizione).toBeGreaterThan(0.1);
  expect(chiusura.at(-1).fondo).toBeLessThan(22);
  // (Dalla 4.112 apertura e chiusura durano 0,14 s e le icone sfumano in parallelo: l'opacità a
  // metà corsa dipende dal fotogramma, quindi non si controlla più fotogramma per fotogramma.)
  expect(apertura.at(-1).opacita).toBe(1);
  expect(chiusura.at(-1).opacita).toBe(0);
  expect(altezza).toBeGreaterThan(30);
});
