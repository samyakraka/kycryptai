import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, FileText, CheckCircle, XCircle } from "lucide-react"

const logs = [
  {
    id: 1,
    user: "John Doe",
    action: "Aadhaar Verification",
    status: "success",
    score: 98.5,
    time: "2 min ago",
  },
  {
    id: 2,
    user: "Jane Smith",
    action: "PAN Card Verification",
    status: "success",
    score: 97.2,
    time: "5 min ago",
  },
  {
    id: 3,
    user: "Bob Johnson",
    action: "Utility Bill Verification",
    status: "failed",
    score: 45.3,
    time: "8 min ago",
  },
  {
    id: 4,
    user: "Alice Williams",
    action: "Aadhaar Verification",
    status: "success",
    score: 99.1,
    time: "12 min ago",
  },
]

export function UserDataLogs() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Recent Verification Logs</h2>
        <Badge variant="secondary">Live</Badge>
      </div>

      <div className="space-y-3">
        {logs.map((log) => (
          <div
            key={log.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{log.user}</p>
                <div className="flex items-center gap-2 mt-1">
                  <FileText className="h-3 w-3 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">{log.action}</p>
                  <span className="text-muted-foreground">•</span>
                  <p className="text-sm text-muted-foreground">{log.time}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p
                  className={`text-sm font-semibold ${log.status === "success" ? "text-success" : "text-destructive"}`}
                >
                  {log.score}%
                </p>
                <p className="text-xs text-muted-foreground">confidence</p>
              </div>
              {log.status === "success" ? (
                <CheckCircle className="h-5 w-5 text-success" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive" />
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
