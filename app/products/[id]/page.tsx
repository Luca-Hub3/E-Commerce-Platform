import ProductDetailClient from "./ProductDetailClient"
import productsData from "@/data/products.json"

// Generate static params for static export
export async function generateStaticParams() {
  // Assicurati che productsData sia un array
  const products = Array.isArray(productsData) ? productsData : []
  
  // Restituisce un array di oggetti con la chiave che corrisponde al nome del segmento dinamico [id]
  return products.map((product: { id: string | number }) => ({
    id: String(product.id),
  }))
}

// Esporta anche dynamicParams per compatibilità
export const dynamicParams = false

export default function ProductDetailPage() {
  return <ProductDetailClient />
}
