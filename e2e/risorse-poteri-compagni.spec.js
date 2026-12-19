// v4.81.0: nuvolette delle risorse, niente menu "Aggiungi…" vuoti, riquadro
// Poteri sempre visibile con recupero dalla cronologia, sezione Compagni solo
// per chi può evocare.
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

async function modificaPg(page, fn) {
  await page.evaluate((src) => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    // eslint-disable-next-line no-new-func
    new Function('pg', 'r', src)(r.personaggi[r.attivo], r);
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  }, fn);
  await apriScheda(page);
}


/** Il riquadro Poteri esiste solo col manuale Araldi (password) e parte chiuso: lo accendiamo e lo apriamo. */
async function attivaAraldi(page) {
  await page.evaluate(() => {
    const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
    localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.sezioniAperte = { ...(pg.sezioniAperte || {}), poteriRisorse: true };
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
}

test.describe('Risorse, Poteri e Compagni', () => {
  test.beforeEach(async ({ page }) => { await apriScheda(page); });

  test('ogni risorsa di classe apre una nuvoletta con usi, ricarica e spiegazione (anche quelle personalizzate)', async ({ page }) => {
    await modificaPg(page, `
      pg.risorse.push({ id: 'cust-1', nome: 'Paura (3/giorno)', attuali: 2, max: 3, reset: 'lungo' });
      pg.trattiSpecie = (pg.trattiSpecie || '') + '\\nSguardo Strano: Fa una cosa molto particolare.';
      pg.risorse.push({ id: 'cust-2', nome: 'Sguardo Strano', attuali: 1, max: 1, reset: '' });
    `);
    const box = page.locator('.profilo-risorse-box').first();
    await box.locator('.risorsa-nome', { hasText: 'Paura (3/giorno)' }).click();
    let nuvola = page.getByText(/Usi: 2 \/ 3/).last();
    await expect(nuvola).toContainText('Ricarica: riposo lungo');
    await page.keyboard.press('Escape');
    await box.locator('.risorsa-nome', { hasText: 'Sguardo Strano' }).click();
    nuvola = page.getByText(/Usi: 1 \/ 1/).last();
    await expect(nuvola).toContainText('Fa una cosa molto particolare.');
    await expect(nuvola).toContainText('Ricarica: a mano');
  });

  test('niente menu "Aggiungi…" sotto i livelli quando non manca nulla da scegliere', async ({ page }) => {
    await expect(page.locator('select.add-spell')).toHaveCount(0);
  });

  test('il riquadro Poteri resta visibile anche vuoto, senza il pulsante "Recupera dalla cronologia"', async ({ page }) => {
    await attivaAraldi(page);
    // Copia in cronologia con i Poteri, poi il personaggio li perde: il riquadro non propone più il recupero.
    await page.evaluate(() => {
      const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
      const pg = r.personaggi[r.attivo];
      localStorage.setItem('scheda-interattiva:snapshots', JSON.stringify([{ ts: Date.now() - 60000, n: 1, roster: { attivo: r.attivo, personaggi: { [r.attivo]: { ...pg } } } }]));
      pg.poteri = [];
      pg.risorse = (pg.risorse || []).filter((x) => !String(x.id || '').startsWith('potere-'));
      localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    });
    await apriScheda(page);
    const box = page.getByTestId('poteri-risorse');
    await expect(box).toContainText('Nessun contatore dei Poteri');
    await expect(box.getByTestId('recupera-poteri')).toHaveCount(0);
    await expect(page.getByText(/Recupera i Poteri dalla cronologia/)).toHaveCount(0);
  });

  test('la sezione Compagni compare solo a chi può evocare', async ({ page }) => {
    // Vaelion (Druido del Pastore con Evoca Animali) la vede.
    await expect(page.getByText('Compagni, famigli ed evocazioni', { exact: true })).toHaveCount(1);
    // Un Guerriero senza incantesimi né compagni no. Anche il nome cambia:
    // la migrazione di Vaelion e' agganciata al nome e gli rimetterebbe in
    // lista i suoi incantesimi preparati (Evoca Animali compreso, v4.140.12),
    // facendo ricomparire la sezione.
    await modificaPg(page, `
      pg.nome = 'Guerriero di prova';
      pg.classe = 'Guerriero'; pg.sottoclasse = 'Campione'; pg.versione = '2014';
      pg.incantesimiLista = []; pg.alleati = []; pg.privilegi = ''; pg.privilegiSottoclasse = '';
    `);
    await expect(page.getByText('Compagni, famigli ed evocazioni', { exact: true })).toHaveCount(0);
  });
});

test('senza Poteri, un tocco rimette quelli della campagna (Patrono + Araldi), col manuale attivo', async ({ page }) => {
  await apriScheda(page);
  await attivaAraldi(page);
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.poteri = [];
    pg.risorse = (pg.risorse || []).filter((x) => !String(x.id || '').startsWith('potere-'));
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    localStorage.removeItem('scheda-interattiva:snapshots');
  });
  await apriScheda(page);
  await page.getByTestId('ripristina-poteri-campagna').click();
  const box = page.getByTestId('poteri-risorse');
  await expect(box.getByRole('button', { name: 'Debito +1' })).toBeVisible();
  await expect(box.getByText('Segreti', { exact: true })).toBeVisible();
  await expect(page.getByTestId('araldi-pannello')).toBeVisible();
  const stato = await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    return { nomi: pg.poteri.map((p) => p.nome), debiti: pg.risorse.filter((x) => x.nome === 'Debito').length, manuale: JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}').araldi };
  });
  expect(stato.nomi).toContain('Potere del Patrono');
  expect(stato.nomi).toContain('Inquisire (6° livello)');
  expect(stato.debiti).toBe(1);
  expect(stato.manuale).toBe(true);
});

