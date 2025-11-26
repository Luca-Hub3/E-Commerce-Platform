"use client"

import Link from "next/link"
import { ShoppingCart, Menu, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const { items } = useCart()
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center gap-2 group/logo">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary transition-all duration-200 ease-out group-hover/logo:scale-105 group-hover/logo:shadow-lg group-hover/logo:shadow-primary/30">
              <span className="text-lg font-bold text-primary-foreground">T</span>
            </div>
            <span className="text-xl font-bold transition-colors duration-150 group-hover/logo:text-primary">
              TechStore
            </span>
          </Link>

          <nav className="hidden md:flex gap-6">
            <Link
              href="/products"
              className="text-sm font-medium transition-colors duration-150 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 after:ease-out hover:after:w-full"
            >
              Products
            </Link>
            <Link
              href="/audio"
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 after:ease-out hover:after:w-full"
            >
              Audio
            </Link>
            <Link
              href="/accessories"
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 after:ease-out hover:after:w-full"
            >
              Accessories
            </Link>
            <Link
              href="/wearables"
              className="text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-primary relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-200 after:ease-out hover:after:w-full"
            >
              Wearables
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="icon" className="hidden md:flex group/btn">
              <User className="h-5 w-5 transition-all duration-150 ease-out group-hover/btn:scale-110 group-hover/btn:text-primary" />
              <span className="sr-only">Admin</span>
            </Button>
          </Link>

          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative group/cart">
              <ShoppingCart className="h-5 w-5 transition-all duration-150 ease-out group-hover/cart:scale-110 group-hover/cart:text-primary" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground shadow-md transition-transform duration-150 group-hover/cart:scale-110">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Cart</span>
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden group/menu">
                <Menu className="h-5 w-5 transition-transform duration-200 ease-out group-hover/menu:rotate-90" />
                <span className="sr-only">Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  href="/products"
                  className="text-lg font-medium hover:text-primary transition-all duration-150 ease-out hover:translate-x-1"
                >
                  Products
                </Link>
                <Link
                  href="/audio"
                  className="text-lg font-medium text-muted-foreground hover:text-primary transition-all duration-150 ease-out hover:translate-x-1"
                >
                  Audio
                </Link>
                <Link
                  href="/accessories"
                  className="text-lg font-medium text-muted-foreground hover:text-primary transition-all duration-150 ease-out hover:translate-x-1"
                >
                  Accessories
                </Link>
                <Link
                  href="/wearables"
                  className="text-lg font-medium text-muted-foreground hover:text-primary transition-all duration-150 ease-out hover:translate-x-1"
                >
                  Wearables
                </Link>
                <Link
                  href="/admin"
                  className="text-lg font-medium text-muted-foreground hover:text-primary transition-all duration-150 ease-out hover:translate-x-1"
                >
                  Admin
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
