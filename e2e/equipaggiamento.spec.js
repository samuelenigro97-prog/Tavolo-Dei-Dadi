// Sezione Inventario stile BG3: Zaino a sinistra, Equipaggiamento (paper doll + manichino generico) a destra su desktop; Equipaggiamento sopra su mobile.
import { test, expect } from '@playwright/test';
import { apriScheda, scrollaA } from './helpers.js';

test.describe('Inventario', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
    await scrollaA(page, 'h3', 'Inventario');
  });

  test('layout desktop BG3: Zaino a sinistra, Equipaggiamento con manichino generico a destra', async ({ page }) => {
    const zaino = page.getByTestId('pannello-zaino');
    const equip = page.getByTestId('pannello-equipaggiamento');
    const manichino = page.getByTestId('paperdoll-manichino');
    await expect(zaino).toBeVisible();
    await expect(equip).toBeVisible();
    await expect(manichino).toBeVisible();

    const [bZaino, bEquip] = await Promise.all([zaino.boundingBox(), equip.boundingBox()]);
    expect(bZaino).not.toBeNull();
    expect(bEquip).not.toBeNull();
    // Desktop: Zaino rigorosamente a sinistra, Equipaggiamento a destra
    expect(bZaino.x).toBeLessThan(bEquip.x);
    expect(Math.abs(bZaino.y - bEquip.y)).toBeLessThan(20);
  });

  test('layout mobile BG3: Equipaggiamento (paper doll) SOPRA e Zaino SOTTO', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await scrollaA(page, 'h3', 'Inventario');
    const zaino = page.getByTestId('pannello-zaino');
    const equip = page.getByTestId('pannello-equipaggiamento');
    const [bZaino, bEquip] = await Promise.all([zaino.boundingBox(), equip.boundingBox()]);
    expect(bZaino).not.toBeNull();
    expect(bEquip).not.toBeNull();
    // Mobile: Equipaggiamento sopra (y minore) e Zaino sotto
    expect(bEquip.y).toBeLessThan(bZaino.y);
  });

  test('Vaelion nella paper doll: slot corpo popolati e scambio Mantello Elfico / Protezione', async ({ page }) => {
    const equip = page.getByTestId('pannello-equipaggiamento');
    const zaino = page.getByTestId('pannello-zaino');

    await expect(equip.getByTestId('paperdoll-slot-armatura')).toContainText('Corazza a Piastre in Legnoferro');
    await expect(equip.getByTestId('paperdoll-slot-manoPrincipale')).toContainText('Sonaglio di zucca essiccata');
    await expect(equip.getByTestId('paperdoll-slot-manoSecondaria')).toContainText('Scudo in Legno');
    await expect(equip.getByTestId('paperdoll-slot-guanti')).toContainText('Guanti della Forza Orchesca');
    await expect(equip.getByTestId('paperdoll-slot-mantello')).toContainText('Mantello Elfico');

    // Mantello della Protezione parte nello zaino (non nello slot Mantello)
    const rigaProt = zaino.locator('tr.inventario-riga').filter({ hasText: 'Mantello della Protezione' });
    await expect(rigaProt).toHaveCount(1);

    // Equipaggiandolo dallo zaino avviene lo SCAMBIO: Protezione va in Mantello, Elfico torna nello zaino
    await rigaProt.locator('input[type="checkbox"]').click();
    await expect(equip.getByTestId('paperdoll-slot-mantello')).toContainText('Mantello della Protezione');
    await expect(zaino.locator('tr.inventario-riga').filter({ hasText: 'Mantello Elfico' })).toHaveCount(1);
    await expect(zaino.locator('tr.inventario-riga').filter({ hasText: 'Mantello della Protezione' })).toHaveCount(0);

    // Disequipaggiando dallo slot torna nello zaino e lo slot torna vuoto
    await equip.getByTestId('paperdoll-slot-mantello').locator('.paperdoll-slot-togli').click();
    await expect(equip.getByTestId('paperdoll-slot-mantello')).toHaveAttribute('data-slot-stato', 'vuoto');
    await expect(zaino.locator('tr.inventario-riga').filter({ hasText: 'Mantello della Protezione' })).toHaveCount(1);
  });

  test('tutti i filtri categoria e la ricerca dello zaino funzionano', async ({ page }) => {
    const zaino = page.getByTestId('pannello-zaino');
    await expect(zaino.getByPlaceholder(/Cerca nell'inventario/)).toBeVisible();
    await expect(zaino.getByRole('button', { name: 'Tutti i tipi', exact: true })).toBeVisible();
    await expect(zaino.getByRole('button', { name: 'Pozioni', exact: true })).toBeVisible();
  });

  test('un oggetto senza contenitore/effetto/utilizzi attivi mostra solo "⋯" e cestino, non 4 icone', async ({ page }) => {
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Antitossina' });
    await expect(riga.getByRole('button', { name: '⋯' })).toBeVisible();
    // Il gestore tooltip dell'app sposta title in data-app-tooltip mentre il
    // puntatore è sopra il tasto: il selettore accetta entrambi gli attributi.
    const contenitore = riga.locator('[title="Inserisci sotto-oggetti (rendi contenitore)"], [data-app-tooltip="Inserisci sotto-oggetti (rendi contenitore)"]');
    const effetti = riga.locator('[title="Configura gli effetti dell’oggetto"], [data-app-tooltip="Configura gli effetti dell’oggetto"]');
    await expect(contenitore).toHaveCount(0);
    await expect(effetti).toHaveCount(0);

    await riga.getByRole('button', { name: '⋯' }).click();
    await expect(contenitore).toBeVisible();
    await expect(effetti).toBeVisible();
    await expect(riga.locator('[title="Elimina"], [data-app-tooltip="Elimina"]')).toBeVisible();
  });

  test('anche un oggetto con un effetto attivo apre e chiude le icone dal "⋯" (v4.98.0)', async ({ page }) => {
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Perla del Potere' });
    const altro = riga.getByRole('button', { name: '⋯' });
    await expect(altro).toBeVisible();
    // Il gestore tooltip dell'app sposta title in data-app-tooltip mentre il
    // puntatore è sopra il tasto: il selettore accetta entrambi gli attributi.
    const contenitore = riga.locator('[title="Inserisci sotto-oggetti (rendi contenitore)"], [data-app-tooltip="Inserisci sotto-oggetti (rendi contenitore)"]');
    const effetti = riga.locator('[title="Configura gli effetti dell’oggetto"], [data-app-tooltip="Configura gli effetti dell’oggetto"]');
    await expect(contenitore).toHaveCount(0);
    await altro.click();
    await expect(contenitore).toBeVisible();
    await expect(effetti).toBeVisible();
    await expect(riga.locator('[title="Elimina"], [data-app-tooltip="Elimina"]')).toBeVisible();
    await altro.click();
    await expect(contenitore).toHaveCount(0);
  });

  test('il Mantello Elfico ha l\u2019effetto programmato nello slot Mantello: vantaggio a Furtività e sintonia attiva', async ({ page }) => {
    const slotMantello = page.getByTestId('paperdoll-slot-mantello');
    await expect(slotMantello).toContainText('Mantello Elfico');
    await expect(slotMantello).toContainText('●');
    await slotMantello.locator('.paperdoll-slot-trigger').click();
    const dettaglio = page.getByTestId('paperdoll-dettaglio');
    const select = dettaglio.locator('select[aria-label="Effetto"]');
    await expect(select).toHaveValue('vantaggio_furtivita');
    await expect(select.locator('option:checked')).toHaveText(/Vantaggio alle prove di Furtività/);
    await expect(dettaglio).toContainText('●');
  });

  test('il tasto ✎ rinomina l\'oggetto (v4.98.0)', async ({ page }) => {
    const riga = page.locator('tr.inventario-riga').filter({ hasText: 'Antitossina' });
    await riga.getByRole('button', { name: '⋯' }).click();
    page.once('dialog', (d) => d.accept('Antitossina del Druido'));
    await riga.getByRole('button', { name: 'Rinomina l\'oggetto' }).click();
    await expect(page.locator('tr.inventario-riga').filter({ hasText: 'Antitossina del Druido' })).toHaveCount(1);
  });

  test('tutti gli oggetti con effetto di gioco mostrano l\u2019Effetto SRD 2014 e le pozioni hanno rilevamento uniforme (v4.136.4)', async ({ page }) => {
    const rigaDi = (nome) => page.locator('tr.inventario-riga').filter({ has: page.locator('.oggetto-nome', { hasText: nome }) }).first();
    const dettaglioDi = (nome) => rigaDi(nome).locator('xpath=following-sibling::tr[1]');

    // Oggetto non-pozione nello zaino
    const detBorsa = dettaglioDi('Borsa da Erborista');
    await expect(detBorsa.locator('select[aria-label="Effetto"]')).toHaveValue('borsa_erborista');
    await expect(detBorsa).not.toContainText('richiede sintonia');

    // Oggetti indossati negli slot della paper doll: effetto SRD 2014 verificabile aprendo il dettaglio dello slot
    for (const [slotId, effAtteso] of [
      ['armatura', 'armatura_corazza_piastre'],
      ['manoSecondaria', 'scudo_ca_2'],
      ['manoPrincipale', 'focus_druidico'],
    ]) {
      await page.getByTestId(`paperdoll-slot-${slotId}`).locator('.paperdoll-slot-trigger').click();
      const det = page.getByTestId('paperdoll-dettaglio');
      await expect(det.locator('select[aria-label="Effetto"]')).toHaveValue(effAtteso);
      await expect(det).not.toContainText('richiede sintonia');
    }

    // Tutte le pozioni e consumabili analoghi nello zaino
    for (const [nome, effAtteso] of [
      ['Pozione di Guarigione', 'pozione_guarigione'],
      ['Pozione di Resistenza al Freddo', 'resistenza_freddo_1h'],
      ['Pozione di Respirare sott', 'respirare_sottacqua_1h'],
      ['Antitossina', 'antitossina_1h'],
      ['Unguento di Resistenza al Veleno', 'unguento_resistenza_veleno'],
    ]) {
      const riga = rigaDi(nome);
      await expect(riga.locator('.icona-fantasy-badge').first()).toHaveAttribute('data-icona', 'pozione');
      // v4.141.14: niente tasto Bevi — l'icona dell'oggetto è l'azione.
      await expect(riga.getByRole('button', { name: 'Bevi', exact: true })).toHaveCount(0);
      await expect(riga.getByTestId('icona-azione-oggetto')).toBeVisible();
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
  await scrollaA(page, 'h3', 'Inventario');
  const riga = (nome) => page.locator('tr.inventario-riga').filter({ has: page.locator('.oggetto-nome', { hasText: nome }) });
  await expect(riga('Scudo in Legnoferro').getByTestId('oggetto-ca')).toHaveText('(CA +2)');
  await expect(riga('Anello di Protezione').getByTestId('oggetto-ca')).toHaveText('(CA +1)');
  await expect(riga('Armatura di cuoio +1').getByTestId('oggetto-ca')).toHaveText('(CA +12)');
  // Corazza equipaggiata nello slot Armatura: mostra (CA +14) senza doppione nel nome.
  const slotArm = page.getByTestId('paperdoll-slot-armatura');
  await expect(slotArm.getByTestId('oggetto-ca')).toHaveText('(CA +14)');
  await expect(slotArm.locator('.oggetto-nome')).toHaveText('Corazza a Piastre in Legnoferro');
  // Oggetti senza CA: niente parentesi.
  await expect(riga('Antitossina').getByTestId('oggetto-ca')).toHaveCount(0);
  // Catalogo: cercando "legnoferro" si propone lo scudo.
  const { NOMI_OGGETTI } = await import('../src/data/dati5e.js');
  expect(NOMI_OGGETTI).toContain('Scudo in Legnoferro');
});
