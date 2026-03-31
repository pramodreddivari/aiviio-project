"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Search, Filter, MoreVertical, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const admins = [
    { name: "Admin One", email: "admin1@aiviio.com", level: "Full Access", lastActive: "Active Now" },
    { name: "Admin Two", email: "admin2@aiviio.com", level: "Content Manager", lastActive: "2h ago" },
    { name: "Admin Three", email: "admin3@aiviio.com", level: "Support", lastActive: "5h ago" },
];

export default function AdminManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                        Platform Administrators
                    </h1>
                    <p className="text-muted-foreground">Manage roles and permissions for secondary platform admins.</p>
                </div>
                <Button className="rounded-full gap-2">
                    <Plus className="h-4 w-4" /> Add New Admin
                </Button>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search admins by name or email..." className="pl-10" />
                </div>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" /> Filters
                </Button>
            </div>

            <Card className="glass-card border-0 overflow-hidden">
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/5">
                                    <th className="p-4 text-sm font-semibold">Administrator</th>
                                    <th className="p-4 text-sm font-semibold">Access level</th>
                                    <th className="p-4 text-sm font-semibold">Status</th>
                                    <th className="p-4 text-sm font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {admins.map((admin, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                                    {admin.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{admin.name}</p>
                                                    <p className="text-xs text-muted-foreground">{admin.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                                                {admin.level}
                                            </Badge>
                                        </td>
                                        <td className="p-4 text-sm text-muted-foreground">
                                            {admin.lastActive}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="icon">
                                                <MoreVertical className="h-4 w-4" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
