// Sezione Incantesimi: slot leggibili accanto al livello, "Preparati" sceso
// nell'intestazione del 1° Livello, niente più bottone "Scegli in Level Up".
import { test, expect } from '@playwright/test';
import { apriScheda, chiudiMenuIniziale } from './helpers.js';

test.describe('Incantesimi', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
  });

  test('il 1° Livello mostra la frazione degli slot accanto al titolo', async ({ page }) => {
    // Il testo è "1° livello" nel DOM (l'aspetto MAIUSCOLO è solo CSS text-transform).
    // .last() perché locator('div').filter({hasText}) include anche tutti gli antenati
    // (in document order arrivano prima): l'ultimo è il div più specifico, la riga stessa.
    const riga1liv = page.locator('div').filter({ hasText: /1° livello/i }).last();
    await expect(riga1liv).toBeVisible();
    await expect(riga1liv.getByText(/^\d+\/\d+$/)).toBeVisible();
  });

  test('"Preparati" compare nell\'intestazione del 1° Livello, non più in quella di Incantesimi', async ({ page }) => {
    const titoloIncantesimi = page.locator('h3', { hasText: 'Incantesimi' });
    await expect(titoloIncantesimi).toBeVisible();
    await expect(page.getByText(/Preparati:/)).toBeVisible();
    // Il div più specifico che contiene SIA il titolo del livello SIA "Preparati" è
    // la riga di intestazione stessa (il cluster sinistro interno non contiene "Preparati").
    const rigaLivello1 = page.locator('div').filter({ hasText: /1° livello/i }).filter({ hasText: /Preparati/ }).last();
    await expect(rigaLivello1.getByText(/Preparati:/)).toBeVisible();
  });

  test('non esiste più il bottone "Scegli in Level Up" sotto i Trucchetti', async ({ page }) => {
    await expect(page.getByRole('button', { name: /Scegli in Level Up/ })).toHaveCount(0);
  });

  test('cliccando il bottone Metamorfosi sulla riga dell\'incantesimo si apre il catalogo', async ({ page }) => {
    const bottone = page.getByRole('button', { name: /^Metamorfosi: apri il catalogo$/ });
    if (await bottone.count() === 0) test.skip(true, 'Il PG di esempio non ha Metamorfosi in lista');
    await bottone.first().click();
    await expect(page.getByText(/Grado di Sfida Max/)).toBeVisible();
  });

  test('Concentrazione compare una volta sola anche se la nota dice "Conc." (niente chip nota doppio)', async ({ page }) => {
    // Come un incantesimo aggiunto dal catalogo: la nota salvata è "Conc.".
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      const inc = (pg.incantesimiLista || []).find((x) => x.nome === 'Metamorfosi');
      if (inc) inc.note = 'Conc.';
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await page.reload();
    await chiudiMenuIniziale(page);
    const riga = page.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Metamorfosi', exact: true }) });
    if (await riga.count() === 0) test.skip(true, 'Il PG di esempio non ha Metamorfosi in lista');
    // La nota salvata è davvero "Conc." (il ricaricamento non l'ha sovrascritta).
    const notaSalvata = await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      return (r.personaggi[r.attivo].incantesimiLista || []).find((x) => x.nome === 'Metamorfosi')?.note;
    });
    expect(notaSalvata).toBe('Conc.');
    // Concentrazione compare una sola volta (chip dedicato) e la nota "Conc." non diventa un secondo chip.
    await expect(riga.locator('.chip-concentrazione')).toHaveCount(1);
    await expect(riga.locator('.chip-nota')).toHaveCount(0);
    await expect(riga.getByText('Conc.', { exact: true })).toHaveCount(0);
    await riga.getByRole('button', { name: 'Metamorfosi', exact: true }).click();
    const nuvola = page.getByText(/Tempo di lancio:/).last();
    await expect(nuvola).toBeVisible();
    const testo = await nuvola.innerText();
    expect(testo.split('\n').filter((r) => r.trim() === 'Concentrazione')).toHaveLength(1);
    expect(testo).not.toMatch(/Note: Conc\./);
  });

  test('il cestino della riga chiede conferma prima di eliminare l\'incantesimo', async ({ page }) => {
    const riga = page.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Metamorfosi', exact: true }) });
    if (await riga.count() === 0) test.skip(true, 'Il PG di esempio non ha Metamorfosi in lista');
    await riga.getByRole('button', { name: /Elimina incantesimo: Metamorfosi/ }).click();
    await expect(page.getByText('Vuoi eliminare "Metamorfosi" dalla lista incantesimi?')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Metamorfosi', exact: true }) })).toHaveCount(1);
  });

  test('druido livello 10: ogni livello (Trucchetti e 1°-9°) fonde incantesimi del PG in alto (A-Z) e catalogo sotto (A-Z)', async ({ page }) => {
    // Il PG di esempio è al cap di preparazione (15/15) e i candidati del
    // catalogo compaiono solo sotto il cap: alzo il massimo salvato per
    // portare il PG sotto il cap, come nel test del grigio qui sotto.
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      pg.maxIncantesimi = 99;
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await page.reload();
    await chiudiMenuIniziale(page);
    for (let liv = 1; liv <= 9; liv += 1) {
      await expect(page.getByText(new RegExp(`^${liv}° livello$`, 'i')).last()).toBeVisible();
    }
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(blocco1.getByText('Catalogo', { exact: true }).first()).toBeVisible();
    const blocco9 = page.locator('div').filter({ has: page.locator('span', { hasText: /^9° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(blocco9.getByText('Catalogo', { exact: true }).first()).toBeVisible();

    const primoCatalogoIdx = await blocco1.locator('.spell-row').evaluateAll((rows) =>
      rows.findIndex((r) => r.textContent?.includes('Catalogo'))
    );
    expect(primoCatalogoIdx).toBeGreaterThan(0);

    // Il nome sta nel bottone con la sottolineatura puntinata (il primo bottone
    // della riga ora è l'icona-interruttore di preparazione, senza testo).
    const nomiPg = await blocco1.locator('.spell-row').evaluateAll(
      (rows, idx) => rows.slice(0, idx).map((r) => [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || ''),
      primoCatalogoIdx
    );
    const nomiPgOrdinati = [...nomiPg].sort((a, b) => a.localeCompare(b, 'it'));
    expect(nomiPg).toEqual(nomiPgOrdinati);

    const nomiCat = await blocco1.locator('.spell-row').evaluateAll(
      (rows, idx) => rows.slice(idx).map((r) => [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || ''),
      primoCatalogoIdx
    );
    const nomiCatOrdinati = [...nomiCat].sort((a, b) => a.localeCompare(b, 'it'));
    expect(nomiCat).toEqual(nomiCatOrdinati);
  });

  test('icona a sinistra prepara/disprepara e il disattivo resta nel gruppo sotto i preparati', async ({ page }) => {
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const riga = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Parola di Guarigione', exact: true }) });
    await expect(riga).toHaveCount(1);
    const icona = riga.locator('button.icona-prepara');
    await expect(icona).toHaveAttribute('aria-pressed', 'true');

    await icona.click();
    // La riga NON sparisce: resta nel gruppo, ora "disattiva" (aria-pressed=false).
    await expect(riga).toHaveCount(1);
    await expect(icona).toHaveAttribute('aria-pressed', 'false');

    // Nel gruppo il disattivo sta sotto tutti i preparati del PG e sopra il catalogo.
    const stato = await blocco1.locator('.spell-row').evaluateAll((rows) => rows.map((r) => ({
      nome: [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || '',
      catalogo: (r.textContent || '').includes('Catalogo'),
      pressed: r.querySelector('button.icona-prepara')?.getAttribute('aria-pressed') ?? null,
    })));
    const idxDisattivo = stato.findIndex((x) => x.nome === 'Parola di Guarigione');
    const idxCatalogo = stato.findIndex((x) => x.catalogo);
    expect(idxDisattivo).toBeGreaterThanOrEqual(0);
    expect(idxCatalogo).toBeGreaterThan(idxDisattivo);
    expect(stato.slice(0, idxDisattivo).every((x) => x.catalogo || x.pressed !== 'false')).toBe(true);

    // Dalla stessa icona si riprepara.
    await icona.click();
    await expect(icona).toHaveAttribute('aria-pressed', 'true');
  });

  test('a cap pieno i candidati del catalogo sono nascosti; dispreparando un incantesimo compaiono tutti, in grigio', async ({ page }) => {
    // PG di esempio: druido liv. 10 al cap di preparazione (15/15).
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const righeCatalogo = blocco1.locator('.spell-row').filter({ has: page.getByText('Catalogo', { exact: true }) });
    await expect(righeCatalogo).toHaveCount(0);

    // Disprepara Parola di Guarigione dall'icona: il conteggio scende sotto il cap.
    const riga = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Parola di Guarigione', exact: true }) });
    await riga.locator('button.icona-prepara').click();
    await expect(riga.locator('button.icona-prepara')).toHaveAttribute('aria-pressed', 'false');

    // I candidati di 1° livello ci sono tutti: la lista del druido di 1°
    // livello ha 22 incantesimi, 4 sono già del PG -> 18 righe di catalogo,
    // attenuate in grigio come le altre righe non attive.
    await expect(righeCatalogo).toHaveCount(18);
    const stile = await righeCatalogo.first().evaluate((r) => {
      const cs = getComputedStyle(r.parentElement);
      return { opacity: cs.opacity, filter: cs.filter };
    });
    expect(stile.opacity).toBe('0.58');
    expect(stile.filter).toContain('grayscale');

    // Preparando un candidato con il suo pulsante "Aggiungi" si torna al
    // cap (15/15): la lista dei candidati si nasconde di nuovo da sola,
    // senza interruttori manuali.
    await righeCatalogo.first().getByRole('button', { name: 'Aggiungi', exact: true }).click();
    await expect(righeCatalogo).toHaveCount(0);
  });

  test('tutte le righe non attive sono in grigio, catalogo incluso, anche con incantesimi ancora da scegliere', async ({ page }) => {
    // Forza lo stato "mancante" (massimo altissimo: restano incantesimi da
    // scegliere). In quello stato le righe di catalogo prima NON erano
    // attenuate: ora devono essere in grigio come tutte le altre non attive,
    // mentre le preparate restano a colori pieni.
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      pg.maxIncantesimi = 99;
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await page.reload();
    await chiudiMenuIniziale(page);
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const stili = await blocco1.locator('.spell-row').evaluateAll((rows) => rows.map((r) => {
      const cs = getComputedStyle(r.parentElement);
      return { catalogo: (r.textContent || '').includes('Catalogo'), opacity: cs.opacity, filter: cs.filter };
    }));
    const rigaCatalogo = stili.find((x) => x.catalogo);
    const rigaPreparata = stili.find((x) => !x.catalogo);
    expect(rigaCatalogo).toBeTruthy();
    expect(rigaCatalogo.opacity).toBe('0.58');
    expect(rigaCatalogo.filter).toContain('grayscale');
    expect(rigaPreparata.opacity).toBe('1');
    expect(rigaPreparata.filter).toBe('none');
  });
});

test('incantesimi con id numerico (schede vecchie) non mandano in errore la scheda (v4.95.4)', async ({ page }) => {
  const errori = [];
  page.on('pageerror', (e) => errori.push(e.message));
  await apriScheda(page);
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.incantesimiLista = (pg.incantesimiLista || []).map((s, i) => ({ ...s, id: 1000 + i }));
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
  await expect(page.getByText('Errore di Visualizzazione Scheda')).toHaveCount(0);
  await expect(page.locator('.spell-row').first()).toBeVisible();
  expect(errori.filter((m) => /startsWith/.test(m))).toEqual([]);
});
