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

const rigaDi = (page, nome) => page.locator('tr.inventario-riga').filter({ has: page.locator('.oggetto-nome', { hasText: nome }) }).first();

test.describe('Giro v4.141.14', () => {
  test('Compagni: intestazione sinistra speculare al catalogo (titolo dorato + conteggio dinamico)', async ({ page }) => {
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
    const sx = page.getByTestId('compagni-attivi-intestazione');
    await expect(sx).toBeVisible();
    await expect(sx).toContainText('Compagni/famigli attivi');
    await expect(sx).toContainText('2 attivi');
    // Stili speculari all'intestazione del catalogo: stesso fontSize/peso/colore
    // del titolo e stesso conteggio tenue.
    const stili = await page.evaluate(() => {
      const sxEl = document.querySelector('[data-testid="compagni-attivi-intestazione"]');
      const dxEl = [...document.querySelectorAll('div')]
        .filter((d) => (d.textContent || '').includes('Catalogo di bestie ed evocazioni') && (d.textContent || '').includes('creature'))
        .sort((a, b) => a.textContent.length - b.textContent.length)[0];
      if (!sxEl || !dxEl) return null;
      const cs = (el) => { const s = getComputedStyle(el); return { fontSize: s.fontSize, fontWeight: s.fontWeight, color: s.color }; };
      return { sx: cs(sxEl), dx: cs(dxEl), sxCount: cs(sxEl.lastElementChild), dxCount: cs(dxEl.lastElementChild) };
    });
    expect(stili).not.toBeNull();
    expect(stili.sx).toEqual(stili.dx);
    expect(stili.sxCount).toEqual(stili.dxCount);
    // La vecchia riga di testo semplice nella barra superiore non c'è più.
    await expect(page.getByText(/^\d+ compagni\/famigli attivi:$/)).toHaveCount(0);
    await page.getByTestId('compagni-attivi-intestazione').scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14114-compagni.png' });
  });

  test('Inventario: niente tasti Bevi/Usa, icona = azione (equipaggia e bevi), nessun Recupera Slot', async ({ page }) => {
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
    await expect(page.getByRole('button', { name: 'Bevi', exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: /Recupera Slot/ })).toHaveCount(0);

    // Equipaggia il Mantello della Protezione dal click sulla sua icona.
    const rigaMantello = rigaDi(page, 'Mantello della Protezione');
    const iconaMantello = rigaMantello.getByTestId('icona-azione-oggetto');
    await expect(iconaMantello).toBeVisible();
    await expect(iconaMantello).toHaveAttribute('title', 'Equipaggia');
    await iconaMantello.click();
    await expect.poll(() => page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      return r.personaggi[r.attivo].inventario.find((x) => x.nome === 'Mantello della Protezione')?.equip;
    })).toBe(true);
    // Equipaggiato: la riga lascia lo zaino e l'oggetto sta nello slot Mantello.
    await expect(rigaDi(page, 'Mantello della Protezione')).toHaveCount(0);
    await expect(page.getByTestId('paperdoll-slot-mantello')).toContainText('Mantello della Protezione');
    // Dal tasto Togli dello slot torna nello zaino.
    await page.getByRole('button', { name: 'Disequipaggia Mantello della Protezione' }).click();
    await expect.poll(() => page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      return r.personaggi[r.attivo].inventario.find((x) => x.nome === 'Mantello della Protezione')?.equip;
    })).toBe(false);
    await expect(rigaDi(page, 'Mantello della Protezione')).toHaveCount(1);

    // Bevi la Pozione di Guarigione dal click sulla sua icona: PF su, quantità giù.
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      pg.pfAttuali = 10;
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
    const prima = await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      return { pf: pg.pfAttuali, qta: pg.inventario.find((x) => x.nome === 'Pozione di Guarigione')?.qta };
    });
    page.on('dialog', (d) => d.accept());
    await rigaDi(page, 'Pozione di Guarigione').getByTestId('icona-azione-oggetto').click();
    await expect.poll(() => page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      return pg.inventario.find((x) => x.nome === 'Pozione di Guarigione')?.qta;
    })).toBe(prima.qta - 1);
    const pfDopo = await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      return r.personaggi[r.attivo].pfAttuali;
    });
    expect(pfDopo).toBeGreaterThan(prima.pf);
  });

  test('Sintonia: sfondo blu solo sui sintonizzati (righe e slot), niente stellina, Stivali neutri', async ({ page }) => {
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
    const sfondi = await page.evaluate(() => {
      const riga = (nome) => [...document.querySelectorAll('tr.inventario-riga')].find((tr) => (tr.textContent || '').includes(nome));
      return {
        perla: getComputedStyle(riga('Perla del Potere')).backgroundColor,
        borsa: getComputedStyle(riga('Borsa Conservante')).backgroundColor,
      };
    });
    expect(sfondi.perla).not.toBe(sfondi.borsa);
    expect(sfondi.perla).not.toBe('rgba(0, 0, 0, 0)');
    // Nessuna stellina in pagina (colonna SINT. e slot).
    await expect(page.locator('tr.inventario-riga').getByText('✦')).toHaveCount(0);
    await expect(page.locator('.paperdoll-badge-sintonia')).toHaveCount(0);
    // Slot: Mantello Elfico (sintonizzato) magico; Stivali Elfici (no sintonia) no.
    await expect(page.getByTestId('paperdoll-slot-mantello')).toHaveClass(/magico/);
    await expect(page.getByTestId('paperdoll-slot-guanti')).toHaveClass(/magico/);
    await expect(page.getByTestId('paperdoll-slot-stivali')).not.toHaveClass(/magico/);
    // Manichino nuovo presente.
    await expect(page.getByTestId('paperdoll-manichino')).toBeVisible();
    // Nomi su una riga: il nome più lungo non va a capo (altezza da una riga).
    const boxNome = await rigaDi(page, 'Pozione di Resistenza al Freddo').locator('.oggetto-nome').boundingBox();
    expect(boxNome.height).toBeLessThan(22);
    await page.getByTestId('pannello-equipaggiamento').screenshot({ path: 'test-results/giro-14114-equipaggiamento.png' });
    await rigaDi(page, 'Perla del Potere').scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14114-righe.png' });
  });

  test('Privilegi: Araldi spostati (Debito accanto alla Panoramica, Segreti e Soglie sotto), Poteri alleggerita e senza «(regole homebrew)»', async ({ page }) => {
    await attivaManualeAraldi(page);
    await apriScheda(page);
    await page.getByRole('button', { name: 'Da modello' }).click();
    await page.getByTestId('modelli-poteri').getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
    await expect(page.getByTestId('araldi-pannello')).toBeVisible();

    const boxDebito = page.getByTestId('araldi-box-debito');
    const boxSegreti = page.getByTestId('araldi-box-segreti');
    const soglie = page.getByTestId('araldi-soglie');
    await expect(boxDebito).toBeVisible();
    await expect(boxSegreti).toBeVisible();
    await expect(soglie).toBeVisible();
    // Stessa riga Panoramica/Debito: le loro y si sovrappongono.
    const bb = async (loc) => (await loc.boundingBox());
    const cardClasse = page.locator('.cella-classe');
    const bCard = await bb(cardClasse);
    const bDeb = await bb(boxDebito);
    expect(Math.abs(bCard.y - bDeb.y)).toBeLessThan(40);
    // Sotto: Segreti a sinistra, Soglie a destra, stessa riga.
    const bSeg = await bb(boxSegreti);
    const bSog = await bb(soglie);
    expect(bSeg.x).toBeLessThan(bSog.x);
    expect(Math.abs(bSeg.y - bSog.y)).toBeLessThan(40);
    expect(bSeg.y).toBeGreaterThan(bDeb.y);
    // In Poteri: niente contatori né Soglie; resta il duo.
    const pannello = page.getByTestId('araldi-pannello');
    await expect(pannello.getByTestId('soglia-15')).toHaveCount(0);
    await expect(pannello.getByRole('button', { name: 'Debito +1' })).toHaveCount(0);
    await expect(pannello.getByTestId('araldi-come-cresce')).toBeVisible();
    // Titolo POTERI senza la dicitura homebrew.
    const sezPoteri = page.locator('section, details').filter({ has: page.getByRole('button', { name: 'Da modello' }) });
    await expect(page.getByText('(regole homebrew)')).toHaveCount(0);
    await expect(sezPoteri.first()).toBeVisible();
    // Il box Debito in Privilegi aggiorna lo stesso contatore condiviso.
    const d0 = await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      return pg.risorse.find((x) => x.nome === 'Debito')?.attuali;
    });
    await boxDebito.getByRole('button', { name: 'Debito +1' }).click();
    await expect.poll(() => page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      return r.personaggi[r.attivo].risorse.find((x) => x.nome === 'Debito')?.attuali;
    })).toBe(d0 + 1);
    await boxDebito.scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14114-privilegi.png' });
    await pannello.scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14114-poteri.png' });
  });

  test('Blocco info: etichetta sopra e valore sotto in tutti gli 8 campi, colori per ruolo invariati', async ({ page }) => {
    await apriScheda(page);
    const pannello = page.locator('.pm-anagrafica-pannello');
    await expect(pannello).toBeVisible();
    const campi = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.campi-anagrafica').forEach((row) => {
        row.querySelectorAll(':scope > div').forEach((col) => {
          const label = col.querySelector('.campo-modulo-label');
          const box = col.querySelector('.campo-modulo-box');
          if (!label || !box) return;
          const lr = label.getBoundingClientRect();
          const br = box.getBoundingClientRect();
          out.push({
            etichetta: (label.textContent || '').trim().toLowerCase(),
            labelSopra: lr.bottom <= br.top + 1,
            coloreEtichetta: getComputedStyle(label).color,
            coloreValore: getComputedStyle(box).color,
          });
        });
      });
      return out;
    });
    const attese = ['sesso', 'razza', 'taglia', 'allineamento', 'background', 'classe', 'sottoclasse', 'pe'];
    for (const nome of attese) {
      const campo = campi.find((c) => c.etichetta === nome || (nome === 'pe' && c.etichetta.startsWith('p')));
      expect(campo, `campo ${nome}`).toBeTruthy();
      expect(campo.labelSopra).toBe(true);
    }
    // Colori attaccati al ruolo: etichette chiare (--c-ink), valori tenui (--c-ink-dim), diversi tra loro.
    const primo = campi[0];
    expect(primo.coloreEtichetta).not.toBe(primo.coloreValore);
    await pannello.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await pannello.screenshot({ path: 'test-results/giro-14114-blocco-info.png' });
  });

  test('Banner tiro: si minimizza da solo dopo il ritardo, hover lo sospende, bordo da sezione', async ({ page }) => {
    await page.addInitScript(() => { window.__TAVOLO_AUTOCHIUSURA_TIRO_MS = 2500; });
    await apriScheda(page);
    const nome = page.locator('.skill-nome', { hasText: 'Percezione' }).first();
    await nome.scrollIntoViewIfNeeded();
    const banner = page.locator('.barra-tiro');
    await expect(async () => {
      await nome.click();
      await expect(banner).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 20000 });
    // Mouse sopra subito: il timer si sospende finché dura l'interazione.
    await banner.hover({ force: true });
    // Bordo standard delle sezioni sulla barra in stato tiro: stessa
    // animazione del bordo (aura), stesso raggio e spessore di una sezione.
    const bordo = await page.evaluate(() => {
      const barra = document.querySelector('.barra-superiore-fissa');
      const sez = document.querySelector('details.sezione');
      const sb = getComputedStyle(barra);
      const ss = getComputedStyle(sez);
      return {
        animBarra: sb.animationName, animSez: ss.animationName,
        wBarra: sb.borderTopWidth, wSez: ss.borderTopWidth,
        rBarra: sb.borderTopLeftRadius, rSez: ss.borderTopLeftRadius,
      };
    });
    expect(bordo.animBarra).toBe(bordo.animSez);
    expect(bordo.animBarra).toContain('aura-');
    expect(bordo.wBarra).toBe(bordo.wSez);
    expect(bordo.rBarra).toBe('14px');
    expect(bordo.rBarra).toBe(bordo.rSez);
    await page.screenshot({ path: 'test-results/giro-14114-banner.png' });
    // Oltre il ritardo, col mouse sopra il banner resta aperto.
    await page.waitForTimeout(3200);
    await expect(banner).toBeVisible();
    // Mouse via: il conto riparte e il banner si chiude da solo.
    await page.mouse.move(700, 500);
    await expect(banner).toHaveCount(0, { timeout: 5000 });
    // Un nuovo tiro lo riapre e si richiude da solo.
    await expect(async () => {
      await nome.click();
      await expect(banner).toBeVisible({ timeout: 3000 });
    }).toPass({ timeout: 20000 });
    await expect(banner).toHaveCount(0, { timeout: 6000 });
  });
});
