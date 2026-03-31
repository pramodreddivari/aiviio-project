"use client";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import { LayoutDashboard, BookOpen, Calendar, Users, DollarSign } from "lucide-react";

const tutorLinks = [
  { label: "Dashboard", href: "/tutor", icon: LayoutDashboard },
  { label: "My Courses", href: "/tutor/courses", icon: BookOpen },
  { label: "Calendar", href: "/tutor/calendar", icon: Calendar },
  { label: "Students", href: "/tutor/students", icon: Users },
  { label: "Earnings", href: "/tutor/earnings", icon: DollarSign },
];

export default function TutorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <div className="hidden md:block w-64 border-r border-white/10 sticky top-0 h-screen flex-shrink-0">
        <Sidebar links={tutorLinks} title="Instructor" />
      </div>
      <div className="flex flex-col flex-1 min-w-0">
        <Header title="Instructor Dashboard" role="tutor" links={tutorLinks} />
        <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
}
