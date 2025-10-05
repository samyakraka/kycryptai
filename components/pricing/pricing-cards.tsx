"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Zap } from "lucide-react";
import Link from "next/link";

export function PricingCards() {
  return (
    <div className="space-y-12">
      <div className="flex justify-center">
        <Card className="p-8 bg-card border-primary shadow-lg shadow-primary/20 max-w-md w-full relative">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <Zap className="h-3 w-3" />
              Pay as You Go
            </div>
          </div>

          <div className="mb-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold">KYC Verification</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              Simple, transparent pricing for all your verification needs
            </p>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl font-bold text-primary">₹2.5</span>
              <span className="text-muted-foreground text-lg">
                /verification
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-3 text-muted-foreground text-center">
              SUPPORTED DOCUMENTS
            </h4>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                "Aadhaar Card",
                "PAN Card",
                "Passport",
                "Voter ID",
                "Driving License",
                "Bank Statements",
              ].map((doc, docIndex) => (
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
            <h4 className="text-sm font-semibold mb-3 text-muted-foreground text-center">
              WHAT'S INCLUDED
            </h4>
            <ul className="space-y-2">
              {[
                "AI-powered verification",
                "Real-time fraud detection",
                "Comprehensive audit trail",
                "99.8% accuracy guarantee",
                "Instant processing",
                "24/7 API access",
                "Developer dashboard",
                "Email support",
              ].map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/signup">
            <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
              Start Verifying Now
            </Button>
          </Link>
        </Card>
      </div>

      <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="text-center space-y-4">
          <h3 className="text-2xl font-bold">Need Custom Pricing?</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            For enterprises with high volume or custom requirements, we offer
            tailored pricing plans with dedicated support, SLA guarantees, and
            custom integrations.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Contact Sales
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
