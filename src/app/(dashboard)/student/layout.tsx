"use client";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { LayoutDashboard, BookOpen, Search, Calendar, Award } from "lucide-react";

const studentLinks = [
  { label: "Dashboard", href: "/student", icon: LayoutDashboard },
  { label: "My Learning", href: "/student/learning", icon: BookOpen },
  { label: "Browse Catalog", href: "/student/catalog", icon: Search },
  { label: "Schedule", href: "/student/schedule", icon: Calendar },
  { label: "Achievements", href: "/student/achievements", icon: Award },
];

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar: Hidden on mobile, sticky on desktop */}
      <div className="hidden md:block w-64 border-r border-white/10 sticky top-0 h-screen flex-shrink-0">
        <Sidebar links={studentLinks} title="Student" />
      </div>

      {/* Main Content: Flex column to allow header + content */}
      <div className="flex flex-col flex-1 min-w-0">
        <Header links={studentLinks} />
        <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
