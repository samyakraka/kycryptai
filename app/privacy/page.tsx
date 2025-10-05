import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-12">
                <h1 className="text-5xl font-bold mb-4">Privacy Policy</h1>
                <p className="text-muted-foreground">
                  Last updated: January 2025
                </p>
              </div>

              <div className="prose prose-invert max-w-none space-y-8">
                <div className="bg-card border border-border rounded-lg p-8 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      1. Information We Collect
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      We collect information that you provide directly to us,
                      including:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>
                        Personal identification information (name, email, phone
                        number)
                      </li>
                      <li>
                        Identity documents (passport, driver's license, national
                        ID)
                      </li>
                      <li>
                        Biometric data (facial recognition for verification
                        purposes)
                      </li>
                      <li>Company information (for institutional accounts)</li>
                      <li>
                        Payment information (processed securely through
                        third-party providers)
                      </li>
                      <li>Usage data and analytics</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      2. How We Use Your Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      We use the information we collect to:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>
                        Provide, maintain, and improve our verification services
                      </li>
                      <li>Process and complete transactions</li>
                      <li>Detect and prevent fraud and security threats</li>
                      <li>
                        Comply with legal obligations and regulatory
                        requirements
                      </li>
                      <li>
                        Send you technical notices, updates, and support
                        messages
                      </li>
                      <li>Respond to your comments and questions</li>
                      <li>Analyze usage patterns to improve our services</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      3. Data Security
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We implement industry-leading security measures to protect
                      your data, including:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4 mt-4">
                      <li>End-to-end encryption for all data transmission</li>
                      <li>
                        Cryptographically secured audit trails for verification
                        records
                      </li>
                      <li>Regular security audits and penetration testing</li>
                      <li>SOC 2 Type II compliance</li>
                      <li>GDPR and CCPA compliance</li>
                      <li>Secure data centers with 24/7 monitoring</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      4. Data Sharing and Disclosure
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      We do not sell your personal information. We may share
                      your information only in the following circumstances:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>
                        With institutions that you authorize to verify your
                        documents
                      </li>
                      <li>
                        With service providers who assist in our operations
                      </li>
                      <li>
                        To comply with legal obligations or respond to lawful
                        requests
                      </li>
                      <li>
                        To protect our rights, privacy, safety, or property
                      </li>
                      <li>
                        In connection with a merger, acquisition, or sale of
                        assets
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      5. Data Retention
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We retain your personal information for as long as
                      necessary to provide our services and comply with legal
                      obligations. Verification records are securely stored for
                      audit purposes but can be anonymized upon request where
                      legally permissible.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      You have the right to:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                      <li>Access your personal data</li>
                      <li>Correct inaccurate data</li>
                      <li>
                        Request deletion of your data (subject to legal
                        requirements)
                      </li>
                      <li>Object to processing of your data</li>
                      <li>Request data portability</li>
                      <li>Withdraw consent at any time</li>
                    </ul>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      7. Cookies and Tracking
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We use cookies and similar tracking technologies to track
                      activity on our service and hold certain information. You
                      can instruct your browser to refuse all cookies or to
                      indicate when a cookie is being sent.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      8. International Data Transfers
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Your information may be transferred to and maintained on
                      computers located outside of your jurisdiction where data
                      protection laws may differ. We ensure appropriate
                      safeguards are in place for such transfers.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      9. Children's Privacy
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Our service is not intended for individuals under 18 years
                      of age. We do not knowingly collect personal information
                      from children under 18.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">
                      10. Changes to This Policy
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We may update our Privacy Policy from time to time. We
                      will notify you of any changes by posting the new Privacy
                      Policy on this page and updating the "Last updated" date.
                    </p>
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold mb-4">11. Contact Us</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have any questions about this Privacy Policy,
                      please contact us at privacy@kycryptai.com or our Data
                      Protection Officer at dpo@kycryptai.com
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
  );
}
