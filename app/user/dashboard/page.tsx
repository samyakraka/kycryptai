import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { UploadDocumentsPanel } from "@/components/user/upload-documents-panel";
import { VerificationTracker } from "@/components/user/verification-tracker";
import { ConfidenceScoreWidget } from "@/components/user/confidence-score-widget";
import { VerificationHistory } from "@/components/user/verification-history";
import { KYCIdViewer } from "@/components/user/kyc-id-viewer";
import { ProtectedRoute } from "@/components/protected-route";
import { AdminDashboardNavigator } from "@/components/admin/admin-dashboard-navigator";

export default function UserDashboardPage() {
  return (
    <ProtectedRoute requiredUserType="user">
      <DashboardLayout userType="user">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">
              Manage your documents and verifications
            </p>
          </div>

          {/* Admin Dashboard Navigator - shows navigation buttons for admin users */}
          <AdminDashboardNavigator />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <UploadDocumentsPanel />
              <VerificationHistory />
            </div>
            <div className="space-y-6">
              <KYCIdViewer />
              <ConfidenceScoreWidget />
              <VerificationTracker />
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
