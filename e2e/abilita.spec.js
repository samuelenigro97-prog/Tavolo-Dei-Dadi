// Abilità: niente tasto ℹ️ separato; il click sul nome (o sul bonus) TIRA la
// prova, il click sul cerchietto cambia solo la competenza senza tirare
// (comportamento ripristinato in v4.140.8 su richiesta di Samuele: da
// v4.140.5 il click sul bonus cambiava la competenza e il tiro al click
// era sparito).
import { test, expect } from '@playwright/test';
import { apriScheda } from './helpers.js';

test.describe('Abilità', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
  });

  test('non esiste più il bottone ℹ️ accanto alle abilità', async ({ page }) => {
    const infoBtns = page.getByRole('button', { name: 'ℹ️' });
    await expect(infoBtns).toHaveCount(0);
  });

  test('cliccare sul nome di un\'abilità tira la prova (banner in barra)', async ({ page }) => {
    const nome = page.locator('.skill-nome', { hasText: 'Percezione' }).first();
    await nome.scrollIntoViewIfNeeded();
    await nome.click();
    const banner = page.locator('.barra-tiro');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText(/Percezione/);
  });

  test('cliccare sul cerchietto cambia la competenza senza tirare', async ({ page }) => {
    // Riga Acrobazia di Vaelion: parte non competente (○).
    const riga = page.locator('.tirabile', { has: page.locator('.skill-nome', { hasText: 'Acrobazia' }) }).first();
    await riga.scrollIntoViewIfNeeded();
    const pallino = riga.locator('span').filter({ hasText: /^○$/ }).first();
    await expect(pallino).toBeVisible();
    await pallino.click();
    // Ora è competente (●) e nessun tiro è partito.
    await expect(riga.locator('span').filter({ hasText: /^●$/ }).first()).toBeVisible();
    await expect(page.locator('.barra-tiro')).toHaveCount(0);
  });
});
