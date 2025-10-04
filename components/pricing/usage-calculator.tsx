"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calculator, IndianRupee } from "lucide-react";

export function UsageCalculator() {
  const [verifications, setVerifications] = useState(0);

  const pricePerVerification = 2.5;
  const totalPrice = verifications * pricePerVerification;

  return (
    <Card className="p-8 mb-16 bg-card border-border/50 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Calculator className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">Cost Calculator</h3>
          <p className="text-muted-foreground">
            Calculate your exact costs - no hidden fees, no surprises
          </p>
        </div>
      </div>

      <div className="space-y-6 mb-8">
        <div className="space-y-2">
          <Label htmlFor="verifications" className="text-lg font-semibold">
            Number of Verifications
          </Label>
          <Input
            id="verifications"
            type="number"
            min="0"
            value={verifications || ""}
            onChange={(e) =>
              setVerifications(Number.parseInt(e.target.value) || 0)
            }
            placeholder="Enter number of verifications"
            className="bg-background text-lg p-4 h-12"
          />
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <IndianRupee className="h-4 w-4" />
            <span>₹2.5 per verification - All document types included</span>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">
              Total Verifications
            </p>
            <p className="text-4xl font-bold">
              {verifications.toLocaleString()}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Cost</p>
            <div className="flex items-center justify-center gap-1">
              <IndianRupee className="h-8 w-8 text-primary" />
              <p className="text-4xl font-bold text-primary">
                {totalPrice.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {verifications > 0 && (
          <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <div className="text-center space-y-2">
              <p className="font-semibold text-primary">
                Simple & Transparent Pricing
              </p>
              <p className="text-sm text-muted-foreground">
                No setup fees • No monthly commitments • Pay only for what you
                use
              </p>
              <div className="text-xs text-muted-foreground mt-3">
                Cost breakdown: {verifications.toLocaleString()} verifications ×
                ₹2.5 = ₹{totalPrice.toLocaleString()}
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
