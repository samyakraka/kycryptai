import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Blocks, Brain, ArrowRight } from "lucide-react";
import Link from "next/link";

export function TechnologySection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-gradient-to-br from-primary/5 via-card to-accent/5 border-border/50">
            <div className="text-center space-y-8">
              <div className="flex justify-center gap-8 mb-8">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Blocks className="h-8 w-8 text-primary" />
                </div>
                <div className="text-4xl font-bold text-muted-foreground">
                  +
                </div>
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Powered by <span className="text-primary">Advanced AI</span>
              </h2>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Built for trust, transparency, and scalability. Experience the
                future of identity verification with our cutting-edge technology
                stack designed for Digital Bharat.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Link href="/docs">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-lg px-8 h-12"
                  >
                    Explore Documentation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-lg px-8 h-12 bg-transparent"
                  >
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
