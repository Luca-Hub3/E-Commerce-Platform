"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { useCart } from "@/lib/cart-context"
import { ArrowRight, Star, Shield, Truck } from "lucide-react"
import products from "@/data/products.json"
import { useToast } from "@/hooks/use-toast"

export default function HomePage() {
  const { addToCart } = useCart()
  const { toast } = useToast()
  const featuredProducts = products.filter((p) => p.featured)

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
        <section className="relative overflow-hidden bg-gradient-to-b from-muted/50 to-background py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-4 inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-accent shadow-sm">
                New Collection Available
              </div>
              <h1 className="mb-6 text-4xl font-bold tracking-tight text-balance md:text-6xl">
                Premium Tech Products for Modern Professionals
              </h1>
              <p className="mb-8 text-lg text-muted-foreground text-pretty leading-relaxed">
                Discover our curated selection of cutting-edge technology and accessories designed to elevate your
                workspace and lifestyle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/products">
                  <Button
                    size="lg"
                    className="text-base transition-all duration-200 ease-out hover:shadow-lg hover:scale-105 group/btn"
                  >
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-150 ease-out group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/products?category=Featured">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-base bg-transparent transition-all duration-200 ease-out hover:shadow-md hover:scale-105 group/btn"
                  >
                    View Featured
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-y border-border/40 bg-muted/30 py-12">
          <div className="container">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="flex items-start gap-4 group/feature transition-all duration-200 ease-out hover:translate-y-[-2px]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-all duration-200 ease-out group-hover/feature:bg-primary/20 group-hover/feature:scale-105 group-hover/feature:shadow-lg group-hover/feature:shadow-primary/20">
                  <Truck className="h-6 w-6 text-primary transition-transform duration-150 ease-out group-hover/feature:scale-105" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 transition-colors duration-150 group-hover/feature:text-primary">
                    Free Shipping
                  </h3>
                  <p className="text-sm text-muted-foreground">On orders over $100</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group/feature transition-all duration-200 ease-out hover:translate-y-[-2px]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 transition-all duration-200 ease-out group-hover/feature:bg-primary/20 group-hover/feature:scale-105 group-hover/feature:shadow-lg group-hover/feature:shadow-primary/20">
                  <Shield className="h-6 w-6 text-primary transition-transform duration-150 ease-out group-hover/feature:scale-105" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 transition-colors duration-150 group-hover/feature:text-primary">
                    Secure Payment
                  </h3>
                  <p className="text-sm text-muted-foreground">100% secure transactions</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group/feature transition-all duration-200 ease-out hover:translate-y-[-2px]">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 transition-all duration-200 ease-out group-hover/feature:bg-accent/20 group-hover/feature:scale-105 group-hover/feature:shadow-lg group-hover/feature:shadow-accent/20">
                  <Star className="h-6 w-6 text-accent transition-transform duration-150 ease-out group-hover/feature:scale-105" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 transition-colors duration-150 group-hover/feature:text-accent">
                    Premium Quality
                  </h3>
                  <p className="text-sm text-muted-foreground">Carefully curated products</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mb-12 flex items-end justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Featured Products</h2>
                <p className="mt-2 text-muted-foreground">Hand-picked items from our latest collection</p>
              </div>
              <Link href="/products" className="hidden md:block">
                <Button
                  variant="outline"
                  className="group/btn transition-all duration-200 ease-out hover:shadow-md bg-transparent"
                >
                  View All
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 ease-out group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>

            <div className="mt-8 text-center md:hidden">
              <Link href="/products">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent group/btn transition-all duration-200 ease-out"
                >
                  View All Products
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 ease-out group-hover/btn:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 text-primary-foreground md:py-24 relative overflow-hidden">
          <div className="container relative z-10">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-balance">
                Ready to Upgrade Your Tech?
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80 text-pretty leading-relaxed">
                Join thousands of satisfied customers who trust us for their tech needs.
              </p>
              <div className="mt-8">
                <Link href="/products">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="text-base transition-all duration-200 ease-out hover:scale-105 hover:shadow-xl group/btn"
                  >
                    Explore Products
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-150 ease-out group-hover/btn:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
