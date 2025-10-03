import { Card } from "@/components/ui/card"
import { Sparkles, Lock, BarChart3, Zap } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Generative AI Forgery Detection",
    description:
      "Advanced AI models detect even the most sophisticated document forgeries with unprecedented accuracy.",
  },
  {
    icon: Lock,
    title: "Blockchain-Backed Audit Trails",
    description: "Immutable verification records stored on blockchain ensure complete transparency and trust.",
  },
  {
    icon: BarChart3,
    title: "Confidence-Based Authenticity Score",
    description: "Get detailed confidence scores for every verification, helping you make informed decisions.",
  },
  {
    icon: Zap,
    title: "Instant Verification",
    description: "Real-time document processing and verification in seconds, not days.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Why Choose KYCryptAI</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cutting-edge technology meets enterprise-grade security
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
