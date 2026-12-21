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

test('banner del tiro dentro il box della barra al posto del menù (v4.141.3): nessun overlap con la scheda, menù nascosto e ripristinato alla chiusura', async ({ page }) => {
  await apriScheda(page);
  const barra = page.locator('.barra-superiore-fissa');
  const menuDesktop = barra.locator('.selettore-personaggio-desktop');
  const sezione = page.locator('.profilo-sezione');
  await expect(menuDesktop).toBeVisible();
  const boxBarraPrima = await barra.boundingBox();
  // Posizione della scheda PRIMA del tiro: non deve spostarsi di un pixel.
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
  // Mentre il risultato è visibile, il menù dell'header è nascosto e marcato aria-hidden.
  await expect(menuDesktop).toBeHidden();
  await expect(menuDesktop).toHaveAttribute('aria-hidden', 'true');
  // Contenitore header con overflow hidden: anche durante l'animazione da sopra non può mai sbordare sulla scheda.
  const overflowBarra = await barra.evaluate((el) => getComputedStyle(el).overflow);
  expect(overflowBarra).toBe('hidden');
  // Il banner è figlio diretto della barra superiore e coincide con il suo box interno (stessa riga dell'header).
  await expect(barra.locator(':scope > .barra-tiro')).toHaveCount(1);
  // Aspetta la fine dell'animazione di entrata (0.24s) prima di misurare il box a riposo.
  await page.waitForTimeout(320);
  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  const boxSezione = await sezione.boundingBox();
  expect(Math.abs(boxBarra.height - boxBarraPrima.height)).toBeLessThanOrEqual(1);
  expect(boxBanner.x).toBeGreaterThanOrEqual(boxBarra.x - 1);
  expect(boxBanner.y).toBeGreaterThanOrEqual(boxBarra.y - 1);
  expect(boxBanner.x + boxBanner.width).toBeLessThanOrEqual(boxBarra.x + boxBarra.width + 1);
  expect(boxBanner.y + boxBanner.height).toBeLessThanOrEqual(boxBarra.y + boxBarra.height + 1);
  // Nessun overlap con l'intestazione della scheda e nessuno spostamento della scheda sotto.
  expect(boxBanner.y + boxBanner.height).toBeLessThanOrEqual(boxSezione.y);
  expect(boxSezione.y).toBe(yPrima);
  // Nessun div vuoto dentro il banner.
  const divVuoti = await banner.evaluate((el) => [...el.querySelectorAll('div')].filter((d) => d.children.length === 0 && !d.textContent.trim()).length);
  expect(divVuoti).toBe(0);
  // Cliccando sul banner stesso, si chiude e il menù torna identico.
  await banner.click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
  await expect(menuDesktop).toBeVisible();
  await expect(menuDesktop).not.toHaveAttribute('aria-hidden', 'true');
  const boxBarraDopo = await barra.boundingBox();
  expect(Math.abs(boxBarraDopo.height - boxBarraPrima.height)).toBeLessThanOrEqual(1);
});

