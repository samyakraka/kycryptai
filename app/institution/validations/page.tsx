import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";

export default function InstitutionValidationsPage() {
  const validations = [
    {
      id: "VAL-2024-001",
      user: "John Doe",
      document: "Passport",
      status: "approved",
      confidence: 98.5,
      date: "2024-03-10 14:30",
      blockchain: "0x7a8f...3d2e",
    },
    {
      id: "VAL-2024-002",
      user: "Jane Smith",
      document: "Driver's License",
      status: "pending",
      confidence: 85.2,
      date: "2024-03-10 14:25",
      blockchain: "0x9b2c...4f1a",
    },
    {
      id: "VAL-2024-003",
      user: "Mike Johnson",
      document: "National ID",
      status: "rejected",
      confidence: 45.8,
      date: "2024-03-10 14:20",
      blockchain: "0x3e5d...7c8b",
    },
    {
      id: "VAL-2024-004",
      user: "Sarah Williams",
      document: "Passport",
      status: "flagged",
      confidence: 62.3,
      date: "2024-03-10 14:15",
      blockchain: "0x1f4a...9e2d",
    },
    {
      id: "VAL-2024-005",
      user: "David Brown",
      document: "Driver's License",
      status: "approved",
      confidence: 96.7,
      date: "2024-03-10 14:10",
      blockchain: "0x8c3b...5a6f",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return (
          <Badge
            variant="default"
            className="bg-green-500/10 text-green-500 border-green-500/20"
          >
            <CheckCircle2 className="h-3 w-3 mr-1" />
            Approved
          </Badge>
        );
      case "pending":
        return (
          <Badge
            variant="default"
            className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
          >
            <Clock className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      case "rejected":
        return (
          <Badge
            variant="default"
            className="bg-red-500/10 text-red-500 border-red-500/20"
          >
            <XCircle className="h-3 w-3 mr-1" />
            Rejected
          </Badge>
        );
      case "flagged":
        return (
          <Badge
            variant="default"
            className="bg-orange-500/10 text-orange-500 border-orange-500/20"
          >
            <AlertTriangle className="h-3 w-3 mr-1" />
            Flagged
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-green-500";
    if (confidence >= 70) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Validations</h1>
              <p className="text-muted-foreground">
                Manage and review all validation requests
              </p>
            </div>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Validations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">12,847</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Approved
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-green-500">11,234</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Pending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-yellow-500">892</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Rejected
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-red-500">721</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card>
            <CardHeader>
              <CardTitle>Validation Requests</CardTitle>
              <CardDescription>
                Search and filter validation requests
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by ID, user, or document..."
                    className="pl-9"
                  />
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="flagged">Flagged</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Document Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Documents</SelectItem>
                    <SelectItem value="passport">Passport</SelectItem>
                    <SelectItem value="license">Driver's License</SelectItem>
                    <SelectItem value="id">National ID</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Validations Table */}
              <div className="rounded-lg border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Validation ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Document</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Confidence</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Blockchain</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {validations.map((validation) => (
                      <TableRow key={validation.id}>
                        <TableCell className="font-mono text-sm">
                          {validation.id}
                        </TableCell>
                        <TableCell className="font-medium">
                          {validation.user}
                        </TableCell>
                        <TableCell>{validation.document}</TableCell>
                        <TableCell>
                          {getStatusBadge(validation.status)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`font-bold ${getConfidenceColor(
                              validation.confidence
                            )}`}
                          >
                            {validation.confidence}%
                          </span>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {validation.date}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {validation.blockchain}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
