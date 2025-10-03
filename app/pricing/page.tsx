import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PricingCards } from "@/components/pricing/pricing-cards"
import { PricingFAQ } from "@/components/pricing/pricing-faq"
import { UsageCalculator } from "@/components/pricing/usage-calculator"

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold">Pay Only for What You Use</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Simple, transparent pay-as-you-go pricing. No monthly fees, no commitments. Scale as you grow.
              </p>
            </div>

            <PricingCards />
            <UsageCalculator />
            <PricingFAQ />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
