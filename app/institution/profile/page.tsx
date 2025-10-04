"use client";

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
import {
  doc,
  onSnapshot,
  setDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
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
  const [editingVerification, setEditingVerification] = useState<string | null>(
    null
  );

  // Realtime subscription to institution profile
  useEffect(() => {
    if (!user) return;
    const ref = doc(db, "institutions", user.uid);
    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data() || {};
      const defaults = {
        email: user.email || "",
        companyId: data?.companyId || data?.instituteId || "",
        name: data?.name || "",
        gstNumber: data?.gstNumber || "",
        companyWebsite: "",
        linkedinUrl: "",
        taxId: data?.tax_id || "",
        phone: "",
        address: "",
        companySize: "",
        totalValidations: 0,
        is_verified: false,
        verifications: {
          companyId: false,
          name: false,
          gstNumber: false,
          linkedinUrl: false,
          companyWebsite: false,
          tax_id: false,
          updatedAt: null,
        },
      };
      setProfile({
        ...defaults,
        ...data,
        verifications: {
          ...defaults.verifications,
          ...(data?.verifications || {}),
        },
      });
    });
    return () => unsub();
  }, [user]);

  const verifiedBadge = useMemo(() => {
    const v = profile?.verifications;
    const isVerified =
      v &&
      v.companyId &&
      v.name &&
      v.gstNumber &&
      v.linkedinUrl &&
      v.companyWebsite &&
      v.tax_id;
    return (
      <Badge
        variant="default"
        className={
          isVerified
            ? "bg-green-500/10 text-green-500 border-green-500/20"
            : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
        }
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
      // Get the original profile data to compare changes
      const ref = doc(db, "institutions", user.uid);
      const originalData = await getDoc(ref);
      const originalProfile = originalData.data() || {};

      // Check which verification fields have changed and reset their verification status
      const updatedVerifications = { ...profile.verifications };
      const verificationFields = [
        "companyId",
        "name",
        "gstNumber",
        "linkedinUrl",
        "companyWebsite",
        "tax_id",
      ];

      verificationFields.forEach((field) => {
        const currentValue = profile[field] || "";
        const originalValue = originalProfile[field] || "";
        if (currentValue !== originalValue) {
          updatedVerifications[field] = false; // Reset verification status
          console.log(`${field} changed, resetting verification status`);
        }
      });

      await setDoc(
        ref,
        {
          email: profile.email || user.email || "",
          companyId: profile.companyId || profile.instituteId || "",
          name: profile.name || "",
          gstNumber: profile.gstNumber || "",
          companyWebsite: profile.companyWebsite || "",
          linkedinUrl: profile.linkedinUrl || "",
          tax_id: profile.taxId || "",
          phone: profile.phone || "",
          address: profile.address || "",
          companySize: profile.companySize || "",
          totalValidations:
            typeof profile.totalValidations === "number"
              ? profile.totalValidations
              : 0,
          verifications: updatedVerifications,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      // Check and update overall verification status
      await checkAndUpdateVerificationStatus(updatedVerifications);

      setEditMode(false);
    } finally {
      setSaving(false);
    }
  };

  const markVerified = async (
    key:
      | "companyId"
      | "name"
      | "gstNumber"
      | "linkedinUrl"
      | "companyWebsite"
      | "tax_id"
  ) => {
    if (!user || !profile?.companyId) {
      console.error("User or company ID not found");
      return;
    }

    try {
      // For company details that need MongoDB verification
      if (
        [
          "companyId",
          "name",
          "gstNumber",
          "linkedinUrl",
          "companyWebsite",
        ].includes(key)
      ) {
        // Prepare form data for the API call - always include company_id
        const formData = new FormData();
        formData.append("verification_type", key);
        formData.append("company_id", profile.companyId); // Always include company ID

        // Add the specific field value based on the key
        if (key === "companyId") {
          formData.append("company_id", profile.companyId);
        } else if (key === "name" && profile?.name) {
          formData.append("company_name", profile.name);
        } else if (key === "gstNumber" && profile?.gstNumber) {
          formData.append("gst_number", profile.gstNumber);
        } else if (key === "linkedinUrl" && profile?.linkedinUrl) {
          formData.append("linkedin_url", profile.linkedinUrl);
        } else if (key === "companyWebsite" && profile?.companyWebsite) {
          formData.append("company_website", profile.companyWebsite);
        } else {
          console.error("No value found for verification key:", key);
          return;
        }

        // Call the verification API
        const response = await fetch(
          "http://localhost:8000/api/verify-company",
          {
            method: "POST",
            body: formData,
          }
        );

        const result = await response.json();

        if (result.verified) {
          // If verification is successful, update Firebase
          const updatedVerifications = {
            ...((profile?.verifications as any) || {}),
            [key]: true,
            updatedAt: serverTimestamp(),
          };

          const ref = doc(db, "institutions", user.uid);
          await setDoc(
            ref,
            {
              verifications: updatedVerifications,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );

          // Check and update overall verification status
          await checkAndUpdateVerificationStatus(updatedVerifications);

          console.log("Verification successful:", result.message);
        } else {
          console.error("Verification failed:", result.message);
          alert(`Verification failed: ${result.message}`);
        }
      } else {
        // For tax_id, directly update Firebase (no MongoDB verification needed)
        const updatedVerifications = {
          ...((profile?.verifications as any) || {}),
          [key]: true,
          updatedAt: serverTimestamp(),
        };

        const ref = doc(db, "institutions", user.uid);
        await setDoc(
          ref,
          {
            verifications: updatedVerifications,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );

        // Check and update overall verification status
        await checkAndUpdateVerificationStatus(updatedVerifications);

        console.log(`${key} verified successfully`);
      }
    } catch (error) {
      console.error("Error during verification:", error);
      alert("Error during verification. Please try again.");
    }
  };

  const handleEditVerification = (key: string) => {
    setEditingVerification(key);
  };

  const handleSaveVerification = async (key: string, value: string) => {
    if (!user || !profile) return;

    try {
      // Update the profile with the new value
      const updatedProfile = { ...profile, [key]: value };
      setProfile(updatedProfile);

      // Reset verification status for the edited field
      const updatedVerifications = {
        ...profile.verifications,
        [key]: false, // Reset verification status to false
        updatedAt: serverTimestamp(),
      };

      // Save to Firebase - update both the field value and reset verification status
      const ref = doc(db, "institutions", user.uid);
      await setDoc(
        ref,
        {
          [key]: value,
          verifications: updatedVerifications,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      // Check and update overall verification status
      await checkAndUpdateVerificationStatus(updatedVerifications);

      setEditingVerification(null);
      console.log(`${key} updated successfully and verification status reset`);
    } catch (error) {
      console.error("Error updating verification field:", error);
      alert("Error updating field. Please try again.");
    }
  };

  const handleCancelEdit = () => {
    setEditingVerification(null);
  };

  const checkAndUpdateVerificationStatus = async (verifications: any) => {
    if (!user) return;

    // Check if all verification fields are true
    const allVerified =
      verifications.companyId &&
      verifications.name &&
      verifications.gstNumber &&
      verifications.linkedinUrl &&
      verifications.companyWebsite &&
      verifications.tax_id;

    // Update is_verified field in Firebase
    const ref = doc(db, "institutions", user.uid);
    await setDoc(
      ref,
      {
        is_verified: allVerified,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    console.log(
      `Institution verification status updated: ${
        allVerified ? "VERIFIED" : "UNVERIFIED"
      }`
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
                      {profile?.name ||
                        profile?.companyId ||
                        profile?.instituteId ||
                        "Institution"}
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
                      <Button
                        variant="secondary"
                        onClick={() => setEditMode(false)}
                        disabled={saving}
                      >
                        Cancel
                      </Button>
                      <Button onClick={handleSave} disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                      </Button>
                    </>
                  ) : (
                    <Button onClick={() => setEditMode(true)}>
                      Edit Profile
                    </Button>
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
                      <p className="font-medium break-all">
                        {profile?.email || userData?.email || "—"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">
                        Company Name
                      </p>
                      {editMode ? (
                        <Input
                          value={profile?.name || ""}
                          onChange={(e) =>
                            setProfile({ ...profile, name: e.target.value })
                          }
                        />
                      ) : (
                        <p className="font-medium break-all">
                          {profile?.name || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Phone</p>
                      {editMode ? (
                        <Input
                          value={profile?.phone || ""}
                          onChange={(e) =>
                            setProfile({ ...profile, phone: e.target.value })
                          }
                        />
                      ) : (
                        <p className="font-medium">
                          {profile?.phone || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Website</p>
                      {editMode ? (
                        <Input
                          value={profile?.companyWebsite || ""}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              companyWebsite: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium break-all">
                          {profile?.companyWebsite || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">
                        GST Number
                      </p>
                      {editMode ? (
                        <Input
                          value={profile?.gstNumber || ""}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              gstNumber: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium break-all">
                          {profile?.gstNumber || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">
                        LinkedIn URL
                      </p>
                      {editMode ? (
                        <Input
                          value={profile?.linkedinUrl || ""}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              linkedinUrl: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium break-all">
                          {profile?.linkedinUrl || "Not set"}
                        </p>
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
                        <Input
                          value={profile?.address || ""}
                          onChange={(e) =>
                            setProfile({ ...profile, address: e.target.value })
                          }
                        />
                      ) : (
                        <p className="font-medium">
                          {profile?.address || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">
                        Company Size
                      </p>
                      {editMode ? (
                        <Input
                          value={profile?.companySize || ""}
                          onChange={(e) =>
                            setProfile({
                              ...profile,
                              companySize: e.target.value,
                            })
                          }
                        />
                      ) : (
                        <p className="font-medium">
                          {profile?.companySize || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div className="w-full">
                      <p className="text-sm text-muted-foreground">Tax ID</p>
                      {editMode ? (
                        <Input
                          value={profile?.taxId || ""}
                          onChange={(e) =>
                            setProfile({ ...profile, taxId: e.target.value })
                          }
                        />
                      ) : (
                        <p className="font-medium break-all">
                          {profile?.taxId || "Not set"}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Member Since
                      </p>
                      <p className="font-medium">
                        {profile?.createdAt ? "Onboarded" : "—"}
                      </p>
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
                {(
                  [
                    { key: "companyId", label: "Company ID", icon: Building2 },
                    { key: "name", label: "Company Name", icon: Building2 },
                    { key: "gstNumber", label: "GST Number", icon: Building2 },
                    {
                      key: "linkedinUrl",
                      label: "LinkedIn Profile",
                      icon: Globe,
                    },
                    {
                      key: "companyWebsite",
                      label: "Company Website",
                      icon: Globe,
                    },
                    {
                      key: "tax_id",
                      label: "Tax ID Verification",
                      icon: Shield,
                    },
                  ] as const
                ).map(({ key, label, icon: Icon }) => {
                  const isVerified = Boolean(profile?.verifications?.[key]);
                  return (
                    <div
                      key={key}
                      className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{label}</p>
                          {editingVerification === key ? (
                            <div className="flex items-center gap-2 mt-1">
                              <Input
                                value={profile?.[key] || ""}
                                onChange={(e) =>
                                  setProfile({
                                    ...profile,
                                    [key]: e.target.value,
                                  })
                                }
                                className="text-sm"
                                placeholder={`Enter ${label.toLowerCase()}`}
                              />
                              <Button
                                size="sm"
                                onClick={() =>
                                  handleSaveVerification(
                                    key,
                                    profile?.[key] || ""
                                  )
                                }
                                className="h-8 px-2"
                              >
                                Save
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={handleCancelEdit}
                                className="h-8 px-2"
                              >
                                Cancel
                              </Button>
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground break-all">
                              {key === "companyId" &&
                                (profile?.companyId || "Not set")}
                              {key === "name" && (profile?.name || "Not set")}
                              {key === "gstNumber" &&
                                (profile?.gstNumber || "Not set")}
                              {key === "linkedinUrl" &&
                                (profile?.linkedinUrl || "Not set")}
                              {key === "companyWebsite" &&
                                (profile?.companyWebsite || "Not set")}
                              {key === "tax_id" &&
                                (profile?.taxId || "Not set")}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {isVerified ? (
                          <Badge
                            variant="default"
                            className="bg-green-500/10 text-green-500 border-green-500/20"
                          >
                            Verified
                          </Badge>
                        ) : (
                          <Button size="sm" onClick={() => markVerified(key)}>
                            Verify
                          </Button>
                        )}
                        {editingVerification !== key && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditVerification(key)}
                          >
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
