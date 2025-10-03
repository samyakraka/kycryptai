"use client";

import { Shield, Crown } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function AdminIndicator() {
  const { userData } = useAuth();

  if (userData?.userType !== "admin") {
    return null;
  }

  return (
    <div className="flex justify-end items-center gap-2 px-6 py-2 bg-gradient-to-r from-slate-900/50 to-slate-800/50 border-b border-slate-700/50">
      <Badge
        variant="destructive"
        className="flex items-center gap-1 bg-red-900/80 text-red-100 border-red-800/50 hover:bg-red-800/80"
      >
        <Crown className="h-3 w-3" />
        Admin Mode
      </Badge>
      <Button
        asChild
        size="sm"
        variant="outline"
        className="border-slate-600 bg-slate-800/50 text-slate-200 hover:bg-slate-700/80 hover:text-white"
      >
        <Link href="/admin/dashboard">
          <Shield className="h-4 w-4 mr-1" />
          Admin Panel
        </Link>
      </Button>
    </div>
  );
}
