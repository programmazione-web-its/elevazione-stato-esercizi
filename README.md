# Esercizi - Elevazione dello stato

## Setup del progetto

### 1. Scarica il progetto

**Opzione A — Git:**

```bash
git clone <url-del-repo>
```

**Opzione B — ZIP:**
Scarica lo zip da GitHub e **estrailo** prima di procedere. Non aprire i file direttamente dallo zip.

---

### 2. Apri la cartella giusta nel terminale

> ⚠️ **Attenzione:** `npm install` va eseguito **dentro** la cartella del progetto, non sul Desktop o in un'altra cartella.

👀 Verifica di essere nella cartella giusta — il terminale deve mostrare il nome della cartella del progetto:

```
.../elevazione-stato-esercizi $
```

Se hai scaricato lo ZIP, la cartella estratta potrebbe chiamarsi `elevazione-stato-esercizi-main` — entra dentro di essa prima di andare avanti.

Per verificare, puoi usare il comando `dir` (Windows) per vedere i file presenti. Dovresti vedere un file `package.json` tra gli altri.

---

### 3. Installa le dipendenze e avvia

```bash
npm install
npm run dev
```

Apri il browser su `http://localhost:5173`

---

## Esercizi

### Es. 1 — Contatore condiviso

Modifica i componenti `Display` e `Controls` in modo che condividano lo stesso contatore, elevando lo stato in `App`.

- `Controls` mostra due pulsanti e riceve `onIncrement` e `onDecrement` come props
- `Display` riceve una prop `count` e ne mostra il valore

---

### Es. 2 — Convertitore di temperatura

Due input (`Celsius` e `Fahrenheit`) devono rimanere sincronizzati: quando se ne modifica uno, l'altro si aggiorna automaticamente.

- Modifica `TemperatureInput` in modo che riceva `value`, `scale` (`"C"` o `"F"`) e `onChange` come props
- In `App` eleva lo stato e usa le funzioni `toF` e `toC` già presenti per calcolare la conversione

---

### Es. 3 — Carrello della spesa

`ProductList` mostra un elenco di prodotti con un pulsante "Aggiungi". `Cart` mostra gli articoli aggiunti e il totale.

- `ProductList` riceve `products` e `onAdd` come props
- `Cart` riceve `cartItems` come prop, mostra la lista e calcola il totale con `getTotal`
- Usa l'array `products` già presente in cima a `App.jsx`
