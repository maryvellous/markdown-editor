# Architettura desktop

Il frontend usa moduli ES nativi, senza bundler o framework. `src/app.js` compone i controller, collega gli eventi DOM e gestisce anteprima e metadati dell'interfaccia. Rust gestisce dialoghi, file e conversione Markdown in HTML sanitizzato.

| Modulo | Responsabilità |
|---|---|
| `document-controller.mjs` | Apertura, salvataggio, conferma di abbandono e serializzazione delle operazioni |
| `document-format.mjs` | Normalizzazione dell'editor e conservazione dei terminatori di riga |
| `editor-history.mjs` | Snapshot, raggruppamento della digitazione, annulla/ripristina e selezione |
| `recent-documents.mjs` | Lettura validata di localStorage e lista dei percorsi recenti |
| `markdown-guide.mjs` | Definizioni della guida e inserimenti nel testo |
| `mermaid-renderer.mjs` | Renderer strict, cache limitata e scarto delle risposte obsolete |
| `mermaid-viewer.mjs` | Stato del viewer, zoom, trascinamento e adattamento |

I controller ricevono elementi DOM, servizi e callback dall'entrypoint. Lo stato del documento resta condiviso con l'interfaccia; cronologia e viewer mantengono il proprio stato nelle rispettive closure.

Il contenuto scritto è uno snapshot: completare un salvataggio non sostituisce modifiche successive. I file Windows vengono preparati in un temporaneo nella stessa directory prima della sostituzione; gli errori vengono restituiti all'interfaccia. CRLF e LF sono normalizzati nell'editor e ricostruiti al salvataggio.

`pulldown-cmark` interpreta il Markdown e `ammonia` sanitizza l'HTML. Le checkbox sono disabilitate. Mermaid viene incluso localmente; non viene scaricato da una CDN durante l'uso. Il bundle e la licenza upstream vengono copiati durante l'installazione npm.

Verifiche: `npm test`, `npm run test:browser` e `cargo test --locked --manifest-path src-tauri/Cargo.toml`. I test browser eseguono renderer e viewer reali in Chromium; non simulano i dialoghi nativi o provano l'integrazione con Explorer. Vedi [collaudo](release-validation.md).
