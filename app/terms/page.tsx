import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <h1 className="text-5xl font-bold mb-4">Terms of Service</h1>
                <p className="text-muted-foreground">Last updated: January 2025</p>
              </div>

              <div className="prose prose-invert max-w-none space-y-8">
                <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      By accessing and using KYCryptAI's services, you accept and agree to be bound by the terms and
                      provision of this agreement. If you do not agree to abide by the above, please do not use this
                      service.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">2. Use License</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Permission is granted to temporarily access KYCryptAI's services for personal or commercial use
                      subject to the restrictions set in these terms of service. This is the grant of a license, not a
                      transfer of title, and under this license you may not:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Modify or copy the materials</li>
                      <li>Use the materials for any commercial purpose without proper licensing</li>
                      <li>Attempt to decompile or reverse engineer any software contained on KYCryptAI's platform</li>
                      <li>Remove any copyright or other proprietary notations from the materials</li>
                      <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      When you create an account with us, you must provide accurate, complete, and current information.
                      Failure to do so constitutes a breach of the Terms, which may result in immediate termination of
                      your account. You are responsible for safeguarding the password and for all activities that occur
                      under your account.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">4. Data Processing and Privacy</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      KYCryptAI processes personal data in accordance with applicable data protection laws. By using our
                      services, you consent to the collection, use, and processing of your data as described in our
                      Privacy Policy. We implement industry-standard security measures to protect your data.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">5. Service Availability</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We strive to maintain 99.9% uptime but do not guarantee uninterrupted access to our services. We
                      reserve the right to modify, suspend, or discontinue any part of the service at any time without
                      prior notice.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">6. Payment Terms</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Paid services are billed in advance on a monthly or annual basis. All fees are non-refundable
                      except as required by law. We reserve the right to change our pricing with 30 days notice to
                      existing customers.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">7. Limitation of Liability</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      In no event shall KYCryptAI or its suppliers be liable for any damages (including, without
                      limitation, damages for loss of data or profit, or due to business interruption) arising out of
                      the use or inability to use KYCryptAI's services.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">8. Governing Law</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      These terms shall be governed and construed in accordance with the laws of the State of
                      California, United States, without regard to its conflict of law provisions.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">9. Changes to Terms</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We reserve the right to modify these terms at any time. We will notify users of any material
                      changes via email or through our platform. Continued use of the service after changes constitutes
                      acceptance of the new terms.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">10. Contact Information</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have any questions about these Terms, please contact us at legal@kycryptai.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
