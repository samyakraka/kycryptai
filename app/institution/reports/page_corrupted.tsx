import { DashboardLayout } from "@/components/dashboar  }

  return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
        <div className="space-y-6">:-layout"
import { ProtectedRoute } from "@/components/protected-route"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, FileText, Calendar, Filter, Plus } from "lucide-react"

export default function InstitutionReportsPage() {
  const reports = [
    {
      id: "RPT-2024-003",
      name: "Monthly Validation Report - March 2024",
      type: "Monthly Summary",
      date: "2024-03-01",
      status: "completed",
      size: "2.4 MB",
    },
    {
      id: "RPT-2024-002",
      name: "Fraud Detection Report - Q1 2024",
      type: "Fraud Analysis",
      date: "2024-02-28",
      status: "completed",
      size: "1.8 MB",
    },
    {
      id: "RPT-2024-001",
      name: "API Usage Report - February 2024",
      type: "Usage Analytics",
      date: "2024-02-01",
      status: "completed",
      size: "1.2 MB",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="default" className="bg-green-500/10 text-green-500 border-green-500/20">
            Completed
          </Badge>
        )
      case "processing":
        return (
          <Badge variant="default" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
            Processing
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  },
  ]

  return (
    <ProtectedRoute requiredUserType="institution">
        return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Reports</h1>
            <p className="text-muted-foreground">Generate and download validation reports</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="cursor-pointer hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-base">Monthly Summary</CardTitle>
              <CardDescription>Comprehensive monthly validation report</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Generate
              </Button>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-base">Fraud Analysis</CardTitle>
              <CardDescription>Detailed fraud detection insights</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Generate
              </Button>
            </CardContent>
          </Card>
          <Card className="cursor-pointer hover:border-primary/50 transition-colors">
            <CardHeader>
              <CardTitle className="text-base">Custom Report</CardTitle>
              <CardDescription>Create a custom report with filters</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full bg-transparent">
                Generate
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Generated Reports</CardTitle>
                <CardDescription>View and download your reports</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Report Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="monthly">Monthly Summary</SelectItem>
                    <SelectItem value="fraud">Fraud Analysis</SelectItem>
                    <SelectItem value="usage">Usage Analytics</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="30">
                  <SelectTrigger className="w-[180px]">
                    <Calendar className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Time Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                    <SelectItem value="90">Last 90 days</SelectItem>
                    <SelectItem value="365">Last year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-mono text-sm">{report.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{report.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{report.type}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{report.date}</TableCell>
                      <TableCell>{getStatusBadge(report.status)}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{report.size}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Report Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Report Templates</CardTitle>
            <CardDescription>Pre-configured report templates for common use cases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "Compliance Report",
                  description: "Regulatory compliance and audit trail",
                },
                {
                  name: "Performance Metrics",
                  description: "API performance and response times",
                },
                {
                  name: "Cost Analysis",
                  description: "Usage costs and billing breakdown",
                },
                {
                  name: "Security Audit",
                  description: "Security events and fraud attempts",
                },
              ].map((template, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border border-border bg-secondary/50 hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <h3 className="font-semibold mb-1">{template.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{template.description}</p>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Use Template
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
    </ProtectedRoute>
  )
}
