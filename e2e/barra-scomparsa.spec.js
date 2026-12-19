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

test('banner del tiro in overlay sotto la barra (v4.141.0), senza pulsante X e senza div vuoti: si chiude cliccandolo e la scheda non si sposta', async ({ page }) => {
  await apriScheda(page);
  const barra = page.locator('.barra-superiore-fissa');
  // Posizione di un elemento della scheda PRIMA del tiro: con l'overlay
  // non deve muoversi di un pixel quando il banner appare.
  const sezione = page.locator('.profilo-sezione');
  // Tiro salvezza: doppio clic sulla riga del tiro salvezza (Rollable).
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  const yPrima = (await sezione.boundingBox()).y;
  await rigaTs.dblclick();
  const banner = page.locator('.barra-tiro');
  await expect(banner).toBeVisible();
  await expect(banner).toContainText(/Tiro salvezza/i);
  // Niente pulsante X di chiusura.
  await expect(banner.getByTitle('Chiudi risultato tiro')).toHaveCount(0);
  await expect(banner.locator('button', { hasText: '✖' })).toHaveCount(0);
  // Overlay (v4.141.0): resta figlio diretto della sezione della barra,
  // ma è appeso SOTTO di essa, sopra la scheda: quasi largo quanto la
  // barra (rientrato di poco: «poco poco più corto») e fuori dai suoi
  // bordi inferiori, con sfondo/ombra propri da pannello sospeso.
  await expect(barra.locator(':scope > .barra-tiro')).toHaveCount(1);
  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  expect(boxBanner.width).toBeGreaterThan(boxBarra.width * 0.8);
  expect(boxBanner.width).toBeLessThan(boxBarra.width);
  expect(boxBanner.y).toBeGreaterThanOrEqual(boxBarra.y + boxBarra.height - 1);
  const stileBanner = await banner.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { bg: cs.backgroundColor, shadow: cs.boxShadow, position: cs.position };
  });
  expect(stileBanner.position).toBe('absolute');
  expect(stileBanner.bg).not.toBe('rgba(0, 0, 0, 0)');
  expect(stileBanner.shadow).not.toBe('none');
  // La scheda sotto non si è spostata.
  expect((await sezione.boundingBox()).y).toBe(yPrima);
  // Nessun div vuoto sotto la riga del risultato.
  const divVuoti = await banner.evaluate((el) => [...el.querySelectorAll('div')].filter((d) => d.children.length === 0 && !d.textContent.trim()).length);
  expect(divVuoti).toBe(0);
  // Cliccando sul banner stesso, si chiude.
  await banner.click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
});

test('con la barra a scomparsa, un tiro fa scendere la barra e l’esito si legge in overlay sotto la barra (v4.140.12, layout v4.140.13, overlay v4.141.0)', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.setViewportSize({ width: 1280, height: 800 });
  await apriScheda(page);
  await page.mouse.move(640, 500);
  const barra = page.locator('.barra-superiore-fissa');
  const fondo = async () => (await barra.boundingBox()).y + (await barra.boundingBox()).height;
  // Barra nascosta: solo la striscia con la linetta dorata.
  await expect.poll(fondo, { timeout: 4000 }).toBeLessThan(22);
  // Si tira un tiro salvezza dalla scheda: la barra scende da sola e il
  // banner dell'esito si legge DENTRO la barra, sotto il logo.
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.dblclick();
  const banner = page.locator('.barra-tiro');
  await expect(banner).toContainText(/Tiro salvezza/i);
  await expect.poll(fondo, { timeout: 4000 }).toBeGreaterThan(40);
  const opacitaBanner = await banner.evaluate((el) => parseFloat(getComputedStyle(el).opacity));
  expect(opacitaBanner).toBe(1);
  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  // Overlay (v4.141.0): il banner è appeso sotto la barra, sopra la scheda.
  expect(boxBanner.y).toBeGreaterThanOrEqual(boxBarra.y + boxBarra.height - 1);
  // Layout (v4.140.13): striscia orizzontale sotto il logo — dado,
  // etichetta ed esito sulla STESSA riga, dal bordo sinistro della barra.
  const geometria = await banner.evaluate((el) => {
    const figli = [...el.children].slice(0, 3).map((f) => {
      const r = f.getBoundingClientRect();
      return { x: r.x, cy: r.y + r.height / 2 };
    });
    return { figli, sinistra: el.getBoundingClientRect().x };
  });
  expect(geometria.figli.length).toBeGreaterThanOrEqual(3);
  const cy = geometria.figli.map((f) => f.cy);
  expect(Math.max(...cy) - Math.min(...cy)).toBeLessThan(10);
  expect(geometria.figli[0].x - geometria.sinistra).toBeLessThan(30);
  // Cliccando sul banner il risultato si chiude e la barra risale.
  await banner.click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
  await page.mouse.move(640, 500);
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
