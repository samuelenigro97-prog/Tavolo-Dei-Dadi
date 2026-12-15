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

  test('druido livello 10: nei gruppi per livello solo gli incantesimi del PG (A-Z); i candidati nel blocco «Da preparare» raggruppati per livello, A-Z per livello', async ({ page }) => {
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
    await expect(page.getByText(/^1° livello$/i).last()).toBeVisible();

    // Nel gruppo di 1° livello non ci sono più righe di catalogo: solo gli
    // incantesimi del PG, in ordine alfabetico (il nome sta nel bottone con
    // la sottolineatura puntinata: il primo bottone della riga è l'icona
    // di preparazione, senza testo).
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(blocco1.getByText('Catalogo', { exact: true })).toHaveCount(0);
    const nomiPg = await blocco1.locator('.spell-row').evaluateAll((rows) =>
      rows.map((r) => [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || '')
    );
    const nomiPgOrdinati = [...nomiPg].sort((a, b) => a.localeCompare(b, 'it'));
    expect(nomiPg).toEqual(nomiPgOrdinati);

    // I candidati stanno nel blocco «Da preparare» sotto i livelli, con la
    // sua intestazione: tutti di catalogo, raggruppati per livello (gruppi
    // in ordine crescente) e in ordine alfabetico A-Z dentro ciascun
    // livello — mai un'unica lista con i livelli mischiati. Ogni riga ha
    // l'etichetta del suo livello ("N° liv.").
    const bloccoCandidati = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Da preparare' }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(bloccoCandidati).toBeVisible();
    const righe = await bloccoCandidati.locator('.spell-row').evaluateAll((rows) => rows.map((r) => ({
      nome: [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || '',
      testo: r.textContent || '',
      livello: Number((r.textContent || '').match(/(\d+)° liv\./)?.[1] || 0),
    })));
    expect(righe.length).toBeGreaterThan(18); // più dei soli candidati di 1° livello (18)
    expect(righe.every((x) => x.testo.includes('Catalogo'))).toBe(true);
    expect(righe.every((x) => /° liv\./.test(x.testo))).toBe(true);
    // I livelli non diminuiscono mai lungo il blocco (gruppi in ordine crescente)…
    const livelli = righe.map((x) => x.livello);
    expect(livelli).toEqual([...livelli].sort((a, b) => a - b));
    // …e dentro ogni livello i nomi sono in ordine alfabetico.
    for (const liv of [...new Set(livelli)]) {
      const nomiLiv = righe.filter((x) => x.livello === liv).map((x) => x.nome);
      expect(nomiLiv).toEqual([...nomiLiv].sort((a, b) => a.localeCompare(b, 'it')));
    }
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

    // Nel gruppo il disattivo sta sotto tutti i preparati del PG.
    const stato = await blocco1.locator('.spell-row').evaluateAll((rows) => rows.map((r) => ({
      nome: [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || '',
      pressed: r.querySelector('button.icona-prepara')?.getAttribute('aria-pressed') ?? null,
    })));
    const idxDisattivo = stato.findIndex((x) => x.nome === 'Parola di Guarigione');
    expect(idxDisattivo).toBeGreaterThanOrEqual(0);
    expect(stato.slice(0, idxDisattivo).every((x) => x.pressed !== 'false')).toBe(true);

    // I candidati NON stanno più nel gruppo: sotto il cap compaiono nel
    // blocco «Da preparare» sotto i livelli.
    await expect(blocco1.getByText('Catalogo', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toBeVisible();

    // Dalla stessa icona si riprepara: tornati al cap (15/15) il blocco dei
    // candidati si nasconde di nuovo da solo.
    await icona.click();
    await expect(icona).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toHaveCount(0);
  });

  test('a cap pieno i candidati del catalogo sono nascosti; dispreparando un incantesimo compaiono tutti insieme nel blocco «Da preparare», in grigio', async ({ page }) => {
    // PG di esempio: druido liv. 10 al cap di preparazione (15/15).
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    // Le righe di catalogo si contano DENTRO il blocco dei candidati: nel
    // gruppo dei Trucchetti restano sempre le voci di catalogo di livello 0
    // (non sono candidati da preparare e non seguono il cap).
    const bloccoCandidati = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Da preparare' }) }).filter({ has: page.locator('.spell-row') }).last();
    const righeCatalogo = bloccoCandidati.locator('.spell-row');
    await expect(righeCatalogo).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toHaveCount(0);

    // Disprepara Parola di Guarigione dall'icona: il conteggio scende sotto il cap.
    const riga = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Parola di Guarigione', exact: true }) });
    await riga.locator('button.icona-prepara').click();
    await expect(riga.locator('button.icona-prepara')).toHaveAttribute('aria-pressed', 'false');

    // I candidati compaiono tutti insieme nel blocco «Da preparare» sotto i livelli:
    // sono più dei soli 18 di 1° livello (la lista del druido di 1° livello
    // ha 22 incantesimi, 4 già del PG), perché ora coprono tutti i livelli,
    // e sono attenuati in grigio come le altre righe non attive.
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toBeVisible();
    await expect(righeCatalogo.first()).toBeVisible();
    expect(await righeCatalogo.count()).toBeGreaterThan(18);
    const stile = await righeCatalogo.first().evaluate((r) => {
      const cs = getComputedStyle(r.parentElement);
      return { opacity: cs.opacity, filter: cs.filter };
    });
    expect(stile.opacity).toBe('0.58');
    expect(stile.filter).toContain('grayscale');

    // Preparando un candidato con il suo pulsante "Aggiungi" si torna al
    // cap (15/15): il blocco dei candidati si nasconde di nuovo da solo,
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
    const rigaPreparata = stili.find((x) => !x.catalogo);
    // Le righe di catalogo ora stanno nel blocco dei candidati.
    const bloccoCandidati = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Da preparare' }) }).filter({ has: page.locator('.spell-row') }).last();
    const stiliCat = await bloccoCandidati.locator('.spell-row').evaluateAll((rows) => rows.map((r) => {
      const cs = getComputedStyle(r.parentElement);
      return { opacity: cs.opacity, filter: cs.filter };
    }));
    const rigaCatalogo = stiliCat[0];
    expect(rigaCatalogo).toBeTruthy();
    expect(rigaCatalogo.opacity).toBe('0.58');
    expect(rigaCatalogo.filter).toContain('grayscale');
    expect(rigaPreparata.opacity).toBe('1');
    expect(rigaPreparata.filter).toBe('none');
  });

  test('niente menu a tendina né banner verde: le scelte stanno nella lista «Da preparare» per tutti i livelli; contatore Preparati rosso pulsante', async ({ page }) => {
    // Sotto il cap (massimo altissimo: restano incantesimi da scegliere).
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      pg.maxIncantesimi = 99;
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await page.reload();
    await chiudiMenuIniziale(page);
    // Nessun menu a tendina di aggiunta sotto i livelli, nessun banner di
    // verifica, nessuna pill «Scelte disponibili», nessun testo «suggeriti».
    await expect(page.locator('select.add-spell')).toHaveCount(0);
    await expect(page.getByText('Verifica di incantesimi e trucchetti')).toHaveCount(0);
    await expect(page.getByText('Scelte disponibili')).toHaveCount(0);
    await expect(page.getByText(/suggeriti qui sotto/)).toHaveCount(0);

    // La lista di scelta è il blocco «Da preparare»: righe ricche con
    // pulsante «Aggiungi», raggruppate per livello crescente. Il totale da
    // scegliere è globale (regola del druido): nella stessa lista ci sono
    // candidati di più livelli, non solo di quello da cui si è tolto un
    // incantesimo — un 1° livello (Fuoco Fatato) viene prima di un 2°
    // (Raggio di Luna) perché i gruppi sono in ordine di livello.
    const bloccoCandidati = page.locator('div').filter({ has: page.getByRole('heading', { name: 'Da preparare' }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(bloccoCandidati).toBeVisible();
    const testoCandidati = await bloccoCandidati.textContent();
    expect(testoCandidati).toContain('Fuoco Fatato');
    expect(testoCandidati).toContain('Raggio di Luna');
    expect(testoCandidati.indexOf('Fuoco Fatato')).toBeLessThan(testoCandidati.indexOf('Raggio di Luna'));
    await expect(bloccoCandidati.getByRole('button', { name: 'Aggiungi', exact: true }).first()).toBeVisible();

    // Nessun verde sulle righe dei candidati: niente classe «mancante»,
    // bordo non verde, nessuna ombra verde.
    const stileRiga = await bloccoCandidati.locator('.spell-row').first().evaluate((r) => {
      const el = r.parentElement;
      const cs = getComputedStyle(el);
      return { classe: el.className, borderColor: cs.borderColor, boxShadow: cs.boxShadow };
    });
    expect(stileRiga.classe).not.toContain('incantesimo-mancante-row');
    expect(stileRiga.borderColor).not.toBe('rgb(46, 157, 77)');
    expect(stileRiga.boxShadow).toBe('none');

    // Il contatore Preparati sotto il cap: niente pill (sfondo trasparente,
    // niente ✨), solo il testo rosso con l'animazione pulsante.
    const contatore = page.locator('span.contatore-incantesimi-mancante').filter({ hasText: /Preparati:/ });
    await expect(contatore).toHaveCount(1);
    await expect(contatore).not.toContainText('✨');
    const stile = await contatore.evaluate((el) => {
      const cs = getComputedStyle(el);
      return { color: cs.color, background: cs.backgroundColor, animationName: cs.animationName };
    });
    expect(stile.background).toBe('rgba(0, 0, 0, 0)');
    expect(stile.animationName).toBe('contatore-incantesimi-pulse');
    // Rosso dominante (il tema lo tinge in base alla classe, quindi niente
    // valore esatto): non il verde storico in nessuna sua forma.
    const [r, g, b] = stile.color.match(/\d+/g).map(Number);
    expect(r).toBeGreaterThan(g);
    expect(r).toBeGreaterThan(b);
    expect(stile.color).not.toBe('rgb(46, 157, 77)');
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
