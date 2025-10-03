import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  Search,
  Filter,
  Download,
  Shield,
  FileWarning,
  Eye,
  CheckCircle2,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const alerts = [
  {
    id: "FRD-001",
    type: "Document Forgery",
    severity: "critical",
    company: "SecureID Systems",
    user: "john.doe@email.com",
    document: "Passport",
    confidence: 98,
    timestamp: "2024-03-10 14:32:15",
    status: "investigating",
    details: "Multiple inconsistencies detected in document metadata",
  },
  {
    id: "FRD-002",
    type: "Identity Mismatch",
    severity: "high",
    company: "TechCorp Solutions",
    user: "jane.smith@email.com",
    document: "Driver License",
    confidence: 87,
    timestamp: "2024-03-10 13:15:42",
    status: "resolved",
    details: "Photo does not match facial recognition analysis",
  },
  {
    id: "FRD-003",
    type: "Duplicate Submission",
    severity: "medium",
    company: "FinanceHub Inc",
    user: "bob.wilson@email.com",
    document: "National ID",
    confidence: 76,
    timestamp: "2024-03-10 12:08:30",
    status: "investigating",
    details: "Same document submitted from multiple accounts",
  },
  {
    id: "FRD-004",
    type: "Tampered Document",
    severity: "critical",
    company: "CryptoBank Ltd",
    user: "alice.brown@email.com",
    document: "Bank Statement",
    confidence: 95,
    timestamp: "2024-03-10 11:45:18",
    status: "flagged",
    details: "Digital manipulation detected in document content",
  },
  {
    id: "FRD-005",
    type: "Suspicious Pattern",
    severity: "low",
    company: "VerifyMe Platform",
    user: "charlie.davis@email.com",
    document: "Utility Bill",
    confidence: 62,
    timestamp: "2024-03-10 10:22:05",
    status: "monitoring",
    details: "Unusual submission pattern detected",
  },
];

const stats = [
  {
    label: "Total Alerts",
    value: "1,847",
    change: "+23%",
    icon: AlertTriangle,
    color: "text-red-500",
  },
  {
    label: "Critical",
    value: "127",
    change: "+15%",
    icon: FileWarning,
    color: "text-red-500",
  },
  {
    label: "Under Investigation",
    value: "89",
    change: "+8%",
    icon: Shield,
    color: "text-yellow-500",
  },
  {
    label: "Resolved",
    value: "1,631",
    change: "+18%",
    icon: CheckCircle2,
    color: "text-green-500",
  },
];

export default function AdminFraudAlertsPage() {
  return (
    <ProtectedRoute requiredUserType="admin">
      <DashboardLayout userType="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Fraud Alerts</h1>
            <p className="text-muted-foreground mt-2">
              Monitor and investigate suspicious activities
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {stat.label}
                    </CardTitle>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="text-red-500">{stat.change}</span> from
                      last month
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Fraud Alerts</CardTitle>
                  <CardDescription>
                    Real-time fraud detection and monitoring
                  </CardDescription>
                </div>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search alerts..." className="pl-9" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all-status">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-status">All Status</SelectItem>
                    <SelectItem value="investigating">Investigating</SelectItem>
                    <SelectItem value="flagged">Flagged</SelectItem>
                    <SelectItem value="monitoring">Monitoring</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                {alerts.map((alert) => (
                  <Card key={alert.id} className="border-l-4 border-l-red-500">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge
                              variant={
                                alert.severity === "critical"
                                  ? "destructive"
                                  : alert.severity === "high"
                                  ? "destructive"
                                  : alert.severity === "medium"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {alert.severity.toUpperCase()}
                            </Badge>
                            <span className="font-semibold">{alert.type}</span>
                            <span className="text-sm text-muted-foreground">
                              #{alert.id}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Company
                              </p>
                              <p className="font-medium">{alert.company}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                User
                              </p>
                              <p className="font-medium">{alert.user}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Document Type
                              </p>
                              <p className="font-medium">{alert.document}</p>
                            </div>
                            <div>
                              <p className="text-sm text-muted-foreground">
                                Confidence Score
                              </p>
                              <p className="font-medium text-red-500">
                                {alert.confidence}%
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm">{alert.details}</p>
                          </div>

                          <div className="flex items-center justify-between mt-4">
                            <span className="text-sm text-muted-foreground">
                              {alert.timestamp}
                            </span>
                            <Badge variant="outline">{alert.status}</Badge>
                          </div>
                        </div>

                        <div className="flex gap-2 ml-4">
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </Button>
                          {alert.status !== "resolved" && (
                            <Button size="sm">
                              <CheckCircle2 className="h-4 w-4 mr-2" />
                              Resolve
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6">
                <p className="text-sm text-muted-foreground">
                  Showing 5 of 1,847 alerts
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm">
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
