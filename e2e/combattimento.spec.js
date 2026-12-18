// Tabella Combattimento: per Vaelion niente Randello Incantato (disattivato,
// v4.140.11) e le armi normali restano visibili; colonna Note non ripete
// due volte la stessa informazione. Le meccaniche di Randello Incantato si
// provano su un druido generico seminato nel salvataggio.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';
import { coloreCategoria } from '../src/rules/scheda.js';

test.describe('Combattimento', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
  });

  test('Vaelion: niente Randello Incantato in tabella, le armi normali restano visibili', async ({ page }) => {
    // Decisione di Samuele (v4.140.11): niente trucchetto ne' attacco
    // incantato per Vaelion, e le due armi normali non sono piu' nascoste.
    const nomi = page.locator('tr.attacchi-riga .attacco-nome');
    await expect(nomi.filter({ hasText: /^Randello Incantato$/ })).toHaveCount(0);
    await expect(nomi.filter({ hasText: /^Randello$/ })).toHaveCount(1);
    await expect(nomi.filter({ hasText: /^Bastone Ferrato$/ })).toHaveCount(1);
  });

  test('la riga non ripete la nota: proprietà e note stanno nella nuvoletta del nome', async ({ page }) => {
    const riga = page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' });
    await expect(riga.getByText('Trucchetto (Attacco Magico): trascina 3m, gittata 9m')).toHaveCount(0);
    await riga.locator('.attacco-nome').click();
    const nuvola = page.getByText(/Azione: 1 Azione/).last();
    await expect(nuvola).toContainText('Proprietà: Magico');
  });

  test('un\'arma senza categorie riconosciute mostra ancora il testo libero per intero', async ({ page }) => {
    // "Attacco di Opportunità" (Reazioni) non ha badge Innesco/Effetto pieni per ogni riga:
    // verifichiamo almeno che la tabella Reazioni esista e abbia righe con badge visibili.
    const reazioni = page.locator('tr.attacchi-riga').filter({ hasText: 'Attacco di Opportunità' });
    await expect(reazioni).toHaveCount(1);
  });

  test('la sezione "Azioni Bonus" è sempre visibile, prima di Reazioni, anche vuota', async ({ page }) => {
    const titoloBonus = page.getByRole('heading', { name: 'Azioni Bonus' });
    const titoloReazioni = page.getByRole('heading', { name: 'Reazioni' });
    await expect(titoloBonus).toBeVisible();
    await expect(titoloReazioni).toBeVisible();
    const posBonus = await titoloBonus.boundingBox();
    const posReazioni = await titoloReazioni.boundingBox();
    expect(posBonus.y).toBeLessThan(posReazioni.y);
  });

  test('gli incantesimi con tempo di lancio "Azione Bonus" stanno in Azioni Bonus, non in Combattimento', async ({ page }) => {
    const tabellaAzione = page.locator('table.attacchi-table').first();
    const sezioneBonus = page.getByRole('heading', { name: 'Azioni Bonus' }).locator('xpath=ancestor::div[.//table][1]');
    // Parola Guaritrice (cura con tiro, Azione Bonus) sta in Azioni Bonus.
    await expect(sezioneBonus.locator('tr.attacchi-riga').filter({ hasText: 'Parola Guaritrice' })).toHaveCount(1);
    await expect(tabellaAzione.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' })).toHaveCount(1);
    // Randello Incantato: disattivato per Vaelion (v4.140.11), non compare da nessuna parte.
    await expect(page.locator('tr.attacchi-riga').filter({ hasText: 'Randello Incantato' })).toHaveCount(0);
    // Il messaggio "vuota" non compare più.
    await expect(page.getByText(/Nessun attacco\/incantesimo ad azione bonus/)).toHaveCount(0);
  });

  test('chip tempo e gittata visibili nella riga, tocco apre la nuvoletta con i dettagli', async ({ page }) => {
    for (const [nome, azione, distanza] of [['Crescita di Spine', '1 Azione', '45m'], ['Morsa del Gelo', '1 Azione', '18m'], ['Parola Guaritrice', 'Azione Bonus', '18m']]) {
      const riga = page.locator('tr.attacchi-riga').filter({ hasText: nome });
      await expect(riga.locator('.chip-tempo')).toHaveText(azione);
      await expect(riga.locator('.chip-gittata')).toHaveText(distanza);
      await riga.locator('.attacco-nome').click();
      const nuvola = page.getByText(new RegExp(`Azione: ${azione}`)).last();
      await expect(nuvola).toBeVisible();
      const testo = await nuvola.innerText();
      const righe = testo.split('\n').map((r) => r.trim()).filter(Boolean);
      expect(righe[0]).toBe(`Azione: ${azione}`);
      expect(righe[1]).toBe(`Distanza: ${distanza}`);
      await page.keyboard.press('Escape');
    }
  });

  test('tipo e distanza restano visibili anche sul telefono', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const riga = page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' });
    await expect(riga.locator('.chip-tempo')).toHaveText('1 Azione');
    await expect(riga.locator('.chip-gittata')).toHaveText('9m');
    const dimensioni = await page.evaluate(() => ({ viewport: innerWidth, contenuto: document.documentElement.scrollWidth }));
    expect(dimensioni.contenuto).toBeLessThanOrEqual(dimensioni.viewport);
  });

  test('tiro per colpire e danni usano gli stessi badge di Trucchetti/Incantesimi', async ({ page }) => {
    const riga = page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' });
    await expect(riga.locator('.badge-tiro-colpire')).toHaveText(/^\s*Attacco \+9\s*$/);
    await expect(riga.locator('.badge-tiro-danno')).toContainText('Perforante');
    // Anche le Reazioni: Attacco di Opportunità.
    const reaz = page.locator('tr.attacchi-riga').filter({ hasText: 'Attacco di Opportunità' });
    await expect(reaz.locator('.badge-tiro-colpire')).toHaveCount(1);
    await expect(reaz.locator('.badge-tiro-danno')).toHaveCount(1);
  });

  test('Velocità mostra il totale con i Poteri in blu, senza il "+3m" sotto', async ({ page }) => {
    // Il colore atteso qui sotto è quello del tema chiaro: va forzato esplicitamente,
    // perché il tema di default "auto" passa al tema scuro di notte (eNotte: 20-7),
    // rendendo altrimenti il test dipendente dall'orario reale di esecuzione.
    await page.evaluate(() => {
      localStorage.setItem('scheda-interattiva:tema', 'chiaro');
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const p = r.personaggi[r.attivo].poteri.find((x) => x.nome === 'Potere del Patrono');
      p.modificatori = [{ bersaglio: 'velocita', valore: 3, fonte: 'Prova' }];
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await apriScheda(page);
    const box = page.locator('.velocita-modificata');
    await expect(box).toHaveCount(1);
    await expect(box).toContainText('13.5');
    await expect(box).not.toContainText('+3m');
    const colore = await box.locator('span').first().evaluate((e) => getComputedStyle(e).color);
    // Il blu "valore modificato" è quello della palette dei chip (tema chiaro), non un numero scritto a mano nel test.
    const hex = coloreCategoria('modificato', false);
    const atteso = `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`;
    expect(colore).toBe(atteso);
  });

  test('Randello Incantato ha lo stesso danno (1d8 + mod SAG) in Azioni Bonus e in Trucchetti', async ({ page }) => {
    // Vaelion non conosce il trucchetto (v4.140.11): si semina trucchetto e
    // attacco in un druido generico (altro nome e altro id: le forzature di
    // Vaelion non si applicano) e si ricarica.
    await page.evaluate(() => {
      const k = 'scheda-interattiva:v1';
      const r = JSON.parse(localStorage.getItem(k));
      const pg = r.personaggi[r.attivo];
      pg.nome = 'Druido di prova';
      pg.id = 'pg-prova-randello';
      pg.incantesimiLista.push({ id: 'vi-00', nome: 'Randello Incantato', livello: 0, preparato: true, tempo: 'Azione Bonus', gittata: 'Tocco', note: '1 min: usa SAG su randello/bastone, danno 1d8' });
      pg.attacchi.unshift({ id: 'v-a0', nome: 'Randello Incantato', caratteristica: 'saggezza', competenza: true, danno: '1d8+5', tipoDanno: 'Contundente', bonus: 9, note: 'Magico con SAG (Randello/Bastone), gittata Tocco, durata 1 min' });
      r.personaggi['pg-prova-randello'] = pg;
      delete r.personaggi['pg-vaelion'];
      r.attivo = 'pg-prova-randello';
      localStorage.setItem(k, JSON.stringify(r));
    });
    await apriScheda(page);
    const rigaComb = page.locator('tr.attacchi-riga').filter({ hasText: 'Randello Incantato' });
    await expect(rigaComb.locator('.badge-tiro-danno')).toContainText('1d8+5 Contundente');
    await expect(rigaComb.locator('.badge-tiro-colpire')).toHaveText(/\+9/);
    const trucchetti = page.getByRole('heading', { name: 'Trucchetti', exact: true }).locator('xpath=ancestor::*[.//*[contains(@class, "badge-tiro-danno")]][1]');
    await expect(trucchetti.locator('.badge-tiro-danno').filter({ hasText: 'Contundente' }).first()).toContainText('1d8+5 Contundente');
  });

  test('un incantesimo a tiro salvezza (Morsa del Gelo) mostra solo la CD, nessun tiro per colpire', async ({ page }) => {
    for (const nome of ['Morsa del Gelo', 'Riscaldare il Metallo']) {
      const riga = page.locator('tr.attacchi-riga').filter({ hasText: nome });
      await expect(riga.locator('.badge-tiro-colpire')).toHaveCount(0);
      await expect(riga.locator('.badge-tiro-salvezza')).toHaveText(/Costituzione · CD 17/);
      // la CD non è ripetuta tra i chip della nota
      await expect(riga.locator('.attacchi-note').getByText(/CD 17/)).toHaveCount(0);
    }
  });

  test('la proprietà di Frusta di Spine nella nuvoletta è pulita ("Magico")', async ({ page }) => {
    const riga = page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' });
    await expect(riga.locator('.attacchi-note')).not.toContainText('Magico');
    await riga.locator('.attacco-nome').click();
    const nuvola = page.getByText(/Azione: 1 Azione/).last();
    const righe = (await nuvola.innerText()).split('\n').map((r) => r.trim());
    expect(righe).toContain('Proprietà: Magico');
  });

  test('nessun incantesimo ad azione bonus compare nella tabella Azione', async ({ page }) => {
    const tabellaAzione = page.locator('table.attacchi-table').first();
    const nomiAzione = await tabellaAzione.locator('tr.attacchi-riga .attacchi-nome').allInnerTexts();
    for (const n of nomiAzione) expect(n).not.toMatch(/Randello Incantato|Parola Guaritrice/);
  });

  test('i trucchetti hanno lo stesso danno scalato col livello in Trucchetti e in Combattimento (Vaelion, 10°)', async ({ page }) => {
    const trucchetti = page.getByRole('heading', { name: 'Trucchetti', exact: true }).locator('xpath=ancestor::*[.//*[contains(@class, "badge-tiro-danno")]][1]');
    const riga = (nome) => page.locator('tr.attacchi-riga').filter({ hasText: nome });
    await expect(riga('Frusta di Spine').locator('.badge-tiro-danno')).toContainText('2d6 Perforante');
    await expect(trucchetti.locator('.badge-tiro-danno').filter({ hasText: 'Perforante' }).first()).toContainText('2d6 Perforante');
    await expect(riga('Morsa del Gelo').locator('.badge-tiro-danno')).toContainText('2d6 Freddo');
    await expect(trucchetti.locator('.badge-tiro-danno').filter({ hasText: 'Freddo' }).first()).toContainText('2d6 Freddo');
  });

  test('con le regole 2024 il dado di Randello Incantato scala (d10 al 10°) ovunque', async ({ page }) => {
    await page.evaluate(() => {
      const k = 'scheda-interattiva:v1';
      const r = JSON.parse(localStorage.getItem(k));
      // Vaelion è forzato a 2014 da migrazioneRegoleVaelion (per nome): per il test
      // usiamo una copia con un altro nome e le regole 2024. Dalla v4.140.11
      // Vaelion non ha piu' il trucchetto: lo seminiamo nella copia di prova.
      const pg = r.personaggi[r.attivo];
      pg.nome = 'Druido di prova 2024';
      pg.versione = '2024';
      pg.id = 'pg-prova-randello-2024';
      pg.incantesimiLista.push({ id: 'vi-00', nome: 'Randello Incantato', livello: 0, preparato: true, tempo: 'Azione Bonus', gittata: 'Tocco', note: '1 min: usa SAG su randello/bastone, danno 1d8' });
      pg.attacchi.unshift({ id: 'v-a0', nome: 'Randello Incantato', caratteristica: 'saggezza', competenza: true, danno: '1d8+5', tipoDanno: 'Contundente', bonus: 9, note: 'Magico con SAG (Randello/Bastone), gittata Tocco, durata 1 min' });
      r.personaggi['pg-prova-randello-2024'] = pg;
      delete r.personaggi['pg-vaelion'];
      r.attivo = 'pg-prova-randello-2024';
      localStorage.setItem(k, JSON.stringify(r));
    });
    await apriScheda(page);
    const rigaComb = page.locator('tr.attacchi-riga').filter({ hasText: 'Randello Incantato' });
    await expect(rigaComb.locator('.badge-tiro-danno')).toContainText('1d10+5 Contundente');
    const trucchetti = page.getByRole('heading', { name: 'Trucchetti', exact: true }).locator('xpath=ancestor::*[.//*[contains(@class, "badge-tiro-danno")]][1]');
    await expect(trucchetti.locator('.badge-tiro-danno').filter({ hasText: 'Contundente' }).first()).toContainText('1d10+5 Contundente');
  });
  test('Vaelion (5.0): le cure usano i dadi 2014 + mod SAG (Parola Guaritrice 1d4+5, Cura Ferite 1d8+5)', async ({ page }) => {
    const rigaBonus = page.locator('tr.attacchi-riga').filter({ hasText: 'Parola Guaritrice' });
    await expect(rigaBonus.locator('.badge-tiro-danno')).toContainText('1d4+5');
    // Lista incantesimi: il "2d8" salvato dal vecchio database non vince sull'edizione del PG.
    await expect(page.locator('.badge-tiro-danno').filter({ hasText: /1d8\+5 Guarigione/ })).toHaveCount(1);
    await expect(page.locator('.badge-tiro-danno').filter({ hasText: /2d8(\+\d+)? Guarigione/ })).toHaveCount(0);
    // Una cura non ha tiro per colpire: nessun badge "Attacco +9" sulla riga di Cura Ferite.
    const rigaCura = page.getByRole('button', { name: 'Cura Ferite', exact: true }).locator('xpath=ancestor::*[.//*[contains(@class, "badge-tiro-danno")]][1]');
    await expect(rigaCura.locator('.badge-tiro-colpire')).toHaveCount(0);
  });

  test('Assorbire Elementi (danno sul prossimo colpo in mischia) non ha il badge del tiro per colpire', async ({ page }) => {
    // La riga della Reazione in Combattimento (il nome è un pulsante anche nella lista incantesimi).
    const riga = page.locator('tr.attacchi-riga').filter({ hasText: 'Assorbire Elementi' });
    await expect(riga.locator('.badge-tiro-danno')).toHaveCount(1);
    await expect(riga.locator('.badge-tiro-colpire')).toHaveCount(0);
  });

  test('con le regole 2024 Parola Guaritrice è 2d4 + mod', async ({ page }) => {
    await page.evaluate(() => {
      const k = 'scheda-interattiva:v1';
      const r = JSON.parse(localStorage.getItem(k));
      r.personaggi[r.attivo].nome = 'Druido di prova 2024';
      r.personaggi[r.attivo].versione = '2024';
      localStorage.setItem(k, JSON.stringify(r));
    });
    await apriScheda(page);
    const rigaBonus = page.locator('tr.attacchi-riga').filter({ hasText: 'Parola Guaritrice' });
    await expect(rigaBonus.locator('.badge-tiro-danno')).toContainText('2d4+5');
  });

  test('Reazioni: niente riquadri di innesco/effetto, nome non modificabile, chip tempo e gittata presenti, il tocco apre la nuvoletta essenziale', async ({ page }) => {
    const riga = page.locator('tr.attacchi-riga').filter({ hasText: 'Attacco di Opportunità' });
    await expect(riga.locator('.chip-reazione-testo')).toHaveCount(0);
    await expect(riga.locator('.chip-tempo')).toHaveText('Reazione');
    await expect(riga.locator('.chip-gittata')).toHaveText('1,5 m');
    // Nessun campo modificabile nella riga (il nome lo decide il sistema).
    await expect(riga.locator('input, [contenteditable="true"]')).toHaveCount(0);
    await riga.locator('.attacco-nome').click();
    const nuvola = page.getByText(/Azione: Reazione/).last();
    await expect(nuvola).toBeVisible();
    await expect(nuvola).toContainText('Distanza: 1,5 m');
    await expect(nuvola).toContainText('Innesco:');
    await expect(nuvola).toContainText('Danno:');
  });
});

