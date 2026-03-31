"use client";

import { Sidebar } from "@/components/dashboard/Sidebar";
import { Header } from "@/components/dashboard/Header";
import {
    LayoutDashboard,
    ShieldCheck,
    GraduationCap,
    Users,
    CreditCard,
    Key
} from "lucide-react";

const productOwnerLinks = [
    { label: "Dashboard", href: "/product-owner", icon: LayoutDashboard },
    { label: "All Admins", href: "/product-owner/admins", icon: ShieldCheck },
    { label: "All Tutors", href: "/product-owner/tutors", icon: GraduationCap },
    { label: "All Students", href: "/product-owner/students", icon: Users },
    { label: "Payments", href: "/product-owner/payments", icon: CreditCard },
    { label: "Access Control", href: "/product-owner/access-control", icon: Key },
];

export default function ProductOwnerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <div className="hidden md:block w-64 border-r border-white/10 sticky top-0 h-screen flex-shrink-0 bg-sidebar/50 backdrop-blur-md">
                <Sidebar links={productOwnerLinks} title="Product Owner" />
            </div>
            <div className="flex flex-col flex-1 min-w-0">
                <Header title="Mission Control (Product Owner)" role="admin" links={productOwnerLinks} />
                <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-x-hidden">{children}</main>
            </div>
        </div>
    );
}
