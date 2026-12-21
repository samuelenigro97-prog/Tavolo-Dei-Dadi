// Comportamento generico delle sezioni collassabili (<details class="sezione">):
// gli angoli decorati devono restare visibili E nella posizione giusta anche
// a sezione chiusa. Regressione già capitata due volte in questa sessione:
// prima sparivano del tutto, poi (fix incompleto) restavano ma capovolti
// (gli angoli "bottom" finivano sopra quelli "top").
import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { apriScheda } from './helpers.js';

const versioneInSorgente = /const APP_VERSION = '([^']+)'/.exec(readFileSync('src/App.jsx', 'utf8'))?.[1];

test.describe('Sezioni: angoli decorati', () => {
  test.beforeEach(async ({ page }) => {
    await apriScheda(page);
  });

  test('gli angoli restano nell\'ordine giusto (top sopra, bottom sotto) quando la sezione è chiusa', async ({ page }) => {
    const dettaglio = page.locator('details.sezione').filter({ hasText: 'Compagni, famigli ed evocazioni' });
    await dettaglio.locator('summary').click();
    await expect(dettaglio).not.toHaveAttribute('open');

    const box = await dettaglio.evaluate((d) => {
      const wrapper = d.parentElement;
      const angoli = Array.from(wrapper.querySelectorAll(':scope > .angolo-ornamento'));
      const rects = angoli.map((a) => ({ cls: a.className, top: a.getBoundingClientRect().top }));
      return rects;
    });

    const tl = box.find((b) => b.cls.includes('angolo-tl'));
    const bl = box.find((b) => b.cls.includes('angolo-bl'));
    expect(tl).toBeTruthy();
    expect(bl).toBeTruthy();
    // L'angolo in alto deve stare sopra (coordinata Y minore) di quello in basso.
    expect(tl.top).toBeLessThan(bl.top);
  });

  test('gli angoli sono visibili (non display:none) a sezione chiusa', async ({ page }) => {
    const dettaglio = page.locator('details.sezione').filter({ hasText: 'Compagni, famigli ed evocazioni' });
    await dettaglio.locator('summary').click();

    const displays = await dettaglio.evaluate((d) => {
      const wrapper = d.parentElement;
      return Array.from(wrapper.querySelectorAll(':scope > .angolo-ornamento')).map((a) => getComputedStyle(a).display);
    });
    expect(displays.length).toBe(4);
    expect(displays.every((d) => d !== 'none')).toBe(true);
  });

  test('i campi dell\'anagrafica e le rispettive etichette sono perfettamente allineati a filo a sinistra (diff 0px) e hanno i colori scambiati (v4.141.11)', async ({ page }) => {
    const { rows: measurements, inkColor, inkDimColor } = await page.evaluate(() => {
      const probe = (cssVar) => {
        const el = document.createElement('span');
        el.style.color = `var(${cssVar})`;
        document.body.appendChild(el);
        const col = getComputedStyle(el).color;
        el.remove();
        return col;
      };
      const inkColor = probe('--c-ink');
      const inkDimColor = probe('--c-ink-dim');
      const rows = [];
      document.querySelectorAll('.campi-anagrafica').forEach((row) => {
        const cols = [];
        row.querySelectorAll(':scope > div').forEach((col, colIdx) => {
          const box = col.querySelector('.campo-modulo-box');
          const label = col.querySelector('.campo-modulo-label');
          const content = box ? (box.querySelector('select') || box.firstElementChild || box) : null;
          const labelRect = label?.getBoundingClientRect();
          const contentRect = content?.getBoundingClientRect();
          const peText = col.classList.contains('campo-pe') ? box?.querySelector('span') : null;
          cols.push({
            colIdx,
            diff: Math.abs((contentRect?.x ?? 0) - (labelRect?.x ?? 0)),
            labelColor: label ? getComputedStyle(label).color : null,
            valueColor: (peText || content) ? getComputedStyle(peText || content).color : null,
          });
        });
        rows.push(cols);
      });
      return { rows, inkColor, inkDimColor };
    });

    expect(inkColor).not.toBe(inkDimColor);
    for (const cols of measurements) {
      for (const col of cols) {
        expect(col.diff).toBeLessThan(0.5);
        expect(col.labelColor).toBe(inkColor);
        expect(col.valueColor).toBe(inkDimColor);
      }
    }
  });

  test('i 4 riquadri vitali (Competenza, Iniziativa, Velocità, Sfinimento) hanno la stessa altezza dei 4 riquadri sotto (Visione, Percezione, Resistenze, Condizioni)', async ({ page }) => {
    const heights = await page.evaluate(() => {
      const getH = (text) => {
        const needle = text.toLowerCase();
        const el = Array.from(document.querySelectorAll('.vital-box')).find((b) => b.textContent.toLowerCase().includes(needle));
        return el ? Math.round(el.getBoundingClientRect().height) : null;
      };
      return {
        comp: getH('BONUS COMPETENZA'),
        iniz: getH('INIZIATIVA'),
        vel: getH('VELOCITÀ'),
        sfin: getH('SFINIMENTO'),
        vis: getH('VISIONE'),
        perc: getH('PERCEZIONE PASSIVA'),
        res: getH('RESISTENZE'),
        cond: getH('CONDIZIONI'),
      };
    });

    expect(heights.comp).toBeTruthy();
    expect(heights.vis).toBeTruthy();
    expect(heights.comp).toBe(heights.iniz);
    expect(heights.iniz).toBe(heights.vel);
    expect(heights.vel).toBe(heights.sfin);
    expect(Math.abs(heights.comp - heights.vis)).toBeLessThanOrEqual(2);
  });

  test('versione dell’app: assente dal titolo del menù principale e dall’intestazione, presente nel watermark in basso a destra (v4.141.6)', async ({ page }) => {
    expect(versioneInSorgente).toBeTruthy();

    // Nell'intestazione desktop non deve esserci il numero di versione
    const headerTitle = await page.locator('.selettore-personaggio-desktop').textContent();
    expect(headerTitle).toContain('Tavolo dei Dadi');
    expect(headerTitle).not.toMatch(/v\d+\.\d+/);

    // Il menu iniziale / home può essere già aperto all'avvio oppure aperto tramite 🏠
    const menuIniziale = page.locator('[data-testid="menu-iniziale"]');
    if (!(await menuIniziale.isVisible())) {
      await page.locator('.btn-header-azione:has-text("🏠")').first().click();
    }
    await expect(menuIniziale).toBeVisible();

    // Nel titolo del menu principale resta solo «Tavolo dei Dadi», senza versione accanto
    await expect(menuIniziale.locator('h1')).toHaveText('Tavolo dei Dadi');
    await expect(menuIniziale.locator('.app-version')).toHaveCount(0);

    // Resta invece il marcatore versione in basso a destra con la versione corrente
    const watermark = page.locator('.versione-watermark-discreta');
    await expect(watermark).toBeVisible();
    await expect(watermark).toHaveText(`v${versioneInSorgente}`);
    const pos = await watermark.evaluate((el) => {
      const r = el.getBoundingClientRect();
      return {
        rightDist: window.innerWidth - r.right,
        bottomDist: window.innerHeight - r.bottom,
      };
    });
    expect(pos.rightDist).toBeLessThanOrEqual(24);
    expect(pos.bottomDist).toBeLessThanOrEqual(24);
  });

  test('scheda PF: numerino flottante +1/-1 non viene tagliato dal bordo superiore e ha z-index 100', async ({ page }) => {
    const riquadroPf = page.locator('.riquadro-pf');
    await expect(riquadroPf).toBeVisible();

    const verificaFlottante = async (etichettaPulsante, testoAtteso, classeTipo) => {
      await riquadroPf.getByRole('button', { name: etichettaPulsante, exact: true }).click();
      const floatEl = riquadroPf.locator('.floating-combat-number');
      await expect(floatEl).toHaveText(testoAtteso);
      await expect(floatEl).toHaveClass(new RegExp(classeTipo));

      // Attende metà animazione (~300ms) quando il numerino sale sopra il bordo superiore della scheda PF.
      await page.waitForTimeout(300);

      const info = await floatEl.evaluate((el) => {
        const pf = el.closest('.riquadro-pf');
        const csEl = getComputedStyle(el);
        const csPf = getComputedStyle(pf);
        const clippingAncestors = [];
        for (let cur = el.parentElement; cur && cur !== document.documentElement; cur = cur.parentElement) {
          const ovY = getComputedStyle(cur).overflowY;
          if (ovY === 'hidden' || ovY === 'clip' || ovY === 'scroll' || ovY === 'auto') {
            clippingAncestors.push({ tag: cur.tagName, cls: cur.className, overflowY: ovY });
          }
        }
        const vitalBoxOverflow = Array.from(document.querySelectorAll('.vital-box')).map((b) => getComputedStyle(b).overflow);
        const rectEl = el.getBoundingClientRect();
        const rectPf = pf.getBoundingClientRect();
        return {
          elZIndex: csEl.zIndex,
          pfZIndex: csPf.zIndex,
          pfOverflow: csPf.overflow,
          clippingAncestors,
          vitalBoxAllHidden: vitalBoxOverflow.length > 0 && vitalBoxOverflow.every((o) => o === 'hidden'),
          rectEl: { top: rectEl.top, bottom: rectEl.bottom, width: rectEl.width, height: rectEl.height },
          rectPfTop: rectPf.top,
        };
      });

      expect(info.pfOverflow).toBe('visible');
      expect(info.elZIndex).toBe('100');
      expect(info.pfZIndex).toBe('100');
      expect(info.clippingAncestors).toEqual([]);
      expect(info.vitalBoxAllHidden).toBe(true);
      expect(info.rectEl.width).toBeGreaterThan(0);
      expect(info.rectEl.height).toBeGreaterThan(0);
      expect(info.rectEl.top).toBeGreaterThanOrEqual(0);
      expect(info.rectEl.top).toBeLessThan(info.rectPfTop);
    };

    await verificaFlottante('-1', '-1', 'floating-combat-danno');
    await verificaFlottante('+1', '+1', 'floating-combat-cura');
  });
});


