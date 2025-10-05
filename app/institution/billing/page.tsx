"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Download,
  DollarSign,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useMemo, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot } from "firebase/firestore";

export default function InstitutionBillingPage() {
  const { user } = useAuth() as any;
  const [institutionData, setInstitutionData] = useState<any | null>(null);

  useEffect(() => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      setInstitutionData(snap.data() || null);
    });
    return () => unsub();
  }, [user]);

  // Calculate total verifications from apiUsageStats
  const totalVerifications = useMemo(() => {
    if (!institutionData?.apiUsageStats) return 0;
    let total = 0;
    Object.values(institutionData.apiUsageStats).forEach((apiKeyStats: any) => {
      total += apiKeyStats.total || 0;
    });
    return total;
  }, [institutionData]);

  // Calculate current month cost
  const currentMonthCost = useMemo(() => {
    return totalVerifications * 2.5;
  }, [totalVerifications]);

  const history = useMemo(
    () =>
      Array.isArray(institutionData?.billing?.history)
        ? institutionData.billing.history
        : [],
    [institutionData]
  );

  return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">
                Billing & Usage
              </h1>
              <p className="text-muted-foreground mt-2">
                Pay-as-you-go pricing at ₹2.5 per document verification
              </p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <CreditCard className="h-4 w-4 mr-2" />
              Update Payment Method
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="border-border bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Cost
                </CardTitle>
                <DollarSign className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  ₹{currentMonthCost.toFixed(2)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {totalVerifications} documents × ₹2.5
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Verifications
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{totalVerifications}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Documents processed
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Cost per Verification
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">₹2.5</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Fixed price per document
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Active API Keys
                </CardTitle>
                <CreditCard className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {institutionData?.apiUsageStats
                    ? Object.keys(institutionData.apiUsageStats).length
                    : 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  API keys in use
                </p>
              </CardContent>
            </Card>
          </div>

          {/* API Usage Breakdown */}
          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Document Verification Breakdown</CardTitle>
              <CardDescription>
                Usage statistics by document type across all API keys
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {institutionData?.apiUsageStats &&
                  Object.entries(institutionData.apiUsageStats).map(
                    ([apiKey, stats]: [string, any]) => (
                      <div
                        key={apiKey}
                        className="p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium text-sm">
                            API Key: {apiKey.substring(0, 8)}...
                          </h4>
                          <Badge variant="outline" className="text-xs">
                            {stats.total || 0} Total
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Aadhaar:
                            </span>
                            <span className="font-medium">
                              {stats.aadhaar || 0}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">PAN:</span>
                            <span className="font-medium">
                              {stats.pan || 0}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">
                              Voter ID:
                            </span>
                            <span className="font-medium">
                              {stats.voter || 0}
                            </span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-border">
                            <span className="text-muted-foreground">Cost:</span>
                            <span className="font-semibold">
                              ₹{((stats.total || 0) * 2.5).toFixed(2)}
                            </span>
                          </div>
                          {stats.last_used && (
                            <p className="text-xs text-muted-foreground mt-2">
                              Last used:{" "}
                              {new Date(stats.last_used).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  )}
                {(!institutionData?.apiUsageStats ||
                  Object.keys(institutionData.apiUsageStats).length === 0) && (
                  <div className="col-span-3 text-center text-muted-foreground py-8">
                    No usage data available yet
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Pricing Model</CardTitle>
              <CardDescription>
                Pay-as-you-go - Only pay for documents you verify
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-lg">Pay-as-you-go</p>
                  <p className="text-sm text-muted-foreground">
                    ₹2.5 per document verification
                  </p>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  Active
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium">Included Features</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>✓ AI-powered fraud detection</li>
                    <li>✓ Comprehensive audit trail</li>
                    <li>✓ Real-time verification</li>
                    <li>✓ API access</li>
                    <li>✓ Email support</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Pricing Benefits</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• No setup fees</li>
                    <li>• No monthly minimum</li>
                    <li>• Pay only for usage</li>
                    <li>• Transparent pricing</li>
                    <li>• Volume discounts available</li>
                  </ul>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                View Pricing Details
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Billing History</CardTitle>
                  <CardDescription>
                    Your past invoices and payments
                  </CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {history.length === 0 && (
                  <div className="text-sm text-muted-foreground">
                    No invoices yet.
                  </div>
                )}
                {history.map((invoice: any, i: number) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">
                          {(invoice.date?.toDate?.() || invoice.date || "")
                            .toString()
                            .slice(0, 21)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {invoice.verifications} verifications
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">
                          {invoice.amount != null ? `₹${invoice.amount}` : "—"}
                        </p>
                        <Badge
                          variant="outline"
                          className="bg-green-500/10 text-green-500 border-green-500/20"
                        >
                          {invoice.status || "Paid"}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Manage your payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <CreditCard className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">
                      {institutionData?.billing?.paymentMethod?.masked ??
                        "No card on file"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {institutionData?.billing?.paymentMethod?.expires ?? "—"}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/20"
                  >
                    {institutionData?.billing?.paymentMethod ? "Default" : "—"}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                Add Payment Method
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
