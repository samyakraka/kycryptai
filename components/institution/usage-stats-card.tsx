"use client"

import { Card } from "@/components/ui/card"
import { FileText, CreditCard, TrendingUp } from "lucide-react"
import { useEffect, useState } from "react"

const stats = [
  { label: "Aadhaar Verifications", value: 1247, icon: FileText, color: "text-primary" },
  { label: "PAN Verifications", value: 892, icon: FileText, color: "text-success" },
  { label: "Utility Bill Checks", value: 634, icon: FileText, color: "text-warning" },
]

export function UsageStatsCard() {
  const [animatedValues, setAnimatedValues] = useState(stats.map(() => 0))

  useEffect(() => {
    stats.forEach((stat, index) => {
      const increment = Math.ceil(stat.value / 50)
      const timer = setInterval(() => {
        setAnimatedValues((prev) => {
          const newValues = [...prev]
          if (newValues[index] < stat.value) {
            newValues[index] = Math.min(newValues[index] + increment, stat.value)
          }
          return newValues
        })
      }, 30)
      return () => clearInterval(timer)
    })
  }, [])

  return (
    <Card className="p-6 bg-card border-border/50">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Pay-as-you-go Usage</h2>
        <CreditCard className="h-5 w-5 text-muted-foreground" />
      </div>

      <div className="space-y-4">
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
                  style={{ width: `${(animatedValues[index] / Math.max(...stats.map((s) => s.value))) * 100}%` }}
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
