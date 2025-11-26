import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { CartProvider } from "@/lib/cart-context"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TechStore - Premium Tech Products",
  description: "Demo e-commerce platform for modern tech products",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/rg.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/rg.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/rg.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "rg.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <CartProvider>{children}</CartProvider>
        {/* Analytics component removed */}
      </body>
    </html>
  )
}
