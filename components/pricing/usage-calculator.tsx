"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Calculator, TrendingDown } from "lucide-react"

export function UsageCalculator() {
  const [standard, setStandard] = useState(0)
  const [advanced, setAdvanced] = useState(0)
  const [enterprise, setEnterprise] = useState(0)

  const calculatePrice = (volume: number, basePrice: number, discounts: { min: number; discount: number }[]) => {
    if (volume === 0) return 0
    let discount = 0
    for (const tier of discounts) {
      if (volume >= tier.min) {
        discount = tier.discount
      }
    }
    const discountedPrice = basePrice * (1 - discount / 100)
    return volume * discountedPrice
  }

  const standardPrice = calculatePrice(standard, 0.5, [
    { min: 1000, discount: 10 },
    { min: 5000, discount: 20 },
    { min: 10000, discount: 30 },
  ])

  const advancedPrice = calculatePrice(advanced, 1.0, [
    { min: 1000, discount: 15 },
    { min: 5000, discount: 25 },
    { min: 10000, discount: 35 },
  ])

  const enterprisePrice = calculatePrice(enterprise, 2.5, [
    { min: 500, discount: 15 },
    { min: 2000, discount: 25 },
    { min: 5000, discount: 40 },
  ])

  const totalPrice = standardPrice + advancedPrice + enterprisePrice
  const totalVolume = standard + advanced + enterprise

  return (
    <Card className="p-8 mb-16 bg-card border-border/50">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Calculator className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Usage Calculator</h3>
          <p className="text-muted-foreground">Estimate your monthly costs based on verification volume</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="space-y-2">
          <Label htmlFor="standard">Standard Documents</Label>
          <Input
            id="standard"
            type="number"
            min="0"
            value={standard || ""}
            onChange={(e) => setStandard(Number.parseInt(e.target.value) || 0)}
            placeholder="0"
            className="bg-background"
          />
          <p className="text-xs text-muted-foreground">$0.50 per verification</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="advanced">Advanced Documents</Label>
          <Input
            id="advanced"
            type="number"
            min="0"
            value={advanced || ""}
            onChange={(e) => setAdvanced(Number.parseInt(e.target.value) || 0)}
            placeholder="0"
            className="bg-background"
          />
          <p className="text-xs text-muted-foreground">$1.00 per verification</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="enterprise">Enterprise Verification</Label>
          <Input
            id="enterprise"
            type="number"
            min="0"
            value={enterprise || ""}
            onChange={(e) => setEnterprise(Number.parseInt(e.target.value) || 0)}
            placeholder="0"
            className="bg-background"
          />
          <p className="text-xs text-muted-foreground">$2.50 per verification</p>
        </div>
      </div>

      <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Verifications</p>
            <p className="text-3xl font-bold">{totalVolume.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Estimated Monthly Cost</p>
            <p className="text-3xl font-bold text-primary">${totalPrice.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Average Cost per Verification</p>
            <p className="text-3xl font-bold text-success">
              ${totalVolume > 0 ? (totalPrice / totalVolume).toFixed(2) : "0.00"}
            </p>
          </div>
        </div>

        {totalVolume >= 1000 && (
          <div className="mt-4 p-4 rounded-lg bg-success/10 border border-success/20 flex items-start gap-3">
            <TrendingDown className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-success">Volume Discount Applied!</p>
              <p className="text-sm text-muted-foreground">
                You're saving with our volume discounts. Higher volumes unlock even better rates.
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