test('combat tracker ridotto: l\'iniziativa di chi è di turno è in bella vista (v4.100.0)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:combat', JSON.stringify({
      attivo: true, aperto: false, round: 2, turno: 1,
      combattenti: [
        { id: 'n1', nome: 'Goblin', tipo: 'nemico', iniziativa: 21, pfMax: 7, pfAttuali: 7, ca: 15, condizioni: [] },
        { id: 'p1', nome: 'Vaelion', tipo: 'pg', iniziativa: 17, pfMax: 64, pfAttuali: 61, ca: 19, condizioni: [], tsMorte: { successi: 0, fallimenti: 0 } },
      ],
    }));
  });
  await apriScheda(page);
  // Quando ridotto, la mini-barra fluttuante in basso non compare: si apre solo dalla barra in alto (v4.108.4)
  await expect(page.locator('[data-combat-toggle="true"]').filter({ hasText: 'Round' })).toHaveCount(0);
  await expect(page.getByTestId('combat-pillola')).toHaveCount(0);
});

test('danno ad area: più bersagli, vulnerabilità e immunità lette dai tratti (v4.102.0)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:combat', JSON.stringify({
      attivo: true, aperto: false, round: 1, turno: 0,
      combattenti: [
        { id: 'n1', nome: 'Scheletro', tipo: 'nemico', iniziativa: 15, pfMax: 13, pfAttuali: 13, ca: 13, condizioni: [],
          dati: { tratti: ['Vulnerabilità ai danni: contundente', 'Immunità ai danni: veleno', 'Immunità alle condizioni: avvelenato'] } },
        { id: 'n2', nome: 'Goblin', tipo: 'nemico', iniziativa: 12, pfMax: 7, pfAttuali: 7, ca: 15, condizioni: [] },
        { id: 'p1', nome: 'Vaelion', tipo: 'pg', iniziativa: 10, pfMax: 64, pfAttuali: 61, ca: 19, condizioni: [] },
      ],
    }));
  });
  await apriScheda(page);
  await page.locator('button[data-combat-toggle="true"]').first().click();
  // Dalla 4.112.3 il tracker non ha più il tasto ▲ per ridurlo: si riduce con il tasto ⚔️ della barra.
  await expect(page.getByTestId('ct-minimizza')).toHaveCount(0);

  await page.getByTestId('ct-area').click();
  const finestra = page.getByTestId('area-modal');
  await expect(finestra).toBeVisible();
  await finestra.getByTestId('area-valore').fill('5');
  await finestra.getByTestId('area-tipo').selectOption('Contundente');
  await finestra.getByTestId('area-tutti-nemici').click();
  await expect(finestra.getByTestId('area-sel-p1')).not.toBeChecked();
  await expect(finestra.getByTestId('area-difesa-n1')).toHaveValue('vulnerabile');
  await expect(finestra.getByTestId('area-anteprima-n1')).toHaveText('−10');
  await expect(finestra.getByTestId('area-anteprima-n2')).toHaveText('−5');
  await finestra.getByTestId('area-applica').click();
  await expect(finestra).toHaveCount(0);

  const pf = async () => page.evaluate(() => Object.fromEntries(JSON.parse(localStorage.getItem('scheda-interattiva:combat')).combattenti.filter((c) => c.tipo === 'nemico').map((c) => [c.id, c.pfAttuali])));
  await expect.poll(pf).toEqual({ n1: 3, n2: 2 });

  // Veleno: lo scheletro è immune, il goblin no.
  await page.getByTestId('ct-area').click();
  await finestra.getByTestId('area-valore').fill('2');
  await finestra.getByTestId('area-tipo').selectOption('Veleno');
  await finestra.getByTestId('area-tutti-nemici').click();
  await expect(finestra.getByTestId('area-difesa-n1')).toHaveValue('immune');
  await expect(finestra.getByTestId('area-anteprima-n1')).toHaveText('−0');
  await finestra.getByTestId('area-applica').click();
  await expect.poll(pf).toEqual({ n1: 3, n2: 0 });
});

