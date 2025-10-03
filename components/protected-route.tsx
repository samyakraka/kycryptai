"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredUserType?: "user" | "institution" | "admin";
  redirectTo?: string;
}

export function ProtectedRoute({
  children,
  requiredUserType,
  redirectTo = "/login",
}: ProtectedRouteProps) {
  const { user, userData, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push(redirectTo);
        return;
      }

      if (requiredUserType && userData?.userType !== requiredUserType) {
        // Admin users have access to all sections, so skip this check for admins
        if (userData?.userType === "admin") {
          // Allow admin access to any section
          return;
        }

        // Redirect to appropriate dashboard based on user type
        if (userData?.userType === "user") {
          router.push("/user/dashboard");
        } else if (userData?.userType === "institution") {
          router.push("/institution/dashboard");
        } else {
          router.push(redirectTo);
        }
        return;
      }
    }
  }, [user, userData, loading, requiredUserType, redirectTo, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (
    requiredUserType &&
    userData?.userType !== requiredUserType &&
    userData?.userType !== "admin"
  ) {
    return null;
  }

  return <>{children}</>;
}
