# Contribuire a Diaspro Markdown

Il progetto privilegia file locali, semplicità d'uso e salvataggi affidabili. Windows e Android condividono l'esperienza di prodotto ma hanno implementazioni distinte: specifica la piattaforma interessata.

## Segnalare un problema

Usa il [modulo bug](https://github.com/maryvellous/markdown-editor/issues/new?template=bug.yml) e indica versione, sistema operativo, origine del binario, passaggi e risultato atteso. Per problemi con i file aggiungi un esempio sintetico, terminatori di riga e provider SAF se pertinente. Rimuovi percorsi personali e contenuti riservati.

Le vulnerabilità seguono [SECURITY.md](SECURITY.md), non una issue pubblica con dettagli sensibili.

## Preparare una modifica

1. Parti da un branch aggiornato e crea un branch dedicato. Mantieni la PR limitata a un problema o a un cambiamento coerente.
2. Per nuove funzioni descrivi prima il bisogno in una issue: l'app non mira a diventare un IDE, un servizio cloud o un editor WYSIWYG.
3. Segui i moduli e i contratti esistenti. Introduci dipendenze solo per una necessità concreta.
4. Aggiungi test di regressione per correzioni di comportamento e perdita dati. Per i testi verifica coerenza e collegamenti.
5. Nella PR indica cosa cambia, perché e come lo hai verificato; separa test automatici e prove sul dispositivo.

## Desktop

La toolchain è in `.node-version` e `rust-toolchain.toml`. I prerequisiti Windows sono nel [README](README.md).

```powershell
npm ci
npm run check
npm test
npx playwright install chromium
npm run test:browser
cargo test --locked --manifest-path src-tauri/Cargo.toml
```

`npm run check` controlla sintassi JavaScript, versioni desktop, collegamenti locali della documentazione e formati comuni di credenziali nei file versionati. Quest'ultimo controllo non sostituisce una revisione del contenuto.

I test browser usano Chromium headless. Per un browser compatibile già installato, imposta `PLAYWRIGHT_CHANNEL=msedge` oppure `chrome`. Non verificano dialoghi nativi, WebView2 o Explorer: per quelli serve il [collaudo Windows](docs/release-validation.md).

## Android

Usa Flutter 3.47.0 e JDK 17. Non versionare `.mobile-build`: viene generata dal bootstrap.

```bash
bash mobile/tool/bootstrap-android.sh
cd .mobile-build
flutter pub get --enforce-lockfile
flutter analyze --no-pub
flutter test --no-pub
flutter build apk --release --no-pub
```

SAF, documenti in arrivo e gesture richiedono anche un dispositivo o un emulatore. Usa documenti sintetici. Non disinstallare un'app con firma diversa senza aver salvato e verificato le copie locali.

## Dipendenze e distribuzione

I lockfile fanno parte della modifica. Usa la toolchain fissata, rigenerali con i gestori dei pacchetti e verifica che la build non li alteri. Non usare aggiornamenti forzati per silenziare un avviso: valuta il componente distribuito e prova il renderer.

Non inserire chiavi, password, token, file `.env`, installer o APK nei commit. I contributi esterni non richiedono segreti di firma. Le PR producono artefatti di test; firma permanente e pubblicazione seguono [release engineering](docs/release-engineering.md).

Il codice proposto deve poter essere distribuito con [licenza MIT](LICENSE). Mantieni gli avvisi di terze parti. Marchio e artwork seguono [LICENSE-ASSETS.md](docs/asset-e-marchio.md).
