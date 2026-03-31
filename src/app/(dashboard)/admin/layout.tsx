"use client";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { LayoutDashboard, Users, FileText, BarChart, Settings } from "lucide-react";

const adminLinks = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "User Management", href: "/admin/users", icon: Users },
  { label: "Content Moderation", href: "/admin/content", icon: FileText },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div className="hidden md:block w-64 border-r border-white/10 sticky top-0 h-screen flex-shrink-0 bg-sidebar/50 backdrop-blur-md">
        <Sidebar links={adminLinks} title="Admin" />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <Header title="Platform Admin" role="admin" links={adminLinks} />
        <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
