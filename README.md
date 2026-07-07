# React Props — Carrello Dinamico

Questo è un progetto realizzato a **scopo didattico** per il corso di **Web Development** di **Boolean**. L'obiettivo è comprendere i concetti di **props** e **binding dinamico delle variabili** in React.

## Funzionalità

- **Login simulato**: viene mostrata una schermata di accesso fittizia. Per superarla bisogna inserire un nome utente e una password di almeno 8 caratteri.
- **Carrello con 3 articoli**: una volta effettuato l'accesso, viene visualizzato un carrello contenente tre prodotti (Lenovo, MacBook, Mouse). Per ciascuno è possibile aumentare o diminuire la quantità tramite i pulsanti `+` e `-`.
- **Prezzi dinamici**: il subtotale di ogni articolo e il prezzo totale del carrello si aggiornano istantaneamente al variare delle quantità, dimostrando il binding dinamico dei dati.
- **Cambio lingua**: un selettore in alto a destra permette di passare da Italiano a Inglese a Spagnolo. Le traduzioni sono gestite tramite un **dizionario** (object `translations`) e vengono propagate ai componenti via props.

## Struttura tecnica

Il progetto è basato su **React** con **Vite** e **Bootstrap 5** per lo styling.

L'albero dei componenti è organizzato in questo modo:

```
App (state: products, username, lang)
├── Login      (prop: onLogin, t)
├── Cart       (prop: products, onIncrease, onDecrease, t)
│   └── Product (prop: product, index, onIncrease, onDecrease)
```

- **App** è il componente radice: contiene lo stato globale (`products`, `username`, `lang`) e il dizionario `translations` con le chiavi localizzate per IT, EN, ES.
- **Login** gestisce l'autenticazione fittizia; al submit chiama `onLogin` passando il nome utente per risalire ad App.
- **Cart** riceve l'array `products` e le funzioni di incremento/decremento come props, calcola il totale e mappa ogni prodotto in un componente `Product`.
- **Product** riceve i dati del singolo articolo tramite props e mostra nome, prezzo, quantità (modificabile) e subtotale calcolato dinamicamente (`price * quantity`).

La logica di traduzione è centralizzata in App: il dizionario `translations` associa ogni lingua a un object con le stesse chiavi. In base allo stato `lang`, viene selezionato l'oggetto giusto e passato come prop `t` ai figli, che lo usano per rendere le etichette nella lingua corrente. Questo approccio mantiene il testo disaccoppiato dalla logica dei componenti e facilita l'aggiunta di nuove lingue.

## Competenze dimostrate

- Creazione di componenti React funzionali
- Passaggio di dati e funzioni tramite **props**
- Gestione dello stato con `useState`
- **Binding dinamico**: le variazioni di stato si riflettono istantaneamente nel DOM
- Pattern di **conditional rendering** (overlay login)
- Localizzazione tramite **dizionario** centralizzato
- Uso di Bootstrap per l'interfaccia
