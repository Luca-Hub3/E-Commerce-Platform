import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4 group/logo">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary transition-all duration-200 ease-out group-hover/logo:scale-105 group-hover/logo:shadow-lg group-hover/logo:shadow-primary/30">
                <span className="text-lg font-bold text-primary-foreground">T</span>
              </div>
              <span className="text-xl font-bold transition-colors duration-150 group-hover/logo:text-primary">
                TechStore
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium tech products for modern professionals. Demo store for portfolio purposes.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/products"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Audio"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Audio
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Accessories"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Wearables"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Wearables
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Shipping
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="hover:text-primary transition-all duration-150 ease-out inline-flex items-center hover:translate-x-0.5"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40">
          <p className="text-center text-sm text-muted-foreground">
            © 2025 TechStore. Demo project - not a real store.
          </p>
        </div>
      </div>
    </footer>
  )
}
