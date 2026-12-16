// Sezione Inventario (già Equipaggiamento): filtri in una riga, vista e tipo come gruppi distinti.
import { test, expect } from '@playwright/test';
import { apriScheda, scrollaA } from './helpers.js';

test.describe('Inventario', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
  });

  test('la vista (Tutti/Indossati/Zaino) e il tipo (Tutti i tipi/Armi/Pozioni...) hanno due gruppi di filtri distinti', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Indossati', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Zaino', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tutti i tipi', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Pozioni', exact: true })).toBeVisible();
  });

  test('tutti i filtri e la ricerca stanno sulla stessa riga', async ({ page }) => {
    const ricerca = page.getByPlaceholder(/Cerca nell'inventario/);
    const tutti = page.getByRole('button', { name: 'Indossati', exact: true });
    const [rRicerca, rTutti] = await Promise.all([ricerca.boundingBox(), tutti.boundingBox()]);
    expect(rRicerca).not.toBeNull();
    expect(rTutti).not.toBeNull();
    // Su schermo desktop devono stare alla stessa altezza (± piccola tolleranza).
    expect(Math.abs(rRicerca.y - rTutti.y)).toBeLessThan(10);
  });

  test('un oggetto senza contenitore/effetto/utilizzi attivi mostra solo "⋯" e cestino, non 4 icone', async ({ page }) => {
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Antitossina' });
    await expect(riga.getByRole('button', { name: '⋯' })).toBeVisible();
    // Icone vettoriali (non più emoji): si riconoscono dal titolo.
    const contenitore = riga.getByTitle('Inserisci sotto-oggetti (rendi contenitore)');
    const effetti = riga.getByTitle('Configura gli effetti dell’oggetto');
    await expect(contenitore).toHaveCount(0);
    await expect(effetti).toHaveCount(0);

    await riga.getByRole('button', { name: '⋯' }).click();
    await expect(contenitore).toBeVisible();
    await expect(effetti).toBeVisible();
    await expect(riga.getByTitle('Elimina')).toBeVisible();
  });

  test('anche un oggetto con un effetto attivo apre e chiude le icone dal "⋯" (v4.98.0)', async ({ page }) => {
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Perla del Potere' });
    const altro = riga.getByRole('button', { name: '⋯' });
    await expect(altro).toBeVisible();
    const contenitore = riga.getByTitle('Inserisci sotto-oggetti (rendi contenitore)');
    const effetti = riga.getByTitle('Configura gli effetti dell’oggetto');
    await expect(contenitore).toHaveCount(0);
    await altro.click();
    await expect(contenitore).toBeVisible();
    await expect(effetti).toBeVisible();
    await expect(riga.getByTitle('Elimina')).toBeVisible();
    await altro.click();
    await expect(contenitore).toHaveCount(0);
  });

  test('il Mantello Elfico ha l\u2019effetto programmato: riga Effetto con vantaggio a Furtività e sintonia attiva', async ({ page }) => {
    // Vaelion lo indossa ed è in sintonia: come per Guanti e Perla, la sua
    // riga deve mostrare l'effetto meccanico (prima non ne aveva nessuna:
    // l'effetto non era programmato).
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Mantello Elfico' });
    await expect(riga).toHaveCount(1);
    // La riga Effetto è la <tr> subito sotto quella dell'oggetto.
    const rigaEffetto = riga.locator('xpath=following-sibling::tr[1]');
    const select = rigaEffetto.locator('select').first();
    await expect(select).toHaveValue('vantaggio_furtivita');
    await expect(select.locator('option:checked')).toHaveText(/Vantaggio alle prove di Furtività/);
    // Indossato e in sintonia: il pallino dell'effetto attivo è pieno.
    await expect(rigaEffetto).toContainText('●');
  });

  test('il tasto ✎ rinomina l\'oggetto (v4.98.0)', async ({ page }) => {
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Antitossina' });
    await riga.getByRole('button', { name: '⋯' }).click();
    page.once('dialog', (d) => d.accept('Antitossina del Druido'));
    await riga.getByRole('button', { name: 'Rinomina l\'oggetto' }).click();
    await expect(page.locator('tr.inventario-riga').filter({ hasText: 'Antitossina del Druido' })).toHaveCount(1);
  });

  test('tutti gli oggetti con effetto di gioco mostrano la riga Effetto SRD 2014 e le pozioni hanno rilevamento uniforme (v4.136.4)', async ({ page }) => {
    const rigaDi = (nome) => page.locator('tr.inventario-riga').filter({ has: page.locator('.oggetto-nome', { hasText: nome }) }).first();
    const dettaglioDi = (nome) => rigaDi(nome).locator('xpath=following-sibling::tr[1]');

    // Oggetti non-pozione segnalati da Samuele: devono avere riga Effetto, SENZA "Richiede sintonia".
    for (const [nome, effAtteso] of [
      ['Borsa da Erborista', 'borsa_erborista'],
      ['Corazza a Piastre in Legnoferro', 'armatura_corazza_piastre'],
      ['Scudo in Legno', 'scudo_ca_2'],
      ['Sonaglio di zucca essiccata', 'focus_druidico'],
    ]) {
      const det = dettaglioDi(nome);
      await expect(det.locator('select[aria-label="Effetto"]')).toHaveValue(effAtteso);
      await expect(det).not.toContainText('richiede sintonia');
    }

    // Tutte le pozioni e consumabili analoghi: icona pozione, azione Bevi, riga Effetto e riga Utilizzi (Consumabile).
    for (const [nome, effAtteso] of [
      ['Pozione di Guarigione', 'pozione_guarigione'],
      ['Pozione di Resistenza al Freddo', 'resistenza_freddo_1h'],
      ['Pozione di Respirare sott', 'respirare_sottacqua_1h'],
      ['Antitossina', 'antitossina_1h'],
      ['Unguento di Resistenza al Veleno', 'unguento_resistenza_veleno'],
    ]) {
      const riga = rigaDi(nome);
      await expect(riga.locator('.icona-fantasy-badge').first()).toHaveAttribute('data-icona', 'pozione');
      await expect(riga.getByRole('button', { name: 'Bevi', exact: true })).toBeVisible();
      const det = dettaglioDi(nome);
      await expect(det.locator('select[aria-label="Effetto"]')).toHaveValue(effAtteso);
      await expect(det.locator('select[aria-label="Ricarica"]')).toHaveValue('consumabile');
    }

    // Il filtro "Pozioni" include tutte e 5 le voci consumabili di Vaelion.
    await page.getByRole('button', { name: 'Pozioni', exact: true }).click();
    await expect(page.locator('tr.inventario-riga')).toHaveCount(5);
  });
});

