# Import da PDF con l'IA — Cloudflare Worker

Questo piccolo servizio riceve un PDF di scheda D&D 5e e restituisce il JSON del
personaggio, così l'app può importarlo (pulsante **🤖 Importa da PDF (IA)**).
Serve perché un sito statico (GitHub Pages) non può tenere al sicuro una chiave
API: la chiave vive qui, nel Worker.

È gratuito per un uso personale (piano free di Cloudflare Workers).

## Cosa Ti Serve
- Un account [Cloudflare](https://dash.cloudflare.com/sign-up) (gratis).
- Una **chiave di Google Gemini, GRATIS** (consigliata): vai su <https://aistudio.google.com/apikey>,
  accedi con un account Google e premi **Create API key**. Niente carta di credito. Legge immagini e
  PDF (anche a più pagine) molto meglio dei modelli gratuiti di Cloudflare. Il nome del segreto è
  `GEMINI_API_KEY`. Nel piano gratuito Google può usare i contenuti per migliorare i suoi prodotti:
  per una scheda di D&D va bene.
  - Alternativa a pagamento: una chiave API Anthropic (`ANTHROPIC_API_KEY`, <https://console.anthropic.com/>).
  - Senza nessuna chiave restano le immagini via Workers AI (gratis ma meno precise) o Ollama.
- Node.js installato (per il comando `npx wrangler`).

L'ordine dei fornitori è: **Gemini** (se c'è `GEMINI_API_KEY`) → Workers AI → Ollama → Anthropic.
Se uno fallisce si passa al successivo. Se Google cambia i nomi dei modelli il Worker li cerca da solo;
per forzarne uno imposta `GEMINI_MODEL` (es. `gemini-3.8-flash`).

## Opzione A — Dal Sito Cloudflare (Senza Terminale, Consigliata)

1. Vai su <https://dash.cloudflare.com> → **Workers & Pages** → **Create** →
   **Create Worker**. Dai un nome (es. `tavolo-dei-dadi-transcribe`) → **Deploy**.
2. **Edit code**: cancella il codice di esempio, incolla tutto il contenuto di
   `worker/transcribe-worker.js` (questo file del progetto) → **Deploy**.
3. **Settings → Variables and Secrets → Add**:
   - tipo **Secret**, nome `GEMINI_API_KEY` (o `ANTHROPIC_API_KEY`), valore = la tua chiave API. Salva.
   - (opzionale) tipo **Text**, nome `ALLOW_ORIGIN`, valore
     `https://TUOUTENTE.github.io` per limitarlo al tuo sito.
4. In alto trovi l'URL del Worker (es.
   `https://tavolo-dei-dadi-transcribe.TUONOME.workers.dev`). Copialo.
5. Nell'app: sezione *Importa / esporta scheda* → *⚙️ Configura import da PDF (IA)*
   → incolla l'URL. Fatto: il pulsante **🤖 Importa da PDF** ora funziona.

## Opzione B — Da Terminale (Wrangler)

```bash
cd worker
npx wrangler login                       # 1) accedi (apre il browser)
npx wrangler secret put GEMINI_API_KEY    # 2) incolla la chiave API (nascosta)
npx wrangler deploy                       # 3) pubblica
```

Wrangler stampa l'URL pubblico: copialo e incollalo nell'app come al punto 5.

## Consiglio di Sicurezza
Chi conosce l'URL del Worker può usarlo e consumare la tua quota API. Per
limitarlo al solo tuo sito, in `wrangler.toml` scommenta `ALLOW_ORIGIN` con
l'indirizzo del tuo sito (es. `https://TUOUTENTE.github.io`) e rifai
`npx wrangler deploy`. In ogni caso, non condividere l'URL del Worker.

## In Locale (Sviluppo)
In `npm run dev` l'app usa il server Express (`server/index.js`) via il proxy
`/api`: basta un file `.env` con `ANTHROPIC_API_KEY=...`. Il Worker serve solo
per l'uso **online**.

---

# Archivio DM — Vedere le Schede Create dagli Utenti

Lo **stesso Worker** offre anche un archivio delle schede (endpoint `/pg`), utile
per avere personaggi veri su cui lavorare. Funziona così:

- l'app deposita da sola una copia della scheda ~10 secondi dopo l'ultima
  modifica (**senza immagini**: né ritratto né mappa);
- l'elenco è leggibile **solo con la chiave DM**, che vive nel Worker come
  segreto e non è nel sito. Senza quella chiave nessuno vede niente.

## Attivazione (Una Volta Sola)

```bash
cd worker
npx wrangler kv namespace create SCHEDE   # 1) crea l'archivio: stampa un id
```

2. In `wrangler.toml` togli il commento al blocco `[[kv_namespaces]]` e incolla
   l'`id` appena stampato.

```bash
npx wrangler secret put DM_KEY            # 3) scegli la TUA password da DM
npx wrangler deploy                       # 4) pubblica
```

5. Dì all'app dov'è l'archivio: crea in cima al progetto un file `.env` con

   ```
   VITE_ARCHIVIO_PG_URL=https://IL-TUO-WORKER.workers.dev
   ```

   Per il sito online la stessa variabile va aggiunta al passo di build in
   `.github/workflows/deploy.yml` (`env:` del comando `npm run build`).
   **Se la variabile è vuota, l'intera funzione resta spenta.**

## Come Si Consulta
Nell'app: **🏠 Menu → 🗂 Archivio DM** → inserisci la chiave DM. Vedi l'elenco
(nome, classe, livello, quando è stato aggiornato, da quale dispositivo) e con
**Apri** carichi la scheda tra i tuoi personaggi per studiarla.

