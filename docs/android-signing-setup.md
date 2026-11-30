# Firma Android e migrazione

## Stato verificato il 30 novembre 2026

La firma permanente è configurata nei quattro segreti `ANDROID_RELEASE_*` e nella variabile pubblica `ANDROID_RELEASE_CERT_SHA256`. La [build firmata su main](https://github.com/maryvellous/markdown-editor/actions/runs/46436397679) è passata senza pubblicare una release. Questa run usa ancora la versione di main, 1.1.1+4; il candidato 1.1.2+5 è stato firmato localmente dall'artefatto della PR #20 e verificato sul Redmi.

Il certificato permanente ha SHA-256:

```text
981f9cb0d5f6cf759b7ce75e11d3d8266ff36699802e6bd9f2dccaee5209b803
```

Il backup cifrato locale è stato confrontato tramite hash e riaperto; il titolare ha confermato la conservazione separata della password su carta. La copia su supporto scollegato resta una verifica operativa da completare. Nessun file di chiave o password appartiene al repository.

## Compatibilità con la vecchia versione

L'APK pubblicato 1.1.1 usa il certificato Android Debug con SHA-256 `ba518176666a73cd2deed9a053ec22ba2913599fa5e7a9d50600a4abb0a3e747`, verificato nella run 46057821039. La chiave privata corrispondente non è nota. Il certificato pubblico non permette di recuperarla.

Android non accetta normalmente un aggiornamento firmato con una chiave diversa. Prima di una reinstallazione, salvare i documenti esterni e tutte le copie presenti soltanto nei Recenti, verificarne il contenuto e tenere conto della perdita di cronologia e permessi SAF. La migrazione sul dispositivo di prova è documentata nel [registro](verifica-2026-11-30.md).

Per le versioni future conservare la stessa chiave permanente: non crearne una nuova per ogni release.

## Strumenti per il titolare

Lo script locale `mobile/tool/setup-release-signing.ps1` permette di ispezionare un keystore esistente e, soltanto con opzioni esplicite, creare una nuova identità. Non eseguirlo con CreateNew su una firma già configurata.

```powershell
./mobile/tool/setup-release-signing.ps1 -Keystore "PERCORSO_PRIVATO/markdown.p12" -Alias diaspro-markdown
```

Per una nuova installazione della configurazione GitHub, dopo aver verificato il backup:

```powershell
./mobile/tool/setup-release-signing.ps1 -Keystore "PERCORSO_PRIVATO/markdown.p12" -AllowNewIdentity -ConfigureGitHub
```

`AllowNewIdentity` riconosce il cambio di certificato e va usato soltanto dopo una decisione esplicita di migrazione. Lo script rifiuta la sovrascrittura di una configurazione completa o parziale: riconciliare lo stato esistente prima di riprovare. Password e chiave non devono passare in chat, log o artefatti.

## Verificare un candidato

Avviare manualmente Build Android APK su main con `sign_candidate=true`, senza creare tag. Verificare package ID, versione, versionCode, checksum e certificato dell'artefatto. Per provare un vero incremento di versione, usare una baseline esclusivamente di test con lo stesso package e certificato e versionCode inferiore, poi aggiornare senza disinstallare. Non distribuire la baseline. Il [collaudo](release-validation.md) resta distinto dalla firma.
