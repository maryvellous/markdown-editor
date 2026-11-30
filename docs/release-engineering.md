# Build e distribuzione

Windows e Android hanno numerazioni indipendenti. Le ultime versioni pubblicate sono Windows 0.4.1 e Android 1.1.1+4; i sorgenti candidati preparano 0.4.2 e 1.1.2+5. Una build o un merge non equivalgono a una release.

## Windows

Il workflow Build Windows compila e verifica lo stesso installer Inno Setup per PR, main e tag espliciti `v<versione>`. La versione deve coincidere in manifest npm e Cargo, lockfile, configurazione Tauri e installer. Il job di pubblicazione usa l'artefatto già verificato, ricontrolla il checksum e non sovrascrive una release esistente.

La CI installa e rimuove il pacchetto su un runner temporaneo, verifica eseguibile, associazioni HKCU, OpenWith e ShellNew e controlla che un documento esterno rimanga intatto. Questo non prova la resa visiva del menu di Explorer o tutti gli aggiornamenti da installer storici.

Il payload include licenza del codice, condizioni degli asset, avvisi di terze parti e licenza Mermaid. Il bundle NSIS locale generato da `npm run build` rimane distinto dall'installer Inno delle Actions. I binari Windows non hanno firma Authenticode. Entrambe le build caricano e scaricano nuovamente il proprio artefatto e ne confrontano gli hash prima di concludere; le Actions JavaScript sono fissate a revisioni che usano Node 24.

## Android

Le build ordinarie di PR/main sono APK di test. La firma permanente viene applicata soltanto sui tag `mobile-v<versione>` o su un dispatch manuale di main con `sign_candidate=true`. Prima della firma vengono richiesti i quattro segreti di archivio/password/alias e il fingerprint approvato; vengono controllati package ID, versionName, versionCode e certificato.

La [configurazione permanente](android-signing-setup.md) è stata verificata in CI e su un candidato locale. La pubblicazione resta separata: viene eseguita soltanto su un tag esplicito e produce APK e checksum. Le PR non ricevono credenziali di produzione. I contributori possono usare build di test senza accedere alla chiave.

Una nuova firma richiede una migrazione distinta da un aggiornamento ordinario. La vecchia 1.1.1 pubblica non è firmata con la chiave permanente: verificare backup e compatibilità prima di disinstallare. Aumentare sia versione sia versionCode nelle release successive.

## Prima di pubblicare

1. Aggiornare in modo coerente versioni, lockfile e changelog.
2. Verificare CI sul commit scelto, scaricare i candidati esatti e controllare gli hash.
3. Eseguire i casi pertinenti del [collaudo](release-validation.md), registrando anche quelli non eseguiti.
4. Ottenere l'approvazione del titolare e soltanto allora creare i tag delle piattaforme da pubblicare.
5. Verificare run di pubblicazione, note, asset e checksum. Non sovrascrivere tag o release.

Il [registro del 30 novembre](verifica-2026-11-30.md) documenta le prove dei candidati. Aggiornamenti successivi, incluso il renderer desktop, richiedono le proprie verifiche: non ereditano automaticamente un collaudo precedente.
