"use client";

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
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  doc,
  onSnapshot,
  setDoc,
  serverTimestamp,
  deleteField,
  updateDoc,
} from "firebase/firestore";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function InstitutionSettingsPage() {
  const { user } = useAuth() as any;
  const [company, setCompany] = useState<any>({
    companyName: "",
    industry: "",
    companySize: "",
    companyWebsite: "",
    address: "",
  });
  const [verificationPrefs, setVerificationPrefs] = useState<any>({
    autoApproveLowRisk: true,
    auditTrail: true,
    realtimeAlerts: true,
  });
  const [saving, setSaving] = useState(false);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [apiKeys, setApiKeys] = useState<any[]>([]);
  const [apiKeysIndex, setApiKeysIndex] = useState<any[]>([]);
  const [apiSaving, setApiSaving] = useState(false);
  const [newKeyOpen, setNewKeyOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");

  // realtime subscription
  useEffect(() => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() || {};
      setCompany({
        companyName: data.name || data.companyId || data.instituteId || "",
        industry: data.industry || "",
        companySize: data.companySize || "",
        companyWebsite: data.companyWebsite || "",
        address: data.address || "",
      });
      setVerificationPrefs({
        autoApproveLowRisk:
          data?.settings?.verification?.autoApproveLowRisk ?? true,
        auditTrail: data?.settings?.verification?.auditTrail ?? true,
        realtimeAlerts: data?.settings?.verification?.realtimeAlerts ?? true,
      });
      setApiKey(data?.apiKey?.key || null);
      // read map-based keys as well
      const map = data?.apiKeysIndex || {};
      const mapped = Object.keys(map).map((name) => ({
        id: `map:${name}`,
        name,
        key: map[name],
        createdAt: null,
      }));
      setApiKeysIndex(mapped);
    });
    // Only store under the institution document (map)
    return () => {
      unsub();
    };
  }, [user]);

  const handleSaveCompany = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const ref = doc(db, "institutions", user.uid);
      const payload: any = { updatedAt: serverTimestamp() };
      if (company.companyName && company.companyName.trim() !== "") {
        payload.companyName = company.companyName.trim();
      }
      if (company.industry && company.industry.trim() !== "") {
        payload.industry = company.industry.trim();
      }
      if (company.companySize && company.companySize.trim() !== "") {
        payload.companySize = company.companySize.trim();
      }
      if (company.companyWebsite && company.companyWebsite.trim() !== "") {
        payload.companyWebsite = company.companyWebsite.trim();
      }
      if (company.address && company.address.trim() !== "") {
        payload.address = company.address.trim();
      }
      await setDoc(ref, payload, { merge: true });
    } finally {
      setSaving(false);
    }
  };

  const handleSaveVerification = async () => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    await setDoc(
      ref,
      {
        settings: {
          verification: {
            autoApproveLowRisk: !!verificationPrefs.autoApproveLowRisk,
            auditTrail: !!verificationPrefs.auditTrail,
            realtimeAlerts: !!verificationPrefs.realtimeAlerts,
          },
        },
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  };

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
                    <Input
                      id="companyName"
                      value={company.companyName}
                      onChange={(e) =>
                        setCompany((c: any) => ({
                          ...c,
                          companyName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="industry">Industry</Label>
                      <Input
                        id="industry"
                        value={company.industry}
                        onChange={(e) =>
                          setCompany((c: any) => ({
                            ...c,
                            industry: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="size">Company Size</Label>
                      <Input
                        id="size"
                        value={company.companySize}
                        onChange={(e) =>
                          setCompany((c: any) => ({
                            ...c,
                            companySize: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      value={company.companyWebsite}
                      onChange={(e) =>
                        setCompany((c: any) => ({
                          ...c,
                          companyWebsite: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={company.address}
                      onChange={(e) =>
                        setCompany((c: any) => ({
                          ...c,
                          address: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <Button
                    className="bg-primary hover:bg-primary/90"
                    onClick={handleSaveCompany}
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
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
                    <Switch
                      checked={!!verificationPrefs.autoApproveLowRisk}
                      onCheckedChange={(v) =>
                        setVerificationPrefs((p: any) => ({
                          ...p,
                          autoApproveLowRisk: v,
                        }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">Audit Trail</p>
                      <p className="text-sm text-muted-foreground">
                        Maintain comprehensive verification records
                      </p>
                    </div>
                    <Switch
                      checked={!!verificationPrefs.auditTrail}
                      onCheckedChange={(v) =>
                        setVerificationPrefs((p: any) => ({
                          ...p,
                          auditTrail: v,
                        }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">Real-time Alerts</p>
                      <p className="text-sm text-muted-foreground">
                        Get instant notifications for fraud detection
                      </p>
                    </div>
                    <Switch
                      checked={!!verificationPrefs.realtimeAlerts}
                      onCheckedChange={(v) =>
                        setVerificationPrefs((p: any) => ({
                          ...p,
                          realtimeAlerts: v,
                        }))
                      }
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button variant="outline" onClick={handleSaveVerification}>
                      Save Preferences
                    </Button>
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
                            {apiKey ? "Active" : "No key generated"}
                          </p>
                        </div>
                        {apiKey ? (
                          <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="outline">None</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          value={apiKey ? `kycrypt_${apiKey}` : "—"}
                          readOnly
                          className="font-mono text-sm"
                        />
                        {apiKey && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                            disabled={apiSaving}
                            onClick={async () => {
                              if (!user) return;
                              setApiSaving(true);
                              try {
                                const ref = doc(db, "institutions", user.uid);
                                await setDoc(
                                  ref,
                                  {
                                    apiKey: deleteField(),
                                    updatedAt: serverTimestamp(),
                                  },
                                  { merge: true }
                                );
                              } finally {
                                setApiSaving(false);
                              }
                            }}
                          >
                            Revoke
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">Additional Keys</p>
                          <p className="text-sm text-muted-foreground">
                            Use multiple keys for different environments
                          </p>
                        </div>
                        <Badge variant="outline">{apiKeysIndex.length}</Badge>
                      </div>
                      <div className="space-y-2">
                        {apiKeysIndex.length === 0 && (
                          <p className="text-sm text-muted-foreground">
                            No additional keys yet.
                          </p>
                        )}
                        {apiKeysIndex.map((k) => (
                          <div
                            key={k.id}
                            className="flex items-center justify-between p-2 border border-border rounded"
                          >
                            <div className="min-w-0">
                              <p className="font-medium truncate">
                                {k.name || "Unnamed Key"}
                              </p>
                              <p className="text-xs text-muted-foreground font-mono truncate">
                                kycrypt_{k.key}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  navigator.clipboard.writeText(
                                    `kycrypt_${k.key}`
                                  )
                                }
                              >
                                Copy
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive"
                                onClick={async () => {
                                  if (!user) return;
                                  const parent = doc(
                                    db,
                                    "institutions",
                                    user.uid
                                  );
                                  const name = String(k.id).slice(4);
                                  await updateDoc(parent, {
                                    [`apiKeysIndex.${name}`]: deleteField(),
                                    updatedAt: serverTimestamp(),
                                  } as any);
                                }}
                              >
                                Revoke
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Dialog open={newKeyOpen} onOpenChange={setNewKeyOpen}>
                    <DialogTrigger asChild>
                      <Button className="w-full" variant="outline">
                        <Key className="h-4 w-4 mr-2" />
                        Generate New API Key
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Name your API key</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-2">
                        <Label htmlFor="apiKeyName">Key Name</Label>
                        <Input
                          id="apiKeyName"
                          placeholder="e.g. Production, Staging"
                          value={newKeyName}
                          onChange={(e) => setNewKeyName(e.target.value)}
                        />
                      </div>
                      <DialogFooter>
                        <Button
                          variant="secondary"
                          onClick={() => setNewKeyOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button
                          disabled={apiSaving || newKeyName.trim() === ""}
                          onClick={async () => {
                            if (!user || newKeyName.trim() === "") return;
                            setApiSaving(true);
                            try {
                              const ascii =
                                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
                              let key = "";
                              for (let i = 0; i < 12; i++) {
                                key += ascii.charAt(
                                  Math.floor(Math.random() * ascii.length)
                                );
                              }
                              const parent = doc(db, "institutions", user.uid);
                              await updateDoc(parent, {
                                [`apiKeysIndex.${newKeyName.trim()}`]: key,
                                updatedAt: serverTimestamp(),
                              } as any);
                              setNewKeyName("");
                              setNewKeyOpen(false);
                            } finally {
                              setApiSaving(false);
                            }
                          }}
                        >
                          Create
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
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
