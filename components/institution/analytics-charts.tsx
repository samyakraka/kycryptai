"use client"

import { Card } from "@/components/ui/card"
import { BarChart3, PieChart, Activity } from "lucide-react"

export function AnalyticsCharts() {
  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-2xl font-semibold mb-6">Analytics Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Avg Processing Time</span>
            <Activity className="h-4 w-4 text-primary" />
          </div>
          <p className="text-2xl font-bold">2.3s</p>
          <p className="text-xs text-success mt-1">12% faster</p>
        </div>

        <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Rejection Rate</span>
            <PieChart className="h-4 w-4 text-destructive" />
          </div>
          <p className="text-2xl font-bold">3.2%</p>
          <p className="text-xs text-success mt-1">0.5% lower</p>
        </div>

        <div className="p-4 rounded-lg bg-success/5 border border-success/20">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Active Users</span>
            <BarChart3 className="h-4 w-4 text-success" />
          </div>
          <p className="text-2xl font-bold">1,247</p>
          <p className="text-xs text-success mt-1">18% increase</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="font-semibold">Monthly Verifications</h3>
          <div className="h-48 rounded-lg bg-secondary/30 flex items-end justify-around p-4 gap-2">
            {[65, 80, 75, 90, 85, 95, 100].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary rounded-t transition-all duration-500 hover:bg-primary/80"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-muted-foreground">{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Fraud Detection Rate</h3>
          <div className="h-48 rounded-lg bg-secondary/30 flex items-center justify-center">
            <div className="relative w-32 h-32">
              <svg className="transform -rotate-90 w-32 h-32">
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="transparent"
                  className="text-secondary"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="50"
                  stroke="currentColor"
                  strokeWidth="10"
                  fill="transparent"
                  strokeDasharray={314}
                  strokeDashoffset={314 * 0.03}
                  className="text-destructive"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-2xl font-bold">97%</span>
                <span className="text-xs text-muted-foreground">Detected</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