## Nota su Privacy e Dati
Il sito è pubblico: chi lo usa deposita la propria scheda senza accorgersene.
Sono dati di gioco (nome del personaggio, classe, note), non dati personali, e
le immagini non vengono mai inviate — ma è comunque corretto **scriverlo nella
guida dell'app** se il sito resta aperto a tutti. Per cancellare una scheda:

```bash
curl -X DELETE "https://IL-TUO-WORKER.workers.dev/pg/<id>?key=LA_TUA_CHIAVE"
```

---

# Stanze Temporanee — Condivisione Senza Account

Lo stesso Worker espone anche:

- `POST /room` con `{ "scheda": { ... } }`: crea uno snapshot immutabile;
- `GET /room/<CODICE>`: legge lo snapshot tramite il codice pubblico.

La stanza dura 24 ore. Il record resta al massimo un'ora aggiuntiva soltanto
per poter rispondere chiaramente “stanza scaduta”, poi KV lo elimina. Il Worker
genera codici casuali non sequenziali da 10 caratteri (circa 50 bit), rimuove
ritratto e mappa, limita il JSON a 128 KB e valida struttura e valori principali.
Non esistono endpoint per aggiornare una stanza: chi vuole condividere una
versione nuova crea un nuovo codice.

La funzione riusa il binding KV `SCHEDE`, con chiavi `room:` separate da `pg:`.
Non richiede nuovi segreti. Per attivarla nell'app imposta durante la build:

```text
VITE_STANZE_URL=https://IL-TUO-WORKER.workers.dev
```

Se `VITE_STANZE_URL` manca, l'app prova `VITE_ARCHIVIO_PG_URL`; se mancano
entrambi mostra un errore locale e continua a funzionare normalmente.

Per la protezione da abuso è consigliato il binding Rate Limiting nativo di
Cloudflare indicato (commentato) in `wrangler.toml`. Richiede Wrangler 4.36 o
successivo e un `namespace_id` numerico scelto nell'account. In sua assenza è
attivo un fallback KV best-effort di 10 richieste/minuto per identificatore IP
hashato. Nessun IP viene memorizzato in chiaro.

Il backup Gist resta disponibile come funzione separata per gli utenti che lo
avevano già configurato. Le stanze non leggono né richiedono il relativo token.

# Sincronizzazione Tra Dispositivi Tramite Codice — Senza Token GitHub

Terza funzione sullo stesso Worker, pensata come alternativa più semplice al
backup Gist per chi non vuole creare un token GitHub: un codice a 10 caratteri
collega due (o più) dispositivi e il roster si sincronizza da solo.

- `PUT /sync/<CODICE>` con `{ "roster": { ... }, "updatedAt": <numero> }`:
  salva/sovrascrive il roster sotto quel codice;
- `GET /sync/<CODICE>`: rilegge l'ultimo roster salvato con quel codice.

Il codice è generato **sempre lato client** (mai dal Worker) e fa da identità
e da segreto insieme: chi lo conosce può leggere e scrivere. Il salvataggio
dura 180 giorni da ogni scrittura, con limite di 4 MB (immagini comprese).
Riusa lo stesso binding KV `SCHEDE`, con chiavi `sync:`, e lo stesso rate
limiting delle Stanze. Non serve nessun nuovo segreto né una nuova variabile
di build: usa `VITE_STANZE_URL`/`VITE_ARCHIVIO_PG_URL` già configurate sopra.

Dall'app: nel modale ☁️ Cloud, sezione "🔗 Sincronizza con un codice (senza
account)" — crea un codice su un dispositivo, digitalo sull'altro. Il backup
con token GitHub resta disponibile più sotto, sotto "🔑 Backup con token
GitHub (per il DM / uso avanzato)", per chi lo preferisce o lo aveva già
configurato: le due funzioni non si toccano tra loro.


---

# Rafforzamento della rotta di trascrizione (audit sicurezza 23/12/2026)

La rotta POST di trascrizione (radice del Worker) ora ha queste protezioni:

- **Controllo Origin**: un Origin presente e diverso da `ALLOW_ORIGIN` (o da
  localhost) riceve **403**. Le chiamate senza Origin sono governate da chiave
  e limiti qui sotto (il CORS da solo non bastava).
- **Rate limit per IP**: 10 richieste/minuto (bucket `transcribe`, stesso
  helper delle altre rotte) **+ tetto di 60 richieste/ora per IP** → 429.
- **Tetto dimensione**: `content-length` oltre ~18 MB → **413** senza leggere
  il corpo; base64 oltre ~14M caratteri (≈10 MB di file) → **413**.
- **Fallback Anthropic a pagamento SPENTO di default**: prima bastava la
  presenza di `ANTHROPIC_API_KEY` (modello di default `claude-opus-4-8`, tra i
  piu' costosi). Ora il fallback scatta solo con il segreto
  `ALLOW_PAID_FALLBACK=true`.
- **Chiave app opzionale** `TRANSCRIBE_KEY`: se il segreto e' impostato, la
  rotta richiede l'header `x-transcribe-key` uguale (confronto a tempo
  costante), altrimenti 401. **NON impostare il segreto finche' l'app non
  invia l'header**, altrimenti la trascrizione legittima riceve 401.

## Deploy di questa patch (passi per Samuele, dal Mac)

```bash
# dal repo Tavolo-Dei-Dadi, dopo il push della patch su GitHub:
cd worker
npx wrangler login        # solo se richiesto; account stremioflixmanager
npx wrangler deploy
```

Dopo il deploy: NON impostare `TRANSCRIBE_KEY` (vedi sopra). Se un giorno si
vuole riaccendere il fallback a pagamento: `npx wrangler secret put
ALLOW_PAID_FALLBACK` con valore `true`.
