"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { User, Building2, ShieldCheck } from "lucide-react"
import { useRouter } from "next/navigation"

export function LoginForm() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("user")

  const handleLogin = (e: React.FormEvent, userType: string) => {
    e.preventDefault()
    // Placeholder login logic - will be replaced with Firebase
    if (userType === "user") {
      router.push("/user/dashboard")
    } else if (userType === "institution") {
      router.push("/institution/dashboard")
    } else if (userType === "admin") {
      router.push("/admin/dashboard")
    }
  }

  return (
    <Card className="p-6 bg-card/80 backdrop-blur-xl border-border/50">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="user" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">User</span>
          </TabsTrigger>
          <TabsTrigger value="institution" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Institution</span>
          </TabsTrigger>
          <TabsTrigger value="admin" className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Admin</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="user">
          <form onSubmit={(e) => handleLogin(e, "user")} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="user-mobile">Mobile Number</Label>
              <Input
                id="user-mobile"
                type="tel"
                placeholder="+91 98765 43210"
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-otp">OTP</Label>
              <Input
                id="user-otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <Button type="button" variant="link" className="text-xs p-0 h-auto text-primary">
                Send OTP
              </Button>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Sign In
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="institution">
          <form onSubmit={(e) => handleLogin(e, "institution")} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="inst-gst">GST Number</Label>
              <Input
                id="inst-gst"
                type="text"
                placeholder="22AAAAA0000A1Z5"
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="inst-otp">OTP</Label>
              <Input
                id="inst-otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <Button type="button" variant="link" className="text-xs p-0 h-auto text-primary">
                Send OTP
              </Button>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Sign In
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="admin">
          <form onSubmit={(e) => handleLogin(e, "admin")} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                placeholder="admin@kycryptai.com"
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-key">Secure Key</Label>
              <Input
                id="admin-key"
                type="password"
                placeholder="Enter secure key"
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Sign In
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  )
}
