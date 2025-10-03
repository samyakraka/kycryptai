import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What is pay-as-you-go pricing?",
    answer:
      "Pay-as-you-go allows you to pay only for the verifications you use beyond your plan limit. Additional verifications are charged at $0.50 per verification for Starter and $0.30 for Business plans.",
  },
  {
    question: "Can I change my plan later?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges or credits.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, debit cards, and bank transfers for Enterprise plans.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes! All plans come with a 14-day free trial. No credit card required to start. You can cancel anytime during the trial period.",
  },
  {
    question: "What happens if I exceed my verification limit?",
    answer:
      "You'll automatically be charged for additional verifications at the pay-as-you-go rate. We'll notify you when you're approaching your limit.",
  },
]

export function PricingFAQ() {
  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map((faq, index) => (
          <AccordionItem
            key={index}
            value={`item-${index}`}
            className="border border-border/50 rounded-lg px-6 bg-card"
          >
            <AccordionTrigger className="text-left hover:no-underline">{faq.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
