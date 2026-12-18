// Gesti di tiro (v4.140.14, idea di Samuele): su ogni elemento tirabile —
// click singolo = tiro normale, doppio click = vantaggio (UN solo tiro),
// pressione lunga = svantaggio al rilascio. Il pallino di competenza cicla
// senza tirare. Blocco TS contro morte ridisegnato: Fallimenti a sinistra
// (rosso, senza ✘ sull'etichetta), Successi a destra (verde), niente Reset.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

const banner = (page) => page.locator('.barra-tiro');

/** Testo completo del banner, per leggere il dettaglio "modo (d1, d2) → nat". */
async function testoBanner(page) {
  return (await banner(page).innerText()).replace(/\s+/g, ' ');
}

/** Attende che l'animazione del tiro finisca (il banner non dice più "Tirando..."). */
async function attendiEsito(page) {
  await expect(banner(page)).toBeVisible();
  await expect.poll(async () => (await testoBanner(page)).includes('Tirando')).toBe(false);
  return testoBanner(page);
}

/** Centro di un elemento trovato per selettore + testo esatto (per mouse.down/up). */
async function centroDi(page, selettore, testo) {
  return page.evaluate(({ selettore, testo }) => {
    const el = Array.from(document.querySelectorAll(selettore))
      .find((e) => e.textContent.trim() === testo);
    if (!el) return null;
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  }, { selettore, testo });
}

/** Pressione lunga con il mouse: giù, attesa oltre la soglia (450 ms), su. */
async function pressioneLunga(page, punto) {
  await page.mouse.move(punto.x, punto.y);
  await page.mouse.down();
  await page.waitForTimeout(750);
  await page.mouse.up();
}

test('click singolo sulla riga del tiro salvezza: un solo tiro NORMALE, senza dettaglio vantaggio/svantaggio', async ({ page }) => {
  await apriScheda(page);
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.locator('strong').first().click();
  await expect(banner(page)).toContainText(/Tiro salvezza/i);
  const testo = await attendiEsito(page);
  expect(testo.toLowerCase()).not.toContain('vantaggio');
  expect(testo.toLowerCase()).not.toContain('svantaggio');
  // Un solo tiro: dopo un'attesa il banner resta quello (nessun secondo tiro lo sostituisce).
  await page.waitForTimeout(700);
  await expect(banner(page)).toHaveCount(1);
  expect(await testoBanner(page)).toBe(testo);
});

test('doppio click sulla riga del tiro salvezza: UN tiro con VANTAGGIO (naturale = il dado più alto)', async ({ page }) => {
  await apriScheda(page);
  const rigaTs = page.locator('.tirabile', { hasText: 'Tiro Salvezza' }).first();
  await rigaTs.scrollIntoViewIfNeeded();
  await rigaTs.locator('strong').first().dblclick();
  const testo = await attendiEsito(page);
  const m = testo.match(/vantaggio \((\d+), (\d+)\) → (\d+)/);
  expect(m, `dettaglio vantaggio atteso nel banner: ${testo}`).not.toBeNull();
  expect(Number(m[3])).toBe(Math.max(Number(m[1]), Number(m[2])));
  // Il click singolo in attesa NON deve partire dopo: il banner resta il tiro con vantaggio.
  await page.waitForTimeout(800);
  expect(await testoBanner(page)).toBe(testo);
});

test('pressione lunga sul nome di un’abilità: tiro con SVANTAGGIO al rilascio (naturale = il dado più basso)', async ({ page }) => {
  await apriScheda(page);
  const punto = await centroDi(page, '.skill-nome', 'Percezione');
  expect(punto).not.toBeNull();
  await page.waitForTimeout(200);
  const punto2 = await centroDi(page, '.skill-nome', 'Percezione');
  await pressioneLunga(page, punto2);
  await expect(banner(page)).toContainText(/Percezione/i);
  const testo = await attendiEsito(page);
  const m = testo.match(/svantaggio \((\d+), (\d+)\) → (\d+)/);
  expect(m, `dettaglio svantaggio atteso nel banner: ${testo}`).not.toBeNull();
  expect(Number(m[3])).toBe(Math.min(Number(m[1]), Number(m[2])));
  // Al rilascio non deve partire ANCHE un tiro normale.
  await page.waitForTimeout(700);
  expect(await testoBanner(page)).toBe(testo);
});

/** Pallino di competenza di un'abilità: centro + simbolo attuale. */
async function pallinoAbilita(page, nomeAbilita) {
  return page.evaluate((nome) => {
    const nomeEl = Array.from(document.querySelectorAll('.skill-nome'))
      .find((e) => e.textContent.trim() === nome);
    if (!nomeEl) return null;
    const riga = nomeEl.closest('.tirabile');
    const pallino = riga?.querySelector('span');
    if (!pallino) return null;
    pallino.scrollIntoView({ block: 'center' });
    const r = pallino.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, testo: pallino.textContent };
  }, nomeAbilita);
}

