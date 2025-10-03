"use client"

import { Card } from "@/components/ui/card"
import { FileText, CreditCard, TrendingUp } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { useAuth } from "@/hooks/use-auth"
import { db } from "@/lib/firebase"
import { doc, onSnapshot } from "firebase/firestore"

export function UsageStatsCard() {
  const { user } = useAuth() as any
  const [stats, setStats] = useState<any[]>([])
  const [animatedValues, setAnimatedValues] = useState<number[]>([])

  useEffect(() => {
    if (!user) return
    const ref = doc(db, "institutions", user.uid)
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() || {}
      const usage = Array.isArray(data?.usageStats) ? data.usageStats : []
      // Expected shape: [{ label, value, icon? , color? }]
      setStats(
        usage.map((u: any) => ({
          label: u.label || "Stat",
          value: Number(u.value || 0),
          icon: FileText,
          color: u.color || "text-primary",
        }))
      )
      setAnimatedValues(usage.map((u: any) => 0))
    })
    return () => unsub()
  }, [user])

  // counters animation
  useEffect(() => {
    const timers: any[] = []
    stats.forEach((stat, index) => {
      const increment = Math.max(1, Math.ceil((Number(stat.value) || 0) / 50))
      const t = setInterval(() => {
        setAnimatedValues((prev) => {
          const next = [...prev]
          const target = Number(stat.value) || 0
          if ((next[index] || 0) < target) {
            next[index] = Math.min((next[index] || 0) + increment, target)
          }
          return next
        })
      }, 30)
      timers.push(t)
    })
    return () => timers.forEach(clearInterval)
  }, [stats])

  const maxVal = useMemo(() => Math.max(1, ...stats.map((s: any) => Number(s.value) || 0)), [stats])

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Pay-as-you-go Usage</h2>
        <CreditCard className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="space-y-4">
        {stats.length === 0 && (
          <div className="text-sm text-muted-foreground">No usage yet.</div>
        )}
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                </div>
                <span className="text-2xl font-bold">{animatedValues[index].toLocaleString()}</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    stat.color === "text-primary"
                      ? "bg-primary"
                      : stat.color === "text-success"
                        ? "bg-success"
                        : "bg-warning"
                  }`}
                  style={{ width: `${(animatedValues[index] / maxVal) * 100}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Total Verifications</span>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-2xl font-bold">{animatedValues.reduce((a, b) => a + b, 0).toLocaleString()}</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
