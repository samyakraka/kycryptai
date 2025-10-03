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
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <Badge variant="destructive" className="flex items-center gap-1">
        <Crown className="h-3 w-3" />
        Admin Mode
      </Badge>
      <Button asChild size="sm" variant="outline">
        <Link href="/admin/dashboard">
          <Shield className="h-4 w-4 mr-1" />
          Admin Panel
        </Link>
      </Button>
    </div>
  );
}
