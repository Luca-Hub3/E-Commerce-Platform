/**
 * Genera automaticamente un URL di immagine placeholder basato sul nome del prodotto
 * Usa Unsplash Source API per ottenere immagini realistiche
 */
export function getProductImage(productName: string, category?: string): string {
  // Mappa di keyword per categoria/nome prodotto
  const keywordMap: Record<string, string> = {
    "Wireless Headphones": "wireless-headphones",
    "Smart Watch Pro": "smartwatch",
    "Laptop Stand": "laptop-stand",
    "Mechanical Keyboard": "mechanical-keyboard",
    "4K Webcam": "webcam",
    "Portable SSD": "ssd-hard-drive",
    "Wireless Mouse": "computer-mouse",
    "USB-C Hub": "usb-hub",
    "Bluetooth Speaker": "bluetooth-speaker",
    "Phone Stand": "phone-stand",
    "HD Monitor": "computer-monitor",
    "Desk Lamp": "desk-lamp",
  }

  // Prova a trovare una keyword specifica
  let keyword = keywordMap[productName]
  
  // Se non trovata, usa la categoria o il nome del prodotto
  if (!keyword) {
    keyword = category?.toLowerCase() || productName.toLowerCase().split(" ")[0]
  }

  // Usa Unsplash Source API per generare immagini realistiche
  // Formato: https://source.unsplash.com/400x400/?keyword
  return `https://source.unsplash.com/400x400/?${encodeURIComponent(keyword)}&sig=${productName.length}`
}

/**
 * Versione alternativa usando Picsum (immagini casuali ma sempre le stesse per lo stesso seed)
 */
export function getProductImagePicsum(productName: string): string {
  // Usa il nome del prodotto come seed per avere sempre la stessa immagine
  const seed = productName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return `https://picsum.photos/seed/${seed}/400/400`
}
