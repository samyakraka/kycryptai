import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Building2, Globe, Linkedin } from "lucide-react"

const validationItems = [
  { label: "GST Number", value: "22AAAAA0000A1Z5", status: "verified", icon: Building2 },
  { label: "LinkedIn Profile", value: "linkedin.com/company/acme", status: "verified", icon: Linkedin },
  { label: "Company Website", value: "acme.com", status: "verified", icon: Globe },
]

export function CompanyValidationCard() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Company Validation</h2>
        <Badge className="bg-success/10 text-success border-success/20">
          <CheckCircle className="h-3 w-3 mr-1" />
          Verified
        </Badge>
      </div>

      <div className="space-y-4">
        {validationItems.map((item, index) => {
          const Icon = item.icon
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
                  <p className="text-sm text-muted-foreground">{item.value}</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-success/10 text-success">
                Verified
              </Badge>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
