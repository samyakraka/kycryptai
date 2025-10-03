import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileDown, FileText } from "lucide-react"

const reports = [
  { id: 1, name: "Monthly Report", date: "Feb 2025", format: "PDF" },
  { id: 2, name: "Usage Analytics", date: "Feb 2025", format: "CSV" },
  { id: 3, name: "Fraud Detection", date: "Jan 2025", format: "PDF" },
]

export function ReportsPanel() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-xl font-semibold mb-4">Reports</h2>

      <div className="space-y-3">
        {reports.map((report) => (
          <div
            key={report.id}
            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">{report.name}</p>
                <p className="text-xs text-muted-foreground">
                  {report.date} • {report.format}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <FileDown className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <Button className="w-full mt-4 bg-primary hover:bg-primary/90">Generate New Report</Button>
    </Card>
  )
}
