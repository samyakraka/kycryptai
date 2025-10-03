"use client"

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
  const [billing, setBilling] = useState<any | null>(null);

  useEffect(() => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      setBilling(snap.data()?.billing || null);
    });
    return () => unsub();
  }, [user]);

  const history = useMemo(() => Array.isArray(billing?.history) ? billing!.history : [], [billing]);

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
                Manage your subscription and view usage
              </p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <CreditCard className="h-4 w-4 mr-2" />
              Update Payment Method
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Current Balance
                </CardTitle>
                <DollarSign className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{billing?.currentBalance != null ? `$${billing.currentBalance}` : "—"}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {billing?.dueDate ? `Due on ${new Date(billing.dueDate?.toDate?.() || billing.dueDate).toDateString()}` : "No upcoming due date"}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  This Month
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{billing?.thisMonth?.verifications ?? 0}</div>
                <p className="text-xs text-muted-foreground mt-1">Verifications processed</p>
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
                <div className="text-3xl font-bold">{billing?.thisMonth?.costPerVerification != null ? `$${billing.thisMonth.costPerVerification}` : "—"}</div>
                <p className="text-xs text-muted-foreground mt-1">Average this month</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>
                {billing?.plan?.name ? `You are on the ${billing.plan.name} plan` : "No plan set"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-lg">{billing?.plan?.name ?? "—"}</p>
                  <p className="text-sm text-muted-foreground">{billing?.plan?.pricePerVerification != null ? `$${billing.plan.pricePerVerification} per verification` : "—"}</p>
                </div>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  Current Plan
                </Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="space-y-2">
                  <p className="text-sm font-medium">Plan Features</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>✓ Unlimited verifications</li>
                    <li>✓ AI-powered fraud detection</li>
                    <li>✓ Blockchain audit trail</li>
                    <li>✓ API access</li>
                    <li>✓ Email support</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Usage Limits</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• No monthly minimum</li>
                    <li>• No maximum limit</li>
                    <li>• Volume discounts available</li>
                    <li>• Monthly billing cycle</li>
                  </ul>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                View All Plans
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
                  <div className="text-sm text-muted-foreground">No invoices yet.</div>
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
                        <p className="font-medium">{(invoice.date?.toDate?.() || invoice.date || "").toString().slice(0, 21)}</p>
                        <p className="text-sm text-muted-foreground">
                          {invoice.verifications} verifications
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">{invoice.amount != null ? `$${invoice.amount}` : "—"}</p>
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
                    <p className="font-medium">{billing?.paymentMethod?.masked ?? "No card on file"}</p>
                    <p className="text-sm text-muted-foreground">{billing?.paymentMethod?.expires ?? "—"}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/20"
                  >
                    {billing?.paymentMethod ? "Default" : "—"}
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