test('con il solo Debito (6/100) il ripristino rimette gli Araldi e tiene il Debito a 6 (v4.84.0)', async ({ page }) => {
  await apriScheda(page);
  await attivaAraldi(page);
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.poteri = [{ id: 'deb', nome: 'Debito', attivo: true, contatori: [{ nome: 'Debito', attuali: 6, max: 100 }], modificatori: [] }];
    pg.risorse = (pg.risorse || []).filter((x) => !String(x.id || '').startsWith('potere-'));
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
    localStorage.removeItem('scheda-interattiva:snapshots');
  });
  await apriScheda(page);
  const box = page.getByTestId('poteri-risorse');
  await expect(box.getByText('Debito', { exact: true })).toBeVisible();
  await box.getByTestId('ripristina-poteri-campagna').click();
  await expect(box.getByText('Segreti', { exact: true })).toBeVisible();
  await expect(box.getByTestId('ripristina-poteri-campagna')).toHaveCount(0);
  const stato = await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    return { debito: pg.risorse.filter((x) => x.nome === 'Debito').map((x) => x.attuali), araldi: pg.poteri.some((p) => p.modello === 'araldi-del-segreto') };
  });
  expect(stato.debito).toEqual([6]);
  expect(stato.araldi).toBe(true);
});

test('Myrdhal (Araldi del Segreto): si evoca dal catalogo solo con il manuale attivo, si "stacca" spegnendolo (v4.87.0)', async ({ page }) => {
  await apriScheda(page);
  const apriCatalogo = async () => {
    await page.getByTestId('apri-evoca-compagno').first().click();
    await page.getByRole('button', { name: 'Evocazioni', exact: true }).click();
  };
  const chiudi = async () => { await page.keyboard.press('Escape'); await page.mouse.click(5, 300); };
  const manuale = async (acceso) => {
    await page.evaluate((v) => {
      const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
      localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: v }));
    }, acceso);
    await apriScheda(page);
  };
  // Manuale spento di base: niente Myrdhal.
  await apriCatalogo();
  await expect(page.getByText('Elementale del Fuoco').first()).toBeVisible();
  await expect(page.getByText('Myrdhal', { exact: true })).toHaveCount(0);
  await chiudi();
  // Manuale acceso: Myrdhal compare e si evoca con i suoi 210 PF.
  await manuale(true);
  await apriCatalogo();
  await expect(page.getByTestId('creatura-manuale-araldi')).toContainText('Araldi del Segreto');
  await page.getByText('Myrdhal', { exact: true }).locator('xpath=ancestor::div[2]').getByRole('button', { name: 'Evoca', exact: true }).click();
  const leggiAlleato = () => page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    return (r.personaggi[r.attivo].alleati || []).find((a) => a.nome === 'Myrdhal') || null;
  });
  await expect.poll(leggiAlleato).not.toBeNull();
  const alleato = await leggiAlleato();
  // Blocco fisso: l'Evocatore Possente di Vaelion (+2 PF per dado vita) non lo tocca.
  expect(alleato.pfMax).toBe(210);
  expect(alleato.ca).toBe(20);
  expect(alleato.azioni.map((a) => a.nome)).toEqual(expect.arrayContaining(['Lama del Vuoto', 'Dardo di Terrore', 'Passo d\'Ombra (azione bonus)']));
  // Manuale spento di nuovo: sparisce dal catalogo, ma quello già evocato resta sulla scheda.
  await manuale(false);
  await apriCatalogo();
  await expect(page.getByText('Elementale del Fuoco').first()).toBeVisible();
  await expect(page.getByTestId('creatura-manuale-araldi')).toHaveCount(0);
  await chiudi();
  const resta = await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    return (r.personaggi[r.attivo].alleati || []).some((a) => a.nome === 'Myrdhal');
  });
  expect(resta).toBe(true);
});

