"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Search, Filter, MoreVertical, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const students = [
    { name: "Rahul V.", email: "rahul@example.com", plan: "Pro", joined: "Jan 12, 2024", progress: "85%" },
    { name: "Sarah J.", email: "sarahj@example.com", plan: "Free", joined: "Jan 15, 2024", progress: "20%" },
    { name: "Mike T.", email: "mike@example.com", plan: "Pro", joined: "Jan 18, 2024", progress: "45%" },
    { name: "Priya K.", email: "priya@example.com", plan: "Pro", joined: "Jan 20, 2024", progress: "92%" },
];

export default function StudentManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Users className="h-8 w-8 text-primary" />
                        Global Student Directory
                    </h1>
                    <p className="text-muted-foreground">Monitor student enrollment and learning progress across all courses.</p>
                </div>
                <Button variant="outline" className="rounded-full gap-2">
                    Export Student Data
                </Button>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search students by name, email, or course..." className="pl-10" />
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
                                    <th className="p-4 text-sm font-semibold">Student</th>
                                    <th className="p-4 text-sm font-semibold">Plan</th>
                                    <th className="p-4 text-sm font-semibold">Joined</th>
                                    <th className="p-4 text-sm font-semibold">Progress</th>
                                    <th className="p-4 text-sm font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {students.map((student, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4">
                                            <div className="flex items-center gap-3">
                                                <div className="h-9 w-9 rounded-full bg-indigo-500/20 flex items-center justify-center font-bold text-indigo-400">
                                                    {student.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-medium">{student.name}</p>
                                                    <p className="text-xs text-muted-foreground">{student.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <Badge variant={student.plan === "Pro" ? "default" : "secondary"}>
                                                {student.plan}
                                            </Badge>
                                        </td>
                                        <td className="p-4 text-sm text-muted-foreground whitespace-nowrap">
                                            {student.joined}
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary"
                                                        style={{ width: student.progress }}
                                                    />
                                                </div>
                                                <span className="text-xs font-medium">{student.progress}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <Mail className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </div>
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
