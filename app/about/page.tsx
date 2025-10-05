import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Shield, Users, Target, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16 space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold">
                  About KYCryptAI
                </h1>
                <p className="text-xl text-muted-foreground">
                  Revolutionizing identity verification with advanced AI
                  technology
                </p>
              </div>

              <div className="prose prose-invert max-w-none space-y-8">
                <div className="bg-card border border-border rounded-lg p-8">
                  <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    KYCryptAI is on a mission to make identity verification
                    secure, fast, and accessible to everyone. We combine
                    cutting-edge AI technology with advanced security to detect
                    document forgery and provide tamper-proof verification
                    records that institutions can trust.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-card border border-border rounded-lg p-6">
                    <Shield className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">Security First</h3>
                    <p className="text-muted-foreground">
                      Every verification is cryptographically secured, ensuring
                      comprehensive audit trails and complete transparency.
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6">
                    <Users className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">User-Centric</h3>
                    <p className="text-muted-foreground">
                      We put users in control of their data with transparent
                      processes and clear communication at every step.
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6">
                    <Target className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">AI-Powered</h3>
                    <p className="text-muted-foreground">
                      Our advanced AI models detect even sophisticated forgeries
                      with 99.7% accuracy, protecting institutions from fraud.
                    </p>
                  </div>

                  <div className="bg-card border border-border rounded-lg p-6">
                    <Award className="h-12 w-12 text-primary mb-4" />
                    <h3 className="text-xl font-bold mb-2">Industry Leading</h3>
                    <p className="text-muted-foreground">
                      Trusted by over 500+ institutions worldwide, processing
                      millions of verifications with industry-leading speed and
                      accuracy.
                    </p>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-8">
                  <h2 className="text-3xl font-bold mb-4">Our Story</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Founded in 2023, KYCryptAI was born from a simple
                      observation: traditional KYC processes are slow,
                      expensive, and vulnerable to fraud. Our founders, a team
                      of AI researchers and security experts, saw an opportunity
                      to revolutionize the industry.
                    </p>
                    <p>
                      Today, we serve hundreds of financial institutions,
                      fintech companies, and enterprises worldwide, processing
                      millions of verifications monthly. Our platform has
                      prevented over $50M in fraud while reducing verification
                      times from days to minutes.
                    </p>
                    <p>
                      We're backed by leading venture capital firms and continue
                      to push the boundaries of what's possible in identity
                      verification technology.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-8 text-center">
                  <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    We're always looking for talented individuals to help us
                    build the future of identity verification.
                  </p>
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    View Open Positions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
