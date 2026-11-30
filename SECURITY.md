# Sicurezza e segnalazioni

## Ambito mantenuto

Le correzioni vengono preparate sul branch di sviluppo e nelle successive versioni Windows e Android. Non è previsto un programma di backport per tutte le versioni storiche né un tempo di risposta garantito. Indica sempre tag o commit e provenienza del binario.

## Segnalare una vulnerabilità

Usa la [segnalazione privata GitHub](https://github.com/maryvellous/markdown-editor/security/advisories/new). Descrivi piattaforma, versione, passaggi riproducibili, impatto osservato ed eventuale documento sintetico. Non pubblicare documenti personali nelle issue e non allegare chiavi, token o password.

Se il modulo privato non è disponibile, apri una issue contenente soltanto una richiesta di contatto riservato, senza dettagli sensibili. Non usare dati o account di altre persone per verificare un problema.

## Confini dell'app

- Windows sanitizza l'HTML derivato dal Markdown e mantiene non interattive le checkbox. Mermaid usa il livello `strict` e un runtime locale.
- Android apre i documenti tramite URI e permessi SAF. Un provider cloud può effettuare richieste di rete e gestire il salvataggio secondo le proprie regole.
- La cronologia desktop contiene percorsi; quella Android contiene anche una copia dell'ultima versione salvata. Questi dati sono locali all'app, non una cassaforte cifrata.
- L'app non implementa account o sincronizzazione. Risorse esterne inserite nei documenti e provider del sistema possono avere comportamenti di rete propri.

Le protezioni non costituiscono un audit completo né una garanzia contro ogni documento ostile. Test browser e controlli delle dipendenze riducono alcune classi di regressione, senza dimostrare assenza di vulnerabilità.

## Integrità dei rilasci

Scarica i binari dalle [release del repository](https://github.com/maryvellous/markdown-editor/releases) e verifica il checksum, quando presente. La firma permanente Android è distinta dalla vecchia firma debug della 1.1.1: leggi la [procedura di migrazione](docs/android-signing-setup.md). I binari Windows non sono firmati con Authenticode.

Le credenziali di firma appartengono al titolare e ai segreti GitHub Actions. Non servono per compilare o proporre una PR e non devono comparire nei sorgenti o negli artefatti di test.
