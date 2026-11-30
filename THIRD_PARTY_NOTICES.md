# Componenti di terze parti

La licenza del progetto non modifica i diritti degli autori delle dipendenze. Le versioni effettive e le dipendenze transitive sono registrate nei lockfile.

| Componente diretto | Ruolo | Licenza e sorgente upstream |
|---|---|---|
| Tauri | Finestra desktop, IPC e distribuzione | [Tauri](https://github.com/tauri-apps/tauri/blob/dev/LICENSE_MIT) |
| Mermaid | Diagrammi desktop | [Mermaid](https://github.com/mermaid-js/mermaid/blob/develop/LICENSE) |
| pulldown-cmark | Interpretazione Markdown desktop | [pulldown-cmark](https://github.com/pulldown-cmark/pulldown-cmark) |
| ammonia | Sanitizzazione HTML | [ammonia](https://github.com/rust-ammonia/ammonia) |
| rfd | Dialoghi file desktop | [rfd](https://github.com/PolyMeilex/rfd) |
| tempfile | File temporanei per i salvataggi | [tempfile](https://github.com/Stebalien/tempfile) |
| serde | Serializzazione del bridge | [serde](https://github.com/serde-rs/serde) |
| Flutter | Interfaccia Android | [Flutter](https://github.com/flutter/flutter/blob/master/LICENSE) |
| flutter_markdown_plus | Anteprima Android | [Pacchetto](https://pub.dev/packages/flutter_markdown_plus/license) |
| mermaid_flutter | Diagrammi Android | [Pacchetto](https://pub.dev/packages/mermaid_flutter/license) |

Il vendoring desktop copia il bundle Mermaid senza alterarlo e conserva i commenti legali incorporati. La licenza del pacchetto viene copiata in `src/vendor/MERMAID-LICENSE.txt`, inclusa nel frontend e affiancata ai documenti di licenza nell'installer Windows. `src/vendor` è generata da `npm ci` e non viene versionata.

I testi LICENSE/COPYING/NOTICE presenti nei pacchetti npm di runtime installati sono raccolti anche in `src/vendor/DEPENDENCY-LICENSES.txt` e distribuiti con il pacchetto Windows. Questo include il testo EPL-2.0 fornito da ELK, incluso a monte nel bundle Mermaid, e i riferimenti al relativo sorgente. La raccolta non cambia le licenze upstream e non comprende automaticamente le librerie native Rust o Flutter.

Playwright è uno strumento di test, non è incluso nel runtime dell'app. Il generatore Inno Setup Diaspro è mantenuto dal titolare; copia minima e provenienza sono descritte in [SOURCE.md](.diaspro-installer/SOURCE.md). Inno Setup è uno strumento di compilazione con [condizioni proprie](https://jrsoftware.org/isinfo.php).

Questa pagina orienta fra i componenti diretti; non è un inventario completo delle dipendenze transitive. Per una redistribuzione, conservare le licenze e gli avvisi dei componenti effettivamente inclusi. Nome, icone e immagini Diaspro seguono [LICENSE-ASSETS.md](docs/asset-e-marchio.md).