test('Myrdhal già evocato con 250 PF (bug 4.87) torna a 210 (v4.89.0)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.alleati = [{ id: 'a1', nome: 'Myrdhal', nomeOriginale: 'Myrdhal', pfMax: 250, pfAttuali: 250, ca: 20, azioni: [] }];
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
  await expect.poll(() => page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const a = r.personaggi[r.attivo].alleati[0];
    return [a.pfMax, a.pfAttuali];
  })).toEqual([210, 210]);
});

test('catalogo rapido nella sezione Compagni: Myrdhal compare per primo solo con il manuale Araldi attivo (v4.90.0)', async ({ page }) => {
  await apriScheda(page);
  const catalogo = page.getByText('Catalogo di bestie ed evocazioni').locator('xpath=ancestor::div[2]');
  await expect(catalogo.getByText('Elementale del Fuoco').first()).toBeVisible();
  await expect(catalogo.getByText('Myrdhal', { exact: true })).toHaveCount(0);
  await page.evaluate(() => {
    const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
    localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
  });
  await apriScheda(page);
  await expect(catalogo.getByText('Myrdhal', { exact: true })).toBeVisible();
  await expect(catalogo).toContainText('CA 20 · 210 PF');
});

test('se sparisce il Potere del Patrono il Debito torna da solo fra i Poteri degli Araldi (v4.103.0)', async ({ page }) => {
  await apriScheda(page);
  await attivaAraldi(page);
  // Prima i Poteri della campagna completi, poi si toglie il Patrono (Debito 9 rimasto in risorse).
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.poteri = [];
    pg.risorse = (pg.risorse || []).filter((x) => !String(x.id || '').startsWith('potere-'));
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
  await page.getByTestId('ripristina-poteri-campagna').click();
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.poteri = pg.poteri.filter((p) => p.nome !== 'Potere del Patrono');
    pg.risorse = pg.risorse.filter((x) => x.nome !== 'Debito');
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
  const box = page.getByTestId('poteri-risorse');
  await expect(box.getByText('Segreti', { exact: true })).toBeVisible();
  await expect(box.getByRole('button', { name: 'Debito +1' })).toBeVisible();
});

