"use client";

import type React from "react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, Building2, AlertCircle, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { signUpUser, signUpInstitution, validatePassword } from "@/lib/auth";

export function SignupForm() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("user");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // User form data
  const [userForm, setUserForm] = useState({
    email: "",
    phoneNumber: "",
    password: "",
    otp: "",
  });

  // Institution form data
  const [institutionForm, setInstitutionForm] = useState({
    email: "",
    password: "",
    companyId: "",
    gstNumber: "",
    companyWebsite: "",
    linkedinUrl: "",
  });

  const handleUserSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Validate password
      const passwordValidation = validatePassword(userForm.password);
      if (!passwordValidation.isValid) {
        throw new Error(passwordValidation.errors.join(", "));
      }

      const result = await signUpUser({
        email: userForm.email,
        phoneNumber: userForm.phoneNumber,
        password: userForm.password,
      });

      if (result.success) {
        setSuccess("Account created successfully! Redirecting...");
        setTimeout(() => {
          router.push("/user/dashboard");
        }, 2000);
      }
    } catch (error: any) {
      setError(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  const handleInstitutionSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // Validate password
      const passwordValidation = validatePassword(institutionForm.password);
      if (!passwordValidation.isValid) {
        throw new Error(passwordValidation.errors.join(", "));
      }

      const result = await signUpInstitution({
        email: institutionForm.email,
        password: institutionForm.password,
        companyId: institutionForm.companyId,
        gstNumber: institutionForm.gstNumber,
        companyWebsite: institutionForm.companyWebsite,
        linkedinUrl: institutionForm.linkedinUrl,
      });

      if (result.success) {
        setSuccess("Account created successfully! Redirecting...");
        setTimeout(() => {
          router.push("/institution/dashboard");
        }, 2000);
      }
    } catch (error: any) {
      setError(error.message || "Failed to create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur-xl border-border/50">
      {error && (
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {success && (
        <Alert className="mb-4 border-green-500 text-green-700">
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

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
          <form onSubmit={handleUserSignup} className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Create User Account</h3>

            <div className="space-y-2">
              <Label htmlFor="user-email">Email</Label>
              <Input
                id="user-email"
                type="email"
                placeholder="john@example.com"
                value={userForm.email}
                onChange={(e) =>
                  setUserForm({ ...userForm, email: e.target.value })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-phone">Phone Number</Label>
              <Input
                id="user-phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={userForm.phoneNumber}
                onChange={(e) =>
                  setUserForm({ ...userForm, phoneNumber: e.target.value })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-password">Password</Label>
              <Input
                id="user-password"
                type="password"
                placeholder="Minimum 8 characters"
                value={userForm.password}
                onChange={(e) =>
                  setUserForm({ ...userForm, password: e.target.value })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <p className="text-xs text-muted-foreground">
                Password must be at least 8 characters with valid ASCII
                characters only
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-otp">OTP (Optional for now)</Label>
              <Input
                id="user-otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                value={userForm.otp}
                onChange={(e) =>
                  setUserForm({ ...userForm, otp: e.target.value })
                }
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <Button
                type="button"
                variant="link"
                className="text-xs p-0 h-auto text-primary"
                disabled={loading}
              >
                Send OTP (Coming Soon)
              </Button>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="institution">
          <form onSubmit={handleInstitutionSignup} className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">
              Create Institution Account
            </h3>

            <div className="space-y-2">
              <Label htmlFor="inst-email">Email</Label>
              <Input
                id="inst-email"
                type="email"
                placeholder="company@example.com"
                value={institutionForm.email}
                onChange={(e) =>
                  setInstitutionForm({
                    ...institutionForm,
                    email: e.target.value,
                  })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-password">Password</Label>
              <Input
                id="inst-password"
                type="password"
                placeholder="Minimum 8 characters"
                value={institutionForm.password}
                onChange={(e) =>
                  setInstitutionForm({
                    ...institutionForm,
                    password: e.target.value,
                  })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <p className="text-xs text-muted-foreground">
                Password must be at least 8 characters with valid ASCII
                characters only
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="company-id">Company ID</Label>
              <Input
                id="company-id"
                type="text"
                placeholder="COMP123456"
                value={institutionForm.companyId}
                onChange={(e) =>
                  setInstitutionForm({
                    ...institutionForm,
                    companyId: e.target.value,
                  })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gst-number">GST Number</Label>
              <Input
                id="gst-number"
                type="text"
                placeholder="22AAAAA0000A1Z5"
                value={institutionForm.gstNumber}
                onChange={(e) =>
                  setInstitutionForm({
                    ...institutionForm,
                    gstNumber: e.target.value,
                  })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <p className="text-xs text-muted-foreground">
                Enter your 15-digit GST registration number
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-website">Company Website</Label>
              <Input
                id="inst-website"
                type="url"
                placeholder="https://company.com"
                value={institutionForm.companyWebsite}
                onChange={(e) =>
                  setInstitutionForm({
                    ...institutionForm,
                    companyWebsite: e.target.value,
                  })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-linkedin">LinkedIn URL</Label>
              <Input
                id="inst-linkedin"
                type="url"
                placeholder="https://linkedin.com/company/yourcompany"
                value={institutionForm.linkedinUrl}
                onChange={(e) =>
                  setInstitutionForm({
                    ...institutionForm,
                    linkedinUrl: e.target.value,
                  })
                }
                required
                disabled={loading}
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
