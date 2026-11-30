# Architettura Android

L'app usa Flutter/Dart per interfaccia e stato, Kotlin per il bridge documenti. Non adotta un framework aggiuntivo di gestione dello stato.

| File | Responsabilità |
|---|---|
| `main.dart` | Entrypoint, tema e composizione della libreria |
| `editor_home.dart` | Ciclo di vita, operazioni documenti, recenti e orchestrazione della schermata |
| `editor_models.dart` | Modalità e modello del documento recente |
| `markdown_guide.dart` | Voci della guida e logica pura di inserimento/selezione |
| `preview_segments.dart` | Separazione del testo e dei blocchi Mermaid |
| `editor_workspace.dart` | Superfici di scrittura e lettura |
| `markdown_preview.dart` | Anteprima e viewer Mermaid a schermo intero |
| `editor_chrome.dart` | Toolbar, stato e componenti dei pannelli |

Le parti UI private condividono intenzionalmente la stessa libreria Dart: preservano visibilità dei widget e palette senza introdurre uno strato pubblico artificiale. Modelli, guida e segmentazione hanno test diretti.

`mobile/android/MainActivity.kt` espone il MethodChannel `dev.diaspro.markdown/files`. Gestisce URI, dialoghi SAF e permessi persistenti, oltre ai documenti ricevuti tramite Apri con/Condividi. Lo scaffold Gradle viene generato in `.mobile-build`; gli override mantenuti nel repository vengono copiati dal bootstrap.

Le operazioni sui documenti sono serializzate. La conferma dell'utente protegge l'abbandono delle modifiche; il salvataggio conferma lo snapshot effettivamente inviato senza cancellare testo digitato dopo. I Recenti includono una copia dell'ultima versione salvata. L'atomicità della scrittura dipende dal provider SAF.

La CI esegue analisi, test Flutter e build APK. Il [registro di verifica](verifica-2026-11-30.md) distingue questi controlli dalle prove su telefono, aggiornamento e tablet.
