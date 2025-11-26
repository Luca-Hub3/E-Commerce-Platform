import { Truck, Globe, Package, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ShippingPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-muted/50 py-12 border-b">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Shipping Information</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Learn about our shipping options, delivery times, and policies.
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-full bg-primary/10 p-2">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Standard Shipping</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Free on orders over $100</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Delivery: 5-7 business days</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Cost: $9.99 (free over $100)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Tracking included</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-full bg-primary/10 p-2">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Express Shipping</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Fast delivery for urgent orders</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Delivery: 2-3 business days</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Cost: $24.99</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Priority tracking</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-full bg-primary/10 p-2">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>International Shipping</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Worldwide delivery available</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Delivery: 7-14 business days</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Cost varies by location</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Customs fees may apply</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-full bg-primary/10 p-2">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>In-Store Pickup</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Free pickup at our locations</p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Ready: 2-4 hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Cost: Free</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Email notification when ready</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-semibold">Shipping Policy</h2>

          <div>
            <h3 className="font-semibold mb-2">Processing Time</h3>
            <p className="text-muted-foreground">
              Orders are processed within 1-2 business days. Orders placed on weekends or holidays will be processed the
              next business day.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Tracking Your Order</h3>
            <p className="text-muted-foreground">
              Once your order ships, you'll receive a confirmation email with a tracking number. Use this number to
              track your package on the carrier's website.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Shipping Restrictions</h3>
            <p className="text-muted-foreground">
              Some items may have shipping restrictions based on location or local regulations. We'll notify you during
              checkout if any items cannot be shipped to your address.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Damaged or Lost Packages</h3>
            <p className="text-muted-foreground">
              If your package arrives damaged or goes missing, please contact us within 48 hours of the expected
              delivery date. We'll work with the carrier to resolve the issue promptly.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
