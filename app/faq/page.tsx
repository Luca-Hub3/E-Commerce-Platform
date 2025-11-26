import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  const faqs = [
    {
      category: "Orders & Shipping",
      questions: [
        {
          question: "How long does shipping take?",
          answer:
            "Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout for delivery within 2-3 business days.",
        },
        {
          question: "Do you ship internationally?",
          answer:
            "Yes, we ship to most countries worldwide. International shipping times vary by location, typically ranging from 7-14 business days.",
        },
        {
          question: "Can I track my order?",
          answer:
            "Once your order ships, you'll receive a tracking number via email. You can use this to monitor your package's journey.",
        },
      ],
    },
    {
      category: "Returns & Refunds",
      questions: [
        {
          question: "What is your return policy?",
          answer:
            "We offer a 30-day return policy on most items. Products must be unused and in their original packaging to qualify for a full refund.",
        },
        {
          question: "How do I initiate a return?",
          answer:
            "Contact our support team with your order number, and we'll provide you with a return shipping label and instructions.",
        },
        {
          question: "When will I receive my refund?",
          answer:
            "Refunds are processed within 5-7 business days after we receive your returned item. The funds will appear in your original payment method.",
        },
      ],
    },
    {
      category: "Products",
      questions: [
        {
          question: "Are all products authentic?",
          answer: "Yes, we only sell 100% authentic products directly from authorized distributors and manufacturers.",
        },
        {
          question: "Do products come with warranty?",
          answer:
            "Most products come with a manufacturer's warranty. Warranty details are listed on individual product pages.",
        },
        {
          question: "Can I cancel or modify my order?",
          answer:
            "Orders can be cancelled or modified within 2 hours of placement. After that, they enter our fulfillment process and cannot be changed.",
        },
      ],
    },
    {
      category: "Payment & Security",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and Apple Pay.",
        },
        {
          question: "Is my payment information secure?",
          answer:
            "Yes, we use industry-standard SSL encryption to protect all payment information. We never store complete credit card details on our servers.",
        },
        {
          question: "Do you offer payment plans?",
          answer: "Yes, we partner with financing providers to offer flexible payment plans on purchases over $500.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <div className="bg-muted/50 py-12 border-b">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Find answers to common questions about orders, shipping, returns, and more.
          </p>
        </div>
      </div>

      <div className="container py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          {faqs.map((category, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-semibold mb-4">{category.category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((faq, faqIdx) => (
                  <AccordionItem key={faqIdx} value={`item-${idx}-${faqIdx}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Can't find what you're looking for?</p>
          <a href="/contact" className="text-primary hover:underline font-medium">
            Contact our support team
          </a>
        </div>
      </div>
    </div>
  )
}