test('click sul pallino di competenza: cicla ○/●/★ SENZA tirare', async ({ page }) => {
  await apriScheda(page);
  const prima = await pallinoAbilita(page, 'Arcano');
  expect(prima).not.toBeNull();
  await page.waitForTimeout(200);
  const punto = await pallinoAbilita(page, 'Arcano');
  await page.mouse.click(punto.x, punto.y);
  await expect.poll(async () => (await pallinoAbilita(page, 'Arcano'))?.testo).not.toBe(prima.testo);
  // Nessun tiro: il banner non compare nemmeno dopo la finestra del click singolo.
  await page.waitForTimeout(700);
  await expect(banner(page)).toHaveCount(0);
});

test('doppio click sul badge "Attacco" di un’arma: tiro con vantaggio', async ({ page }) => {
  await apriScheda(page);
  const badge = page.locator('.badge-tiro-colpire').first();
  await badge.scrollIntoViewIfNeeded();
  await badge.dblclick();
  await expect(banner(page)).toBeVisible();
  await expect(banner(page)).toContainText(/vantaggio \(\d+, \d+\)/);
});

test('blocco morte nuovo: Fallimenti a sinistra in rosso, Successi a destra in verde, niente ✘ sull’etichetta, niente Reset', async ({ page }) => {
  await apriScheda(page);
  const fall = page.locator('span', { hasText: /^Fallimenti$/ }).first();
  const succ = page.locator('span', { hasText: /^Successi$/ }).first();
  await fall.scrollIntoViewIfNeeded();
  await expect(fall).toBeVisible();
  await expect(succ).toBeVisible();
  const boxF = await fall.boundingBox();
  const boxS = await succ.boundingBox();
  expect(boxF.x).toBeLessThan(boxS.x);
  // La ✘ sta solo DENTRO le caselle segnate, non attaccata alla scritta.
  const testoPagina = await page.evaluate(() => document.body.innerText);
  expect(testoPagina).not.toContain('✘ Fallimenti');
  // Tasto Reset dei TS morte: sparito.
  await expect(page.locator('.ts-morte-reset')).toHaveCount(0);
  await expect(page.getByText('↺ Reset')).toHaveCount(0);
  // Le caselle si segnano cliccandole, come prima.
  const leggi = () => page.evaluate(() => {
    const st = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    return st.personaggi[st.attivo].tsMorte;
  });
  await page.locator('button[title="Fallimento Tiro Morte 1"]').click();
  await expect.poll(async () => (await leggi())?.fallimenti).toBe(1);
  await page.locator('button[title="Successo Tiro Morte 1"]').click();
  await expect.poll(async () => (await leggi())?.successi).toBe(1);
});

/** PG di prova a 0 PF: il pulsante «Tira» dei TS morte compare solo così. */
async function apriPgAZero(page) {
  await page.addInitScript(() => {
    if (sessionStorage.getItem('pg-morte-impostato')) return;
    sessionStorage.setItem('pg-morte-impostato', '1');
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify({
      attivo: 'pg-morte',
      personaggi: {
        'pg-morte': {
          nome: 'Prova Morte', classe: 'Guerriero', livello: 3, versione: '2014',
          pfAttuali: 0, pfMassimi: 20, pfTemporanei: 0,
          tsMorte: { successi: 0, fallimenti: 0 },
        },
      },
    }));
  });
  await apriScheda(page);
  const tira = page.locator('button[title^="Tira 1d20 TS contro morte"]');
  await tira.scrollIntoViewIfNeeded();
  await expect(tira).toBeVisible();
  return tira;
}

test('TS morte: click singolo su «Tira» = tiro normale', async ({ page }) => {
  const tira = await apriPgAZero(page);
  await tira.click();
  await expect(banner(page)).toContainText(/TS contro morte/i);
  const testo = await attendiEsito(page);
  expect(testo.toLowerCase()).not.toContain('vantaggio');
  expect(testo.toLowerCase()).not.toContain('svantaggio');
});

test('TS morte: doppio click su «Tira» = tiro con vantaggio', async ({ page }) => {
  const tira = await apriPgAZero(page);
  await tira.dblclick();
  await expect(banner(page)).toBeVisible();
  await expect(banner(page)).toContainText(/TS contro morte/i);
  await expect(banner(page)).toContainText(/vantaggio \(\d+, \d+\)/);
});

test('TS morte: pressione lunga su «Tira» = tiro con svantaggio', async ({ page }) => {
  const tira = await apriPgAZero(page);
  const box = await tira.boundingBox();
  await pressioneLunga(page, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
  await expect(banner(page)).toBeVisible();
  await expect(banner(page)).toContainText(/TS contro morte/i);
  await expect(banner(page)).toContainText(/svantaggio \(\d+, \d+\)/);
});
