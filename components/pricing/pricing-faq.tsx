import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does the pay-as-you-go pricing work?",
    answer:
      "It's simple! You pay only ₹2.5 for each document verification you process. No monthly subscriptions, no hidden fees, no minimum commitments. Use our API to verify documents and get charged only for successful verifications.",
  },
  {
    question: "What types of documents can I verify for ₹2.5?",
    answer:
      "All document types are included at the same price: Aadhaar Card, PAN Card, Passport, Voter ID, Driving License, Bank Statements, and more. Whether it's a simple ID check or complex document analysis, it's always ₹2.5 per verification.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply sign up for a free account, get your API keys, and start verifying documents immediately. No setup fees or onboarding costs. You'll only be charged when you successfully verify documents.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, debit cards, UPI, net banking, and digital wallets. All payments are processed securely with industry-standard encryption.",
  },
  {
    question: "Is there a free trial or free credits?",
    answer:
      "Yes! New users get 10 free verification credits to test our service. No credit card required to start. After using your free credits, you pay ₹2.5 per verification.",
  },
  {
    question: "Are there any volume discounts?",
    answer:
      "Our pricing is already optimized for all volumes. At ₹2.5 per verification, you get enterprise-grade AI verification, fraud detection, and comprehensive audit trails without needing to negotiate volume pricing.",
  },
  {
    question: "What happens if a verification fails?",
    answer:
      "You're only charged for successful verifications. If our system cannot process a document due to poor quality or technical issues, you won't be charged for that attempt.",
  },
  {
    question: "Can I track my usage and costs?",
    answer:
      "Absolutely! Your dashboard shows real-time usage statistics, verification history, and detailed billing information. You can monitor your costs and usage patterns anytime.",
  },
];

export function PricingFAQ() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>
      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border/50 rounded-lg px-6 bg-card"
          >
            <AccordionTrigger className="text-left hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
