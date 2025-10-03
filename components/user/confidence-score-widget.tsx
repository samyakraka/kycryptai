"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useState } from "react"

export function ConfidenceScoreWidget() {
  const [score, setScore] = useState(0)
  const targetScore = 98.5

  useEffect(() => {
    const timer = setTimeout(() => {
      if (score < targetScore) {
        setScore((prev) => Math.min(prev + 1, targetScore))
      }
    }, 20)
    return () => clearTimeout(timer)
  }, [score])

  const circumference = 2 * Math.PI * 70
  const strokeDashoffset = circumference - (score / 100) * circumference

  return (
    <Card className="p-6 bg-card border-border/50">
      <h2 className="text-xl font-semibold mb-6">Overall Confidence Score</h2>

      <div className="flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              className="text-secondary"
            />
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="text-primary transition-all duration-300"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center flex-col">
            <span className="text-4xl font-bold">{score.toFixed(1)}%</span>
            <span className="text-sm text-muted-foreground">Authenticity</span>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground mt-4">Based on verified documents</p>
    </Card>
  )
}
