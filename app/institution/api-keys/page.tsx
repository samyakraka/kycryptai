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
import { Label } from "@/components/ui/label";
import { Key, Copy, Eye, Trash2, Plus, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function InstitutionAPIKeysPage() {
  const apiKeys = [
    {
      id: "1",
      name: "Production API Key",
      key: "kycrypt_live_sk_1a2b3c4d5e6f7g8h9i0j",
      created: "2024-01-15",
      lastUsed: "2024-03-10 14:30",
      status: "active",
      requests: 12847,
    },
    {
      id: "2",
      name: "Development API Key",
      key: "kycrypt_test_sk_9i8h7g6f5e4d3c2b1a0j",
      created: "2024-01-15",
      lastUsed: "2024-03-10 12:15",
      status: "active",
      requests: 3421,
    },
    {
      id: "3",
      name: "Staging API Key",
      key: "kycrypt_test_sk_5e4d3c2b1a0j9i8h7g6f",
      created: "2024-02-01",
      lastUsed: "2024-03-09 18:45",
      status: "active",
      requests: 892,
    },
  ];

  return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">API Keys</h1>
              <p className="text-muted-foreground">
                Manage your API keys for integration
              </p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create New Key
            </Button>
          </div>

          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Keep your API keys secure. Never share them publicly or commit
              them to version control.
            </AlertDescription>
          </Alert>

          {/* API Keys List */}
          <Card>
            <CardHeader>
              <CardTitle>Your API Keys</CardTitle>
              <CardDescription>
                Manage and monitor your API keys
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {apiKeys.map((apiKey) => (
                  <div
                    key={apiKey.id}
                    className="p-4 rounded-lg border border-border bg-secondary/50 space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Key className="h-4 w-4 text-primary" />
                          <h3 className="font-semibold">{apiKey.name}</h3>
                          <Badge
                            variant="default"
                            className="bg-green-500/10 text-green-500 border-green-500/20"
                          >
                            {apiKey.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <code className="text-sm font-mono bg-background px-2 py-1 rounded">
                            {apiKey.key.substring(0, 20)}...
                          </code>
                          <Button variant="ghost" size="sm">
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground">Created</p>
                        <p className="text-sm font-medium">{apiKey.created}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Last Used
                        </p>
                        <p className="text-sm font-medium">{apiKey.lastUsed}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Total Requests
                        </p>
                        <p className="text-sm font-medium">
                          {apiKey.requests.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* API Documentation */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Start</CardTitle>
              <CardDescription>
                Get started with the KYCryptAI API
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Authentication</Label>
                <div className="mt-2 p-4 rounded-lg bg-secondary/50 font-mono text-sm">
                  <p className="text-muted-foreground">
                    // Add your API key to the request header
                  </p>
                  <p className="mt-1">Authorization: Bearer YOUR_API_KEY</p>
                </div>
              </div>
              <div>
                <Label>Example Request</Label>
                <div className="mt-2 p-4 rounded-lg bg-secondary/50 font-mono text-sm space-y-1">
                  <p className="text-blue-400">curl</p>
                  <p className="text-muted-foreground ml-2">
                    -X POST https://api.kycryptai.com/v1/verify
                  </p>
                  <p className="text-muted-foreground ml-2">
                    -H "Authorization: Bearer YOUR_API_KEY"
                  </p>
                  <p className="text-muted-foreground ml-2">
                    -H "Content-Type: application/json"
                  </p>
                  <p className="text-muted-foreground ml-2">
                    -d '&#123;"document_type": "passport", "image":
                    "base64..."&#125;'
                  </p>
                </div>
              </div>
              <Button variant="outline" className="w-full bg-transparent">
                View Full Documentation
              </Button>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
