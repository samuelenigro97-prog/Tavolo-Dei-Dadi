import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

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

const leggiContatore = (page, nome) => page.evaluate((n) => {
  const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
  const pg = r.personaggi[r.attivo];
  for (const p of pg.poteri || []) {
    for (const c of p.contatori || []) if (c.nome === n) return c.attuali;
  }
  const ris = (pg.risorse || []).find((x) => x.nome === n);
  return ris ? ris.attuali : null;
}, nome);

async function preparaPoteri(page) {
  await attivaManualeAraldi(page);
  await apriScheda(page);
  await aggiungiModelloAraldi(page);
  // Un potere personalizzato, così l'Elenco Poteri (sesto blocco) è presente.
  await page.getByRole('button', { name: 'Aggiungi potere' }).click();
  await page.locator('button[title="Chiudi"]').click();
  await expect(page.getByTestId('poteri-elenco')).toBeVisible();
}

test.describe('Giro v4.141.15 — rientro Araldi in Poteri', () => {
  test('Poteri: sei blocchi in due colonne simmetriche (sinistra Segreti/Debito/Soglie, destra Come cresce/Spendere/Elenco)', async ({ page }) => {
    await preparaPoteri(page);
    const pannello = page.getByTestId('araldi-pannello');
    const seg = page.getByTestId('araldi-box-segreti');
    const deb = page.getByTestId('araldi-box-debito');
    const sog = page.getByTestId('araldi-soglie');
    const cre = page.getByTestId('araldi-come-cresce');
    const spe = page.getByTestId('araldi-anteprima-incanto'); // dentro il box Spendere
    const ele = page.getByTestId('poteri-elenco');
    for (const loc of [seg, deb, sog, cre, ele]) await expect(loc).toBeVisible();
    // I tre box stanno DENTRO la sezione Poteri (nel pannello), non in Privilegi.
    await expect(pannello.getByTestId('araldi-box-debito')).toBeVisible();
    await expect(page.getByTestId('araldi-vista-privilegi')).toHaveCount(0);

    const bb = async (loc) => loc.boundingBox();
    const [bSeg, bDeb, bSog, bCre, bSpe, bEle] = await Promise.all([bb(seg), bb(deb), bb(sog), bb(cre), bb(spe), bb(ele)]);
    // Colonna sinistra: stessa x, stessa larghezza, ordine Segreti < Debito < Soglie.
    expect(Math.abs(bSeg.x - bDeb.x)).toBeLessThan(5);
    expect(Math.abs(bSeg.x - bSog.x)).toBeLessThan(5);
    expect(Math.abs(bSeg.width - bSog.width)).toBeLessThan(6);
    expect(bSeg.y).toBeLessThan(bDeb.y);
    expect(bDeb.y).toBeLessThan(bSog.y);
    // Colonna destra: Come cresce, Spendere, Elenco allineati e sotto in ordine.
    expect(bCre.x).toBeGreaterThan(bSeg.x + 100);
    expect(Math.abs(bCre.x - bEle.x)).toBeLessThan(30);
    expect(bCre.y).toBeLessThan(bSpe.y);
    expect(bSpe.y).toBeLessThan(bEle.y);
    // Simmetria: colonne a pari larghezza (50/50) e allineate in alto.
    expect(Math.abs(bSeg.width - bCre.width)).toBeLessThan(8);
    expect(Math.abs(bSeg.y - bCre.y)).toBeLessThan(40);

    // Contatori condivisi: +1 Segreti dal box in Poteri; Affabilità alza il Debito nel box.
    const s0 = await leggiContatore(page, 'Segreti');
    await seg.getByRole('button', { name: 'Segreti +1' }).click();
    await expect.poll(() => leggiContatore(page, 'Segreti')).toBe(s0 + 1);
    const d0 = await leggiContatore(page, 'Debito');
    await page.getByTestId('araldi-debito-Affabilità').click();
    await expect.poll(() => leggiContatore(page, 'Debito')).toBe(d0 + 1);
    await expect(deb).toContainText(String(d0 + 1));

    await pannello.scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14115-poteri.png' });
  });

  test('Privilegi: nessun riquadro Araldi; ordine Classe, Sottoclasse, Tratti della Specie, Talenti; Panoramica prima voce', async ({ page }) => {
    await preparaPoteri(page);
    await expect(page.getByTestId('araldi-vista-privilegi')).toHaveCount(0);
    const riga1 = page.locator('.riga-privilegi-1');
    await expect(riga1.locator(':scope > div')).toHaveCount(2);
    await expect(riga1.getByTestId('araldi-box-debito')).toHaveCount(0);

    const rett = await page.evaluate(() => {
      const trova = (titolo) => {
        const el = [...document.querySelectorAll('div')].find((d) => (d.textContent || '').trim().toUpperCase().startsWith(titolo) && d.children.length === 0);
        const card = el ? el.parentElement : null;
        if (!card) return null;
        const r = card.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width };
      };
      return {
        classe: trova('PRIVILEGI DI CLASSE'),
        sotto: trova('PRIVILEGI DI SOTTOCLASSE'),
        tratti: trova('TRATTI DELLA SPECIE'),
        talenti: trova('TALENTI'),
      };
    });
    expect(rett.classe).not.toBeNull();
    expect(rett.sotto).not.toBeNull();
    expect(rett.tratti).not.toBeNull();
    expect(rett.talenti).not.toBeNull();
    // Riga 1: Classe a sinistra, Sottoclasse a destra, stessa riga.
    expect(rett.classe.x).toBeLessThan(rett.sotto.x);
    expect(Math.abs(rett.classe.y - rett.sotto.y)).toBeLessThan(40);
    // Riga 2 sotto: Tratti a sinistra, Talenti a destra.
    expect(rett.tratti.y).toBeGreaterThan(rett.classe.y + 40);
    expect(rett.talenti.x).toBeGreaterThan(rett.tratti.x);
    expect(Math.abs(rett.tratti.y - rett.talenti.y)).toBeLessThan(40);
    // Panoramica = prima voce della card Privilegi di Classe.
    const primoBottone = page.locator('.cella-classe').getByRole('button').first();
    await expect(primoBottone).toContainText('Panoramica dei privilegi');

    await page.locator('.cella-classe').scrollIntoViewIfNeeded();
    await page.screenshot({ path: 'test-results/giro-14115-privilegi.png' });
  });

  test('Mobile: i sei blocchi si impilano in ordine di lettura', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await preparaPoteri(page);
    const bb = async (loc) => loc.boundingBox();
    const bSeg = await bb(page.getByTestId('araldi-box-segreti'));
    const bDeb = await bb(page.getByTestId('araldi-box-debito'));
    const bSog = await bb(page.getByTestId('araldi-soglie'));
    const bCre = await bb(page.getByTestId('araldi-come-cresce'));
    const bSpe = await bb(page.getByTestId('araldi-anteprima-incanto'));
    const bEle = await bb(page.getByTestId('poteri-elenco'));
    expect(bSeg.y).toBeLessThan(bDeb.y);
    expect(bDeb.y).toBeLessThan(bSog.y);
    expect(bSog.y).toBeLessThan(bCre.y);
    expect(bCre.y).toBeLessThan(bSpe.y);
    expect(bSpe.y).toBeLessThan(bEle.y);
  });
});
