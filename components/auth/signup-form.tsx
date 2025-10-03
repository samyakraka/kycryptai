"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { User, Building2, CheckCircle2, Upload } from "lucide-react"
import { useRouter } from "next/navigation"

export function SignupForm() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("user")
  const [userStep, setUserStep] = useState(1)
  const [instStep, setInstStep] = useState(1)

  const handleSignup = (userType: string) => {
    // Placeholder signup logic - will be replaced with Firebase
    if (userType === "user") {
      router.push("/user/dashboard")
    } else if (userType === "institution") {
      router.push("/institution/dashboard")
    }
  }

  return (
    <Card className="p-6 bg-card/80 backdrop-blur-xl border-border/50">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="user" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            User
          </TabsTrigger>
          <TabsTrigger value="institution" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Institution
          </TabsTrigger>
        </TabsList>

        <TabsContent value="user">
          <div className="space-y-6">
            {/* Progress bar */}
            <div className="flex items-center justify-between mb-6">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      userStep >= step ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {userStep > step ? <CheckCircle2 className="h-5 w-5" /> : step}
                  </div>
                  {step < 3 && <div className={`flex-1 h-1 mx-2 ${userStep > step ? "bg-primary" : "bg-secondary"}`} />}
                </div>
              ))}
            </div>

            {userStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Mobile Verification</h3>
                <div className="space-y-2">
                  <Label htmlFor="signup-mobile">Mobile Number</Label>
                  <Input
                    id="signup-mobile"
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-otp">OTP</Label>
                  <Input
                    id="signup-otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                  <Button type="button" variant="link" className="text-xs p-0 h-auto text-primary">
                    Send OTP
                  </Button>
                </div>
                <Button onClick={() => setUserStep(2)} className="w-full bg-primary hover:bg-primary/90">
                  Continue
                </Button>
              </div>
            )}

            {userStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Upload Documents</h3>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Upload Aadhaar Card</p>
                  </div>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Upload PAN Card</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setUserStep(1)} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button onClick={() => setUserStep(3)} className="flex-1 bg-primary hover:bg-primary/90">
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {userStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Create Profile</h3>
                <div className="space-y-2">
                  <Label htmlFor="user-name">Full Name</Label>
                  <Input
                    id="user-name"
                    type="text"
                    placeholder="John Doe"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-email">Email</Label>
                  <Input
                    id="user-email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setUserStep(2)} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button onClick={() => handleSignup("user")} className="flex-1 bg-primary hover:bg-primary/90">
                    Create Account
                  </Button>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="institution">
          <div className="space-y-6">
            {/* Progress bar */}
            <div className="flex items-center justify-between mb-6">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      instStep >= step ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {instStep > step ? <CheckCircle2 className="h-5 w-5" /> : step}
                  </div>
                  {step < 3 && <div className={`flex-1 h-1 mx-2 ${instStep > step ? "bg-primary" : "bg-secondary"}`} />}
                </div>
              ))}
            </div>

            {instStep === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">GST Verification</h3>
                <div className="space-y-2">
                  <Label htmlFor="inst-gst-signup">GST Number</Label>
                  <Input
                    id="inst-gst-signup"
                    type="text"
                    placeholder="22AAAAA0000A1Z5"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inst-otp-signup">OTP</Label>
                  <Input
                    id="inst-otp-signup"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                  <Button type="button" variant="link" className="text-xs p-0 h-auto text-primary">
                    Send OTP
                  </Button>
                </div>
                <Button onClick={() => setInstStep(2)} className="w-full bg-primary hover:bg-primary/90">
                  Continue
                </Button>
              </div>
            )}

            {instStep === 2 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Company Details</h3>
                <div className="space-y-2">
                  <Label htmlFor="company-name">Company Name</Label>
                  <Input
                    id="company-name"
                    type="text"
                    placeholder="Acme Corp"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-email">Company Email</Label>
                  <Input
                    id="company-email"
                    type="email"
                    placeholder="contact@acme.com"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setInstStep(1)} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button onClick={() => setInstStep(3)} className="flex-1 bg-primary hover:bg-primary/90">
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {instStep === 3 && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Social Verification</h3>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile</Label>
                  <Input
                    id="linkedin"
                    type="url"
                    placeholder="https://linkedin.com/company/acme"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Company Website</Label>
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://acme.com"
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => setInstStep(2)} variant="outline" className="flex-1">
                    Back
                  </Button>
                  <Button onClick={() => handleSignup("institution")} className="flex-1 bg-primary hover:bg-primary/90">
                    Create Account
                  </Button>
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  )
}
