// Regressione v4.141.13: i popup delle tendine Competenze (Armature, Armi,
// Strumenti, Lingue) uscivano coperti dalle sezioni successive (Risorse,
// Poteri) perche' intrappolati nel contesto di impilamento della .sezione
// (backdrop-filter del vetro smerigliato). Ora il pannello e' in portal su
// document.body: deve stare sopra a tutto, con sfondo pieno, lista cliccabile
// dall'alto e chiusure (X e click fuori) funzionanti.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function apriCompetenze(page) {
  const hb = await page.evaluate(() => {
    const el = [...document.querySelectorAll('*')]
      .find((e) => e.children.length === 0 && /competenze/i.test(e.textContent) && e.closest('.sezione'));
    if (!el) return null;
    const sec = el.closest('.sezione');
    const hr = el.getBoundingClientRect();
    return { open: sec.open, x: hr.left + hr.width / 2, y: hr.top + hr.height / 2 };
  });
  if (hb && !hb.open) {
    await page.mouse.click(hb.x, hb.y);
    await page.waitForTimeout(700);
  }
}

async function apriTendina(page, nomeLabel) {
  const fb = await page.evaluate((nome) => {
    const lab = [...document.querySelectorAll('.campo-modulo-label')]
      .find((e) => e.textContent.trim().toLowerCase().replace(/:$/, '') === nome);
    if (!lab) return null;
    const btn = lab.parentElement.querySelector('button');
    btn.scrollIntoView({ block: 'center' });
    const r = btn.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  }, nomeLabel);
  expect(fb, `campo ${nomeLabel} trovato`).not.toBeNull();
  await page.waitForTimeout(300);
  await page.mouse.click(fb.x, fb.y);
  await page.locator('.tendina-competenza-pannello').waitFor({ timeout: 5000 });
}

async function verificaPannelloSopra(page) {
  return page.evaluate(() => {
    const panel = document.querySelector('.tendina-competenza-pannello');
    if (!panel) return { ok: false, perche: 'pannello assente' };
    if (panel.parentElement !== document.body) return { ok: false, perche: 'pannello non in portal su body' };
    const cs = getComputedStyle(panel);
    const bg = cs.backgroundColor;
    const opaco = bg.startsWith('rgb(') || /, 1\)$/.test(bg);
    const r = panel.getBoundingClientRect();
    const item = panel.querySelector('div[role="button"]');
    const ir = item.getBoundingClientRect();
    const stackCentro = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const stackItem = document.elementsFromPoint(ir.left + ir.width / 2, ir.top + ir.height / 2);
    return {
      ok: true,
      opaco,
      bg,
      sopraAlCentro: stackCentro.length > 0 && panel.contains(stackCentro[0]),
      sopraAlPrimoItem: stackItem.length > 0 && panel.contains(stackItem[0]),
      primoItemTesto: item.textContent.trim().slice(0, 30),
      h: Math.round(r.height),
    };
  });
}

test('popup Lingue: portal sopra a tutto, toggle e chiusure (v4.141.13)', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await apriScheda(page);
  await page.waitForTimeout(500);
  await apriCompetenze(page);

  await apriTendina(page, 'lingue');
  const v = await verificaPannelloSopra(page);
  console.log('PANNELLO LINGUE:', JSON.stringify(v));
  expect(v.ok).toBe(true);
  expect(v.opaco).toBe(true);
  expect(v.sopraAlCentro).toBe(true);
  expect(v.sopraAlPrimoItem).toBe(true);
  expect(v.h).toBeLessThanOrEqual(270);

  // Toggle: attiva "Nanico" (non presente nella lista iniziale di Vaelion).
  const itemNanico = page.locator('.tendina-competenza-pannello div[role="button"]', { hasText: 'Nanico' }).first();
  await itemNanico.click();
  await expect.poll(async () => page.evaluate(() => {
    const panel = document.querySelector('.tendina-competenza-pannello');
    const it = [...panel.querySelectorAll('div[role="button"]')].find((d) => d.textContent.includes('Nanico'));
    return it ? it.textContent.includes('✓') : false;
  })).toBe(true);
  await expect.poll(() => page.evaluate(() => (localStorage.getItem('scheda-interattiva:v1') || '').includes('Nanico'))).toBe(true);
  // Deseleziona per riportare la scheda com'era.
  await itemNanico.click();
  await expect.poll(() => page.evaluate(() => (localStorage.getItem('scheda-interattiva:v1') || '').includes('Nanico'))).toBe(false);

  // Chiusura con la X del pannello.
  await page.locator('.tendina-competenza-pannello button').first().click();
  await expect(page.locator('.tendina-competenza-pannello')).toHaveCount(0);

  // Riapri e chiudi con click fuori (backdrop).
  await apriTendina(page, 'lingue');
  await page.mouse.click(15, 400);
  await expect(page.locator('.tendina-competenza-pannello')).toHaveCount(0);
});

test('popup Strumenti: stessa causa comune, pannello sopra a tutto (v4.141.13)', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
  });
  await apriScheda(page);
  await page.waitForTimeout(500);
  await apriCompetenze(page);

  await apriTendina(page, 'strumenti');
  const v = await verificaPannelloSopra(page);
  console.log('PANNELLO STRUMENTI:', JSON.stringify(v));
  expect(v.ok).toBe(true);
  expect(v.opaco).toBe(true);
  expect(v.sopraAlCentro).toBe(true);
  expect(v.sopraAlPrimoItem).toBe(true);
});