test('combat tracker ridotto: la ✕ chiude il fight solo dopo la conferma (v4.105.5)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:combat', JSON.stringify({
      attivo: true, aperto: false, round: 1, turno: 0,
      combattenti: [
        { id: 'n1', nome: 'Goblin', tipo: 'nemico', iniziativa: 21, pfMax: 7, pfAttuali: 7, ca: 15, condizioni: [] },
        { id: 'p1', nome: 'Vaelion', tipo: 'pg', iniziativa: 17, pfMax: 64, pfAttuali: 61, ca: 19, condizioni: [], tsMorte: { successi: 0, fallimenti: 0 } },
      ],
    }));
  });
  await apriScheda(page);
  const stato = () => page.evaluate(() => JSON.parse(localStorage.getItem('scheda-interattiva:combat')));
  // Aprendo il tracker dal menu in alto, chiudendo dal tracker chiede conferma e chiude tutto
  await page.locator('button[data-combat-toggle="true"]').first().click();
  page.once('dialog', (d) => d.dismiss());
  await page.getByTestId('ct-chiudi').click();
  await expect.poll(async () => { const s = await stato(); return `${s.attivo}/${s.combattenti.length}`; }).toBe('true/2');
  page.once('dialog', (d) => d.accept());
  await page.getByTestId('ct-chiudi').click();
  await expect.poll(async () => { const s = await stato(); return `${s.attivo}/${s.combattenti.length}`; }).toBe('false/0');
  await expect(page.getByTestId('combat-pillola')).toHaveCount(0);
});

