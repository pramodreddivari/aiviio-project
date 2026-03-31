"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, Search, Filter, MoreVertical, CheckCircle2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const tutors = [
    { name: "Sarah Chen", email: "sarah@example.com", courses: 4, students: 120, status: "Verified" },
    { name: "John Doe", email: "john@example.com", courses: 2, students: 45, status: "Pending Approval" },
    { name: "Mike Tyson", email: "mike@example.com", courses: 1, students: 89, status: "Verified" },
];

export default function TutorManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <GraduationCap className="h-8 w-8 text-primary" />
                        Tutor Management
                    </h1>
                    <p className="text-muted-foreground">Approve new tutors and monitor instructor performance.</p>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search tutors..." className="pl-10" />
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
                                    <th className="p-4 text-sm font-semibold">Tutor</th>
                                    <th className="p-4 text-sm font-semibold">Stats</th>
                                    <th className="p-4 text-sm font-semibold">Status</th>
                                    <th className="p-4 text-sm font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {tutors.map((tutor, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-secondary/20 flex items-center justify-center font-bold text-secondary">
                                                    {tutor.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{tutor.name}</p>
                                                    <p className="text-xs text-muted-foreground">{tutor.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> {tutor.courses} Courses</span>
                                                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {tutor.students} Students</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant={tutor.status === "Verified" ? "default" : "secondary"} className="text-[10px]">
                                                {tutor.status}
                                            </Badge>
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
