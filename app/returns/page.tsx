import { RotateCcw, CheckCircle, XCircle, AlertCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen">
      <div className="bg-muted/50 py-12 border-b">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Returns & Refunds</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            We want you to be completely satisfied with your purchase. Learn about our return policy and process.
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-primary/10 p-2">
                  <RotateCcw className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">30-Day Return Policy</h3>
                  <p className="text-muted-foreground">
                    We offer a hassle-free 30-day return policy on most items. If you're not completely satisfied with
                    your purchase, you can return it for a full refund or exchange.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto space-y-8 mb-12">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Return Process</h2>
            <ol className="space-y-4">
              <li className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Contact Us</h3>
                  <p className="text-muted-foreground">
                    Email our support team at support@techstore-demo.com with your order number and reason for return.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Receive Return Label</h3>
                  <p className="text-muted-foreground">
                    We'll send you a prepaid return shipping label via email within 24 hours.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Ship Your Return</h3>
                  <p className="text-muted-foreground">
                    Pack the item securely in its original packaging and attach the return label.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Get Your Refund</h3>
                  <p className="text-muted-foreground">
                    Once we receive and inspect your return, we'll process your refund within 5-7 business days.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-12">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <CardTitle>Eligible for Return</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Unused items in original packaging</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Items with all accessories and manuals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Items returned within 30 days</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Defective or damaged items</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <XCircle className="h-5 w-5 text-red-500" />
                <CardTitle>Not Eligible for Return</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Opened software or digital products</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Items without original packaging</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Items returned after 30 days</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>Clearance or final sale items</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl font-semibold">Additional Information</h2>

          <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold mb-1">Restocking Fee</h3>
                  <p className="text-sm text-muted-foreground">
                    A 15% restocking fee may apply to opened electronics that are returned in non-defective condition.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div>
            <h3 className="font-semibold mb-2">Exchanges</h3>
            <p className="text-muted-foreground">
              If you'd like to exchange an item for a different size, color, or model, please follow the return process
              and place a new order for the desired item.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Refund Method</h3>
            <p className="text-muted-foreground">
              Refunds will be issued to your original payment method. If you paid with a credit card, the refund will
              appear on your statement within 5-10 business days after processing.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">International Returns</h3>
            <p className="text-muted-foreground">
              International customers are responsible for return shipping costs and any customs fees. Please contact us
              before initiating an international return.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