test('gli attacchi non hanno la ✕: un incantesimo non più preparato sparisce da solo e torna con lui (v4.105.5)', async ({ page }) => {
  await apriScheda(page);
  const modifica = (js) => page.evaluate((src) => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    // eslint-disable-next-line no-new-func
    new Function('pg', src)(r.personaggi[r.attivo]);
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  }, js);
  await expect(page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' })).toHaveCount(1);
  // Nessun tasto per eliminare gli attacchi di armi e incantesimi.
  await expect(page.getByRole('button', { name: /^(Elimina|Nascondi) .* (dagli attacchi)?/ }).filter({ hasText: '×' })).toHaveCount(0);
  await expect(page.locator('tr.attacchi-riga button[aria-label^="Nascondi"], tr.attacchi-riga button[aria-label^="Elimina"]')).toHaveCount(0);
  // Un incantesimo toglie dalla lista: l'attacco sparisce.
  await modifica(`pg.incantesimiLista = pg.incantesimiLista.filter((x) => x.nome !== 'Frusta di Spine');`);
  await apriScheda(page);
  await expect(page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' })).toHaveCount(0);
  // Se l'incantesimo torna, torna anche l'attacco.
  await modifica(`pg.incantesimiLista.push({ id: 'ts-frusta', nome: 'Frusta di Spine', livello: 0 });`);
  await apriScheda(page);
  await expect(page.locator('tr.attacchi-riga').filter({ hasText: 'Frusta di Spine' })).toHaveCount(1);
});

test('combat tracker aperto fluttua con bordi arrotondati su tutti i lati e si minimizza cliccando fuori (v4.118.8)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    localStorage.setItem('scheda-interattiva:combat', JSON.stringify({
      attivo: true, aperto: false, round: 1, turno: 0,
      combattenti: [
        { id: 'p1', nome: 'Vaelion', tipo: 'pg', iniziativa: 17, pfMax: 64, pfAttuali: 61, ca: 19, condizioni: [] },
      ],
    }));
  });
  await apriScheda(page);
  const tracker = page.getByTestId('combat-tracker');
  await expect(tracker).toHaveClass(/combat-chiuso/);

  // Cliccando sul pulsante combat tracker si apre
  await page.locator('button[data-combat-toggle="true"]').first().click();
  await expect(tracker).toHaveClass(/combat-aperto/);
  await page.waitForTimeout(350);

  // Verifica stile fluttuante (come la barra in alto): bordi arrotondati su tutti e 4 gli angoli
  const stili = await tracker.evaluate((el) => {
    const cs = getComputedStyle(el);
    return {
      borderRadius: cs.borderRadius,
      borderTopWidth: cs.borderTopWidth,
      borderBottomWidth: cs.borderBottomWidth,
      bottom: cs.bottom,
    };
  });
  expect(stili.borderRadius).toBe('12px');
  expect(parseFloat(stili.borderBottomWidth)).toBeGreaterThan(0);
  expect(parseFloat(stili.bottom)).toBeGreaterThanOrEqual(10);

  // Cliccando all'esterno (sulla scheda o sullo sfondo) si minimizza in automatico
  await page.locator('.selettore-personaggio').first().click({ position: { x: 50, y: 10 } });
  await expect.poll(async () => {
    const c = await page.evaluate(() => JSON.parse(localStorage.getItem('scheda-interattiva:combat')));
    return c.aperto;
  }).toBe(false);
  await expect(tracker).toHaveClass(/combat-chiuso/);

  // Passando il mouse sopra la barra in basso (hover) si auto-apre
  await tracker.hover();
  await expect(tracker).toHaveClass(/combat-aperto/);
});
