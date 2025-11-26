# Come aggiungere immagini ai prodotti

## Passo 1: Aggiungi le immagini
Copia le immagini dei prodotti in questa cartella (`public/products/`).

Esempio di nomi file:
- `product-1.jpg` (per il prodotto con id "1")
- `product-2.jpg` (per il prodotto con id "2")
- `headphones.jpg`
- `smartwatch.jpg`
- ecc.

## Passo 2: Aggiorna products.json
Apri il file `data/products.json` e aggiorna il campo `"image"` per ogni prodotto.

### Esempio:
```json
{
  "id": "1",
  "name": "Wireless Headphones",
  "image": "/products/headphones.jpg",  // ← Percorso relativo da /public
  ...
}
```

### Formati supportati:
- `.jpg` / `.jpeg`
- `.png`
- `.webp`
- `.svg`

### Note importanti:
- Il percorso deve iniziare con `/` (es: `/products/immagine.jpg`)
- Il percorso è relativo alla cartella `public`
- Se l'immagine è in `public/products/headphones.jpg`, il percorso sarà `/products/headphones.jpg`
- Se l'immagine è in `public/headphones.jpg`, il percorso sarà `/headphones.jpg`

## Passo 3: Verifica
Dopo aver aggiunto le immagini e aggiornato il JSON, ricarica la pagina per vedere le nuove immagini.

