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
    // Dalla v4.140.5 tornano i chip colorati della riga (com'erano prima
    // della v4.138.0): «Concentrazione» compare una sola volta, nel chip
    // dedicato, e la nota Conc. viene separata e assorbita dal chip.
    await expect(riga.locator('.chip-concentrazione')).toHaveCount(1);
    await expect(riga.locator('.chip-nota')).toHaveCount(0);
    const chips = await riga.locator('.spell-chips').innerText();
    expect((chips.match(/Concentrazione/g) || []).length).toBe(1);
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

  test('druido livello 10: niente blocco «Da preparare»; i non attivi di catalogo stanno nel gruppo del loro livello, dopo quelli del PG, A-Z per blocco', async ({ page }) => {
    // Il PG di esempio è al cap di preparazione (15/15): alzo il massimo
    // salvato per portarlo sotto il cap, come nel test del grigio qui sotto.
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      pg.maxIncantesimi = 99;
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await page.reload();
    await chiudiMenuIniziale(page);
    await expect(page.getByText(/^1° livello$/i).last()).toBeVisible();

    // Nessuna sezione separata dei candidati, da nessuna parte.
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toHaveCount(0);

    // Nel gruppo di 1° livello: prima gli incantesimi del PG (preparati,
    // A-Z), poi i non attivi di catalogo di quel livello (A-Z), ognuno con
    // la sua etichetta "Catalogo" e SENZA l'etichetta di livello "N° liv."
    // (quella esisteva solo nel vecchio blocco separato). Il nome sta nel
    // bottone con la sottolineatura puntinata.
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const righe = await blocco1.locator('.spell-row').evaluateAll((rows) => rows.map((r) => ({
      nome: [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || '',
      catalogo: (r.textContent || '').includes('Catalogo'),
      preparato: r.querySelector('button.icona-prepara')?.getAttribute('aria-pressed') === 'true',
      testo: r.textContent || '',
    })));
    expect(righe.length).toBeGreaterThan(18); // 4 del PG (preparati e noti non preparati) + 18 di catalogo di 1° livello
    expect(righe.some((x) => x.catalogo)).toBe(true);
    expect(righe.every((x) => !/° liv\./.test(x.testo))).toBe(true);
    // Tutti gli incantesimi del PG stanno prima di tutti quelli di catalogo…
    const idxCatalogo = righe.findIndex((x) => x.catalogo);
    expect(righe.slice(0, idxCatalogo).every((x) => !x.catalogo)).toBe(true);
    expect(righe.slice(idxCatalogo).every((x) => x.catalogo)).toBe(true);
    // …e dentro ciascun blocco i nomi sono in ordine alfabetico A-Z.
    // Gli incantesimi del PG stanno in due sottogruppi: prima i preparati
    // (A-Z), poi i suoi noti non preparati (A-Z) — con il preset base
    // «Sempre pronti» (v4.139.0) Vaelion ha anche noti non preparati.
    const righePg = righe.filter((x) => !x.catalogo);
    const nomiPrep = righePg.filter((x) => x.preparato).map((x) => x.nome);
    const nomiNonPrep = righePg.filter((x) => !x.preparato).map((x) => x.nome);
    expect(nomiPrep).toEqual([...nomiPrep].sort((a, b) => a.localeCompare(b, 'it')));
    expect(nomiNonPrep).toEqual([...nomiNonPrep].sort((a, b) => a.localeCompare(b, 'it')));
    const ultimoPrep = righePg.map((x) => x.preparato).lastIndexOf(true);
    const primoNonPrep = righePg.findIndex((x) => !x.preparato);
    expect(primoNonPrep === -1 || ultimoPrep < primoNonPrep).toBe(true);
    const nomiCat = righe.filter((x) => x.catalogo).map((x) => x.nome);
    expect(nomiCat).toEqual([...nomiCat].sort((a, b) => a.localeCompare(b, 'it')));

    // Anche il 2° livello ha i suoi non attivi nel suo gruppo (Raggio di
    // Luna è un candidato di 2° livello, non sta nel gruppo di 1°).
    const blocco2 = page.locator('div').filter({ has: page.locator('span', { hasText: /^2° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(blocco2.getByRole('button', { name: 'Bagliore Lunare', exact: true })).toHaveCount(1);
    await expect(blocco1.getByRole('button', { name: 'Bagliore Lunare', exact: true })).toHaveCount(0);
  });

  test('icona a sinistra prepara/disprepara e il disattivo resta nel gruppo sotto i preparati', async ({ page }) => {
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const riga = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Parola Guaritrice', exact: true }) });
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
      catalogo: (r.textContent || '').includes('Catalogo'),
      pressed: r.querySelector('button.icona-prepara')?.getAttribute('aria-pressed') ?? null,
    })));
    // Solo le righe del PG: prima tutti i preparati, poi i non preparati
    // (Parola Guaritrice appena disattivata sta tra questi ultimi).
    const righePg = stato.filter((x) => !x.catalogo);
    const idxDisattivo = righePg.findIndex((x) => x.nome === 'Parola Guaritrice');
    expect(idxDisattivo).toBeGreaterThanOrEqual(0);
    expect(righePg[idxDisattivo].pressed).toBe('false');
    const ultimoPreparato = righePg.map((x) => x.pressed).lastIndexOf('true');
    const primoNonPreparato = righePg.findIndex((x) => x.pressed === 'false');
    expect(primoNonPreparato === -1 || ultimoPreparato < primoNonPreparato).toBe(true);

    // I candidati stanno nel gruppo stesso, sotto i non preparati del PG:
    // niente blocco separato «Da preparare», né qui né altrove nella pagina.
    expect(await blocco1.getByText('Catalogo', { exact: true }).count()).toBeGreaterThan(0);
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toHaveCount(0);

    // Dalla stessa icona si riprepara: tornati al cap (15/15) le righe di
    // catalogo restano nel gruppo, ma le loro icone si disabilitano (il
    // click non preparerebbe comunque nulla).
    await icona.click();
    await expect(icona).toHaveAttribute('aria-pressed', 'true');
    const primaCatalogo = blocco1.locator('.spell-row').filter({ hasText: 'Catalogo' }).first();
    await expect(primaCatalogo.locator('button.icona-prepara')).toBeDisabled();
  });

  test('a cap pieno i non attivi di catalogo restano nel gruppo ma con icona disabilitata; sotto il cap il click sul logo prepara', async ({ page }) => {
    // PG di esempio: druido liv. 10 al cap di preparazione (15/15).
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const righeCatalogo = blocco1.locator('.spell-row').filter({ hasText: 'Catalogo' });
    // Nessun blocco separato: i candidati di 1° livello (22 in lista, 4 già
    // del PG → 18) stanno nel gruppo del loro livello anche al cap, in
    // grigio come tutte le righe non attive, ma la loro icona di
    // preparazione è disabilitata: al cap il click non prepara.
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toHaveCount(0);
    expect(await righeCatalogo.count()).toBeGreaterThanOrEqual(18);
    await expect(righeCatalogo.first().locator('button.icona-prepara')).toBeDisabled();
    const stile = await righeCatalogo.first().evaluate((r) => {
      const cs = getComputedStyle(r.parentElement);
      return { opacity: cs.opacity, filter: cs.filter, borderStyle: cs.borderTopStyle };
    });
    expect(stile.opacity).toBe('1');
    expect(stile.filter).toContain('grayscale');
    expect(stile.borderStyle).toBe('dashed');

    // Disprepara Parola Guaritrice dall'icona: il conteggio scende sotto
    // il cap e le icone dei non attivi tornano attive.
    const riga = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Parola Guaritrice', exact: true }) });
    await riga.locator('button.icona-prepara').click();
    await expect(riga.locator('button.icona-prepara')).toHaveAttribute('aria-pressed', 'false');
    await expect(righeCatalogo.first().locator('button.icona-prepara')).toBeEnabled();

    // Click sul LOGO del primo non attivo di catalogo: si prepara, la riga
    // diventa una del PG (niente più etichetta "Catalogo", icona attiva) e
    // il conteggio torna al cap: le icone degli altri non attivi si
    // disabilitano di nuovo.
    const nomeCandidato = await righeCatalogo.first().evaluate((r) =>
      [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || ''
    );
    expect(nomeCandidato).toBeTruthy();
    await righeCatalogo.first().locator('button.icona-prepara').click();
    const rigaPreparata = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: nomeCandidato, exact: true }) });
    await expect(rigaPreparata).toHaveCount(1);
    await expect(rigaPreparata.getByText('Catalogo', { exact: true })).toHaveCount(0);
    await expect(rigaPreparata.locator('button.icona-prepara')).toHaveAttribute('aria-pressed', 'true');
    await expect(righeCatalogo.first().locator('button.icona-prepara')).toBeDisabled();
  });

  test('passando il mouse sul nome compare l\'anteprima con l\'effetto completo; spostando il mouse sparisce', async ({ page }) => {
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const nome = blocco1.getByRole('button', { name: 'Parola Guaritrice', exact: true });
    await nome.hover();
    const anteprima = page.locator('.anteprima-incantesimo');
    await expect(anteprima).toBeVisible();
    await expect(anteprima).toContainText('Parola Guaritrice');
    // Effetto COMPLETO, non il riassunto: anche la coda della descrizione
    // integrale dell'edizione 2014, quella che la scheda mostra al tocco.
    await expect(anteprima).toContainText('Nessun effetto su non morti e costrutti');
    // Spostando il mouse su un altro elemento l'anteprima sparisce.
    await page.locator('h3', { hasText: 'Incantesimi' }).hover();
    await expect(anteprima).toHaveCount(0);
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
      const nomeBtn = [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'));
      return {
        catalogo: (r.textContent || '').includes('Catalogo'),
        opacity: cs.opacity,
        filter: cs.filter,
        borderStyle: cs.borderTopStyle,
        nomeColor: nomeBtn ? getComputedStyle(nomeBtn).color : '',
      };
    }));
    const rigaPreparata = stili.find((x) => !x.catalogo);
    // Le righe di catalogo stanno nel gruppo del livello, in coda.
    const rigaCatalogo = stili.find((x) => x.catalogo);
    expect(rigaCatalogo).toBeTruthy();
    expect(rigaCatalogo.opacity).toBe('1');
    expect(rigaCatalogo.filter).toContain('grayscale');
    expect(rigaCatalogo.borderStyle).toBe('dashed');
    expect(rigaCatalogo.nomeColor).not.toBe(rigaPreparata.nomeColor);
    expect(rigaPreparata.opacity).toBe('1');
    expect(rigaPreparata.filter).toBe('none');
    expect(rigaPreparata.borderStyle).toBe('solid');
  });

  test('niente menu a tendina né banner verde né blocco «Da preparare»: le scelte stanno nei gruppi per livello; contatore Preparati rosso pulsante', async ({ page }) => {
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
    // verifica, nessuna pill «Scelte disponibili», nessun testo «suggeriti»,
    // nessuna sezione separata dei candidati.
    await expect(page.locator('select.add-spell')).toHaveCount(0);
    await expect(page.getByText('Verifica di incantesimi e trucchetti')).toHaveCount(0);
    await expect(page.getByText('Scelte disponibili')).toHaveCount(0);
    await expect(page.getByText(/suggeriti qui sotto/)).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Da preparare' })).toHaveCount(0);

    // Le scelte stanno nei gruppi per livello: righe ricche con pulsante
    // «Aggiungi» e icona di preparazione. Il totale da scegliere è globale
    // (regola del druido): i candidati ci sono in ogni livello con slot,
    // non solo in quello da cui si è tolto un incantesimo — Luminescenza
    // nel gruppo di 1° livello, Bagliore Lunare in quello di 2°.
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const blocco2 = page.locator('div').filter({ has: page.locator('span', { hasText: /^2° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    await expect(blocco1.getByRole('button', { name: 'Luminescenza', exact: true })).toHaveCount(1);
    await expect(blocco2.getByRole('button', { name: 'Bagliore Lunare', exact: true })).toHaveCount(1);
    await expect(blocco1.getByRole('button', { name: 'Aggiungi', exact: true }).first()).toBeVisible();

    // Nessun verde sulle righe dei candidati: niente classe «mancante»,
    // bordo non verde, nessuna ombra verde.
    const stileRiga = await blocco1.locator('.spell-row').filter({ hasText: 'Catalogo' }).first().evaluate((r) => {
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

  test('Trucchetti: mostra solo i conosciuti di base, la freccia espande e richiude il catalogo mantenendo i conosciuti visibili (v4.136.3)', async ({ page }) => {
    const intestazione = page.locator('.sottosezione-titolo').filter({ has: page.locator('h3', { hasText: /^Trucchetti$/i }) });
    const freccia = intestazione.locator('[role="button"]').first();
    const bloccoTrucchetti = intestazione.locator('xpath=following-sibling::div[1]');

    // Contatore in testa coerente con la sezione Incantesimi e stato iniziale compresso (▸).
    await expect(intestazione).toContainText(/Conosciuti:\s*3\s*\/\s*4/);
    await expect(freccia).toHaveAttribute('aria-expanded', 'false');
    await expect(freccia).toContainText('▸');

    // Di base sono visibili SOLO i 3 trucchetti conosciuti di Vaelion (Randello Incantato disattivato, v4.140.11), senza voci di catalogo né «Aggiungi».
    await expect(bloccoTrucchetti.locator('.spell-row')).toHaveCount(3);
    await expect(bloccoTrucchetti.getByText('Catalogo', { exact: true })).toHaveCount(0);
    await expect(bloccoTrucchetti.getByRole('button', { name: 'Aggiungi', exact: true })).toHaveCount(0);
    for (const nome of ['Frusta di Spine', 'Guida', 'Morsa del Gelo']) {
      await expect(bloccoTrucchetti.getByRole('button', { name: nome, exact: true })).toHaveCount(1);
    }
    await expect(bloccoTrucchetti.getByRole('button', { name: /^Elimina incantesimo:/ })).toHaveCount(3);

    // Cliccando l'intestazione/freccia si espande il catalogo sotto i trucchetti conosciuti.
    await freccia.click();
    await expect(freccia).toHaveAttribute('aria-expanded', 'true');
    await expect(freccia).toContainText('▾');
    const righeCatalogo = bloccoTrucchetti.locator('.spell-row').filter({ hasText: 'Catalogo' });
    expect(await righeCatalogo.count()).toBeGreaterThan(0);
    await expect(righeCatalogo.first().getByRole('button', { name: 'Aggiungi', exact: true })).toBeVisible();

    // I conosciuti restano in cima, seguiti dal catalogo in grigio con bordo tratteggiato.
    const righeDopoEspansione = await bloccoTrucchetti.locator('.spell-row').evaluateAll((rows) => rows.map((r) => {
      const cs = getComputedStyle(r.parentElement);
      return {
        catalogo: (r.textContent || '').includes('Catalogo'),
        filter: cs.filter,
        borderStyle: cs.borderTopStyle,
      };
    }));
    const idxCat = righeDopoEspansione.findIndex((x) => x.catalogo);
    expect(idxCat).toBe(3);
    expect(righeDopoEspansione.slice(0, idxCat).every((x) => !x.catalogo)).toBe(true);
    expect(righeDopoEspansione.slice(idxCat).every((x) => x.catalogo && x.filter.includes('grayscale') && x.borderStyle === 'dashed')).toBe(true);

    // Aggiungendo un trucchetto dal catalogo entra tra i conosciuti e resta visibile anche richiudendo.
    const nomeNuovo = await righeCatalogo.first().evaluate((r) =>
      [...r.querySelectorAll('button')].find((b) => (b.style.textDecoration || '').includes('underline'))?.textContent?.trim() || ''
    );
    expect(nomeNuovo).toBeTruthy();
    await righeCatalogo.first().getByRole('button', { name: 'Aggiungi', exact: true }).click();
    await expect(intestazione).toContainText(/Conosciuti:\s*4\s*\/\s*4/);

    // Richiudendo la freccia il catalogo sparisce ma tutti i 4 trucchetti conosciuti restano visibili.
    await freccia.click();
    await expect(freccia).toHaveAttribute('aria-expanded', 'false');
    await expect(freccia).toContainText('▸');
    await expect(bloccoTrucchetti.locator('.spell-row')).toHaveCount(4);
    await expect(bloccoTrucchetti.getByText('Catalogo', { exact: true })).toHaveCount(0);
    await expect(bloccoTrucchetti.getByRole('button', { name: nomeNuovo, exact: true })).toHaveCount(1);

    // «Riduci livelli» / «Espandi livelli» agiscono in modo coerente su Trucchetti e Incantesimi.
    const btnToggleTutti = page.getByRole('button', { name: /Riduci livelli|Espandi livelli/i });
    await btnToggleTutti.click();
    await expect(btnToggleTutti).toContainText(/Espandi livelli/i);
    await expect(freccia).toHaveAttribute('aria-expanded', 'false');
    await expect(bloccoTrucchetti.locator('.spell-row')).toHaveCount(4);

    await btnToggleTutti.click();
    await expect(btnToggleTutti).toContainText(/Riduci livelli/i);
    await expect(freccia).toHaveAttribute('aria-expanded', 'true');
    expect(await bloccoTrucchetti.locator('.spell-row').filter({ hasText: 'Catalogo' }).count()).toBeGreaterThan(0);
  });

  test('Preset preparati: salva i preparati attuali, applica con un tocco sostituendo la selezione ed elimina (v4.136.4)', async ({ page }) => {
    const barraPreset = page.getByTestId('preset-incantesimi-bar');
    await expect(barraPreset).toBeVisible();

    // 0. Vaelion parte già con il preset base «Sempre pronti» (v4.139.0): 15 preparati.
    await expect(barraPreset.getByTestId('preset-incantesimi-chip').filter({ hasText: 'Sempre pronti' })).toContainText('(15)');

    // 1. Salva i 15 preparati attuali di Vaelion come preset "Base"
    await barraPreset.getByRole('button', { name: /Salva preset/i }).click();
    const input = barraPreset.getByPlaceholder(/Nome preset/i);
    await input.fill('Base');
    await barraPreset.getByRole('button', { name: /^Salva$/ }).click();

    const chipBase = barraPreset.getByTestId('preset-incantesimi-chip').filter({ hasText: 'Base' });
    await expect(chipBase).toHaveCount(1);
    await expect(chipBase).toContainText('(15)');

    // 2. Disprepara Parola Guaritrice (ora 14/15) e salva un secondo preset "Esplorazione"
    const blocco1 = page.locator('div').filter({ has: page.locator('span', { hasText: /^1° livello$/i }) }).filter({ has: page.locator('.spell-row') }).last();
    const rigaParola = blocco1.locator('.spell-row').filter({ has: page.getByRole('button', { name: 'Parola Guaritrice', exact: true }) });
    await rigaParola.locator('button.icona-prepara').click();
    await expect(rigaParola.locator('button.icona-prepara')).toHaveAttribute('aria-pressed', 'false');

    await barraPreset.getByRole('button', { name: /Salva preset/i }).click();
    await barraPreset.getByPlaceholder(/Nome preset/i).fill('Esplorazione');
    await barraPreset.getByRole('button', { name: /^Salva$/ }).click();
    await expect(barraPreset.getByTestId('preset-incantesimi-chip').filter({ hasText: 'Esplorazione' })).toContainText('(14)');

    // 3. Verifica salvataggio nei dati del personaggio (localStorage / sync payload)
    const salvati = await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      return r.personaggi[r.attivo].presetIncantesimi;
    });
    expect(salvati).toHaveLength(3);
    expect(salvati.map((p) => p.nome)).toEqual(['Sempre pronti', 'Base', 'Esplorazione']);

    // 4. Applica "Base" con un tocco: Parola Guaritrice torna preparata (15/15)
    await chipBase.getByRole('button', { name: /^Base/ }).click();
    await expect(rigaParola.locator('button.icona-prepara')).toHaveAttribute('aria-pressed', 'true');

    // 5. Ricarica la pagina: i preset restano presenti nei dati del PG
    await page.reload();
    await chiudiMenuIniziale(page);
    await expect(page.getByTestId('preset-incantesimi-chip')).toHaveCount(3);

    // 6. Elimina "Esplorazione"
    await page.getByTestId('preset-incantesimi-bar').getByRole('button', { name: /Elimina il preset "Esplorazione"/i }).click();
    await expect(page.getByTestId('preset-incantesimi-chip')).toHaveCount(2);
    await expect(page.getByTestId('preset-incantesimi-chip').filter({ hasText: 'Esplorazione' })).toHaveCount(0);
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

test('spell Araldi: ricevono classe .spell-riga-araldi e sfondo arancione tenue in tema scuro e chiaro; spell normali no (v4.141.12)', async ({ page }) => {
  await page.addInitScript(() => {
    try {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    } catch {}
  });
  await apriScheda(page);
  await page.getByRole('button', { name: 'Da modello' }).click();
  await page.getByTestId('modelli-poteri').getByRole('button', { name: /Aggiungi \d+ poteri/ }).click();
  await expect(page.locator('.spell-riga-araldi').first()).toBeVisible();
  for (const tema of ['scuro', 'chiaro']) {
    await page.evaluate((t) => {
      document.documentElement.setAttribute('data-tema', t);
    }, tema);
    // Attende la fine della transition: all 0.2s ease sul contenitore riga.
    await page.waitForTimeout(300);

    const dati = await page.evaluate(() => {
      const probeBg = (cssVar) => {
        const el = document.createElement('div');
        el.style.background = `var(${cssVar})`;
        document.body.appendChild(el);
        const bg = getComputedStyle(el).backgroundColor;
        el.remove();
        return bg;
      };
      const araldiBgAtteso = probeBg('--c-araldi-row-bg');
      const righe = Array.from(document.querySelectorAll('.spell-row')).map((row) => {
        const box = row.parentElement;
        const nomeBtn = Array.from(row.querySelectorAll('button')).find((b) => (b.style.textDecoration || '').includes('underline'));
        const cs = box ? getComputedStyle(box) : null;
        return {
          nome: nomeBtn?.textContent?.trim() || '',
          haChipAraldi: (row.textContent || '').includes('✦ Araldi'),
          haClasseAraldi: box?.classList.contains('spell-riga-araldi') || false,
          dataAraldi: box?.getAttribute('data-araldi') || null,
          bgImage: cs ? cs.backgroundImage : '',
        };
      });
      return { araldiBgAtteso, righe };
    });

    const righeAraldi = dati.righe.filter((r) => r.haChipAraldi);
    const righeNormali = dati.righe.filter((r) => !r.haChipAraldi);
    expect(righeAraldi.length).toBeGreaterThanOrEqual(5);
    expect(righeNormali.length).toBeGreaterThanOrEqual(5);

    for (const r of righeAraldi) {
      expect(r.haClasseAraldi, `${r.nome} (${tema})`).toBe(true);
      expect(r.dataAraldi, `${r.nome} (${tema})`).toBe('true');
      expect(r.bgImage, `${r.nome} (${tema})`).toContain(dati.araldiBgAtteso);
    }
    for (const r of righeNormali) {
      expect(r.haClasseAraldi, `${r.nome} (${tema})`).toBe(false);
      expect(r.dataAraldi, `${r.nome} (${tema})`).toBeNull();
      expect(r.bgImage, `${r.nome} (${tema})`).toBe('none');
    }
  }
});
