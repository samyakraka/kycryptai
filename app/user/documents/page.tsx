import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  FileText,
  Upload,
  Download,
  Eye,
  Trash2,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  FileImage,
  FileCheck,
  CreditCard,
  Home,
  Briefcase,
} from "lucide-react";

const documents = [
  {
    id: 1,
    name: "Passport - Front Page",
    type: "Identity",
    icon: FileImage,
    uploadDate: "2024-03-15",
    status: "verified",
    confidence: 98,
    size: "2.4 MB",
  },
  {
    id: 2,
    name: "Passport - Back Page",
    type: "Identity",
    icon: FileImage,
    uploadDate: "2024-03-15",
    status: "verified",
    confidence: 97,
    size: "2.1 MB",
  },
  {
    id: 3,
    name: "Driver's License",
    type: "Identity",
    icon: CreditCard,
    uploadDate: "2024-03-16",
    status: "verified",
    confidence: 95,
    size: "1.8 MB",
  },
  {
    id: 4,
    name: "Utility Bill - March 2024",
    type: "Address",
    icon: Home,
    uploadDate: "2024-03-16",
    status: "verified",
    confidence: 92,
    size: "856 KB",
  },
  {
    id: 5,
    name: "Bank Statement - February 2024",
    type: "Financial",
    icon: FileText,
    uploadDate: "2024-03-18",
    status: "pending",
    confidence: 0,
    size: "1.2 MB",
  },
  {
    id: 6,
    name: "Employment Letter",
    type: "Employment",
    icon: Briefcase,
    uploadDate: "2024-03-18",
    status: "pending",
    confidence: 0,
    size: "645 KB",
  },
  {
    id: 7,
    name: "Tax Return 2023",
    type: "Financial",
    icon: FileCheck,
    uploadDate: "2024-03-10",
    status: "rejected",
    confidence: 0,
    size: "3.2 MB",
  },
];

export default function UserDocumentsPage() {
  return (
    <ProtectedRoute requiredUserType="user">
      <DashboardLayout userType="user">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Documents</h1>
              <p className="text-muted-foreground mt-1">
                Manage and track all your uploaded documents
              </p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Total Documents
                  </p>
                  <p className="text-2xl font-bold mt-1">12</p>
                </div>
                <FileText className="h-8 w-8 text-primary opacity-50" />
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Verified</p>
                  <p className="text-2xl font-bold mt-1 text-green-500">10</p>
                </div>
                <CheckCircle2 className="h-8 w-8 text-green-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border-yellow-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-bold mt-1 text-yellow-500">2</p>
                </div>
                <Clock className="h-8 w-8 text-yellow-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-4 bg-gradient-to-br from-red-500/10 to-red-500/5 border-red-500/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Rejected</p>
                  <p className="text-2xl font-bold mt-1 text-red-500">1</p>
                </div>
                <XCircle className="h-8 w-8 text-red-500 opacity-50" />
              </div>
            </Card>
          </div>

          {/* Search and Filter */}
          <Card className="p-4">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search documents..."
                  className="pl-9 bg-background"
                />
              </div>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </Card>

          {/* Documents List */}
          <Card className="p-6">
            <div className="space-y-4">
              {documents.map((doc) => {
                const Icon = doc.icon;
                const statusConfig = {
                  verified: {
                    badge: "bg-green-500/10 text-green-500 border-green-500/20",
                    icon: CheckCircle2,
                    iconColor: "text-green-500",
                  },
                  pending: {
                    badge:
                      "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
                    icon: Clock,
                    iconColor: "text-yellow-500",
                  },
                  rejected: {
                    badge: "bg-red-500/10 text-red-500 border-red-500/20",
                    icon: XCircle,
                    iconColor: "text-red-500",
                  },
                };

                const config =
                  statusConfig[doc.status as keyof typeof statusConfig];
                const StatusIcon = config.icon;

                return (
                  <div
                    key={doc.id}
                    className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors"
                  >
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold truncate">{doc.name}</h4>
                        <Badge variant="outline" className="text-xs">
                          {doc.type}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Uploaded: {doc.uploadDate}</span>
                        <span>•</span>
                        <span>{doc.size}</span>
                        {doc.confidence > 0 && (
                          <>
                            <span>•</span>
                            <span>Confidence: {doc.confidence}%</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge className={config.badge}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {doc.status.charAt(0).toUpperCase() +
                          doc.status.slice(1)}
                      </Badge>

                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Upload Area */}
          <Card className="p-8 border-dashed border-2 border-primary/20 bg-primary/5">
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                <Upload className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Upload New Document
              </h3>
              <p className="text-muted-foreground mb-4">
                Drag and drop your files here, or click to browse
              </p>
              <Button>Choose Files</Button>
              <p className="text-xs text-muted-foreground mt-4">
                Supported formats: PDF, JPG, PNG (Max 10MB)
              </p>
            </div>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
