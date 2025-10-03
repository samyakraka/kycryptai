"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Building2, Globe, Linkedin } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"

export function CompanyValidationCard() {
  const { userData, loading } = useAuth()

  const companyId = (userData?.companyId || userData?.instituteId) as string | undefined
  const gstNumber = userData?.gstNumber as string | undefined
  const linkedinUrl = userData?.linkedinUrl as string | undefined
  const companyWebsite = userData?.companyWebsite as string | undefined

  const validationItems = [
    { label: "Company ID", value: companyId, icon: Building2 },
    { label: "GST Number", value: gstNumber, icon: Building2 },
    { label: "LinkedIn Profile", value: linkedinUrl, icon: Linkedin },
    { label: "Company Website", value: companyWebsite, icon: Globe },
  ].filter((item) => item.value !== undefined)

  const overallVerified = validationItems.length > 0 && validationItems.every((i) => Boolean(i.value))

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Company Validation</h2>
        <Badge className={overallVerified ? "bg-success/10 text-success border-success/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"}>
          <CheckCircle className="h-3 w-3 mr-1" />
          {overallVerified ? "Verified" : "Partial"}
        </Badge>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="text-sm text-muted-foreground">Loading company details…</div>
        ) : validationItems.length === 0 ? (
          <div className="text-sm text-muted-foreground">No company details found for this account.</div>
        ) : (
          validationItems.map((item, index) => {
            const Icon = item.icon
            const isPresent = Boolean(item.value)
            return (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-muted-foreground break-all">{item.value}</p>
                  </div>
                </div>
                <Badge variant="secondary" className={isPresent ? "bg-success/10 text-success" : "bg-yellow-500/10 text-yellow-500"}>
                  {isPresent ? "Verified" : "Missing"}
                </Badge>
              </div>
            )
          })
        )}
      </div>
    </Card>
  )
}
