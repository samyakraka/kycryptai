"use client"

import { Card } from "@/components/ui/card"
import { Users, AlertTriangle, FileCheck } from "lucide-react"

const stats = [
  { label: "Total Institutions", value: "247", change: "+12%", icon: Users, color: "text-primary" },
  { label: "Active Users", value: "12.4K", change: "+18%", icon: Users, color: "text-success" },
  { label: "Fraud Attempts", value: "89", change: "-12%", icon: AlertTriangle, color: "text-destructive" },
  { label: "Verifications Today", value: "3.2K", change: "+24%", icon: FileCheck, color: "text-warning" },
]

export function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card border-border/50">
        <h2 className="text-xl font-semibold mb-6">System Overview</h2>

        <div className="space-y-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="p-4 rounded-lg bg-secondary/30">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <span
                    className={`text-xs font-semibold ${stat.change.startsWith("+") ? "text-success" : "text-destructive"}`}
                  >
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </Card>

      <Card className="p-6 bg-card border-border/50">
        <h2 className="text-xl font-semibold mb-4">Top Risky Documents</h2>

        <div className="space-y-3">
          {[
            { type: "Aadhaar Card", count: 23, risk: 78 },
            { type: "PAN Card", count: 15, risk: 65 },
            { type: "Utility Bill", count: 12, risk: 52 },
          ].map((doc, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{doc.type}</span>
                <span className="font-semibold">{doc.count} flagged</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-destructive transition-all duration-300"
                  style={{ width: `${doc.risk}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-card border-border/50">
        <h2 className="text-xl font-semibold mb-4">Activity Heatmap</h2>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }).map((_, index) => {
            const intensity = Math.random()
            return (
              <div
                key={index}
                className="aspect-square rounded transition-colors hover:scale-110"
                style={{
                  backgroundColor: `rgba(139, 92, 246, ${intensity})`,
                }}
                title={`Activity: ${Math.round(intensity * 100)}%`}
              />
            )
          })}
        </div>
        <div className="flex items-center justify-between mt-4 text-xs text-muted-foreground">
          <span>Less</span>
          <span>More</span>
        </div>
      </Card>
    </div>
  )
}
