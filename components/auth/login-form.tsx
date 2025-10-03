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
import { signInUser, signInInstitution } from "@/lib/auth";

export function LoginForm() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("user");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // User form data (temporarily using email instead of phone)
  const [userForm, setUserForm] = useState({
    email: "",
    password: "",
  });

  // Institution form data
  const [institutionForm, setInstitutionForm] = useState({
    email: "",
    password: "",
  });

  const handleUserLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await signInUser(userForm.email, userForm.password);

      if (result.success) {
        setSuccess("Signed in successfully! Redirecting...");
        setTimeout(() => {
          // Check if user is admin and redirect accordingly
          const isAdmin = result.userData?.isAdmin;
          if (isAdmin) {
            router.push("/admin/dashboard");
          } else {
            router.push("/user/dashboard");
          }
        }, 1500);
      }
    } catch (error: any) {
      setError(error.message || "Failed to sign in");
    } finally {
      setLoading(false);
    }
  };

  const handleInstitutionLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const result = await signInInstitution({
        email: institutionForm.email,
        password: institutionForm.password,
      });

      if (result.success) {
        setSuccess("Signed in successfully! Redirecting...");
        setTimeout(() => {
          router.push("/institution/dashboard");
        }, 1500);
      }
    } catch (error: any) {
      setError(error.message || "Failed to sign in");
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
            <span className="hidden sm:inline">User</span>
          </TabsTrigger>
          <TabsTrigger value="institution" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Institution</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="user">
          <form onSubmit={handleUserLogin} className="space-y-4">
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
              <p className="text-xs text-muted-foreground">
                Note: Currently using email login. Phone login will be
                implemented with OTP verification.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-password">Password</Label>
              <Input
                id="user-password"
                type="password"
                placeholder="Enter your password"
                value={userForm.password}
                onChange={(e) =>
                  setUserForm({ ...userForm, password: e.target.value })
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
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="institution">
          <form onSubmit={handleInstitutionLogin} className="space-y-4">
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
                placeholder="Enter your password"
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
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
