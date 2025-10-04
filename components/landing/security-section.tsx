import { Card } from "@/components/ui/card";
import {
  Database,
  Shield,
  Lock,
  Smartphone,
  BarChart3,
  Eye,
  Zap,
} from "lucide-react";

const securityFeatures = [
  {
    icon: Database,
    title: "Zero Data Storage",
    description: "No sensitive docs stored on our servers.",
  },
  {
    icon: Shield,
    title: "Government-Compliant",
    description: "Verified through DigiLocker, Aadhaar & PAN APIs.",
  },
  {
    icon: Lock,
    title: "Cryptographically Secured",
    description: "End-to-end encryption prevents tampering.",
  },
  {
    icon: Smartphone,
    title: "Consent-First Flow",
    description: "User must approve every verification.",
  },
  {
    icon: BarChart3,
    title: "Regular Security Audits",
    description: "Continuous compliance and monitoring.",
  },
  {
    icon: Eye,
    title: "Complete Transparency",
    description: "Institutions can track every verification record.",
  },
  {
    icon: Zap,
    title: "API-First Design",
    description: "Plug easily into HR, fintech, edtech, or gig platforms.",
  },
];

export function SecuritySection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Security First, Always
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your data, your control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {securityFeatures.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
