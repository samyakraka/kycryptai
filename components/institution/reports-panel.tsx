"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileDown, FileText } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useEffect, useState } from "react"
import { db } from "@/lib/firebase"
import { collection, doc, onSnapshot, orderBy, query } from "firebase/firestore"

export function ReportsPanel() {
  const { user } = useAuth() as any
  const [reports, setReports] = useState<any[]>([])

  useEffect(() => {
    if (!user) return
    const ref = collection(doc(db, "institutions", user.uid), "reports")
    const q = query(ref, orderBy("createdAt", "desc"))
    const unsub = onSnapshot(q, (snap) => {
      const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
      setReports(rows)
    })
    return () => unsub()
  }, [user])

  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-xl font-semibold mb-4">Reports</h2>

      <div className="space-y-3">
        {reports.length === 0 && (
          <div className="text-sm text-muted-foreground">No reports yet.</div>
        )}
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
                <p className="font-medium text-sm">{report.name || "Untitled"}</p>
                <p className="text-xs text-muted-foreground">
                  {(report.createdAt?.toDate?.() || report.createdAt || "").toString().slice(0, 21)} • {report.format || ""}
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
