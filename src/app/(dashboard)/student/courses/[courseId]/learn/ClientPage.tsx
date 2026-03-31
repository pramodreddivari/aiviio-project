"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
    Play,
    Pause,
    Volume2,
    Maximize,
    Settings,
    SkipBack,
    SkipForward,
    MessageSquare,
    FileText,
    Code,
    Download,
    CheckCircle2,
    ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data
const courseContent = {
    title: "Advanced Prompt Engineering",
    module: "Module 3: Chain-of-Thought Reasoning",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4", // Placeholder
    transcript: [
        { time: "00:00", text: "Welcome back to Module 3." },
        { time: "00:15", text: "Today we are discussing Chain-of-Thought reasoning." },
        { time: "01:20", text: "It allows LLMs to break down complex problems." },
        { time: "02:45", text: "Let's look at a Python example." },
    ],
    summary: [
        "Chain-of-Thought (CoT) enables complex reasoning.",
        "It works by prompting the model to 'think step-by-step'.",
        "Essential for math and logic problems.",
    ]
};

export default function CoursePlayerPage() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeTab, setActiveTab] = useState("summary");

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] gap-4">
            {/* Top Section: Video Player & Sidebar */}
            <div className="flex flex-1 gap-4 min-h-0">

                {/* Left: Video Player Area */}
                <div className="flex-[3] flex flex-col bg-black rounded-xl overflow-hidden relative group">
                    <div className="flex-1 relative bg-black flex items-center justify-center">
                        {/* Mock Video Placeholder */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-50" />
                        <Button
                            size="icon"
                            className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all scale-100 group-hover:scale-110"
                            onClick={() => setIsPlaying(!isPlaying)}
                        >
                            {isPlaying ? <Pause className="fill-white text-white h-8 w-8" /> : <Play className="fill-white text-white h-8 w-8 ml-1" />}
                        </Button>

                        {/* Simple Controls Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="h-1 bg-white/30 rounded-full mb-4 cursor-pointer">
                                <div className="h-full w-1/3 bg-primary rounded-full relative">
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between text-white">
                                <div className="flex items-center gap-4">
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><SkipBack className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><Play className="fill-white h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><SkipForward className="h-4 w-4" /></Button>
                                    <div className="flex items-center gap-2 group/vol">
                                        <Volume2 className="h-4 w-4" />
                                        <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all">
                                            <div className="h-1 bg-white/30 rounded-full w-16 ml-2">
                                                <div className="h-full w-3/4 bg-white rounded-full" />
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-mono ml-2">04:23 / 12:45</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><Settings className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><Maximize className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-card border-t border-white/5">
                        <h1 className="text-xl font-bold">{courseContent.module}</h1>
                        <p className="text-muted-foreground text-sm">{courseContent.title}</p>
                    </div>
                </div>

                {/* Right: Smart Sidebar */}
                <div className="flex-1 flex flex-col bg-card/30 border border-white/5 rounded-xl overflow-hidden backdrop-blur-sm">
                    <Tabs defaultValue="summary" className="flex-1 flex flex-col">
                        <TabsList className="w-full justify-start rounded-none border-b border-white/5 bg-transparent p-0">
                            <TabsTrigger value="summary" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent flex-1">
                                <FileText className="h-4 w-4 mr-2" /> Summary
                            </TabsTrigger>
                            <TabsTrigger value="chat" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent flex-1">
                                <MessageSquare className="h-4 w-4 mr-2" /> AI Tutor
                            </TabsTrigger>
                            <TabsTrigger value="code" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent flex-1">
                                <Code className="h-4 w-4 mr-2" /> Lab
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="summary" className="flex-1 p-4 mt-0 overflow-y-auto">
                            <div className="space-y-4">
                                <h3 className="font-semibold text-primary">Key Takeaways</h3>
                                <ul className="space-y-3">
                                    {courseContent.summary.map((point, i) => (
                                        <li key={i} className="flex gap-2 text-sm text-foreground/80 leading-relaxed">
                                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                                            {point}
                                        </li>
                                    ))}
                                </ul>

                                <div className="h-px bg-white/10 my-4" />

                                <h3 className="font-semibold text-primary">Resources</h3>
                                <div className="grid gap-2">
                                    <Button variant="outline" size="sm" className="justify-start gap-2 h-auto py-2">
                                        <Download className="h-4 w-4" />
                                        <div className="text-left">
                                            <div className="text-xs font-semibold">Module3_Slides.pdf</div>
                                            <div className="text-[10px] text-muted-foreground">2.4 MB</div>
                                        </div>
                                    </Button>
                                    <Button variant="outline" size="sm" className="justify-start gap-2 h-auto py-2">
                                        <Code className="h-4 w-4" />
                                        <div className="text-left">
                                            <div className="text-xs font-semibold">cot_examples.py</div>
                                            <div className="text-[10px] text-muted-foreground">Source Code</div>
                                        </div>
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="chat" className="flex-1 flex flex-col mt-0 p-0">
                            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                <div className="flex gap-3">
                                    <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                        <span className="text-xs font-bold text-primary">AI</span>
                                    </div>
                                    <div className="bg-white/5 rounded-lg rounded-tl-none p-3 text-sm">
                                        Hi! I'm your AI Tutor. I see you're learning about Chain-of-Thought. Want me to give you a quiz?
                                    </div>
                                </div>
                                {/* User message placeholder */}
                            </div>
                            <div className="p-3 border-t border-white/5 bg-white/5">
                                <div className="relative">
                                    <Textarea
                                        placeholder="Ask a question..."
                                        className="min-h-[40px] resize-none pr-10 bg-black/20 border-white/10 focus:border-primary/50"
                                        rows={1}
                                    />
                                    <Button size="icon" className="absolute right-1 bottom-1 h-7 w-7 rounded-sm">
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="code" className="flex-1 mt-0 bg-neutral-900 p-0 relative group">
                            <div className="absolute top-2 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button size="sm" variant="secondary">Run Code</Button>
                            </div>
                            <div className="p-4 font-mono text-sm text-green-400">
                                <span className="text-pink-400">def</span> <span className="text-yellow-400">reasoning_step</span>(query):<br />
                                &nbsp;&nbsp;<span className="text-gray-400"># TODO: Implement CoT</span><br />
                                &nbsp;&nbsp;<span className="text-pink-400">return</span> <span className="text-orange-300">"Let's think step by step..."</span>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            {/* Bottom: Playlist / Transcript (Optional expansion) */}
        </div>
    );
}
