"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { tutorCoursesContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search, MoreHorizontal, Users, Star, Clock } from "lucide-react";
import Link from "next/link";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const courses = [
    {
        id: 1,
        title: "Advanced Copilot Patterns",
        students: 1250,
        rating: 4.8,
        status: "Published",
        revenue: "$12,450",
        image: "/course-covers/copilot.jpg", // Placeholder
        lastUpdated: "2 days ago"
    },
    {
        id: 2,
        title: "GenAI Basics for Developers",
        students: 850,
        rating: 4.6,
        status: "Published",
        revenue: "$8,200",
        image: "/course-covers/genai.jpg",
        lastUpdated: "1 week ago"
    },
    {
        id: 3,
        title: "LLM Fine-tuning Masterclass",
        students: 0,
        rating: 0,
        status: "Draft",
        revenue: "$0",
        image: "/course-covers/llm.jpg",
        lastUpdated: "Just now"
    }
];

export default function MyCoursesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{tutorCoursesContent.heading}</h1>
                    <p className="text-muted-foreground">Manage your curriculum and content.</p>
                </div>
                <Button asChild>
                    <Link href="/tutor/courses/create">
                        <Plus className="mr-2 h-4 w-4" /> Create New Course
                    </Link>
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search courses..."
                        className="pl-8 bg-white/5 border-white/10"
                    />
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <Card key={course.id} className="glass-card border-0 overflow-hidden group hover:border-white/20 transition-all">
                        <div className="h-40 bg-white/5 relative group-hover:after:content-[''] group-hover:after:absolute group-hover:after:inset-0 group-hover:after:bg-black/20">
                            {/* Placeholder for image */}
                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-gradient-to-br from-white/5 to-white/10">
                                {course.title[0]}
                            </div>
                            <div className="absolute top-2 right-2 z-10">
                                <Badge variant="secondary" className={`
                               ${course.status === 'Published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}
                               backdrop-blur-md
                           `}>
                                    {course.status}
                                </Badge>
                            </div>
                        </div>
                        <CardContent className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold text-lg line-clamp-1">{course.title}</h3>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 -mr-2">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem>Edit Content</DropdownMenuItem>
                                        <DropdownMenuItem>View Analytics</DropdownMenuItem>
                                        <DropdownMenuItem>Manage Students</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                                <div className="flex items-center gap-1">
                                    <Users className="h-3 w-3" /> {course.students}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Star className="h-3 w-3 text-yellow-500" /> {course.rating}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" /> {course.lastUpdated}
                                </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <div className="text-sm">
                                    <span className="text-muted-foreground">Revenue:</span> <span className="font-medium text-white">{course.revenue}</span>
                                </div>
                                <Button variant="ghost" size="sm" className="hover:bg-white/10" asChild>
                                    <Link href={`/tutor/courses/${course.id}`}>Manage</Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
