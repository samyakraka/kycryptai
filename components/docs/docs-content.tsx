import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function DocsContent() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-16">
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Getting Started with KYCryptAI
        </h1>
        <p className="text-xl text-muted-foreground">
          Learn how to integrate AI-powered KYC verification into your
          application in minutes.
        </p>
      </div>

      {/* Getting Started Section */}
      <section id="introduction" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Introduction</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          KYCryptAI provides a comprehensive API for verifying identity
          documents using advanced AI technology. Our platform supports Aadhaar
          cards, PAN cards, utility bills, and more with industry-leading
          accuracy and security.
        </p>
        <Card className="p-6 bg-card border-border/50">
          <h3 className="font-semibold mb-3">Key Features</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Real-time document verification with 98%+ accuracy</li>
            <li>• AI-powered forgery detection using deep learning</li>
            <li>• Comprehensive immutable audit trails</li>
            <li>• RESTful API with comprehensive documentation</li>
            <li>• Webhook support for async operations</li>
            <li>• Multi-language SDK support (Node.js, Python, React)</li>
            <li>• Enterprise-grade security and compliance</li>
          </ul>
        </Card>
      </section>

      <section id="quick-start" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Quick Start</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Get up and running with KYCryptAI in just a few steps. Follow this
          guide to make your first verification request.
        </p>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold mb-3">
              Step 1: Get Your API Key
            </h3>
            <p className="text-muted-foreground mb-3">
              Sign up for an account and navigate to the API Keys section in
              your dashboard to generate your API key.
            </p>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <code className="text-sm font-mono text-primary">
                API_KEY=kycrypt_live_1234567890abcdef
              </code>
            </Card>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              Step 2: Make Your First Request
            </h3>
            <p className="text-muted-foreground mb-3">
              Use our API to verify a document.
            </p>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <pre className="text-sm font-mono overflow-x-auto">
                <code className="text-foreground">{`curl -X POST https://api.kycryptai.com/v1/verify \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "document=@aadhaar.jpg" \\
  -F "type=aadhaar"`}</code>
              </pre>
            </Card>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">
              Step 3: Handle the Response
            </h3>
            <p className="text-muted-foreground mb-3">
              Process the verification result in your application.
            </p>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <pre className="text-sm font-mono overflow-x-auto">
                <code className="text-foreground">{`{
  "status": "verified",
  "confidence_score": 98.5,
  "document_type": "aadhaar",
  "extracted_data": {
    "name": "John Doe",
    "aadhaar_number": "XXXX-XXXX-1234",
    "dob": "1990-01-01"
  },

  "validity": "6 months",
  "verification_id": "ver_abc123"
}`}</code>
              </pre>
            </Card>
          </div>
        </div>
      </section>

      <section id="installation" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Installation</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Install our SDK for your preferred programming language.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Node.js / JavaScript</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <code className="text-sm font-mono text-foreground">
                npm install @kycryptai/sdk
              </code>
            </Card>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Python</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <code className="text-sm font-mono text-foreground">
                pip install kycryptai
              </code>
            </Card>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">React / Next.js</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <code className="text-sm font-mono text-foreground">
                npm install @kycryptai/react
              </code>
            </Card>
          </Card>
        </div>
      </section>

      {/* API Reference Section */}
      <section id="authentication" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Authentication</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          All API requests require authentication using your API key. Include it
          in the Authorization header with the Bearer scheme.
        </p>
        <Card className="p-6 bg-card border-border/50 space-y-4">
          <div className="flex items-start gap-3">
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              Bearer Token
            </Badge>
            <div>
              <p className="font-semibold mb-1">Authorization Header</p>
              <p className="text-sm text-muted-foreground">
                Include your API key in every request to authenticate your
                application.
              </p>
            </div>
          </div>
          <Card className="p-4 bg-secondary/50 border-border/50">
            <code className="text-sm font-mono text-foreground">
              Authorization: Bearer YOUR_API_KEY
            </code>
          </Card>
          <div className="pt-2">
            <p className="text-sm text-muted-foreground">
              <strong>Security Note:</strong> Never expose your API key in
              client-side code. Always make API calls from your backend server.
            </p>
          </div>
        </Card>
      </section>

      <section id="endpoints" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">API Endpoints</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Complete reference for all available API endpoints.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-success/10 text-success">POST</Badge>
              <code className="text-sm font-mono">/v1/verify</code>
            </div>
            <p className="text-muted-foreground mb-4">
              Verify a document and get authenticity score with extracted data.
            </p>
            <div className="text-sm space-y-3">
              <div>
                <p className="font-semibold mb-2">Request Parameters:</p>
                <ul className="text-muted-foreground space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      document
                    </code>{" "}
                    (file, required) - The document image to verify
                  </li>
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      type
                    </code>{" "}
                    (string, required) - Document type: aadhaar, pan,
                    utility_bill, passport
                  </li>
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      webhook_url
                    </code>{" "}
                    (string, optional) - URL to receive webhook notifications
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-2">Response:</p>
                <Card className="p-3 bg-secondary/50 border-border/50">
                  <pre className="text-xs font-mono overflow-x-auto">
                    <code className="text-foreground">{`{
  "verification_id": "ver_abc123",
  "status": "verified",
  "confidence_score": 98.5,
  "document_type": "aadhaar",
  "verification_hash": "vh_1234...abcd"
}`}</code>
                  </pre>
                </Card>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-primary/10 text-primary">GET</Badge>
              <code className="text-sm font-mono">/v1/verification/:id</code>
            </div>
            <p className="text-muted-foreground mb-4">
              Retrieve detailed verification information by ID.
            </p>
            <div className="text-sm space-y-3">
              <div>
                <p className="font-semibold mb-2">Path Parameters:</p>
                <ul className="text-muted-foreground space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      id
                    </code>{" "}
                    (string) - Verification ID
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-primary/10 text-primary">GET</Badge>
              <code className="text-sm font-mono">/v1/history</code>
            </div>
            <p className="text-muted-foreground mb-4">
              Get paginated verification history for your account.
            </p>
            <div className="text-sm space-y-3">
              <div>
                <p className="font-semibold mb-2">Query Parameters:</p>
                <ul className="text-muted-foreground space-y-1 ml-4">
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      page
                    </code>{" "}
                    (number) - Page number (default: 1)
                  </li>
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      limit
                    </code>{" "}
                    (number) - Items per page (default: 20, max: 100)
                  </li>
                  <li>
                    •{" "}
                    <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                      status
                    </code>{" "}
                    (string) - Filter by status: verified, rejected, pending
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-destructive/10 text-destructive">
                DELETE
              </Badge>
              <code className="text-sm font-mono">/v1/verification/:id</code>
            </div>
            <p className="text-muted-foreground">
              Delete a verification record (subject to retention policies).
            </p>
          </Card>
        </div>
      </section>

      <section id="webhooks" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Webhooks</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Configure webhooks to receive real-time notifications about
          verification events. Webhooks are sent as POST requests to your
          specified endpoint.
        </p>

        <Card className="p-6 bg-card border-border/50 space-y-4">
          <div>
            <h3 className="font-semibold mb-3">Webhook Events</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                •{" "}
                <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                  verification.completed
                </code>{" "}
                - Verification process finished successfully
              </li>
              <li>
                •{" "}
                <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                  verification.failed
                </code>{" "}
                - Verification failed or was rejected
              </li>
              <li>
                •{" "}
                <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                  fraud.detected
                </code>{" "}
                - Potential fraud or forgery detected
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Webhook Payload Example</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <pre className="text-xs font-mono overflow-x-auto">
                <code className="text-foreground">{`{
  "event": "verification.completed",
  "timestamp": "2025-10-03T12:34:56Z",
  "data": {
    "verification_id": "ver_abc123",
    "status": "verified",
    "confidence_score": 98.5,
    "document_type": "aadhaar"
  }
}`}</code>
              </pre>
            </Card>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Webhook Security</h3>
            <p className="text-sm text-muted-foreground mb-2">
              All webhook requests include a signature in the{" "}
              <code className="text-xs bg-secondary px-1 py-0.5 rounded">
                X-KYCrypt-Signature
              </code>{" "}
              header. Verify this signature to ensure the request is from
              KYCryptAI.
            </p>
          </div>
        </Card>
      </section>

      <section id="rate-limits" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Rate Limits</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          API rate limits are applied per API key to ensure fair usage and
          system stability.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">Standard Tier</h3>
            <p className="text-2xl font-bold text-primary mb-1">
              100 requests/min
            </p>
            <p className="text-sm text-muted-foreground">
              10,000 requests per day
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">Enterprise Tier</h3>
            <p className="text-2xl font-bold text-primary mb-1">
              1,000 requests/min
            </p>
            <p className="text-sm text-muted-foreground">
              Unlimited daily requests
            </p>
          </Card>
        </div>

        <Card className="p-4 bg-secondary/50 border-border/50 mt-4">
          <p className="text-sm text-muted-foreground">
            <strong>Rate Limit Headers:</strong> Check{" "}
            <code className="text-xs bg-background px-1 py-0.5 rounded">
              X-RateLimit-Remaining
            </code>{" "}
            and{" "}
            <code className="text-xs bg-background px-1 py-0.5 rounded">
              X-RateLimit-Reset
            </code>{" "}
            headers in API responses.
          </p>
        </Card>
      </section>

      {/* Integration Guides Section */}
      <section id="node.js" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Node.js Integration</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Integrate KYCryptAI into your Node.js or Express application.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Installation</h3>
            <Card className="p-4 bg-secondary/50 border-border/50 mb-4">
              <code className="text-sm font-mono text-foreground">
                npm install @kycryptai/sdk
              </code>
            </Card>

            <h3 className="font-semibold mb-3">Basic Usage</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <pre className="text-sm font-mono overflow-x-auto">
                <code className="text-foreground">{`const KYCryptAI = require('@kycryptai/sdk');

const client = new KYCryptAI({
  apiKey: process.env.KYCRYPT_API_KEY
});

// Verify a document
const result = await client.verify({
  document: fs.createReadStream('aadhaar.jpg'),
  type: 'aadhaar'
});

console.log(result.confidence_score);`}</code>
              </pre>
            </Card>
          </Card>
        </div>
      </section>

      <section id="python" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Python Integration</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Use KYCryptAI in your Python applications with our official SDK.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Installation</h3>
            <Card className="p-4 bg-secondary/50 border-border/50 mb-4">
              <code className="text-sm font-mono text-foreground">
                pip install kycryptai
              </code>
            </Card>

            <h3 className="font-semibold mb-3">Basic Usage</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <pre className="text-sm font-mono overflow-x-auto">
                <code className="text-foreground">{`from kycryptai import KYCryptAI

client = KYCryptAI(api_key="your_api_key")

# Verify a document
with open("aadhaar.jpg", "rb") as f:
    result = client.verify(
        document=f,
        document_type="aadhaar"
    )

print(f"Confidence: {result.confidence_score}%")`}</code>
              </pre>
            </Card>
          </Card>
        </div>
      </section>

      <section id="react" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">React Integration</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Build verification flows in your React applications with our React SDK
          and hooks.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Installation</h3>
            <Card className="p-4 bg-secondary/50 border-border/50 mb-4">
              <code className="text-sm font-mono text-foreground">
                npm install @kycryptai/react
              </code>
            </Card>

            <h3 className="font-semibold mb-3">Basic Usage</h3>
            <Card className="p-4 bg-secondary/50 border-border/50">
              <pre className="text-sm font-mono overflow-x-auto">
                <code className="text-foreground">{`import { KYCryptProvider, useVerification } from '@kycryptai/react';

function App() {
  return (
    <KYCryptProvider apiKey={process.env.REACT_APP_KYCRYPT_KEY}>
      <VerificationForm />
    </KYCryptProvider>
  );
}

function VerificationForm() {
  const { verify, loading, result } = useVerification();

  const handleSubmit = async (file) => {
    await verify({ document: file, type: 'aadhaar' });
  };

  return <div>{/* Your form UI */}</div>;
}`}</code>
              </pre>
            </Card>
          </Card>
        </div>
      </section>

      <section id="rest-api" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">REST API Integration</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Direct REST API integration for any programming language or platform.
        </p>

        <Card className="p-6 bg-card border-border/50">
          <h3 className="font-semibold mb-3">cURL Example</h3>
          <Card className="p-4 bg-secondary/50 border-border/50">
            <pre className="text-sm font-mono overflow-x-auto">
              <code className="text-foreground">{`curl -X POST https://api.kycryptai.com/v1/verify \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: multipart/form-data" \\
  -F "document=@document.jpg" \\
  -F "type=aadhaar"`}</code>
            </pre>
          </Card>
        </Card>
      </section>

      {/* Security Section */}

      <section id="data-privacy" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Data Privacy</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          We take data privacy seriously and comply with GDPR, CCPA, and other
          international privacy regulations.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Data Handling</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                • All data is encrypted in transit (TLS 1.3) and at rest
                (AES-256)
              </li>
              <li>
                • Documents are automatically deleted after 90 days
                (configurable)
              </li>
              <li>
                • PII is tokenized and stored separately from verification data
              </li>
              <li>• Users can request data deletion at any time</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Compliance</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• GDPR compliant with data processing agreements</li>
              <li>• SOC 2 Type II certified</li>
              <li>• ISO 27001 certified</li>
              <li>• Regular third-party security audits</li>
            </ul>
          </Card>
        </div>
      </section>

      <section id="compliance" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Compliance</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          KYCryptAI helps you meet regulatory requirements for identity
          verification across multiple jurisdictions.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">KYC/AML</h3>
            <p className="text-sm text-muted-foreground">
              Compliant with Know Your Customer and Anti-Money Laundering
              regulations
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">eIDAS</h3>
            <p className="text-sm text-muted-foreground">
              European electronic identification and trust services compliant
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">FATF</h3>
            <p className="text-sm text-muted-foreground">
              Financial Action Task Force recommendations compliant
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">PSD2</h3>
            <p className="text-sm text-muted-foreground">
              Payment Services Directive 2 strong customer authentication
            </p>
          </Card>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="common-issues" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Common Issues</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Solutions to frequently encountered problems.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">Low Confidence Score</h3>
            <p className="text-sm text-muted-foreground">
              Ensure document images are high quality (min 1200x1600px),
              well-lit, and not blurry. Avoid shadows and glare on the document.
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">Authentication Failed</h3>
            <p className="text-sm text-muted-foreground">
              Verify your API key is correct and has not expired. Check that
              you're using the Bearer token format in the Authorization header.
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">Rate Limit Exceeded</h3>
            <p className="text-sm text-muted-foreground">
              Implement exponential backoff and respect the rate limit headers.
              Consider upgrading to a higher tier for increased limits.
            </p>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-2">Webhook Not Received</h3>
            <p className="text-sm text-muted-foreground">
              Ensure your webhook endpoint is publicly accessible, returns a 200
              status code, and responds within 5 seconds. Check firewall
              settings.
            </p>
          </Card>
        </div>
      </section>

      <section id="best-practices" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Best Practices</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Follow these recommendations for optimal results and security.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Document Quality</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Use minimum resolution of 1200x1600 pixels</li>
              <li>• Ensure good lighting without shadows or glare</li>
              <li>• Capture the entire document within the frame</li>
              <li>• Avoid blurry or low-contrast images</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">API Security</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Never expose API keys in client-side code</li>
              <li>• Rotate API keys regularly (every 90 days)</li>
              <li>• Use environment variables for key storage</li>
              <li>• Implement IP whitelisting for production</li>
              <li>• Monitor API usage for suspicious activity</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Error Handling</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Implement retry logic with exponential backoff</li>
              <li>• Log all API errors for debugging</li>
              <li>• Provide user-friendly error messages</li>
              <li>• Handle rate limits gracefully</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Performance</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Compress images before upload (max 5MB)</li>
              <li>• Use webhooks for async processing</li>
              <li>• Cache verification results when appropriate</li>
              <li>• Batch requests when possible</li>
            </ul>
          </Card>
        </div>
      </section>

      <section id="troubleshooting" className="scroll-mt-20">
        <h2 className="text-3xl font-bold mb-4">Troubleshooting</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Step-by-step guides to resolve common technical issues.
        </p>

        <div className="space-y-4">
          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Debugging API Requests</h3>
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>
                Check API endpoint URL is correct
                (https://api.kycryptai.com/v1/...)
              </li>
              <li>Verify Authorization header format: "Bearer YOUR_API_KEY"</li>
              <li>
                Ensure Content-Type is set to multipart/form-data for file
                uploads
              </li>
              <li>Check response status code and error message</li>
              <li>Review API logs in your dashboard</li>
            </ol>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Webhook Issues</h3>
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>
                Test webhook endpoint with a tool like ngrok for local
                development
              </li>
              <li>Verify endpoint returns 200 status within 5 seconds</li>
              <li>
                Check webhook signature validation is implemented correctly
              </li>
              <li>Review webhook logs in dashboard for delivery status</li>
              <li>Enable webhook retry in settings if needed</li>
            </ol>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">SDK Integration Issues</h3>
            <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
              <li>
                Ensure SDK version is up to date (npm update @kycryptai/sdk)
              </li>
              <li>Check Node.js/Python version compatibility</li>
              <li>Verify environment variables are loaded correctly</li>
              <li>Review SDK documentation for breaking changes</li>
              <li>Enable debug mode for detailed logs</li>
            </ol>
          </Card>

          <Card className="p-6 bg-card border-border/50">
            <h3 className="font-semibold mb-3">Still Need Help?</h3>
            <p className="text-sm text-muted-foreground mb-3">
              If you're still experiencing issues, our support team is here to
              help:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Email: support@kycryptai.com</li>
              <li>• Live Chat: Available in dashboard</li>
              <li>• Community Forum: community.kycryptai.com</li>
              <li>• Status Page: status.kycryptai.com</li>
            </ul>
          </Card>
        </div>
      </section>
    </div>
  );
}
