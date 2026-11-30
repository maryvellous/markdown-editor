# Guida rapida

## Scrivere e leggere

**Scrivi** mostra il sorgente, **Leggi** il documento interpretato. **Affianca** rende visibili entrambi su Windows e sulle finestre Android larghe almeno 700 pixel logici. Prova il [documento di esempio](../examples/benvenuto.md).

La guida inserisce titoli, elenchi o collegamenti nella posizione del cursore. Selezionando del testo, le voci come grassetto e corsivo lo racchiudono nei delimitatori corrispondenti. Annulla/Ripristina permette di tornare allo stato precedente.

## File e recenti

**Apri**, **Salva** e **Salva con nome** usano i dialoghi del sistema. Su Android scegli un documento dal provider desiderato; i permessi disponibili dipendono dal provider. Annullando un dialogo, il documento corrente rimane aperto.

I Recenti contengono al massimo otto voci. Windows memorizza il percorso; un file spostato va riaperto dalla nuova posizione. Android conserva anche una copia dell'ultima versione salvata: se l'URI non è più accessibile, può essere riaperta e conservata con Salva con nome. Non recupera tutte le modifiche mai digitate e non sostituisce un backup.

## Diagrammi

Scrivi un blocco con tre backtick e l'etichetta `mermaid`, come nell'esempio. Dall'anteprima puoi aprire il viewer. Usa zoom e trascinamento per i dettagli e Adatta per ritornare alla vista iniziale. Un diagramma invalido produce un messaggio senza modificare il sorgente. Le piattaforme usano renderer diversi: non ogni estensione Mermaid ha necessariamente lo stesso supporto.

## Scorciatoie Windows

| Azione | Scorciatoia |
|---|---|
| Nuovo | `Ctrl+N` |
| Apri | `Ctrl+O` |
| Salva | `Ctrl+S` |
| Salva con nome | `Ctrl+Shift+S` |
| Annulla | `Ctrl+Z` |
| Ripristina | `Ctrl+Y` oppure `Ctrl+Shift+Z` |

L'installer registra l'app in Apri con e aggiunge Nuovo → Documento Markdown per `.md` se non è già presente una definizione di un altro programma. Per cambiare il programma predefinito usa le normali opzioni di Windows.
