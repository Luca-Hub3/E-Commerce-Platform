"use client"

import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/lib/types"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Eye } from "lucide-react"
import { getProductImage } from "@/lib/image-utils"

interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  // Usa l'immagine del prodotto se disponibile, altrimenti genera automaticamente una basata sul nome
  const imageSrc = product.image && !product.image.includes("placeholder") 
    ? product.image 
    : getProductImage(product.name, product.category)

  return (
    <Card className="group overflow-hidden transition-all duration-200 ease-out hover:shadow-xl hover:-translate-y-1 border-border/50">
      <Link href={`/products/${product.id}`}>
        <CardContent className="p-0">
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-out">
              <div className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground backdrop-blur-sm rounded-full text-sm font-medium shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200 ease-out">
                <Eye className="h-4 w-4" />
                Quick View
              </div>
            </div>
            {product.featured && (
              <div className="absolute top-2 left-2 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">
                Featured
              </div>
            )}
          </div>
        </CardContent>
      </Link>
      <CardFooter className="flex flex-col items-start gap-2 p-4">
        <Link href={`/products/${product.id}`} className="w-full">
          <div className="text-xs uppercase tracking-wide text-muted-foreground font-medium transition-colors duration-150 group-hover:text-primary">
            {product.category}
          </div>
          <h3 className="font-semibold text-base leading-tight line-clamp-2 mt-1 transition-colors duration-150 group-hover:text-primary">
            {product.name}
          </h3>
          <div className="mt-3 flex items-center justify-between w-full">
            <span className="text-xl font-bold transition-all duration-150 ease-out group-hover:scale-105 group-hover:text-primary inline-block">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-xs text-muted-foreground">
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>
        </Link>
        {onAddToCart && (
          <Button
            onClick={(e) => {
              e.preventDefault()
              onAddToCart(product)
            }}
            className="w-full mt-2 group/btn transition-all duration-150 ease-out hover:shadow-md active:scale-95"
            disabled={product.stock === 0}
          >
            <ShoppingCart className="mr-2 h-4 w-4 transition-transform duration-150 ease-out group-hover/btn:scale-110" />
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
