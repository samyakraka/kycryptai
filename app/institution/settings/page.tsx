import { Badge } from "@/components/ui/badge";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Key, Webhook, Shield, Users } from "lucide-react";

export default function InstitutionSettingsPage() {
  return (
    <ProtectedRoute requiredUserType="institution">
      <DashboardLayout userType="institution">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">
              Institution Settings
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage your organization settings and integrations
            </p>
          </div>

          <Tabs defaultValue="company" className="space-y-6">
            <TabsList className="bg-card border border-border">
              <TabsTrigger value="company" className="gap-2">
                <Building2 className="h-4 w-4" />
                Company
              </TabsTrigger>
              <TabsTrigger value="api" className="gap-2">
                <Key className="h-4 w-4" />
                API Keys
              </TabsTrigger>
              <TabsTrigger value="webhooks" className="gap-2">
                <Webhook className="h-4 w-4" />
                Webhooks
              </TabsTrigger>
              <TabsTrigger value="team" className="gap-2">
                <Users className="h-4 w-4" />
                Team
              </TabsTrigger>
            </TabsList>

            <TabsContent value="company" className="space-y-6">
              <Card className="border-border bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                  <CardDescription>Update your company details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input id="companyName" defaultValue="Acme Corporation" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry</Label>
                      <Input id="industry" defaultValue="Financial Services" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="size">Company Size</Label>
                      <Input id="size" defaultValue="100-500 employees" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      defaultValue="https://acme.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      defaultValue="123 Business St, San Francisco, CA 94105"
                    />
                  </div>
                  <Button className="bg-primary hover:bg-primary/90">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Verification Settings
                  </CardTitle>
                  <CardDescription>
                    Configure verification preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">Auto-approve Low Risk</p>
                      <p className="text-sm text-muted-foreground">
                        Automatically approve documents with confidence {">"}{" "}
                        95%
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">Blockchain Audit Trail</p>
                      <p className="text-sm text-muted-foreground">
                        Store verification records on blockchain
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">Real-time Alerts</p>
                      <p className="text-sm text-muted-foreground">
                        Get instant notifications for fraud detection
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="api" className="space-y-6">
              <Card className="border-border bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>API Keys</CardTitle>
                  <CardDescription>
                    Manage your API keys for integration
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Production Key</p>
                          <p className="text-sm text-muted-foreground">
                            Created on Jan 15, 2025
                          </p>
                        </div>
                        <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          value="kycrypt_live_••••••••••••••••••••••••"
                          readOnly
                          className="font-mono text-sm"
                        />
                        <Button variant="outline" size="sm">
                          Copy
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                        >
                          Revoke
                        </Button>
                      </div>
                    </div>

                    <div className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Test Key</p>
                          <p className="text-sm text-muted-foreground">
                            Created on Jan 10, 2025
                          </p>
                        </div>
                        <Badge className="bg-blue-500/10 text-blue-500 border-blue-500/20">
                          Test
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          value="kycrypt_test_••••••••••••••••••••••••"
                          readOnly
                          className="font-mono text-sm"
                        />
                        <Button variant="outline" size="sm">
                          Copy
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                        >
                          Revoke
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Key className="h-4 w-4 mr-2" />
                    Generate New API Key
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border bg-card/50 backdrop-blur border-yellow-500/20">
                <CardHeader>
                  <CardTitle className="text-yellow-500">
                    Security Best Practices
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    • Never share your API keys publicly or commit them to
                    version control
                  </p>
                  <p>
                    • Use environment variables to store API keys in your
                    applications
                  </p>
                  <p>• Rotate your API keys regularly for enhanced security</p>
                  <p>
                    • Use test keys for development and production keys only in
                    live environments
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="webhooks" className="space-y-6">
              <Card className="border-border bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Webhook Endpoints</CardTitle>
                  <CardDescription>
                    Configure webhooks to receive real-time updates
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Production Webhook</p>
                          <p className="text-sm text-muted-foreground font-mono">
                            https://api.acme.com/webhooks/kycrypt
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex gap-2 text-sm">
                        <Badge variant="outline">verification.completed</Badge>
                        <Badge variant="outline">fraud.detected</Badge>
                        <Badge variant="outline">document.uploaded</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button variant="outline" size="sm">
                          Test
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Webhook className="h-4 w-4 mr-2" />
                    Add Webhook Endpoint
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-border bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Webhook Events</CardTitle>
                  <CardDescription>
                    Available webhook events you can subscribe to
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between p-2 border border-border rounded">
                      <span className="font-mono">verification.completed</span>
                      <span className="text-muted-foreground">
                        Document verification completed
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 border border-border rounded">
                      <span className="font-mono">verification.failed</span>
                      <span className="text-muted-foreground">
                        Document verification failed
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 border border-border rounded">
                      <span className="font-mono">fraud.detected</span>
                      <span className="text-muted-foreground">
                        Potential fraud detected
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 border border-border rounded">
                      <span className="font-mono">document.uploaded</span>
                      <span className="text-muted-foreground">
                        New document uploaded
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="team" className="space-y-6">
              <Card className="border-border bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Team Members</CardTitle>
                  <CardDescription>
                    Manage your team members and their permissions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {[
                      {
                        name: "Sarah Johnson",
                        email: "sarah@acme.com",
                        role: "Admin",
                        status: "Active",
                      },
                      {
                        name: "Michael Chen",
                        email: "michael@acme.com",
                        role: "Developer",
                        status: "Active",
                      },
                      {
                        name: "Emily Davis",
                        email: "emily@acme.com",
                        role: "Viewer",
                        status: "Active",
                      },
                    ].map((member, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-4 border border-border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="font-medium">
                              {member.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{member.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {member.email}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{member.role}</Badge>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-transparent" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Invite Team Member
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
