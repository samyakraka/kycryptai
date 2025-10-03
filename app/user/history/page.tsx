import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  FileText,
  Shield,
  Search,
  Download,
  Calendar,
  TrendingUp,
  Activity,
} from "lucide-react";

const historyItems = [
  {
    id: 1,
    action: "Document Verified",
    document: "Passport - Front Page",
    status: "success",
    confidence: 98,
    timestamp: "2024-03-18 14:32:15",
    details: "AI verification completed successfully",
    blockchain: "0x7a9f...3d2c",
  },
  {
    id: 2,
    action: "Document Uploaded",
    document: "Bank Statement - February 2024",
    status: "pending",
    confidence: 0,
    timestamp: "2024-03-18 10:15:42",
    details: "Awaiting verification",
    blockchain: null,
  },
  {
    id: 3,
    action: "Document Verified",
    document: "Utility Bill - March 2024",
    status: "success",
    confidence: 92,
    timestamp: "2024-03-16 16:45:23",
    details: "Address verification completed",
    blockchain: "0x4b8e...7f1a",
  },
  {
    id: 4,
    action: "Document Rejected",
    document: "Tax Return 2023",
    status: "rejected",
    confidence: 0,
    timestamp: "2024-03-15 09:20:11",
    details: "Document quality too low - please reupload",
    blockchain: null,
  },
  {
    id: 5,
    action: "Document Verified",
    document: "Driver's License",
    status: "success",
    confidence: 95,
    timestamp: "2024-03-16 11:30:45",
    details: "Identity verification completed",
    blockchain: "0x2c5d...9a4b",
  },
  {
    id: 6,
    action: "Profile Updated",
    document: "Personal Information",
    status: "info",
    confidence: 0,
    timestamp: "2024-03-14 15:22:33",
    details: "Phone number verified",
    blockchain: null,
  },
  {
    id: 7,
    action: "Document Verified",
    document: "Passport - Back Page",
    status: "success",
    confidence: 97,
    timestamp: "2024-03-15 14:35:18",
    details: "AI verification completed successfully",
    blockchain: "0x9e3f...6c8d",
  },
  {
    id: 8,
    action: "Security Alert",
    document: "Login from new device",
    status: "warning",
    confidence: 0,
    timestamp: "2024-03-13 08:45:12",
    details: "New device detected - verification required",
    blockchain: null,
  },
];

export default function UserHistoryPage() {
  return (
    <ProtectedRoute requiredUserType="user">
      <DashboardLayout userType="user">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-balance">
              Verification History
            </h1>
            <p className="text-muted-foreground mt-1">
              Complete timeline of all your verification activities
            </p>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Activities
                  </p>
                  <p className="text-2xl font-bold mt-1">48</p>
                </div>
                <Activity className="h-8 w-8 text-primary opacity-50" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs text-green-500">
                <TrendingUp className="h-3 w-3" />
                <span>+12% this month</span>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Successful</p>
                  <p className="text-2xl font-bold mt-1 text-green-500">42</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500 opacity-50" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                <span>87.5% success rate</span>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold mt-1 text-yellow-500">4</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500 opacity-50" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                <span>Avg. 2-4 hours</span>
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-500/5 border-blue-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Avg. Confidence
                  </p>
                  <p className="text-2xl font-bold mt-1 text-blue-500">96%</p>
                </div>
                <Shield className="h-8 w-8 text-blue-500 opacity-50" />
              </div>
              <div className="flex items-center gap-1 mt-2 text-xs text-green-500">
                <TrendingUp className="h-3 w-3" />
                <span>+3% improvement</span>
              </div>
            </Card>
          </div>

          {/* Search and Filter */}
          <Card className="p-4">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search history..."
                  className="pl-9 bg-background"
                />
              </div>
              <Button variant="outline">
                <Calendar className="h-4 w-4 mr-2" />
                Date Range
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </Card>

          {/* Timeline */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-6">Activity Timeline</h3>
            <div className="space-y-6">
              {historyItems.map((item, index) => {
                const statusConfig = {
                  success: {
                    icon: CheckCircle2,
                    color: "text-green-500",
                    bg: "bg-green-500/10",
                    border: "border-green-500/20",
                    badge: "bg-green-500/10 text-green-500 border-green-500/20",
                  },
                  pending: {
                    icon: Clock,
                    color: "text-yellow-500",
                    bg: "bg-yellow-500/10",
                    border: "border-yellow-500/20",
                    badge:
                      "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
                  },
                  rejected: {
                    icon: XCircle,
                    color: "text-red-500",
                    bg: "bg-red-500/10",
                    border: "border-red-500/20",
                    badge: "bg-red-500/10 text-red-500 border-red-500/20",
                  },
                  warning: {
                    icon: AlertTriangle,
                    color: "text-orange-500",
                    bg: "bg-orange-500/10",
                    border: "border-orange-500/20",
                    badge:
                      "bg-orange-500/10 text-orange-500 border-orange-500/20",
                  },
                  info: {
                    icon: FileText,
                    color: "text-blue-500",
                    bg: "bg-blue-500/10",
                    border: "border-blue-500/20",
                    badge: "bg-blue-500/10 text-blue-500 border-blue-500/20",
                  },
                };

                const config =
                  statusConfig[item.status as keyof typeof statusConfig];
                const Icon = config.icon;

                return (
                  <div key={item.id} className="flex gap-4">
                    {/* Timeline Line */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`p-2 rounded-full ${config.bg} ${config.border} border`}
                      >
                        <Icon className={`h-4 w-4 ${config.color}`} />
                      </div>
                      {index < historyItems.length - 1 && (
                        <div className="w-px h-full bg-border mt-2" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{item.action}</h4>
                          <p className="text-sm text-muted-foreground">
                            {item.document}
                          </p>
                        </div>
                        <Badge className={config.badge}>
                          {item.status.charAt(0).toUpperCase() +
                            item.status.slice(1)}
                        </Badge>
                      </div>

                      <p className="text-sm text-muted-foreground mb-2">
                        {item.details}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{item.timestamp}</span>
                        {item.confidence > 0 && (
                          <>
                            <span>•</span>
                            <span>Confidence: {item.confidence}%</span>
                          </>
                        )}
                        {item.blockchain && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Shield className="h-3 w-3" />
                              Blockchain: {item.blockchain}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Load More */}
          <div className="text-center">
            <Button variant="outline">Load More History</Button>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
