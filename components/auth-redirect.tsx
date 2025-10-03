"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

interface AuthRedirectProps {
  children: React.ReactNode;
}

export function AuthRedirect({ children }: AuthRedirectProps) {
  const { user, userData, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user && userData) {
      // If user is already authenticated, redirect to appropriate dashboard
      if (userData.userType === "admin") {
        router.push("/admin/dashboard");
      } else if (userData.userType === "user") {
        router.push("/user/dashboard");
      } else if (userData.userType === "institution") {
        router.push("/institution/dashboard");
      }
    }
  }, [user, userData, loading, router]);

  // Show loading while checking auth state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If user is authenticated, don't show the auth forms
  if (user && userData) {
    return null;
  }

  return <>{children}</>;
}
