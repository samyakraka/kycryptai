import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16 space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold">
                  Frequently Asked Questions
                </h1>
                <p className="text-xl text-muted-foreground">
                  Everything you need to know about KYCryptAI
                </p>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold mb-6">General Questions</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    <AccordionItem
                      value="item-1"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        What is KYCryptAI?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        KYCryptAI is an AI-powered identity verification
                        platform that uses advanced machine learning to detect
                        document forgery and advanced cryptography to create
                        tamper-proof verification records. We help individuals
                        verify their identity and institutions validate
                        documents quickly and securely.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-2"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        How does the AI forgery detection work?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Our AI models analyze multiple aspects of documents
                        including microprinting, security features, font
                        consistency, image manipulation artifacts, and more. The
                        system has been trained on millions of authentic and
                        forged documents to achieve 99.7% accuracy in detecting
                        sophisticated forgeries.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-3"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        What documents can I verify?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We support verification of passports, driver's licenses,
                        national ID cards, utility bills, bank statements, and
                        other government-issued documents from over 190
                        countries.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-4"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        How long does verification take?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Most verifications are completed within 2-5 minutes.
                        Complex cases requiring manual review may take up to 24
                        hours. You'll receive real-time updates throughout the
                        process.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6">
                    Security & Privacy
                  </h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    <AccordionItem
                      value="item-5"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        Is my data secure?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Yes. We use bank-level encryption (AES-256) for all data
                        at rest and in transit. All verification records are
                        cryptographically secured, creating an immutable audit
                        trail. We're SOC 2 Type II certified and fully compliant
                        with GDPR and CCPA regulations.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-6"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        Who can see my documents?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Only you and institutions you explicitly authorize can
                        access your documents. We never share your data with
                        third parties without your consent. You can revoke
                        access at any time from your dashboard.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-7"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        How long do you keep my data?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We retain your data for as long as your account is
                        active or as needed to provide services. You can request
                        deletion at any time, subject to legal retention
                        requirements. Verification records are securely managed
                        according to data retention policies.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-8"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        How are verification records secured?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Every verification creates a cryptographic hash that is
                        securely stored. This creates a tamper-proof record that
                        can be independently verified by any party. It ensures
                        complete transparency and prevents fraud or manipulation
                        of verification records.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6">For Institutions</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    <AccordionItem
                      value="item-9"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        How do I integrate KYCryptAI into my platform?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We offer a comprehensive REST API, SDKs for popular
                        languages (JavaScript, Python, Ruby, Java), and
                        pre-built UI components. Most integrations can be
                        completed in under a day. Our documentation includes
                        step-by-step guides and code examples.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-10"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        What's your pricing model?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We offer flexible pricing: pay-as-you-go at $2 per
                        verification, or volume-based plans starting at
                        $499/month for 500 verifications. Enterprise customers
                        get custom pricing with dedicated support and SLAs. See
                        our pricing page for details.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-11"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        Do you offer compliance support?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Yes. We help institutions meet KYC/AML requirements
                        across different jurisdictions. Our platform generates
                        compliance reports and maintains audit trails.
                        Enterprise customers get access to our compliance team
                        for guidance on regulatory requirements.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-12"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        What's your uptime guarantee?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We maintain 99.9% uptime with redundant infrastructure
                        across multiple regions. Enterprise customers receive
                        SLA guarantees with financial credits for any downtime.
                        We provide real-time status updates at
                        status.kycryptai.com
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-6">Billing & Support</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    <AccordionItem
                      value="item-13"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        What payment methods do you accept?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        We accept all major credit cards (Visa, Mastercard,
                        Amex), ACH transfers, and wire transfers for enterprise
                        accounts. Cryptocurrency payments are available upon
                        request.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-14"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        Can I cancel my subscription?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Yes, you can cancel anytime from your dashboard.
                        Pay-as-you-go users can stop using the service
                        immediately. Subscription users will have access until
                        the end of their billing period. No refunds for partial
                        months.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-15"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        What support options are available?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        All users get email support with 24-hour response time.
                        Professional plan includes priority support with 4-hour
                        response. Enterprise customers get dedicated account
                        managers, 24/7 phone support, and 1-hour response SLA.
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                      value="item-16"
                      className="bg-card border border-border rounded-lg px-6"
                    >
                      <AccordionTrigger className="text-left">
                        Do you offer training?
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        Yes. We provide comprehensive documentation, video
                        tutorials, and webinars for all users. Enterprise
                        customers receive personalized onboarding sessions and
                        ongoing training for their teams.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </div>
              </div>

              <div className="mt-16 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-8 text-center">
                <h2 className="text-2xl font-bold mb-4">
                  Still have questions?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Our team is here to help. Get in touch and we'll respond
                  within 24 hours.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                >
                  Contact Support
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
