"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
    PlayCircle,
    CheckCircle,
    Lock,
    ChevronLeft,
    FileText,
    MessageSquare,
    Download
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock Data for the Course Content
interface Lesson {
    id: string;
    title: string;
    duration: string;
    type: "video" | "quiz";
    completed: boolean;
    current?: boolean;
    locked?: boolean;
}

const courseContent = {
    title: "Advanced Copilot Patterns & Workflows",
    progress: 35,
    modules: [
        {
            id: 1,
            title: "Module 1: Introduction to AI Pairing",
            lessons: [
                { id: "1-1", title: "Welcome & Setup", duration: "5:00", type: "video", completed: true, locked: false },
                { id: "1-2", title: "Understanding Model Context", duration: "12:30", type: "video", completed: true, locked: false },
                { id: "1-3", title: "Your First Co-pilot Session", duration: "15:00", type: "video", completed: false, current: true, locked: false },
            ] as Lesson[]
        },
        {
            id: 2,
            title: "Module 2: Prompt Engineering Strategies",
            lessons: [
                { id: "2-1", title: "Zero-shot vs Few-shot", duration: "10:00", type: "video", completed: false, locked: true },
                { id: "2-2", title: "Chain of Thought Prompting", duration: "18:45", type: "video", completed: false, locked: true },
                { id: "2-3", title: "Handling Hallucinations", duration: "14:20", type: "video", completed: false, locked: true },
            ] as Lesson[]
        },
        {
            id: 3,
            title: "Module 3: Building Real-world Apps",
            lessons: [
                { id: "3-1", title: "Project Setup", duration: "08:00", type: "video", completed: false, locked: true },
                { id: "3-2", title: "API Integration", duration: "22:15", type: "video", completed: false, locked: true },
            ] as Lesson[]
        }
    ]
};

