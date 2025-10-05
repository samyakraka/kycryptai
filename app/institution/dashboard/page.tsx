import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { CompanyValidationCard } from "@/components/institution/company-validation-card";
import { AnalyticsCharts } from "@/components/institution/analytics-charts";
import { ProtectedRoute } from "@/components/protected-route";

export default function InstitutionDashboardPage() {
  return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Institution Dashboard</h1>
            <p className="text-muted-foreground">
              Monitor validations and analytics
            </p>
          </div>

          <div className="space-y-6">
            <CompanyValidationCard />
            <AnalyticsCharts />
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
