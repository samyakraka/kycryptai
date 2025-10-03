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
import {
  TrendingUp,
  Users,
  FileCheck,
  AlertTriangle,
  Download,
  Calendar,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const stats = [
  {
    label: "Total Verifications",
    value: "2.4M",
    change: "+18.2%",
    trend: "up",
    icon: FileCheck,
  },
  {
    label: "Active Users",
    value: "48.2K",
    change: "+12.5%",
    trend: "up",
    icon: Users,
  },
  {
    label: "Fraud Detection Rate",
    value: "2.3%",
    change: "-0.8%",
    trend: "down",
    icon: AlertTriangle,
  },
  {
    label: "Avg Processing Time",
    value: "1.2s",
    change: "-15.3%",
    trend: "down",
    icon: TrendingUp,
  },
];

const monthlyData = [
  { month: "Jan", verifications: 180000, frauds: 4200, revenue: 45000 },
  { month: "Feb", verifications: 195000, frauds: 4500, revenue: 48750 },
  { month: "Mar", verifications: 210000, frauds: 4800, revenue: 52500 },
  { month: "Apr", verifications: 225000, frauds: 5100, revenue: 56250 },
  { month: "May", verifications: 240000, frauds: 5400, revenue: 60000 },
  { month: "Jun", verifications: 255000, frauds: 5700, revenue: 63750 },
];

const topCompanies = [
  {
    name: "TechCorp Solutions",
    validations: 15420,
    revenue: 38550,
    growth: 23,
  },
  { name: "SecureID Systems", validations: 12890, revenue: 32225, growth: 18 },
  { name: "FinanceHub Inc", validations: 10340, revenue: 25850, growth: 15 },
  { name: "CryptoBank Ltd", validations: 8920, revenue: 22300, growth: 12 },
  { name: "VerifyMe Platform", validations: 7650, revenue: 19125, growth: 9 },
];

const documentTypes = [
  { type: "Passport", count: 850000, percentage: 35 },
  { type: "Driver License", count: 600000, percentage: 25 },
  { type: "National ID", count: 480000, percentage: 20 },
  { type: "Bank Statement", count: 290000, percentage: 12 },
  { type: "Utility Bill", count: 190000, percentage: 8 },
];

export default function AdminAnalyticsPage() {
  return (
    <ProtectedRoute requiredUserType="admin">
      <DashboardLayout userType="admin">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">
                System Analytics
              </h1>
              <p className="text-muted-foreground mt-2">
                Comprehensive platform performance metrics
              </p>
            </div>
            <div className="flex gap-2">
              <Select defaultValue="30days">
                <SelectTrigger className="w-[180px]">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                  <SelectItem value="year">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              const TrendIcon = stat.trend === "up" ? ArrowUp : ArrowDown;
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
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <TrendIcon
                        className={`h-3 w-3 ${
                          stat.trend === "up"
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      />
                      <span
                        className={
                          stat.trend === "up"
                            ? "text-green-500"
                            : "text-red-500"
                        }
                      >
                        {stat.change}
                      </span>
                      <span>from last period</span>
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Verifications</CardTitle>
                <CardDescription>
                  Total verification requests per month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {monthlyData.map((data, index) => (
                    <div key={data.month}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">
                          {data.month}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {data.verifications.toLocaleString()}
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all"
                          style={{
                            width: `${(data.verifications / 255000) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Document Types Distribution</CardTitle>
                <CardDescription>
                  Breakdown by document category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {documentTypes.map((doc) => (
                    <div key={doc.type}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{doc.type}</span>
                        <span className="text-sm text-muted-foreground">
                          {doc.count.toLocaleString()} ({doc.percentage}%)
                        </span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full transition-all"
                          style={{ width: `${doc.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Top Performing Companies</CardTitle>
              <CardDescription>
                Highest validation volumes and revenue contributors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-medium">Rank</th>
                      <th className="text-left p-4 font-medium">Company</th>
                      <th className="text-left p-4 font-medium">Validations</th>
                      <th className="text-left p-4 font-medium">Revenue</th>
                      <th className="text-left p-4 font-medium">Growth</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topCompanies.map((company, index) => (
                      <tr
                        key={company.name}
                        className="border-t border-border hover:bg-muted/30 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold">
                            {index + 1}
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">{company.name}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">
                            {company.validations.toLocaleString()}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="font-medium">
                            ${company.revenue.toLocaleString()}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1">
                            <ArrowUp className="h-4 w-4 text-green-500" />
                            <span className="text-green-500 font-medium">
                              {company.growth}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Success Rate</CardTitle>
                <CardDescription>Successful verifications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-500">97.7%</div>
                <p className="text-sm text-muted-foreground mt-2">
                  +2.3% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Avg Response Time</CardTitle>
                <CardDescription>API response latency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold">1.2s</div>
                <p className="text-sm text-muted-foreground mt-2">
                  -0.3s from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Uptime</CardTitle>
                <CardDescription>Platform availability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-500">99.98%</div>
                <p className="text-sm text-muted-foreground mt-2">
                  Last 30 days
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
