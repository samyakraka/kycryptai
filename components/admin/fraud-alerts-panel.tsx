import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, TrendingDown } from "lucide-react"

const alerts = [
  {
    id: 1,
    type: "Document Forgery Detected",
    company: "TechStart Inc",
    severity: "high",
    time: "5 min ago",
  },
  {
    id: 2,
    type: "Unusual Verification Pattern",
    company: "Global Finance",
    severity: "medium",
    time: "15 min ago",
  },
  {
    id: 3,
    type: "Multiple Failed Attempts",
    company: "Digital Solutions",
    severity: "low",
    time: "1 hour ago",
  },
]

const severityConfig = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-muted text-muted-foreground border-border",
}

export function FraudAlertsPanel() {
  return (
    <Card className="p-6 bg-card border-border/50 border-l-4 border-l-destructive">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Fraud Detection Alerts</h2>
            <p className="text-sm text-muted-foreground">3 active alerts requiring attention</p>
          </div>
        </div>
        <Badge variant="secondary" className="bg-success/10 text-success">
          <TrendingDown className="h-3 w-3 mr-1" />
          -12% this week
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <Badge variant="secondary" className={severityConfig[alert.severity as keyof typeof severityConfig]}>
                {alert.severity}
              </Badge>
              <span className="text-xs text-muted-foreground">{alert.time}</span>
            </div>
            <h3 className="font-semibold mb-1">{alert.type}</h3>
            <p className="text-sm text-muted-foreground">{alert.company}</p>
          </div>
        ))}
      </div>
    </Card>
  )
}