test('la CA degli oggetti compare tra parentesi e lo Scudo in Legnoferro è nel catalogo (v4.103.0)', async ({ page }) => {
  await apriScheda(page);
  await page.evaluate(() => {
    const r = JSON.parse(localStorage.getItem('scheda-interattiva:v1'));
    const pg = r.personaggi[r.attivo];
    pg.inventario.push(
      { id: 't-scudo', nome: 'Scudo in Legnoferro', qta: 1, peso: 3, equip: false },
      { id: 't-anello', nome: 'Anello di Protezione', qta: 1, peso: 0, equip: false, effettoMeccanico: 'classe_armatura_tiri_salvezza_1' },
      { id: 't-cuoio', nome: 'Armatura di cuoio +1', qta: 1, peso: 5, equip: false, categoria: 'Armatura' },
    );
    localStorage.setItem('scheda-interattiva:v1', JSON.stringify(r));
  });
  await apriScheda(page);
  await scrollaA(page, 'h3', 'Equipaggiamento');
  const riga = (nome) => page.locator('tr.inventario-riga').filter({ has: page.locator('.oggetto-nome', { hasText: nome }) });
  await expect(riga('Scudo in Legnoferro').getByTestId('oggetto-ca')).toHaveText('(CA +2)');
  await expect(riga('Anello di Protezione').getByTestId('oggetto-ca')).toHaveText('(CA +1)');
  await expect(riga('Armatura di cuoio +1').getByTestId('oggetto-ca')).toHaveText('(CA +12)');
  // La CA scritta a mano nel nome "(CA 14)" si legge da lì e si mostra sempre come "CA +14", senza doppione.
  await expect(riga('Corazza a Piastre in Legnoferro').getByTestId('oggetto-ca')).toHaveText('(CA +14)');
  await expect(riga('Corazza a Piastre in Legnoferro').locator('.oggetto-nome')).toHaveText('Corazza a Piastre in Legnoferro');
  // Oggetti senza CA: niente parentesi.
  await expect(riga('Antitossina').getByTestId('oggetto-ca')).toHaveCount(0);
  // Catalogo: cercando "legnoferro" si propone lo scudo.
  const { NOMI_OGGETTI } = await import('../src/data/dati5e.js');
  expect(NOMI_OGGETTI).toContain('Scudo in Legnoferro');
});
