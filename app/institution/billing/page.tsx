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

export default function InstitutionBillingPage() {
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
                <div className="text-3xl font-bold">$1,247.50</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Due on Feb 1, 2025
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
                <div className="text-3xl font-bold">2,847</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Verifications processed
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
                <div className="text-3xl font-bold">$0.44</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Average this month
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>
                You are on the Pay-as-you-go plan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-lg">Pay-as-you-go</p>
                  <p className="text-sm text-muted-foreground">
                    $0.50 per verification
                  </p>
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
                {[
                  {
                    date: "Jan 1, 2025",
                    amount: "$1,247.50",
                    status: "Paid",
                    verifications: 2847,
                  },
                  {
                    date: "Dec 1, 2024",
                    amount: "$1,089.00",
                    status: "Paid",
                    verifications: 2489,
                  },
                  {
                    date: "Nov 1, 2024",
                    amount: "$956.50",
                    status: "Paid",
                    verifications: 2187,
                  },
                  {
                    date: "Oct 1, 2024",
                    amount: "$1,134.00",
                    status: "Paid",
                    verifications: 2592,
                  },
                ].map((invoice, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{invoice.date}</p>
                        <p className="text-sm text-muted-foreground">
                          {invoice.verifications} verifications
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">{invoice.amount}</p>
                        <Badge
                          variant="outline"
                          className="bg-green-500/10 text-green-500 border-green-500/20"
                        >
                          {invoice.status}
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
                    <p className="font-medium">•••• •••• •••• 4242</p>
                    <p className="text-sm text-muted-foreground">
                      Expires 12/2026
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/20"
                  >
                    Default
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
