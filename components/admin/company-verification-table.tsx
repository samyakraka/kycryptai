import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Eye } from "lucide-react"

const companies = [
  { id: 1, name: "Acme Corp", gst: "22AAAAA0000A1Z5", status: "safe", verifications: 1247, risk: "low" },
  { id: 2, name: "TechStart Inc", gst: "27BBBBB1111B2Z6", status: "review", verifications: 892, risk: "medium" },
  { id: 3, name: "Global Finance", gst: "29CCCCC2222C3Z7", status: "suspicious", verifications: 634, risk: "high" },
  { id: 4, name: "Digital Solutions", gst: "33DDDDD3333D4Z8", status: "safe", verifications: 1523, risk: "low" },
]

const statusConfig = {
  safe: { color: "bg-success/10 text-success border-success/20", label: "Safe", indicator: "bg-success" },
  review: { color: "bg-warning/10 text-warning border-warning/20", label: "Under Review", indicator: "bg-warning" },
  suspicious: {
    color: "bg-destructive/10 text-destructive border-destructive/20",
    label: "Suspicious",
    indicator: "bg-destructive",
  },
}

export function CompanyVerificationTable() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Company Verification</h2>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-3">
        {companies.map((company) => {
          const config = statusConfig[company.status as keyof typeof statusConfig]
          return (
            <div
              key={company.id}
              className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${config.indicator}`} />
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{company.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {company.gst} • {company.verifications.toLocaleString()} verifications
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className={config.color}>
                  {config.label}
                </Badge>
                <Button variant="ghost" size="icon">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
