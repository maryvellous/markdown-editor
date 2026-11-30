<img src="src/assets/app_icon.png" width="72" alt="Icona Diaspro Markdown">

# Diaspro Markdown

**Scrivere, leggere e conservare documenti Markdown. Su Windows e Android.**

Un editor locale con anteprima, diagrammi Mermaid e una guida alla sintassi sempre a portata di mano. I documenti restano normali file `.md`: puoi aprirli con altri programmi e organizzarli nelle cartelle che preferisci. Le funzioni dell'editor non richiedono un account o un backend.

[![Build Windows](https://github.com/maryvellous/markdown-editor/actions/workflows/build-windows.yml/badge.svg?branch=main)](https://github.com/maryvellous/markdown-editor/actions/workflows/build-windows.yml)
[![Build Android](https://github.com/maryvellous/markdown-editor/actions/workflows/build-mobile-android.yml/badge.svg?branch=main)](https://github.com/maryvellous/markdown-editor/actions/workflows/build-mobile-android.yml)

[Versioni pubblicate](https://github.com/maryvellous/markdown-editor/releases) · [Guida rapida](docs/guida-rapida.md) · [Contribuisci](CONTRIBUTING.md) · [Changelog](CHANGELOG.md)

![Editor e anteprima affiancati nella versione Android su tablet](docs/screenshots/android-tablet.png)

*Android su tablet: sorgente a sinistra, documento e diagramma a destra. Schermata del candidato 1.1.2 con un documento di prova.*

<details>
<summary>La versione per telefono</summary>

<img src="docs/screenshots/android-telefono.png" width="280" alt="Anteprima su un Redmi: checklist, accenti, emoji e diagramma Mermaid">

*Candidato 1.1.2 su un dispositivo reale.*

</details>

## Cosa puoi fare

- Scrivere il sorgente, leggere l'anteprima o affiancare le due viste su Windows e sugli schermi Android larghi.
- Aprire e salvare file con i dialoghi del sistema; su Android, usare il selettore documenti e i provider compatibili con Storage Access Framework.
- Consultare diagrammi Mermaid in un viewer con zoom, trascinamento e ripristino della vista.
- Inserire sintassi dalla guida, annullare e ripristinare modifiche, riaprire gli ultimi otto documenti.
- Vedere lo stato del salvataggio e ricevere una conferma prima di abbandonare modifiche non salvate.

| | Windows | Android |
|---|---|---|
| Interfaccia | Tauri 2, HTML/CSS e moduli JavaScript | Flutter, con bridge Kotlin per i documenti |
| Modalità | Scrivi, Affianca, Leggi | Scrivi e Leggi; Affianca da 700 pixel logici |
| File recenti | Percorsi salvati localmente | URI e copia dell'ultima versione salvata |
| Integrazione | Apri con, collegamenti e menu Nuovo per `.md` | Apri con, Condividi e permessi SAF |

L'anteprima desktop sanitizza l'HTML e carica Mermaid dal bundle locale, senza CDN. Windows usa il WebView di sistema. Queste sono scelte architetturali: non sono benchmark di memoria o prestazioni.

## Download e stato del progetto

| Piattaforma | Ultima versione pubblicata | Sorgenti candidati |
|---|---|---|
| Windows | [0.4.1 — installer](https://github.com/maryvellous/markdown-editor/releases/tag/v0.4.1) | 0.4.2 |
| Android | [1.1.1 — APK](https://github.com/maryvellous/markdown-editor/releases/tag/mobile-v1.1.1) | 1.1.2+5 |

I candidati non sono ancora release pubbliche. Gli artefatti delle Actions servono al collaudo; un merge non pubblica automaticamente nuovi binari. Le prove del consolidamento sono descritte nel [registro di verifica](docs/verifica-2026-11-30.md).

**Android:** la release pubblicata 1.1.1 usa una firma debug. Il passaggio alla firma permanente richiede un backup e può richiedere la reinstallazione: segui le [note di migrazione](docs/android-signing-setup.md). I candidati successivi firmati con la stessa chiave possono essere verificati come aggiornamenti diretti.

**Windows:** serve un sistema compatibile con Tauri e WebView2. L'installer è per l'utente corrente. I binari Windows non hanno firma Authenticode; i checksum verificano l'integrità del file.

## Avvio per sviluppatori

### Windows

Servono Node.js (versione CI in [`.node-version`](.node-version)), Rust (in [`rust-toolchain.toml`](rust-toolchain.toml)), gli strumenti C++ di Visual Studio e WebView2. Segui i [prerequisiti Tauri](https://v2.tauri.app/start/prerequisites/).

```powershell
npm ci
npm run check
npm test
npm run dev
```

Per il bundle NSIS locale con dipendenze bloccate:

```powershell
npm run build
```

L'installer delle Actions usa invece il generatore Inno Setup Diaspro: [build e rilascio](docs/release-engineering.md).

### Android

Servono Flutter 3.47.0, JDK 17, Android SDK e Bash (per esempio Git Bash o Linux). Il bootstrap genera lo scaffold in `.mobile-build` e vi applica gli override versionati:

```bash
bash mobile/tool/bootstrap-android.sh
cd .mobile-build
flutter pub get --enforce-lockfile
flutter analyze --no-pub
flutter test --no-pub
flutter run
```

Istruzioni e struttura: [sviluppo Android](mobile/README.md).

## Verifiche e scelte tecniche

I test coprono operazioni asincrone sui documenti, snapshot di salvataggio, CRLF/LF, cronologia, recenti, inserimenti dalla guida e viewer Mermaid. I test browser eseguono il renderer desktop effettivo, inclusi diagrammi validi, input invalido e contenuto ostile. Le Actions compilano installer e APK e verificano identità, versioni e checksum.

```powershell
npm run check
npm test
npx playwright install chromium
npm run test:browser
cargo test --locked --manifest-path src-tauri/Cargo.toml
```

I lockfile non implicano eseguibili identici byte per byte. Su Android l'atomicità del salvataggio dipende dal provider SAF. Le copie nei Recenti aiutano a recuperare l'ultima versione conosciuta, ma non sostituiscono un backup dei documenti.

## Orientarsi nel repository

| Percorso | Contenuto |
|---|---|
| [`src`](src) | Interfaccia desktop e moduli JavaScript |
| [`src-tauri`](src-tauri) | Backend Rust, sanitizzazione e configurazione Windows |
| [`mobile`](mobile) | App Flutter, bridge Kotlin e test Android |
| [`tests`](tests) | Test desktop e browser |
| [`tools`](tools) | Controlli, vendoring e collaudo installer |
| [`docs`](docs) | Architettura, UX, dipendenze e distribuzione |
| [`examples`](examples) | Un documento Markdown da provare nell'app |

[Scelte di prodotto e UX](docs/product-design.md) · [Architettura desktop](docs/desktop-architecture.md) · [Architettura Android](docs/android-architecture.md) · [Gestione dipendenze](docs/dependency-management.md)

## Contributi, sicurezza e licenze

Bug e proposte passano dalle [issue](https://github.com/maryvellous/markdown-editor/issues). Per preparare una modifica, leggi [CONTRIBUTING.md](CONTRIBUTING.md). Per vulnerabilità e trattamento dei documenti, leggi [SECURITY.md](SECURITY.md).

Il **codice è distribuito con licenza MIT**. Nome, loghi, icone e immagini Diaspro seguono le [condizioni degli asset](docs/asset-e-marchio.md). Le dipendenze conservano le rispettive licenze: [componenti di terze parti](THIRD_PARTY_NOTICES.md).
