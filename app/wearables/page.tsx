"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useCart } from "@/lib/cart-context"
import products from "@/data/products.json"
import { useToast } from "@/hooks/use-toast"
import { Watch, Activity } from "lucide-react"

export default function WearablesPage() {
  const { addToCart } = useCart()
  const { toast } = useToast()

  const wearableProducts = products.filter((p) => p.category === "Wearables")

  const handleAddToCart = (product: any) => {
    addToCart(product)
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <div className="border-b border-border/40 bg-gradient-to-br from-background via-muted/30 to-background py-16">
          <div className="container">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <Watch className="h-6 w-6 text-primary-foreground" />
              </div>
              <Activity className="h-8 w-8 text-muted-foreground" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl max-w-3xl text-balance">
              Smart Wearables & Fitness Tech
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl text-pretty">
              Stay connected and monitor your health with our advanced collection of smartwatches and wearable
              technology featuring cutting-edge sensors and intuitive interfaces.
            </p>
            <div className="mt-6 flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Health Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Fitness Monitoring</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <span className="text-muted-foreground">Smart Notifications</span>
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="container py-12">
          <div className="mb-8">
            <p className="text-sm text-muted-foreground">
              Showing {wearableProducts.length} {wearableProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

          {wearableProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {wearableProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No wearable products available at the moment.</p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
