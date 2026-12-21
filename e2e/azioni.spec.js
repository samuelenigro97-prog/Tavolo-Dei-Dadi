// Sezione Azioni: badge di turno sempre visibili; Movimento, tattiche e
// Copertura in UNA riga sempre visibile (v4.141.13, niente «Altre opzioni»).
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.describe('Sezione Azioni', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
  });

  test('Azione/Bonus/Reazione/Nuovo Turno sono sempre visibili', async ({ page }) => {
    // Stato di partenza (PG appena caricato): nessuna azione ancora usata, quindi tutti "🟢".
    await expect(page.getByRole('button', { name: 'Azione 🟢', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Azione Bonus 🟢', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reazione 🟢', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: /^Nuovo Turno/ })).toBeVisible();
  });

  test('Movimento, Interazione Oggetto, Tattiche e Copertura sono in una riga unica, senza «Altre opzioni»', async ({ page }) => {
    await expect(page.getByText(/Altre opzioni/)).toHaveCount(0);
    const riga = page.locator('.azioni-riga-unica');
    await expect(riga).toBeVisible();
    await expect(riga.getByText(/Movimento:/)).toBeVisible();
    await expect(riga.getByRole('button', { name: /Interazione Oggetto/ })).toBeVisible();
    await expect(riga.getByRole('button', { name: /^Schiva$/ })).toBeVisible();
    await expect(riga.getByText(/Copertura:/)).toBeVisible();
    // I tre gruppi stanno nella stessa banda orizzontale (centri allineati).
    const gruppi = riga.locator('.azioni-gruppo');
    await expect(gruppi).toHaveCount(3);
    const boxes = [];
    for (let i = 0; i < 3; i++) boxes.push(await gruppi.nth(i).boundingBox());
    const centri = boxes.map((b) => b.y + b.height / 2);
    expect(Math.max(...centri) - Math.min(...centri)).toBeLessThan(30);
  });

  test('il pallino dell\'Azione passa da verde a rosso al click', async ({ page }) => {
    const azione = page.getByRole('button', { name: /^Azione (🟢|🔴)$/u });
    await expect(azione).toContainText('🟢');
    await azione.click();
    await expect(azione).toContainText('🔴');
  });
});
