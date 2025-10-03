"use client";

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ProtectedRoute } from "@/components/protected-route";
import { EditProfileDialog } from "@/components/user/edit-profile-dialog";
import { useAuth } from "@/hooks/use-auth";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  CheckCircle2,
  Clock,
  AlertCircle,
  Camera,
  Loader2,
} from "lucide-react";

interface UserData {
  email?: string;
  phoneNumber?: string;
  firstName?: string;
  lastName?: string;
  address?: string;
  dateOfBirth?: string;
  profileImage?: string;
  userType?: string;
  isAdmin?: boolean;
  createdAt?: any;
  updatedAt?: any;
}

export default function UserProfilePage() {
  const { user, userData: authUserData, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  // Set up real-time listener for user data
  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const userRef = doc(db, "users", user.uid);
    const unsubscribe = onSnapshot(
      userRef,
      (doc) => {
        if (doc.exists()) {
          setUserData(doc.data() as UserData);
        } else {
          setUserData(null);
        }
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching user data:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Show loading state
  if (authLoading || loading) {
    return (
      <ProtectedRoute requiredUserType="user">
        <DashboardLayout userType="user">
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  // Get display name
  const getDisplayName = () => {
    if (userData?.firstName && userData?.lastName) {
      return `${userData.firstName} ${userData.lastName}`;
    } else if (userData?.firstName) {
      return userData.firstName;
    } else if (userData?.lastName) {
      return userData.lastName;
    }
    return userData?.email?.split("@")[0] || "User";
  };

  // Get initials for avatar
  const getInitials = () => {
    const name = getDisplayName();
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <ProtectedRoute requiredUserType="user">
      <DashboardLayout userType="user">
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-balance">Profile</h1>
            <p className="text-muted-foreground mt-1">
              Manage your personal information and verification status
            </p>
          </div>

          {/* Profile Card */}
          <Card className="p-6 bg-gradient-to-br from-card to-card/50 border-primary/20">
            <div className="flex items-start gap-6">
              <div className="relative group">
                <Avatar className="h-24 w-24 border-2 border-primary">
                  <AvatarImage
                    src={
                      userData?.profileImage ||
                      "/placeholder.svg?height=96&width=96"
                    }
                    alt="Profile picture"
                  />
                  <AvatarFallback className="text-2xl">
                    {getInitials()}
                  </AvatarFallback>
                </Avatar>
                <button className="absolute inset-0 bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="h-6 w-6 text-white" />
                </button>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{getDisplayName()}</h2>
                    <p className="text-muted-foreground">
                      {userData?.email || "No email provided"}
                    </p>
                  </div>
                  <EditProfileDialog />
                </div>

                <div className="flex items-center gap-4 mt-4">
                  <Badge className="bg-green-500/10 text-green-500 border-green-500/20">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    {userData?.email ? "Verified" : "Unverified"}
                  </Badge>
                  {userData?.isAdmin && (
                    <Badge variant="outline">
                      <Shield className="h-3 w-3 mr-1" />
                      Admin User
                    </Badge>
                  )}
                  <Badge variant="outline">
                    <Shield className="h-3 w-3 mr-1" />
                    {userData?.userType === "user" ? "Standard User" : "User"}
                  </Badge>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Personal Information */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Personal Information
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">
                      {userData?.email || "No email provided"}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      userData?.email
                        ? "text-green-500 border-green-500/20"
                        : "text-yellow-500 border-yellow-500/20"
                    }
                  >
                    {userData?.email ? "Verified" : "Not Set"}
                  </Badge>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">
                      {userData?.phoneNumber || "No phone number provided"}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      userData?.phoneNumber
                        ? "text-green-500 border-green-500/20"
                        : "text-yellow-500 border-yellow-500/20"
                    }
                  >
                    {userData?.phoneNumber ? "Verified" : "Not Set"}
                  </Badge>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">
                      {userData?.address || "No address provided"}
                    </p>
                  </div>
                  {!userData?.address && (
                    <Badge
                      variant="outline"
                      className="text-yellow-500 border-yellow-500/20"
                    >
                      Not Set
                    </Badge>
                  )}
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">
                      Date of Birth
                    </p>
                    <p className="font-medium">
                      {userData?.dateOfBirth
                        ? new Date(userData.dateOfBirth).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )
                        : "No date of birth provided"}
                    </p>
                  </div>
                  {!userData?.dateOfBirth && (
                    <Badge
                      variant="outline"
                      className="text-yellow-500 border-yellow-500/20"
                    >
                      Not Set
                    </Badge>
                  )}
                </div>
              </div>
            </Card>

            {/* Verification Status */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Verification Status
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Identity Verification</span>
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Verified on March 15, 2024
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 h-2 bg-green-500/20 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-green-500 rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-green-500">
                      100%
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Address Verification</span>
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Verified on March 16, 2024
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 h-2 bg-green-500/20 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-green-500 rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-green-500">
                      100%
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Financial Verification</span>
                    <Clock className="h-5 w-5 text-yellow-500" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Pending review - Submitted 2 hours ago
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 h-2 bg-yellow-500/20 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-yellow-500 rounded-full" />
                    </div>
                    <span className="text-sm font-medium text-yellow-500">
                      75%
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Employment Verification</span>
                    <AlertCircle className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">Not started</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full bg-transparent"
                  >
                    Start Verification
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Account Statistics */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Account Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  Profile Completion
                </p>
                <p className="text-2xl font-bold mt-1">
                  {(() => {
                    const fields = [
                      userData?.email,
                      userData?.phoneNumber,
                      userData?.firstName,
                      userData?.lastName,
                      userData?.address,
                      userData?.dateOfBirth,
                    ];
                    const completedFields = fields.filter(Boolean).length;
                    return Math.round((completedFields / fields.length) * 100);
                  })()}
                  %
                </p>
              </div>
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="text-sm text-muted-foreground">Account Status</p>
                <p className="text-sm font-bold mt-1 text-green-500">
                  {userData?.email ? "Active" : "Incomplete"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <p className="text-sm text-muted-foreground">User Type</p>
                <p className="text-sm font-bold mt-1 text-yellow-500">
                  {userData?.isAdmin ? "Admin" : "Standard"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-sm text-muted-foreground">Member Since</p>
                <p className="text-sm font-bold mt-1 text-blue-500">
                  {userData?.createdAt
                    ? new Date(
                        userData.createdAt.seconds * 1000
                      ).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })
                    : "Unknown"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
