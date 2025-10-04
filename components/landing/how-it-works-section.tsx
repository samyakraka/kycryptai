import { Card } from "@/components/ui/card";
import { Shield, CreditCard, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: Shield,
    title: "Verify Once",
    description:
      "Upload Aadhaar, PAN, or other identity proofs via official APIs and authenticate via OTP.",
    step: "01",
  },
  {
    icon: CreditCard,
    title: "Get Unique KYC ID",
    description:
      "Our system generates a 12-digit reusable KYC ID securely linked to your verified data.",
    step: "02",
  },
  {
    icon: RefreshCw,
    title: "Reuse Anywhere",
    description:
      "Share your KYC ID with authorized platforms — they can verify instantly via API, without viewing raw documents.",
    step: "03",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three Simple Steps to Secure, Reusable Verification
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/4 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-1/2 z-0" />
              )}
              <Card className="relative p-8 bg-card border-border/50 hover:border-primary/50 transition-all duration-300 group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                    <span className="text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
