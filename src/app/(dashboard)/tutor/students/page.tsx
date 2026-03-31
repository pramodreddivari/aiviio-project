"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { tutorStudentsContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, MoreHorizontal, Mail, MessageSquare } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const students = [
    { id: 1, name: "Rahul V.", email: "rahul@example.com", course: "Advanced Copilot Patterns", progress: 65, lastActive: "2 hours ago", avatar: "/avatars/01.png" },
    { id: 2, name: "Emily Davis", email: "emily.d@test.com", course: "GenAI Basics", progress: 100, lastActive: "1 day ago", avatar: "/avatars/02.png" },
    { id: 3, name: "Michael Scott", email: "m.scott@paper.com", course: "LLM Fine-tuning", progress: 12, lastActive: "5 days ago", avatar: "/avatars/03.png" },
    { id: 4, name: "Priya K.", email: "priya@university.edu", course: "Advanced Copilot Patterns", progress: 89, lastActive: "Just now", avatar: "/avatars/04.png" },
    { id: 5, name: "David Chen", email: "david.c@tech.io", course: "Prompt Engineering Masterclass", progress: 45, lastActive: "Yesterday", avatar: "/avatars/06.png" }
];

export default function StudentsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{tutorStudentsContent.heading}</h1>
                    <p className="text-muted-foreground">Monitor progress and engagement of your enrolled students.</p>
                </div>
                <Button>Export Data</Button>
            </div>

            <Card className="glass-card border-0">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>All Students</CardTitle>
                        <div className="relative w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search students..."
                                className="pl-8 bg-white/5 border-white/10"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-white/5 border-white/10">
                                <TableHead>Student</TableHead>
                                <TableHead>Enrolled Course</TableHead>
                                <TableHead>Progress</TableHead>
                                <TableHead>Last Active</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {students.map((student) => (
                                <TableRow key={student.id} className="hover:bg-white/5 border-white/10">
                                    <TableCell className="flex items-center gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={student.avatar} />
                                            <AvatarFallback>{student.name[0]}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <div className="font-medium">{student.name}</div>
                                            <div className="text-xs text-muted-foreground">{student.email}</div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{student.course}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="h-2 w-24 rounded-full bg-secondary overflow-hidden">
                                                <div className="h-full bg-primary" style={{ width: `${student.progress}%` }} />
                                            </div>
                                            <span className="text-xs text-muted-foreground">{student.progress}%</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{student.lastActive}</TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>
                                                    <MessageSquare className="mr-2 h-4 w-4" /> Message
                                                </DropdownMenuItem>
                                                <DropdownMenuItem>
                                                    <Mail className="mr-2 h-4 w-4" /> Email
                                                </DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem>View Progress Details</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
