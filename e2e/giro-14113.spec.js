import { test, expect } from '@playwright/test';
import { apriScheda, chiudiMenuIniziale, scrollaA } from './helpers.js';

test.use({ viewport: { width: 1470, height: 982 } });

async function attivaManualeAraldi(page) {
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch {}
  });
}

async function aggiungiModelloAraldi(page) {
  await page.getByRole('button', { name: 'Da modello' }).click();
  const elenco = page.getByTestId('modelli-poteri');
  await elenco.getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  await expect(page.getByTestId('araldi-pannello')).toBeVisible();
}

const leggiDebito = (page) => page.evaluate(() => {
  const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
  const pg = r.personaggi[r.attivo];
  for (const p of pg.poteri || []) {
    for (const c of p.contatori || []) if (c.nome === 'Debito') return c.attuali;
  }
  return null;
});

test.describe('Giro v4.141.13', () => {
  test('Inventario: colonne 50/50, sfondi riga neutri (blu solo sui sintonizzati, v4.141.14), niente Pulisci esauriti, Monete sotto Equipaggiamento, niente sezione Sintonizzati', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('scheda-interattiva:preset-colori', 'underdark');
    });
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
    const zaino = page.getByTestId('pannello-zaino');
    const equip = page.getByTestId('pannello-equipaggiamento');
    await expect(zaino).toBeVisible();
    await expect(equip).toBeVisible();

    // 50/50
    const [bz, be] = await Promise.all([zaino.boundingBox(), equip.boundingBox()]);
    console.log('LARGHEZZE zaino/equip:', Math.round(bz.width), Math.round(be.width));
    expect(Math.abs(bz.width - be.width)).toBeLessThanOrEqual(10);

    // Niente tasto Pulisci esauriti
    await expect(page.getByRole('button', { name: /Pulisci esauriti|Clean empty/ })).toHaveCount(0);

    // Sfondi riga (regola v4.141.14): neutri per tutti TRANNE i sintonizzati,
    // il cui segno è lo sfondo blu (qui la Perla del Potere).
    const sfondi = await page.evaluate(() => [...document.querySelectorAll('#root .inventario-riga')].slice(0, 10).map((tr) => ({
      nome: tr.querySelector('.oggetto-nome')?.textContent || '',
      sfondo: getComputedStyle(tr).backgroundColor,
    })));
    console.log('SFONDI RIGHE:', JSON.stringify(sfondi));
    for (const r of sfondi) {
      if (r.nome === 'Perla del Potere') expect(r.sfondo).not.toBe('rgba(0, 0, 0, 0)');
      else expect(['rgba(0, 0, 0, 0)', 'transparent']).toContain(r.sfondo);
    }

    // Monete sotto l'Equipaggiamento, dentro il suo pannello
    const monete = page.getByTestId('monete-sotto-equip');
    await expect(monete).toBeVisible();
    await expect(equip.getByTestId('monete-sotto-equip')).toHaveCount(1);
    await expect(monete.getByText(/Converti in MO/)).toBeVisible();

    // Sezione Sintonizzati rimossa
    await expect(page.locator('[data-testid^="sintonia-slot-"]')).toHaveCount(0);
    await expect(page.getByText(/Oggetti magici sintonizzati/i)).toHaveCount(0);

    await zaino.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const bz2 = await zaino.boundingBox();
    await page.screenshot({ path: 'test-results/giro-inventario.png', clip: { x: Math.max(0, bz2.x - 6), y: Math.max(0, bz2.y - 40), width: 1090, height: Math.min(760, 982 - Math.max(0, bz2.y - 40)) } });
  });

  test('Paper doll: righe speculari — stessa altezza e stessa y fra slot sinistri e destri', async ({ page }) => {
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
    const equip = page.getByTestId('pannello-equipaggiamento');
    await expect(equip).toBeVisible();
    const celle = await page.evaluate(() => [...document.querySelectorAll('.paperdoll-griglia > .paperdoll-slot')].map((el) => {
      const r = el.getBoundingClientRect();
      return { col: el.style.gridColumnStart, row: Number(el.style.gridRowStart), top: Math.round(r.top * 10) / 10, h: Math.round(r.height * 10) / 10 };
    }));
    console.log('CELLE:', JSON.stringify(celle));
    expect(celle.length).toBe(10);
    for (let row = 1; row <= 5; row++) {
      const sx = celle.find((c) => c.col === '1' && c.row === row);
      const dx = celle.find((c) => c.col === '3' && c.row === row);
      expect(sx, `riga ${row} sinistra`).toBeTruthy();
      expect(dx, `riga ${row} destra`).toBeTruthy();
      expect(Math.abs(sx.top - dx.top)).toBeLessThanOrEqual(1.5);
      expect(Math.abs(sx.h - dx.h)).toBeLessThanOrEqual(1.5);
    }
    await equip.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const be = await equip.boundingBox();
    await page.screenshot({ path: 'test-results/giro-paperdoll.png', clip: { x: Math.max(0, be.x - 4), y: Math.max(0, be.y - 4), width: be.width + 8, height: Math.min(be.height + 8, 982 - Math.max(0, be.y - 4)) } });
  });

  test('Compagni: attivi a sinistra e catalogo a destra, pari larghezza', async ({ page }) => {
    await apriScheda(page);
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      pg.alleati = [
        { id: 'all-zarran', nome: 'Zarran', nomeOriginale: 'Zarran', tipo: 'Evocazione', ca: 14, pfMax: 30, pfAttuali: 30 },
        { id: 'all-frost', nome: 'Frost', nomeOriginale: 'Frost', tipo: 'Evocazione', ca: 13, pfMax: 24, pfAttuali: 18 },
      ];
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await page.reload();
    await chiudiMenuIniziale(page);
    await scrollaA(page, 'h3', 'Compagni');
    const layout = page.locator('.compagni-layout');
    await expect(layout).toBeVisible();
    const dati = await layout.evaluate((el) => {
      const [sx, dx] = el.children;
      const rs = sx.getBoundingClientRect();
      const rd = dx.getBoundingClientRect();
      return { wSx: Math.round(rs.width), wDx: Math.round(rd.width), topSx: Math.round(rs.top), topDx: Math.round(rd.top) };
    });
    console.log('COMPAGNI LAYOUT:', JSON.stringify(dati));
    expect(Math.abs(dati.wSx - dati.wDx)).toBeLessThanOrEqual(10);
    expect(Math.abs(dati.topSx - dati.topDx)).toBeLessThanOrEqual(1.5);
    await expect(layout.getByText('Zarran')).toBeVisible();
    await expect(layout.getByText('Frost')).toBeVisible();
    await expect(layout.getByText(/Catalogo di bestie ed evocazioni/)).toBeVisible();
    await expect(layout.getByText(/\d+ creature/)).toBeVisible();
    await layout.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const box = await layout.boundingBox();
    await page.screenshot({ path: 'test-results/giro-compagni.png', clip: { x: Math.max(0, box.x - 6), y: Math.max(0, box.y - 60), width: Math.min(box.width + 12, 1100), height: Math.min(560, 982 - Math.max(0, box.y - 60)) } });
  });

  test('Poteri: intestazione standard (freccia a sinistra, titolo grande centrato, pulsanti a destra sempre visibili)', async ({ page }) => {
    await attivaManualeAraldi(page);
    await apriScheda(page);
    const titolo = page.getByTestId('poteri-titolo');
    const freccia = page.getByTestId('poteri-freccia');
    await expect(titolo).toBeVisible();
    await expect(freccia).toBeVisible();
    const [bt, bf] = await Promise.all([titolo.boundingBox(), freccia.boundingBox()]);
    expect(bf.x).toBeLessThan(bt.x);
    const font = await titolo.evaluate((el) => getComputedStyle(el.querySelector('.sezione-titolo-testo')).fontSize);
    console.log('TITOLO POTERI font:', font);
    expect(font).toBe('20px');
    await expect(page.getByRole('button', { name: 'Da modello' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Aggiungi potere' })).toBeVisible();
    // Da chiuso i pulsanti restano (come le azioni delle altre sezioni)
    await freccia.click();
    await expect(page.getByRole('button', { name: 'Aggiungi potere' })).toBeVisible();
    await freccia.click();
  });

  test('Araldi: niente Progressione, voci Debito cliccabili (+1/+2, persistenti), Incantare solo nel lanciatore, pannelli affiancati', async ({ page }) => {
    await attivaManualeAraldi(page);
    await apriScheda(page);
    await aggiungiModelloAraldi(page);
    const pannello = page.getByTestId('araldi-pannello');

    await expect(page.getByTestId('araldi-progressione')).toHaveCount(0);
    await expect(pannello.getByText(/Prossima · mancano/)).toHaveCount(0);

    const cresce = page.getByTestId('araldi-come-cresce');
    await expect(cresce.getByText(/Incantare/)).toHaveCount(0);
    await expect(cresce.getByText(/Nessun Debito da Aprire/)).toBeVisible();

    // Pannelli affiancati: Come cresce a sinistra, Spendere a destra, stessa y
    const spendi = pannello.locator('div').filter({ has: page.getByText('Spendere i Segreti') }).last();
    const [bc, bs] = await Promise.all([cresce.boundingBox(), pannello.getByText('Spendere i Segreti').boundingBox()]);
    console.log('DUO cresce x/y:', Math.round(bc.x), Math.round(bc.y), 'spendere label x:', Math.round(bs.x));
    expect(bs.x).toBeGreaterThan(bc.x + 100);

    // Anteprima ridotta al numero
    await expect(page.getByTestId('araldi-anteprima-incanto')).toHaveText(/^Debito dopo il lancio: \d+$/);
    // Testo Myrdhal ridotto
    await expect(page.getByTestId('myrdhal-gruppo')).toHaveText('Si possono mettere in comune nel gruppo.');

    // Click: Affabilità +1, Trasferire Empatico +2
    const d0 = await leggiDebito(page);
    await page.getByTestId('araldi-debito-Affabilità').click();
    await expect.poll(() => leggiDebito(page)).toBe(d0 + 1);
    await page.getByTestId('araldi-debito-Trasferire Empatico').click();
    await expect.poll(() => leggiDebito(page)).toBe(d0 + 3);
    // Persistenza al ricaricamento
    await page.reload();
    await chiudiMenuIniziale(page);
    await expect.poll(() => leggiDebito(page)).toBe(d0 + 3);

    await pannello.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const bp = await pannello.boundingBox();
    await page.screenshot({ path: 'test-results/giro-poteri.png', clip: { x: Math.max(0, bp.x - 6), y: Math.max(0, bp.y - 6), width: Math.min(bp.width + 12, 1100), height: Math.min(640, 982 - Math.max(0, bp.y - 6)) } });
  });
});
