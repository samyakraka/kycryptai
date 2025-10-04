import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import { DetailedVerificationHistory } from "@/components/user/detailed-verification-history";

export default function UserHistoryPage() {
  return (
    <ProtectedRoute requiredUserType="user">
      <DashboardLayout userType="user">
        <div className="space-y-6">
          {/* Current Verification Status */}
          <DetailedVerificationHistory />
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
