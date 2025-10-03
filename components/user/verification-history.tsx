import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, FileText } from "lucide-react"

const history = [
  {
    id: 1,
    document: "Aadhaar Card",
    date: "2025-02-10",
    status: "verified",
    score: 98.5,
    validity: "6 months",
  },
  {
    id: 2,
    document: "PAN Card",
    date: "2025-02-08",
    status: "verified",
    score: 97.2,
    validity: "1 year",
  },
  {
    id: 3,
    document: "Utility Bill",
    date: "2025-02-05",
    status: "verified",
    score: 95.8,
    validity: "6 months",
  },
]

export function VerificationHistory() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Verification History</h2>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">{item.document}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <span className="text-muted-foreground">•</span>
                  <p className="text-sm text-success">Score: {item.score}%</p>
                  <span className="text-muted-foreground">•</span>
                  <p className="text-sm text-muted-foreground">Valid: {item.validity}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-success/10 text-success">
                Verified
              </Badge>
              <Button variant="ghost" size="icon">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
