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
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  Download,
  User,
  Building2,
  Shield,
} from "lucide-react";
import { AdminDashboardNavigator } from "@/components/admin/admin-dashboard-navigator";

export default function AdminUsersPage() {
  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      type: "User",
      status: "Active",
      verifications: 12,
      joined: "Jan 15, 2025",
    },
    {
      id: 2,
      name: "Acme Corp",
      email: "contact@acme.com",
      type: "Institution",
      status: "Active",
      verifications: 2847,
      joined: "Dec 1, 2024",
    },
    {
      id: 3,
      name: "Jane Smith",
      email: "jane@example.com",
      type: "User",
      status: "Active",
      verifications: 8,
      joined: "Jan 20, 2025",
    },
    {
      id: 4,
      name: "TechStart Inc",
      email: "info@techstart.com",
      type: "Institution",
      status: "Pending",
      verifications: 0,
      joined: "Jan 22, 2025",
    },
    {
      id: 5,
      name: "Bob Johnson",
      email: "bob@example.com",
      type: "User",
      status: "Suspended",
      verifications: 3,
      joined: "Jan 10, 2025",
    },
  ];

  const getTypeIcon = (type: string) => {
    return type === "Institution" ? Building2 : User;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "Suspended":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  return (
    <ProtectedRoute requiredUserType="admin">
      <DashboardLayout userType="admin">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">
                User Management
              </h1>
              <p className="text-muted-foreground mt-2">
                Manage all users and institutions
              </p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Download className="h-4 w-4 mr-2" />
              Export Users
            </Button>
          </div>

          {/* Admin Dashboard Navigator */}
          <AdminDashboardNavigator />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Users
                </CardTitle>
                <User className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">12,847</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +234 this month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Institutions
                </CardTitle>
                <Building2 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">487</div>
                <p className="text-xs text-muted-foreground mt-1">
                  +12 this month
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Active Today
                </CardTitle>
                <Shield className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">3,421</div>
                <p className="text-xs text-muted-foreground mt-1">
                  26.6% of total
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  Pending Review
                </CardTitle>
                <Filter className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">23</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Requires action
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>All Users</CardTitle>
                  <CardDescription>
                    Manage and monitor user accounts
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      className="pl-9 w-64"
                    />
                  </div>
                  <Button variant="outline" size="icon">
                    <Filter className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {users.map((user) => {
                  const TypeIcon = getTypeIcon(user.type);
                  return (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <TypeIcon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            {user.verifications}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Verifications
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">{user.joined}</p>
                          <p className="text-xs text-muted-foreground">
                            Joined
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className={getStatusColor(user.status)}
                        >
                          {user.status}
                        </Badge>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
