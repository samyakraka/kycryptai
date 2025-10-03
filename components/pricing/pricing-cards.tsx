"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, Zap, TrendingDown, Shield } from "lucide-react"
import Link from "next/link"

const pricingTiers = [
  {
    name: "Standard Documents",
    icon: Shield,
    basePrice: "0.50",
    description: "Basic identity documents",
    documents: ["Aadhaar Card", "PAN Card", "Voter ID", "Driving License"],
    features: [
      "AI-powered verification",
      "Basic fraud detection",
      "Blockchain audit trail",
      "99.5% accuracy",
      "24-hour processing",
    ],
    volumeDiscounts: [
      { min: 1000, discount: 10 },
      { min: 5000, discount: 20 },
      { min: 10000, discount: 30 },
    ],
  },
  {
    name: "Advanced Documents",
    icon: Zap,
    basePrice: "1.00",
    description: "Complex verification with enhanced checks",
    documents: ["Passport", "Bank Statements", "Utility Bills", "Company Registration"],
    features: [
      "Advanced AI verification",
      "Enhanced fraud detection",
      "Real-time processing",
      "99.8% accuracy",
      "Priority support",
    ],
    volumeDiscounts: [
      { min: 1000, discount: 15 },
      { min: 5000, discount: 25 },
      { min: 10000, discount: 35 },
    ],
    popular: true,
  },
  {
    name: "Enterprise Verification",
    icon: TrendingDown,
    basePrice: "2.50",
    description: "Comprehensive multi-document verification",
    documents: ["Complete KYC Package", "Business Verification", "International Documents", "Custom Workflows"],
    features: [
      "Multi-document verification",
      "Enterprise fraud detection",
      "Instant processing",
      "99.9% accuracy",
      "Dedicated support",
    ],
    volumeDiscounts: [
      { min: 500, discount: 15 },
      { min: 2000, discount: 25 },
      { min: 5000, discount: 40 },
    ],
  },
]

export function PricingCards() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingTiers.map((tier, index) => {
          const Icon = tier.icon
          return (
            <Card
              key={index}
              className={`p-8 bg-card border-border/50 relative hover:border-primary/50 transition-all duration-300 ${
                tier.popular ? "border-primary shadow-lg shadow-primary/20 scale-105" : ""
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{tier.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">{tier.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">${tier.basePrice}</span>
                  <span className="text-muted-foreground">/verification</span>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 text-muted-foreground">SUPPORTED DOCUMENTS</h4>
                <div className="flex flex-wrap gap-2">
                  {tier.documents.map((doc, docIndex) => (
                    <span
                      key={docIndex}
                      className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {doc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold mb-3 text-muted-foreground">FEATURES</h4>
                <ul className="space-y-2">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6 p-4 rounded-lg bg-muted/50 border border-border/50">
                <h4 className="text-sm font-semibold mb-2">Volume Discounts</h4>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  {tier.volumeDiscounts.map((discount, discountIndex) => (
                    <li key={discountIndex}>
                      {discount.min.toLocaleString()}+ verifications:{" "}
                      <span className="text-success font-semibold">{discount.discount}% off</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/signup">
                <Button
                  className={`w-full ${tier.popular ? "bg-primary hover:bg-primary/90" : ""}`}
                  variant={tier.popular ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </Link>
            </Card>
          )
        })}
      </div>

      <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold">Need Custom Pricing?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            For enterprises with high volume or custom requirements, we offer tailored pricing plans with dedicated
            support, SLA guarantees, and custom integrations.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Contact Sales
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}