test('Myrdhal si può solo evocare: niente Forma Selvatica né Metamorfosi (v4.103.0)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
    localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
  });
  await apriScheda(page);
  await page.getByTestId('apri-evoca-compagno').first().click();
  await page.getByRole('button', { name: 'Evocazioni', exact: true }).click();
  await page.getByText('Myrdhal', { exact: true }).locator('xpath=ancestor::div[2]').getByRole('button', { name: 'Dettagli' }).click();
  await expect(page.getByRole('button', { name: 'Evoca', exact: true }).last()).toBeVisible();
  await expect(page.getByTestId('bestia-forma-selvatica')).toHaveCount(0);
  await expect(page.getByTestId('bestia-metamorfosi')).toHaveCount(0);
});

test('il riquadro Poteri non c\'è senza il manuale Araldi; il manuale si accende solo con la password (v4.106.0)', async ({ page }) => {
  await apriScheda(page);
  // Manuale spento di base: nessun riquadro Poteri e nessun pulsante di ripristino.
  await expect(page.getByTestId('poteri-riquadro')).toHaveCount(0);
  await expect(page.getByTestId('ripristina-poteri-campagna')).toHaveCount(0);
  // Menu → Manuali e fonti → Araldi: chiede la password.
  await page.getByRole('button', { name: /^Menu: nuovo personaggio/ }).first().click();
  await page.getByRole('button', { name: /Manuali e fonti/ }).first().click();
  // L'elenco nel menu iniziale non basta per accenderlo: da "Spento" si apre la finestra dei manuali.
  await page.locator('#lista-manuali-fonti > div').filter({ hasText: /Araldi/ }).getByRole('button').first().click();
  await page.getByTestId('manuale-toggle-araldi').click();
  const campo = page.getByTestId('manuale-password-input');
  await expect(campo).toBeVisible();
  // Password sbagliata: errore e manuale ancora spento.
  await campo.fill('sbagliata');
  await campo.press('Enter');
  await expect(page.getByTestId('manuale-password-errata')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}').araldi)).not.toBe(true);
  // Password giusta (senza distinguere le maiuscole): il manuale si accende.
  await campo.fill('asdragale');
  await campo.press('Enter');
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}').araldi)).toBe(true);
  await expect(page.getByTestId('manuale-toggle-araldi')).toContainText('Attivo');
  // Spegnerlo non chiede nulla.
  await page.getByTestId('manuale-toggle-araldi').click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}').araldi)).toBe(false);
});

test('aprendo un personaggio le Competenze sono sempre chiuse e le Risorse aperte; Poteri parte chiusa e poi ricorda la scelta (v4.106.0, Competenze chiuse da v4.141.0)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    const m = JSON.parse(localStorage.getItem('scheda-interattiva:manuali') || '{}');
    localStorage.setItem('scheda-interattiva:manuali', JSON.stringify({ ...m, araldi: true }));
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.sezioniAperte = { addestramento: true, risorse: false };
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
  const aperte = () => page.evaluate(() => { const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1')); return r.personaggi[r.attivo].sezioniAperte || {}; });
  // Competenze: anche se salvate aperte, all'apertura tornano chiuse (v4.141.0).
  await expect.poll(async () => { const a = await aperte(); return `${a.addestramento}/${a.risorse}`; }).toBe('false/true');
  // Poteri: chiusa di base (nessun valore salvato), poi apri e ricorda.
  expect((await aperte()).poteriRisorse).toBeUndefined();
  await expect(page.getByTestId('poteri-risorse')).toBeHidden();
  await page.getByTestId('poteri-riquadro').locator('summary').click();
  await expect.poll(async () => (await aperte()).poteriRisorse).toBe(true);
  await apriScheda(page);
  await expect(page.getByTestId('poteri-risorse')).toBeVisible();
});
