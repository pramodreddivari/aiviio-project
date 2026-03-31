"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { studentLearningContent } from "@/config/content";
import { Badge } from "@/components/ui/badge";
import { Play, Calendar, Trophy, Zap, ArrowRight, MoreVertical } from "lucide-react";
import Link from "next/link";

export default function MyLearningPage() {
    const inProgressCourses = [
        {
            id: 1,
            title: "Generative AI Fundamentals",
            instructor: "Dr. Sarah Chen",
            progress: 65,
            nextLesson: "Lesson 3.2: Fine-tuning LLMs",
            totalTime: "1h 45m remaining",
            image: "bg-gradient-to-r from-blue-900 to-indigo-900"
        },
        {
            id: 2,
            title: "React Performance Masterclass",
            instructor: "Dan S.",
            progress: 32,
            nextLesson: "Lesson 2.1: Memoization Patterns",
            totalTime: "2h 30m remaining",
            image: "bg-gradient-to-r from-cyan-900 to-blue-900"
        }
    ];

    const completedCourses = [
        {
            id: 101,
            title: "Introduction to Python",
            completedDate: "Jan 15, 2024",
            grade: "98%",
            certificateId: "CERT-2024-001"
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-foreground">{studentLearningContent.heading}</h1>
                <p className="text-muted-foreground">Track your progress and continue where you left off.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Main Content: In Progress */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-semibold">In Progress</h3>
                    {inProgressCourses.map((course) => (
                        <Card key={course.id} className="glass-card border-0 hover:bg-white/5 transition-colors group">
                            <div className="flex flex-col md:flex-row gap-6 p-6">
                                {/* Course Thumbnail placeholder */}
                                <div className={`w-full md:w-48 h-32 rounded-lg ${course.image} relative flex-shrink-0 flex items-center justify-center`}>
                                    <Play className="h-12 w-12 text-white/50 group-hover:text-white group-hover:scale-110 transition-all cursor-pointer" />
                                </div>

                                <div className="flex-1 space-y-4">
                                    <div>
                                        <h4 className="text-lg font-bold">{course.title}</h4>
                                        <p className="text-sm text-muted-foreground">{course.instructor}</p>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span className="font-medium">{course.progress}% Complete</span>
                                            <span className="text-muted-foreground">{course.totalTime}</span>
                                        </div>
                                        <Progress value={course.progress} className="h-2 bg-white/10" />
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                        <div className="text-sm">
                                            <span className="text-primary mr-2">Up Next:</span>
                                            {course.nextLesson}
                                        </div>
                                        <Button size="sm" asChild>
                                            <Link href={`/student/learn/${course.id}`}>Continue</Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}

                    <h3 className="text-xl font-semibold pt-4">Completed</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        {completedCourses.map((course) => (
                            <Card key={course.id} className="glass-card border-0">
                                <CardHeader className="flex flex-row items-start justify-between pb-2">
                                    <div className="space-y-1">
                                        <CardTitle className="text-base">{course.title}</CardTitle>
                                        <CardDescription>Completed on {course.completedDate}</CardDescription>
                                    </div>
                                    <Badge variant="outline" className="text-green-400 border-green-500/20 bg-green-500/10">
                                        {course.grade}
                                    </Badge>
                                </CardHeader>
                                <CardContent>
                                    <Button variant="outline" size="sm" className="w-full mt-2 border-white/10">
                                        <Trophy className="mr-2 h-4 w-4 text-yellow-500" /> View Certificate
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Sidebar: Stats & Schedule */}
                <div className="space-y-6">
                    <Card className="glass-card border-0 bg-gradient-to-b from-primary/10 to-transparent">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Zap className="h-5 w-5 text-yellow-400" />
                                Weekly Streak
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-3xl font-bold">4</span>
                                <span className="text-muted-foreground">days</span>
                            </div>
                            <div className="flex justify-between gap-1">
                                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                                    <div key={i} className={`flex flex-col items-center gap-1`}>
                                        <div className={`w-2 h-8 rounded-full ${i < 4 ? 'bg-primary' : 'bg-white/10'}`} />
                                        <span className="text-[10px] text-muted-foreground">{day}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-0">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base">
                                <Calendar className="h-4 w-4" />
                                Upcoming Goals
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-3 text-sm">
                                <div className="h-2 w-2 mt-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                <div>
                                    <p className="font-medium">Complete React Project</p>
                                    <p className="text-xs text-muted-foreground">Due Tomorrow, 5:00 PM</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-sm">
                                <div className="h-2 w-2 mt-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                                <div>
                                    <p className="font-medium">Live Q&A Session</p>
                                    <p className="text-xs text-muted-foreground">Friday, 10:00 AM</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
