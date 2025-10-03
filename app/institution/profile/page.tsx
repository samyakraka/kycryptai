"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { useEffect, useMemo, useState } from "react";
import { db } from "@/lib/firebase";
import { doc, onSnapshot, setDoc, serverTimestamp } from "firebase/firestore";
import { ProtectedRoute } from "@/components/protected-route";
import {
  Building2,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Users,
  Calendar,
  Shield,
} from "lucide-react";

export default function InstitutionProfilePage() {
  const { user, userData } = useAuth() as any;
  const [profile, setProfile] = useState<any | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // Realtime subscription to institution profile
  useEffect(() => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() || {};
      const defaults = {
        email: user.email || "",
        companyId: data?.companyId || data?.instituteId || "",
        companyWebsite: "",
        linkedinUrl: "",
        phone: "",
        address: "",
        companySize: "",
        totalValidations: 0,
        verifications: {
          businessRegistration: false,
          taxId: false,
          bankingInfo: false,
          complianceDocs: false,
          updatedAt: null,
        },
      };
      setProfile({
        ...defaults,
        ...data,
        verifications: { ...defaults.verifications, ...(data?.verifications || {}) },
      });
    });
    return () => unsub();
  }, [user]);

  const verifiedBadge = useMemo(() => {
    const v = profile?.verifications;
    const isVerified = v && v.businessRegistration && v.taxId && v.bankingInfo && v.complianceDocs;
    return (
      <Badge
        variant="default"
        className={isVerified ? "bg-green-500/10 text-green-500 border-green-500/20" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"}
      >
        <CheckCircle2 className="h-3 w-3 mr-1" />
        {isVerified ? "Verified Institution" : "Unverified"}
      </Badge>
    );
  }, [profile]);

  const handleSave = async () => {
    if (!user || !profile) return;
    setSaving(true);
    try {
      const ref = doc(db, "institutions", user.uid);
      await setDoc(
        ref,
        {
          email: profile.email || user.email || "",
          companyId: profile.companyId || profile.instituteId || "",
          companyWebsite: profile.companyWebsite || "",
          linkedinUrl: profile.linkedinUrl || "",
          phone: profile.phone || "",
          address: profile.address || "",
          companySize: profile.companySize || "",
          totalValidations: typeof profile.totalValidations === "number" ? profile.totalValidations : 0,
          verifications: profile.verifications || {},
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setEditMode(false);
    } finally {
      setSaving(false);
    }
  };

  const markVerified = async (key: "businessRegistration" | "taxId" | "bankingInfo" | "complianceDocs") => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    await setDoc(
      ref,
      {
        verifications: {
          ...((profile?.verifications as any) || {}),
          [key]: true,
          updatedAt: serverTimestamp(),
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
            <h1 className="text-3xl font-bold text-balance">Company Profile</h1>
            <p className="text-muted-foreground">
              Manage your institution information and verification status
            </p>
          </div>

          {/* Company Overview */}
          <Card className="border-primary/20">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">
                      {profile?.companyId || profile?.instituteId || "Institution"}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      {verifiedBadge}
                      <Badge variant="outline">Standard Plan</Badge>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex gap-2">
                  {editMode ? (
                    <>
                      <Button variant="secondary" onClick={() => setEditMode(false)} disabled={saving}>
                        Cancel
                      </Button>
                      <Button onClick={handleSave} disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
                    </>
                  ) : (
                    <Button onClick={() => setEditMode(true)}>Edit Profile</Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium break-all">{profile?.email || userData?.email || "—"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Phone</p>
                      {editMode ? (
                        <Input value={profile?.phone || ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
                      ) : (
                        <p className="font-medium">{profile?.phone || "Not set"}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Website</p>
                      {editMode ? (
                        <Input value={profile?.companyWebsite || ""} onChange={(e) => setProfile({ ...profile, companyWebsite: e.target.value })} />
                      ) : (
                        <p className="font-medium break-all">{profile?.companyWebsite || "Not set"}</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Address</p>
                      {editMode ? (
                        <Input value={profile?.address || ""} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
                      ) : (
                        <p className="font-medium">{profile?.address || "Not set"}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Company Size</p>
                      {editMode ? (
                        <Input value={profile?.companySize || ""} onChange={(e) => setProfile({ ...profile, companySize: e.target.value })} />
                      ) : (
                        <p className="font-medium">{profile?.companySize || "Not set"}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Member Since</p>
                      <p className="font-medium">{profile?.createdAt ? "Onboarded" : "—"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Verification Status */}
          <Card>
            <CardHeader>
              <CardTitle>Verification Status</CardTitle>
              <CardDescription>
                Your institution verification details
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {([
                  { key: "businessRegistration", label: "Business Registration" },
                  { key: "taxId", label: "Tax ID Verification" },
                  { key: "bankingInfo", label: "Banking Information" },
                  { key: "complianceDocs", label: "Compliance Documents" },
                ] as const).map(({ key, label }) => {
                  const isVerified = Boolean(profile?.verifications?.[key]);
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                    >
                      <div className="flex items-center gap-3">
                        <Shield className={isVerified ? "h-5 w-5 text-green-500" : "h-5 w-5 text-yellow-500"} />
                        <div>
                          <p className="font-medium">{label}</p>
                          <p className="text-sm text-muted-foreground">
                            {isVerified ? "Verified" : "Unverified"}
                          </p>
                        </div>
                      </div>
                      {isVerified ? (
                        <Badge
                          variant="default"
                          className="bg-green-500/10 text-green-500 border-green-500/20"
                        >
                          Verified
                        </Badge>
                      ) : (
                        <Button size="sm" onClick={() => markVerified(key)}>Verify</Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* API Usage Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Validations
                </CardTitle>
              </CardHeader>
              <CardContent>
                {editMode ? (
                  <Input
                    type="number"
                    value={typeof profile?.totalValidations === "number" ? profile.totalValidations : 0}
                    onChange={(e) => setProfile({ ...profile, totalValidations: Number(e.target.value || 0) })}
                  />
                ) : (
                  <p className="text-3xl font-bold">{typeof profile?.totalValidations === "number" ? profile.totalValidations : 0}</p>
                )}
                <p className="text-sm text-muted-foreground mt-1">Realtime from database</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Success Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">98.4%</p>
                <p className="text-sm text-green-500 mt-1">
                  +1.2% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Avg Response Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">1.2s</p>
                <p className="text-sm text-green-500 mt-1">
                  -0.3s from last month
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