export default function CoursePlayerPage({ params }: { params: { courseId: string } }) {
    // Use state to ensure client-side rendering consistency if needed,
    // though simple mounting usually suffices.
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div className="space-y-6 pb-12">
            {/* Top Bar Navigation */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" asChild className="pl-0 hover:pl-0 hover:bg-transparent text-muted-foreground hover:text-white">
                        <Link href="/student/learning">
                            <ChevronLeft className="h-4 w-4 mr-1" /> Back to My Learning
                        </Link>
                    </Button>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto bg-white/5 p-2 rounded-lg border border-white/10 md:bg-transparent md:border-0 md:p-0">
                    <span className="text-sm font-medium flex-1 md:flex-none">{courseContent.title}</span>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{courseContent.progress}%</span>
                        <Progress value={courseContent.progress} className="w-20 h-2" />
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">

                {/* Main Content Area (Video + Details) */}
                <div className="flex-1 w-full min-w-0 space-y-6">
                    {/* Video Player Container */}
                    <div className="aspect-video bg-black rounded-xl border border-white/10 relative group overflow-hidden shadow-2xl w-full">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Button size="icon" className="h-20 w-20 rounded-full bg-primary/90 hover:bg-primary hover:scale-105 transition-all shadow-lg shadow-primary/20">
                                <PlayCircle className="h-10 w-10 ml-1" />
                            </Button>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div>
                                <div className="text-white text-lg font-semibold">1-3: Your First Co-pilot Session</div>
                                <div className="text-white/70 text-sm mt-1">Module 1 • 15 min</div>
                            </div>
                        </div>
                    </div>

                    {/* Tabs and Content - Client Side Only to prevent hydration mismatch */}
                    <div>
                        {mounted ? (
                            <Tabs defaultValue="overview" className="w-full">
                                <TabsList className="bg-white/5 border border-white/10 w-full justify-start h-auto p-1 overflow-x-auto">
                                    <TabsTrigger value="overview" className="py-2.5 px-4">Overview</TabsTrigger>
                                    <TabsTrigger value="resources" className="py-2.5 px-4">Resources</TabsTrigger>
                                    <TabsTrigger value="discussion" className="py-2.5 px-4">Discussion</TabsTrigger>
                                </TabsList>

                                <TabsContent value="overview" className="pt-6 space-y-6 animate-in fade-in-50 slide-in-from-bottom-2">
                                    <div>
                                        <h2 className="text-2xl font-bold mb-4">About this lesson</h2>
                                        <p className="text-muted-foreground leading-relaxed text-lg">
                                            In this lesson, we will dive deep into setting up your environment for the first time. We'll cover the necessary extensions, API keys, and configuration settings to ensure a smooth development workflow with your AI pair programmer.
                                        </p>
                                    </div>

                                    <div className="grid gap-4 sm:grid-cols-3">
                                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
                                            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Difficulty</div>
                                            <div className="font-semibold">Beginner</div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
                                            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Duration</div>
                                            <div className="font-semibold">15 Minutes</div>
                                        </div>
                                        <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center text-center">
                                            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Rewards</div>
                                            <div className="font-semibold text-primary">+50 XP</div>
                                        </div>
                                    </div>

                                    <Separator className="bg-white/10" />

                                    <div className="space-y-4">
                                        <h3 className="text-lg font-semibold">What you'll learn</h3>
                                        <ul className="space-y-3">
                                            {[
                                                "Understanding the role of context in LLM interactions",
                                                "Configuring your IDE for optimal suggestion latency",
                                                "Managing API quotas and billing alerts effectively"
                                            ].map((item, i) => (
                                                <li key={i} className="flex gap-3 items-start text-muted-foreground">
                                                    <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </TabsContent>

                                <TabsContent value="resources" className="pt-6 animate-in fade-in-50 slide-in-from-bottom-2">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <Button variant="outline" className="h-auto py-4 justify-start border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/50 group">
                                            <div className="bg-primary/20 p-2 rounded-lg mr-4 group-hover:bg-primary/30 transition-colors">
                                                <Download className="h-5 w-5 text-primary" />
                                            </div>
                                            <div className="text-left">
                                                <div className="font-medium text-base">Setup Guide.pdf</div>
                                                <div className="text-xs text-muted-foreground mt-1">Manual (2.4 MB)</div>
                                            </div>
                                        </Button>
                                        <Button variant="outline" className="h-auto py-4 justify-start border-white/10 bg-white/5 hover:bg-white/10 hover:border-primary/50 group">
                                            <div className="bg-blue-500/20 p-2 rounded-lg mr-4 group-hover:bg-blue-500/30 transition-colors">
                                                <FileText className="h-5 w-5 text-blue-400" />
                                            </div>
                                            <div className="text-left">
                                                <div className="font-medium text-base">Starter Code</div>
                                                <div className="text-xs text-muted-foreground mt-1">GitHub Repository</div>
                                            </div>
                                        </Button>
                                    </div>
                                </TabsContent>

                                <TabsContent value="discussion" className="pt-6 animate-in fade-in-50 slide-in-from-bottom-2">
                                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground border border-dashed border-white/10 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                                        <MessageSquare className="h-12 w-12 mb-4 opacity-50" />
                                        <p className="text-lg font-medium text-white">Discussion Forum</p>
                                        <p className="max-w-sm text-center mt-2">Join the conversation. Ask questions, share your progress, and help others.</p>
                                        <Button className="mt-6" variant="secondary">Start a Discussion</Button>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        ) : (
                            <div className="h-96 w-full animate-pulse bg-white/5 rounded-lg border border-white/10 flex items-center justify-center text-muted-foreground">
                                Loading content...
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar (Course Content) */}
                <div className="w-full lg:w-96 flex-shrink-0 space-y-6">
                    <div className="glass-card border-0 rounded-xl overflow-hidden shadow-xl ring-1 ring-white/10">
                        <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                            <h3 className="font-semibold text-lg">Course Content</h3>
                            <span className="text-xs text-muted-foreground">{courseContent.modules.reduce((acc, m) => acc + m.lessons.length, 0)} Lessons</span>
                        </div>

                        <div className="divide-y divide-white/5">
                            {courseContent.modules.map((module, moduleIndex) => (
                                <div key={module.id} className="bg-transparent">
                                    <div className="px-4 py-3 bg-white/5 border-l-2 border-primary/50">
                                        <h4 className="text-xs font-bold text-primary uppercase tracking-wider">{module.title}</h4>
                                    </div>
                                    <div className="divide-y divide-white/5">
                                        {module.lessons.map((lesson, lessonIndex) => (
                                            <button
                                                key={lesson.id}
                                                disabled={lesson.locked}
                                                className={cn(
                                                    "w-full flex items-center gap-4 px-4 py-4 text-sm transition-all text-left group hover:bg-white/5",
                                                    lesson.current ? "bg-primary/10 hover:bg-primary/15 border-l-2 border-primary" : "border-l-2 border-transparent",
                                                    lesson.locked && "opacity-50 cursor-not-allowed hover:bg-transparent"
                                                )}
                                            >
                                                <div className="flex-shrink-0">
                                                    {lesson.completed ? (
                                                        <div className="bg-green-500/20 p-1 rounded-full">
                                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                                        </div>
                                                    ) : lesson.locked ? (
                                                        <div className="bg-white/5 p-1 rounded-full">
                                                            <Lock className="h-4 w-4 text-muted-foreground" />
                                                        </div>
                                                    ) : (
                                                        <div className={cn("p-1 rounded-full", lesson.current ? "bg-primary/20 text-primary" : "bg-white/10 group-hover:bg-white/20")}>
                                                            <PlayCircle className="h-4 w-4" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className={cn("font-medium truncate", lesson.current ? "text-primary" : "text-gray-300 group-hover:text-white")}>
                                                        {lesson.title}
                                                    </div>
                                                    <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                                                        {lesson.type === 'video' ? '📺' : '📝'} {lesson.duration}
                                                    </div>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
