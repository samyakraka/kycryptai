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
import {
  FileCheck,
  Upload,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
} from "lucide-react";

export default function UserActivityPage() {
  const activities = [
    {
      id: 1,
      type: "verification",
      title: "Passport Verified",
      description: "Your passport has been successfully verified",
      timestamp: "2 hours ago",
      status: "success",
      icon: CheckCircle,
    },
    {
      id: 2,
      type: "upload",
      title: "Document Uploaded",
      description: "Drivers License uploaded for verification",
      timestamp: "5 hours ago",
      status: "pending",
      icon: Upload,
    },
    {
      id: 3,
      type: "download",
      title: "Report Downloaded",
      description: "Verification report downloaded",
      timestamp: "1 day ago",
      status: "info",
      icon: Download,
    },
    {
      id: 4,
      type: "verification",
      title: "Utility Bill Verified",
      description: "Your utility bill has been verified",
      timestamp: "2 days ago",
      status: "success",
      icon: FileCheck,
    },
    {
      id: 5,
      type: "alert",
      title: "Verification Failed",
      description: "Bank statement verification failed - document unclear",
      timestamp: "3 days ago",
      status: "error",
      icon: AlertTriangle,
    },
    {
      id: 6,
      type: "upload",
      title: "Document Uploaded",
      description: "Bank statement uploaded for verification",
      timestamp: "3 days ago",
      status: "pending",
      icon: Upload,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "error":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    }
  };

  return (
    <ProtectedRoute requiredUserType="user">
      <DashboardLayout userType="user">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">Activity Log</h1>
            <p className="text-muted-foreground mt-2">
              Track all your verification activities
            </p>
          </div>

          <Card className="border-border bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>
                Your verification history and actions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start gap-4 p-4 border border-border rounded-lg hover:bg-accent/5 transition-colors"
                    >
                      <div
                        className={`p-2 rounded-lg ${getStatusColor(
                          activity.status
                        )}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{activity.title}</p>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {activity.timestamp}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {activity.description}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={getStatusColor(activity.status)}
                      >
                        {activity.status}
                      </Badge>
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
