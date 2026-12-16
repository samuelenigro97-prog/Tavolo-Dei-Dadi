# 🎲 Tavolo dei Dadi

[![Licenza MIT](https://img.shields.io/github/license/samuelenigro97-prog/Tavolo-Dei-Dadi)](LICENSE.md)
[![CI](https://github.com/samuelenigro97-prog/Tavolo-Dei-Dadi/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/samuelenigro97-prog/Tavolo-Dei-Dadi/actions/workflows/ci.yml)
[![Deploy](https://github.com/samuelenigro97-prog/Tavolo-Dei-Dadi/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/samuelenigro97-prog/Tavolo-Dei-Dadi/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/samuelenigro97-prog/Tavolo-Dei-Dadi?display_name=tag&sort=semver)](https://github.com/samuelenigro97-prog/Tavolo-Dei-Dadi/releases)

Scheda del personaggio D&D 5e interattiva con tiratore di dadi integrato, nel
formato della scheda ufficiale 2024, tema "vecchio manuale" (chiaro o scuro).
Provala online: <https://samuelenigro97-prog.github.io/Tavolo-Dei-Dadi/>.

La scheda È l'interfaccia: **1 click modifica un valore, tieni premuto (o
doppio click/tap) tira il dado**.

<p>
  <img src="docs/screenshots/scheda-chiara.png" alt="Tavolo dei Dadi, tema chiaro" width="49%">
  <img src="docs/screenshots/scheda-scura.png" alt="Tavolo dei Dadi, tema scuro" width="49%">
</p>

## Cosa fa

- Tutti i tiri 5e: prove di caratteristica, tiri salvezza, 18 abilità (con
  competenza e maestria), iniziativa, attacchi e danni con dettaglio dei dadi
  (sul critico i dadi raddoppiano, il modificatore no), attacco con
  incantesimo (con CD calcolata), dadi vita, TS contro morte.
- Selettore Normale / Vantaggio / Svantaggio valido per ogni tiro di d20.
- Dado libero (d4–d100) ed espressioni a piacere tipo `3d6+2`.
- Sezioni complete: incantesimi (slot cliccabili, trucchetti separati,
  preparati in evidenza), privilegi e tratti, talenti, equipaggiamento con
  contenitori/effetti/sintonia, risorse di classe, poteri homebrew,
  Trasformazioni (Forma Selvatica/Metamorfosi con catalogo di creature),
  combat tracker, diario di sessione, lingue, denari, note.
- Regole 2014 e 2024 selezionabili (`5.0`/`5.5`), incluso lo sfinimento.
- Temi grafici multipli ("Luoghi": Taverna, Mare, Montagna...) con audio
  d'ambiente opzionale, oltre al chiaro/scuro automatico giorno/notte.
- **Più personaggi**: selettore in alto con Nuovo / Duplica / Elimina; ogni
  PG si salva da solo in `localStorage`. Quattro personaggi d'esempio già
  pronti al primo avvio.
- Import automatico della scheda da PDF (via un Worker Cloudflare che usa
  l'API Anthropic) oppure Esporta/Importa JSON per portare una scheda su un
  altro dispositivo.
- Condivisione di una scheda in sola lettura tramite codice stanza.
- PWA installabile: dopo la prima visita funziona anche offline (tranne
  l'import da PDF, che richiede la rete).
- Ottimizzata per desktop e mobile touch.

## Avvio

```bash
npm install
npm run dev
```

L'app è su <http://localhost:5173>. Non serve nessuna chiave/API per usarla:
l'unica funzione che richiede rete è l'import automatico da PDF, che punta a
un endpoint esterno (Worker Cloudflare) configurabile da menu o da
`VITE_TRANSCRIBE_URL` — senza configurarlo, tutto il resto funziona lo stesso
(si può sempre importare/esportare JSON).

## Test

```bash
npm test          # unitari (Node test runner)
npm run test:e2e  # end-to-end (Playwright, un file per sezione della scheda)
npm run lint       # ESLint
```

### Verificare prima di proporre una modifica

```bash
npm ci
npm run lint && npm test && npm run build
npm run test:e2e   # se la modifica tocca l'interfaccia
```

Gli stessi controlli girano su GitHub (workflow **CI**, `.github/workflows/ci.yml`)
a ogni pull request verso `main` e a ogni push su `main`: lint, test unitari,
build, smoke test (l'app costruita si apre in Chromium senza errori JS) ed e2e.

- **Spunta verde** sulla PR o sul commit: tutti i controlli sono passati.
- **Croce rossa**: almeno un controllo è fallito. Il dettaglio è nella scheda
  *Actions*; se falliscono gli e2e, il report di Playwright è allegato alla run.

Il sito su GitHub Pages si aggiorna solo dopo una CI verde su `main`
(`deploy.yml` parte al termine della CI e pubblica esattamente quel commit):
con la croce rossa resta online la versione precedente.

## Privacy e servizi terzi

Tavolo dei Dadi non usa cookie di tracciamento né strumenti di analisi: schede e dati restano sul dispositivo dell'utente (localStorage), e la sincronizzazione è opzionale e attivata dall'utente. Alcune funzioni opzionali usano servizi esterni:

- **Codice QR di condivisione stanza**: generato da [api.qrserver.com](https://api.qrserver.com), che riceve il link della stanza.
- **Avatar predefiniti**: generati da [api.dicebear.com](https://api.dicebear.com).
- **Importazione schede da PDF o immagini** (solo se configurata dall'utente): il file passa dal Cloudflare Worker dell'utente e dal servizio di intelligenza artificiale scelto — Google Gemini (consigliato) o Anthropic (fallback) — che lo riceve per la trascrizione.
- **Sincronizzazione stanze e trascrizione**: tramite lo stesso Cloudflare Worker.

Se non usi queste funzioni, nessun dato viene inviato a terzi. La stessa dichiarazione è nelle Note legali dentro l'app.

## Stack

React 18 + Vite per il frontend, **niente backend locale**: la UI vive
soprattutto in `src/App.jsx`, con una parte crescente di moduli estratti in
`src/ui/`, `src/rules/`, `src/data/`, `src/dati/` e `src/utils/`.

Per le convenzioni di sviluppo, la struttura dei moduli e le regole di
dominio D&D vedi [CLAUDE.md](./CLAUDE.md); per lo stato dei lavori e la
roadmap vedi [docs/BACKLOG.md](./docs/BACKLOG.md).
