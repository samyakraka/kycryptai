"use client";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Shield, Crown, User, ArrowRightLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminDashboardNavigator() {
  const { userData } = useAuth();
  const pathname = usePathname();

  // Only show for admin users
  if (!userData?.isAdmin) {
    return null;
  }

  // Determine which dashboard we're currently on
  const isOnAdminDashboard = pathname.startsWith("/admin");
  const isOnUserDashboard = pathname.startsWith("/user");

  // Show both buttons with visual indication of current location
  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      <Button
        asChild
        variant={isOnUserDashboard ? "secondary" : "default"}
        className={`flex-1 ${
          isOnUserDashboard
            ? "bg-slate-800/80 text-slate-200 border-2 border-blue-500/30 hover:bg-slate-700/80"
            : "bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white border border-slate-500/50 shadow-lg hover:shadow-xl"
        } transition-all duration-200`}
      >
        <Link href="/user/dashboard" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          {isOnUserDashboard
            ? "User Dashboard (Current)"
            : "Go to User Dashboard"}
          {isOnUserDashboard && <ArrowRightLeft className="h-3 w-3" />}
        </Link>
      </Button>

      <Button
        asChild
        variant={isOnAdminDashboard ? "secondary" : "default"}
        className={`flex-1 ${
          isOnAdminDashboard
            ? "bg-slate-800/80 text-slate-200 border-2 border-purple-500/30 hover:bg-slate-700/80"
            : "bg-gradient-to-r from-purple-900/80 to-indigo-900/80 hover:from-purple-800/90 hover:to-indigo-800/90 text-white border border-purple-600/50 shadow-lg hover:shadow-xl"
        } transition-all duration-200`}
      >
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <Crown className="h-4 w-4" />
          {isOnAdminDashboard
            ? "Admin Portal (Current)"
            : "Access Admin Portal"}
          <Shield className="h-4 w-4" />
          {isOnAdminDashboard && <ArrowRightLeft className="h-3 w-3" />}
        </Link>
      </Button>
    </div>
  );
}
