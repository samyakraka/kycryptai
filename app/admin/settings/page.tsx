import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Shield,
  Database,
  Mail,
  Key,
  AlertTriangle,
  Save,
  RefreshCw,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export default function AdminSettingsPage() {
  return (
    <ProtectedRoute requiredUserType="admin">
      <DashboardLayout userType="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-balance">System Settings</h1>
            <p className="text-muted-foreground mt-2">
              Configure platform-wide settings and preferences
            </p>
          </div>

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <CardTitle>Security Settings</CardTitle>
                </div>
                <CardDescription>
                  Configure security and authentication policies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">
                      Require 2FA for all admin accounts
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>IP Whitelist</Label>
                    <p className="text-sm text-muted-foreground">
                      Restrict admin access to specific IPs
                    </p>
                  </div>
                  <Switch />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Session Timeout (minutes)</Label>
                  <Input type="number" defaultValue="30" className="max-w-xs" />
                </div>

                <div className="space-y-2">
                  <Label>Password Policy</Label>
                  <Select defaultValue="strong">
                    <SelectTrigger className="max-w-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">
                        Basic (8+ characters)
                      </SelectItem>
                      <SelectItem value="strong">
                        Strong (12+ chars, mixed case, numbers)
                      </SelectItem>
                      <SelectItem value="very-strong">
                        Very Strong (16+ chars, symbols required)
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Security Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-primary" />
                  <CardTitle>Fraud Detection Settings</CardTitle>
                </div>
                <CardDescription>
                  Configure AI-powered fraud detection parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Fraud Confidence Threshold (%)</Label>
                  <Input type="number" defaultValue="75" className="max-w-xs" />
                  <p className="text-sm text-muted-foreground">
                    Documents above this score will be flagged
                  </p>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Auto-Block Suspicious Documents</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically block high-risk submissions
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Real-time Monitoring</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable continuous fraud pattern detection
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Alert Notification Channels</Label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <span className="text-sm">Email notifications</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch defaultChecked />
                      <span className="text-sm">Slack notifications</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch />
                      <span className="text-sm">SMS notifications</span>
                    </div>
                  </div>
                </div>

                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save Fraud Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" />
                  <CardTitle>System Configuration</CardTitle>
                </div>
                <CardDescription>
                  Platform performance and resource settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Max Concurrent Verifications</Label>
                  <Input
                    type="number"
                    defaultValue="1000"
                    className="max-w-xs"
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>API Rate Limit (requests/minute)</Label>
                  <Input
                    type="number"
                    defaultValue="100"
                    className="max-w-xs"
                  />
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Document Storage Retention (days)</Label>
                  <Input
                    type="number"
                    defaultValue="365"
                    className="max-w-xs"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Automatic Backups</Label>
                    <p className="text-sm text-muted-foreground">
                      Daily automated system backups
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save System Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  <CardTitle>Email Configuration</CardTitle>
                </div>
                <CardDescription>
                  SMTP and email notification settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>SMTP Server</Label>
                  <Input defaultValue="smtp.kycryptai.com" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>SMTP Port</Label>
                    <Input type="number" defaultValue="587" />
                  </div>
                  <div className="space-y-2">
                    <Label>Encryption</Label>
                    <Select defaultValue="tls">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        <SelectItem value="tls">TLS</SelectItem>
                        <SelectItem value="ssl">SSL</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>From Email Address</Label>
                  <Input type="email" defaultValue="noreply@kycryptai.com" />
                </div>

                <div className="space-y-2">
                  <Label>Email Template</Label>
                  <Textarea
                    placeholder="Customize email template..."
                    className="min-h-[100px]"
                    defaultValue="Hello {name},\n\nYour verification request has been processed.\n\nBest regards,\nKYCryptAI Team"
                  />
                </div>

                <div className="flex gap-2">
                  <Button>
                    <Save className="h-4 w-4 mr-2" />
                    Save Email Settings
                  </Button>
                  <Button variant="outline">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Test Email
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Key className="h-5 w-5 text-primary" />
                  <CardTitle>API Configuration</CardTitle>
                </div>
                <CardDescription>
                  Manage API keys and integrations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Master API Key</Label>
                  <div className="flex gap-2">
                    <Input
                      type="password"
                      defaultValue="sk_live_1234567890abcdef"
                      readOnly
                    />
                    <Button variant="outline" size="icon">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label>Webhook Secret</Label>
                  <div className="flex gap-2">
                    <Input
                      type="password"
                      defaultValue="whsec_abcdef1234567890"
                      readOnly
                    />
                    <Button variant="outline" size="icon">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>API Versioning</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable API version control
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Button>
                  <Save className="h-4 w-4 mr-2" />
                  Save API Settings
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
