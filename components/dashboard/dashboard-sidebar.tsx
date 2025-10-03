"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  User,
  FileText,
  History,
  Settings,
  Building2,
  Users,
  AlertTriangle,
  BarChart3,
  CreditCard,
  FileCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardSidebarProps {
  userType: "user" | "institution" | "admin";
}

const userNavItems = [
  { href: "/user/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/user/profile", label: "Profile", icon: User },
  { href: "/user/documents", label: "Documents", icon: FileText },
  { href: "/user/history", label: "History", icon: History },
  { href: "/user/settings", label: "Settings", icon: Settings },
];

const institutionNavItems = [
  { href: "/institution/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/institution/profile", label: "Profile", icon: Building2 },
  { href: "/institution/validations", label: "Validations", icon: FileCheck },
  { href: "/institution/billing", label: "Billing", icon: CreditCard },
  { href: "/institution/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/institution/settings", label: "Settings", icon: Settings },
];

const adminNavItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/companies", label: "Companies", icon: Building2 },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/fraud-alerts", label: "Fraud Alerts", icon: AlertTriangle },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar({ userType }: DashboardSidebarProps) {
  const pathname = usePathname();

  const navItems =
    userType === "user"
      ? userNavItems
      : userType === "institution"
      ? institutionNavItems
      : adminNavItems;

  return (
    <aside className="w-64 border-r border-border bg-card/50 flex flex-col">
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">KYCryptAI</span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