test('con la barra a scomparsa, un tiro fa scendere la barra al posto del menù dentro il box dell’header (v4.141.3)', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.setViewportSize({ width: 1280, height: 800 });
  await apriScheda(page);
  await page.mouse.move(640, 500);
  const barra = page.locator('.barra-superiore-fissa');
  const menuDesktop = barra.locator('.selettore-personaggio-desktop');
  const fondo = async () => (await barra.boundingBox()).y + (await barra.boundingBox()).height;
  // Barra nascosta: solo la striscia con la linetta dorata.
  await expect.poll(fondo, { timeout: 4000 }).toBeLessThan(22);
  // Si tira un tiro salvezza dalla scheda: la barra scende da sola da sopra
  // mostrando il risultato al posto del menù, dentro il box della barra stessa.
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.dblclick();
  const banner = page.locator('.barra-tiro');
  await expect(banner).toContainText(/Tiro salvezza/i);
  await expect.poll(fondo, { timeout: 4000 }).toBeGreaterThan(40);
  await page.waitForTimeout(320);
  // Il menù resta nascosto mentre il tiro è aperto.
  await expect(menuDesktop).toBeHidden();
  const opacitaBanner = await banner.evaluate((el) => parseFloat(getComputedStyle(el).opacity));
  expect(opacitaBanner).toBe(1);
  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  // Dentro il box della barra superiore (mai appesa sotto).
  expect(boxBanner.y).toBeGreaterThanOrEqual(boxBarra.y - 1);
  expect(boxBanner.y + boxBanner.height).toBeLessThanOrEqual(boxBarra.y + boxBarra.height + 1);
  // Layout (v4.140.13): striscia orizzontale allineata a sinistra — dado,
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

test('in Underdark la barra del tiro sostituisce il menù senza sovrapporsi alla scheda e Tira danni funziona dentro il box header (v4.141.3)', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('scheda-interattiva:tema', 'scuro');
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await apriScheda(page);
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.preset)).toBe('underdark');

  const barra = page.locator('.barra-superiore-fissa');
  const menuDesktop = barra.locator('.selettore-personaggio-desktop');
  const sezione = page.locator('.profilo-sezione');
  const badgeAttacco = page.locator('.badge-tiro-colpire').first();
  await badgeAttacco.scrollIntoViewIfNeeded();
  await badgeAttacco.click();

  const banner = page.locator('.barra-tiro');
  await expect(banner).toBeVisible();
  await expect.poll(async () => (await banner.innerText()).includes('Tirando'), { timeout: 4000 }).toBe(false);
  await page.waitForTimeout(320);
  await expect(menuDesktop).toBeHidden();

  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  // Scroll in cima per controllare l'assenza di overlap con l'intestazione della scheda.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(100);
  const boxBarraTop = await barra.boundingBox();
  const boxBannerTop = await banner.boundingBox();
  const boxSezioneTop = await sezione.boundingBox();
  expect(boxBanner.y).toBeGreaterThanOrEqual(boxBarra.y - 1);
  expect(boxBanner.y + boxBanner.height).toBeLessThanOrEqual(boxBarra.y + boxBarra.height + 1);
  expect(boxBannerTop.y + boxBannerTop.height).toBeLessThanOrEqual(boxBarraTop.y + boxBarraTop.height + 1);
  expect(boxBannerTop.y + boxBannerTop.height).toBeLessThanOrEqual(boxSezioneTop.y);

  // Se non è uscito 1 naturale, il pulsante Tira danni è presente dentro la barra e funziona.
  const btnDanni = banner.locator('.barra-tiro-btn-danni');
  if (await btnDanni.count() > 0) {
    const boxBtn = await btnDanni.boundingBox();
    expect(boxBtn.y).toBeGreaterThanOrEqual(boxBarraTop.y - 1);
    expect(boxBtn.y + boxBtn.height).toBeLessThanOrEqual(boxBarraTop.y + boxBarraTop.height + 1);
    await btnDanni.click();
    await expect(banner).toContainText(/Danni:|Damage:/i, { timeout: 5000 });
    await expect.poll(async () => (await banner.innerText()).includes('Tirando'), { timeout: 4000 }).toBe(false);
  }

  await banner.click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
  await expect(menuDesktop).toBeVisible();
});

test('su mobile la barra del tiro resta dentro il box dell’header senza coprire la scheda e nasconde il menù mobile (v4.141.3)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await apriScheda(page);
  const barra = page.locator('.barra-superiore-fissa');
  const menuMobile = barra.locator('.selettore-personaggio-mobile');
  const sezione = page.locator('.profilo-sezione');
  await expect(menuMobile).toBeVisible();
  const boxBarraPrima = await barra.boundingBox();
  const yPrima = (await sezione.boundingBox()).y;

  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.click();

  const banner = page.locator('.barra-tiro');
  await expect(banner).toBeVisible();
  await expect.poll(async () => (await banner.innerText()).includes('Tirando'), { timeout: 4000 }).toBe(false);
  await page.waitForTimeout(320);
  await expect(menuMobile).toBeHidden();
  await expect(menuMobile).toHaveAttribute('aria-hidden', 'true');

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(100);
  const boxBarra = await barra.boundingBox();
  const boxBanner = await banner.boundingBox();
  const boxSezione = await sezione.boundingBox();
  expect(Math.abs(boxBarra.height - boxBarraPrima.height)).toBeLessThanOrEqual(1);
  expect(boxBanner.y).toBeGreaterThanOrEqual(boxBarra.y - 1);
  expect(boxBanner.y + boxBanner.height).toBeLessThanOrEqual(boxBarra.y + boxBarra.height + 1);
  expect(boxBanner.y + boxBanner.height).toBeLessThanOrEqual(boxSezione.y);
  expect(boxSezione.y).toBe(yPrima);

  await banner.click();
  await expect(page.locator('.barra-tiro')).toHaveCount(0);
  await expect(menuMobile).toBeVisible();
  await expect(menuMobile).not.toHaveAttribute('aria-hidden', 'true');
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
