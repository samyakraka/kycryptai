import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, CheckCircle, XCircle, Loader2 } from "lucide-react"

const verifications = [
  { id: 1, type: "Aadhaar Card", status: "verified", date: "2025-02-10" },
  { id: 2, type: "PAN Card", status: "processing", date: "2025-02-10" },
  { id: 3, type: "Utility Bill", status: "pending", date: "2025-02-09" },
]

const statusConfig = {
  verified: { icon: CheckCircle, color: "text-success", bg: "bg-success/10", label: "Verified" },
  processing: { icon: Loader2, color: "text-warning", bg: "bg-warning/10", label: "Processing" },
  pending: { icon: Clock, color: "text-muted-foreground", bg: "bg-secondary", label: "Pending" },
  failed: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10", label: "Failed" },
}

export function VerificationTracker() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-xl font-semibold mb-4">Verification Status</h2>

      <div className="space-y-3">
        {verifications.map((verification) => {
          const config = statusConfig[verification.status as keyof typeof statusConfig]
          const Icon = config.icon

          return (
            <div key={verification.id} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full ${config.bg} flex items-center justify-center`}>
                  <Icon
                    className={`h-4 w-4 ${config.color} ${verification.status === "processing" ? "animate-spin" : ""}`}
                  />
                </div>
                <div>
                  <p className="font-medium text-sm">{verification.type}</p>
                  <p className="text-xs text-muted-foreground">{verification.date}</p>
                </div>
              </div>
              <Badge variant="secondary" className={config.bg}>
                {config.label}
              </Badge>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
