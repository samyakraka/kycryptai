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
  Building2,
  Search,
  Filter,
  Download,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  MoreVertical,
  Eye,
  Ban,
  CheckCheck,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const companies = [
  {
    id: "COMP-001",
    name: "TechCorp Solutions",
    email: "admin@techcorp.com",
    status: "verified",
    plan: "Enterprise",
    validations: 15420,
    joined: "2024-01-15",
    lastActive: "2 hours ago",
    riskScore: 12,
  },
  {
    id: "COMP-002",
    name: "FinanceHub Inc",
    email: "contact@financehub.com",
    status: "verified",
    plan: "Professional",
    validations: 8930,
    joined: "2024-02-20",
    lastActive: "5 hours ago",
    riskScore: 8,
  },
  {
    id: "COMP-003",
    name: "CryptoBank Ltd",
    email: "info@cryptobank.com",
    status: "pending",
    plan: "Professional",
    validations: 0,
    joined: "2024-03-10",
    lastActive: "1 day ago",
    riskScore: 0,
  },
  {
    id: "COMP-004",
    name: "SecureID Systems",
    email: "admin@secureid.com",
    status: "suspended",
    plan: "Enterprise",
    validations: 23100,
    joined: "2023-11-05",
    lastActive: "3 days ago",
    riskScore: 78,
  },
  {
    id: "COMP-005",
    name: "VerifyMe Platform",
    email: "support@verifyme.com",
    status: "verified",
    plan: "Starter",
    validations: 1250,
    joined: "2024-03-01",
    lastActive: "30 minutes ago",
    riskScore: 5,
  },
];

const stats = [
  { label: "Total Companies", value: "1,247", change: "+12%", icon: Building2 },
  {
    label: "Active Companies",
    value: "1,089",
    change: "+8%",
    icon: CheckCircle2,
  },
  { label: "Pending Approval", value: "23", change: "+5", icon: Clock },
  { label: "Suspended", value: "15", change: "-3", icon: Ban },
];

export default function AdminCompaniesPage() {
  return (
    <ProtectedRoute requiredUserType="admin">
      <DashboardLayout userType="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">
              Companies Management
            </h1>
            <p className="text-muted-foreground mt-2">
              Monitor and manage all registered institutions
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
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                      <span className="text-green-500">{stat.change}</span> from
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
                  <CardTitle>All Companies</CardTitle>
                  <CardDescription>
                    View and manage registered institutions
                  </CardDescription>
                </div>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search companies..." className="pl-9" />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all-plans">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all-plans">All Plans</SelectItem>
                    <SelectItem value="starter">Starter</SelectItem>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-lg border border-border overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-medium">Company</th>
                        <th className="text-left p-4 font-medium">Status</th>
                        <th className="text-left p-4 font-medium">Plan</th>
                        <th className="text-left p-4 font-medium">
                          Validations
                        </th>
                        <th className="text-left p-4 font-medium">
                          Risk Score
                        </th>
                        <th className="text-left p-4 font-medium">
                          Last Active
                        </th>
                        <th className="text-left p-4 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {companies.map((company) => (
                        <tr
                          key={company.id}
                          className="border-t border-border hover:bg-muted/30 transition-colors"
                        >
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Building2 className="h-5 w-5 text-primary" />
                              </div>
                              <div>
                                <div className="font-medium">
                                  {company.name}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {company.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <Badge
                              variant={
                                company.status === "verified"
                                  ? "default"
                                  : company.status === "pending"
                                  ? "secondary"
                                  : "destructive"
                              }
                              className="gap-1"
                            >
                              {company.status === "verified" && (
                                <CheckCircle2 className="h-3 w-3" />
                              )}
                              {company.status === "pending" && (
                                <Clock className="h-3 w-3" />
                              )}
                              {company.status === "suspended" && (
                                <XCircle className="h-3 w-3" />
                              )}
                              {company.status.charAt(0).toUpperCase() +
                                company.status.slice(1)}
                            </Badge>
                          </td>
                          <td className="p-4">
                            <span className="text-sm">{company.plan}</span>
                          </td>
                          <td className="p-4">
                            <span className="font-medium">
                              {company.validations.toLocaleString()}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-medium ${
                                  company.riskScore > 50
                                    ? "text-red-500"
                                    : company.riskScore > 20
                                    ? "text-yellow-500"
                                    : "text-green-500"
                                }`}
                              >
                                {company.riskScore}%
                              </span>
                              {company.riskScore > 50 && (
                                <AlertTriangle className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="text-sm text-muted-foreground">
                              {company.lastActive}
                            </span>
                          </td>
                          <td className="p-4">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                {company.status === "pending" && (
                                  <DropdownMenuItem>
                                    <CheckCheck className="h-4 w-4 mr-2" />
                                    Approve
                                  </DropdownMenuItem>
                                )}
                                {company.status === "verified" && (
                                  <DropdownMenuItem className="text-red-500">
                                    <Ban className="h-4 w-4 mr-2" />
                                    Suspend
                                  </DropdownMenuItem>
                                )}
                                {company.status === "suspended" && (
                                  <DropdownMenuItem>
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Reactivate
                                  </DropdownMenuItem>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <p className="text-sm text-muted-foreground">
                  Showing 5 of 1,247 companies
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
