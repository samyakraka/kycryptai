"use client"

import { Card } from "@/components/ui/card"
import { BarChart3, PieChart, Activity } from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useEffect, useState } from "react"
import { db } from "@/lib/firebase"
import { doc, onSnapshot } from "firebase/firestore"

export function AnalyticsCharts() {
  const { user } = useAuth() as any
  const [analytics, setAnalytics] = useState<any | null>(null)

  useEffect(() => {
    if (!user) return
    const ref = doc(db, "institutions", user.uid)
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() || {}
      setAnalytics(data?.analytics || null)
    })
    return () => unsub()
  }, [user])

  const hasTopMetrics = Boolean(
    analytics &&
      (analytics.avgProcessingTimeSec != null ||
        analytics.rejectionRatePct != null ||
        analytics.activeUsersCount != null)
  )

  const monthly = Array.isArray(analytics?.monthlyVerifications)
    ? analytics.monthlyVerifications
    : []

  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-2xl font-semibold mb-6">Analytics Overview</h2>

      {hasTopMetrics ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Avg Processing Time</span>
              <Activity className="h-4 w-4 text-primary" />
            </div>
            <p className="text-2xl font-bold">{analytics?.avgProcessingTimeSec?.toFixed?.(1) ?? "—"}s</p>
            <p className="text-xs text-muted-foreground mt-1">Realtime</p>
          </div>

          <div className="p-4 rounded-lg bg-destructive/5 border border-destructive/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Rejection Rate</span>
              <PieChart className="h-4 w-4 text-destructive" />
            </div>
            <p className="text-2xl font-bold">{analytics?.rejectionRatePct != null ? `${analytics.rejectionRatePct}%` : "—"}</p>
            <p className="text-xs text-muted-foreground mt-1">Realtime</p>
          </div>

          <div className="p-4 rounded-lg bg-success/5 border border-success/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Active Users</span>
              <BarChart3 className="h-4 w-4 text-success" />
            </div>
            <p className="text-2xl font-bold">{analytics?.activeUsersCount ?? "—"}</p>
            <p className="text-xs text-muted-foreground mt-1">Realtime</p>
          </div>
        </div>
      ) : (
        <div className="text-sm text-muted-foreground mb-6">No analytics data yet.</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="font-semibold">Monthly Verifications</h3>
          {monthly.length > 0 ? (
            <div className="h-48 rounded-lg bg-secondary/30 flex items-end justify-around p-4 gap-2">
              {monthly.map((value: number, index: number) => {
                const height = Math.max(0, Math.min(100, value))
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-primary rounded-t transition-all duration-500 hover:bg-primary/80"
                      style={{ height: `${height}%` }}
                    />
                    <span className="text-xs text-muted-foreground">{index + 1}</span>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">No monthly data.</div>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold">Fraud Detection Rate</h3>
          {analytics?.fraudDetectionRatePct != null ? (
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
                    strokeDashoffset={314 * (1 - Math.max(0, Math.min(1, analytics.fraudDetectionRatePct / 100)))}
                    className="text-destructive"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-2xl font-bold">{analytics.fraudDetectionRatePct}%</span>
                  <span className="text-xs text-muted-foreground">Detected</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">No fraud analytics.</div>
          )}
        </div>
      </div>
    </Card>
  )
}
