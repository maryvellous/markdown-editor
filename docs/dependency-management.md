# Dipendenze e toolchain

Il repository versiona `package-lock.json`, `src-tauri/Cargo.lock` e `mobile/pubspec.lock`, generati dai gestori dei pacchetti. Non vengono ricostruiti a mano.

| Ambiente | Riferimento | Risoluzione |
|---|---|---|
| Node.js | `.node-version` in CI; minimo supportato da `package.json` | `npm ci` |
| Rust | `rust-toolchain.toml` | Comandi Cargo con `--locked` |
| Flutter | 3.47.0 | `flutter pub get --enforce-lockfile` |
| Java Android | Temurin 17.0.21+9 in CI | Toolchain definita nel workflow |

Il bootstrap Android copia il lockfile nello scaffold generato. Entrambe le build verificano che i lockfile non siano cambiati. Le action usate direttamente sono fissate a SHA completi; il download Inno Setup è verificato tramite checksum.

## Aggiornare una dipendenza

1. Motivare l'aggiornamento e cambiare il manifest con il gestore appropriato.
2. Rigenerare il lockfile con la toolchain di riferimento e controllare il diff.
3. Eseguire i test pertinenti e la build della piattaforma, senza aggiornamenti forzati indiscriminati.
4. Per librerie precompilate, verificare il bundle distribuito: modificare una dipendenza transitiva nel lockfile non ricostruisce automaticamente il bundle upstream.
5. Conservare le licenze e gli avvisi richiesti dai componenti inclusi.

Mermaid desktop passa a 12.4.0 per eliminare l'avviso KaTeX [GHSA-238p-pmpm-9mq7](https://github.com/advisories/GHSA-238p-pmpm-9mq7). I test browser verificano flowchart, sequenze, classi, Gantt, errori, contenuto ostile, risposte obsolete e viewer sul bundle effettivamente copiato. Non viene aggiunto un override KaTeX che lascerebbe invariato il bundle precompilato.

`npm audit --omit=dev` controlla le dipendenze npm di runtime; non comprende Cargo o Flutter e non prova assenza di difetti. La CI blocca nuovi avvisi npm di livello moderato o superiore. Playwright è usato soltanto per i test.

I lockfile migliorano la ripetibilità della risoluzione, non garantiscono binari identici byte per byte: runner, scaffold e strumenti nativi e firma influenzano il risultato.
