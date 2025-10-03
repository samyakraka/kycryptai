"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, ArrowRight, CheckCircle, Shield } from "lucide-react"
import { useState } from "react"

export function DemoSection() {
  const [step, setStep] = useState(1)

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">See It In Action</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Watch how KYCryptAI verifies documents in real-time
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="p-8 bg-card border-border/50">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-4">
                  <div
                    className={`flex items-start gap-4 p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                      step >= 1 ? "border-primary bg-primary/5" : "border-border"
                    }`}
                    onClick={() => setStep(1)}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step >= 1 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <FileText className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Document Upload</h3>
                      <p className="text-sm text-muted-foreground">Aadhaar card uploaded</p>
                    </div>
                  </div>

                  <div
                    className={`flex items-start gap-4 p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                      step >= 2 ? "border-primary bg-primary/5" : "border-border"
                    }`}
                    onClick={() => setStep(2)}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step >= 2 ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold">AI Processing</h3>
                      <p className="text-sm text-muted-foreground">Analyzing authenticity...</p>
                    </div>
                  </div>

                  <div
                    className={`flex items-start gap-4 p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                      step >= 3 ? "border-success bg-success/5" : "border-border"
                    }`}
                    onClick={() => setStep(3)}
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step >= 3 ? "bg-success text-success-foreground" : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <CheckCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Verification Complete</h3>
                      <p className="text-sm text-muted-foreground">Confidence Score: 98.5%</p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setStep(step < 3 ? step + 1 : 1)}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  {step < 3 ? "Next Step" : "Restart Demo"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-center">
                <div className="w-full aspect-square rounded-xl bg-secondary/50 flex items-center justify-center border border-border/50">
                  <div className="text-center space-y-4 p-8">
                    {step === 1 && (
                      <>
                        <FileText className="h-16 w-16 mx-auto text-primary animate-pulse" />
                        <p className="text-muted-foreground">Document uploaded successfully</p>
                      </>
                    )}
                    {step === 2 && (
                      <>
                        <Shield className="h-16 w-16 mx-auto text-primary animate-pulse" />
                        <p className="text-muted-foreground">AI analyzing document...</p>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: "75%" }} />
                        </div>
                      </>
                    )}
                    {step === 3 && (
                      <>
                        <CheckCircle className="h-16 w-16 mx-auto text-success" />
                        <p className="text-foreground font-semibold text-2xl">98.5%</p>
                        <p className="text-muted-foreground">Authenticity Verified</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
