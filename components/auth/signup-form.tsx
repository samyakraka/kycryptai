"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { User, Building2 } from "lucide-react"
import { useRouter } from "next/navigation"

export function SignupForm() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("user")

  const handleSignup = (e: React.FormEvent, userType: string) => {
    e.preventDefault()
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
          <form onSubmit={(e) => handleSignup(e, "user")} className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Create User Account</h3>
            
            <div className="space-y-2">
              <Label htmlFor="user-email">Email</Label>
              <Input
                id="user-email"
                type="email"
                placeholder="john@example.com"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-phone">Phone Number</Label>
              <Input
                id="user-phone"
                type="tel"
                placeholder="+91 98765 43210"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-password">Password</Label>
              <Input
                id="user-password"
                type="password"
                placeholder="Enter your password"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="user-otp">OTP</Label>
              <Input
                id="user-otp"
                type="text"
                placeholder="Enter 6-digit OTP"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
              <Button type="button" variant="link" className="text-xs p-0 h-auto text-primary">
                Send OTP
              </Button>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Create Account
            </Button>
          </form>
        </TabsContent>

        <TabsContent value="institution">
          <form onSubmit={(e) => handleSignup(e, "institution")} className="space-y-4">
            <h3 className="text-lg font-semibold mb-4">Create Institution Account</h3>
            
            <div className="space-y-2">
              <Label htmlFor="inst-email">Email</Label>
              <Input
                id="inst-email"
                type="email"
                placeholder="company@example.com"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-password">Password</Label>
              <Input
                id="inst-password"
                type="password"
                placeholder="Enter your password"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-id">Institute ID</Label>
              <Input
                id="inst-id"
                type="text"
                placeholder="INST123456"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-website">Company Website</Label>
              <Input
                id="inst-website"
                type="url"
                placeholder="https://company.com"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="inst-linkedin">LinkedIn URL</Label>
              <Input
                id="inst-linkedin"
                type="url"
                placeholder="https://linkedin.com/company/yourcompany"
                required
                className="bg-background/50 border-border focus:border-primary transition-colors"
              />
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Create Account
            </Button>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  )
}
