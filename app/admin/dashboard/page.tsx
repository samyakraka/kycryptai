import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { CompanyVerificationTable } from "@/components/admin/company-verification-table";
import { FraudAlertsPanel } from "@/components/admin/fraud-alerts-panel";
import { UserDataLogs } from "@/components/admin/user-data-logs";
import { AdminAnalytics } from "@/components/admin/admin-analytics";
import { ProtectedRoute } from "@/components/protected-route";
import { AdminDashboardNavigator } from "@/components/admin/admin-dashboard-navigator";

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute requiredUserType="admin">
      <DashboardLayout userType="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor system-wide activity and fraud detection
            </p>
          </div>

          {/* Admin Dashboard Navigator - shows navigation buttons for admin users */}
          <AdminDashboardNavigator />

          <FraudAlertsPanel />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <CompanyVerificationTable />
              <UserDataLogs />
            </div>
            <div>
              <AdminAnalytics />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
