"use client";

import { useState } from "react";
import { tutorCreateCourseContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Plus,
  Sparkles,
  GripVertical,
  Video,
  FileText,
  Trash2,
  Save,
  ChevronRight,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

interface Lesson {
  id: string;
  title: string;
  type: "video" | "quiz" | "reading";
}

export default function CreateCoursePage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [modules, setModules] = useState<Module[]>([
    {
      id: "mod-1",
      title: "Introduction",
      lessons: [
        { id: "les-1", title: "Welcome to the Course", type: "video" },
        { id: "les-2", title: "Course Overview", type: "reading" },
      ]
    }
  ]);

  const handleAiGenerate = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setModules([
        ...modules,
        {
          id: "mod-ai-1",
          title: "Fundamentals of GenAI",
          lessons: [
            { id: "l-ai-1", title: "What is an LLM?", type: "video" },
            { id: "l-ai-2", title: "Tokenization Explained", type: "video" },
            { id: "l-ai-3", title: "Knowledge Check", type: "quiz" },
          ]
        },
        {
          id: "mod-ai-2",
          title: "Prompt Engineering Basics",
          lessons: [
            { id: "l-ai-4", title: "Zero-shot vs Few-shot", type: "video" },
            { id: "l-ai-5", title: "Writing Effective Prompts", type: "reading" },
          ]
        }
      ]);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{tutorCreateCourseContent.heading}</h1>
          <p className="text-muted-foreground">Design your curriculum and upload content.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="border-white/10 hover:bg-white/5">Save Draft</Button>
          <Button className="bg-primary hover:bg-primary/90 text-white">Publish Course</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Basic Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle>Course Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Course Title</Label>
                <Input placeholder="e.g. Master Generative AI" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="What will students learn?" className="bg-white/5 border-white/10 min-h-[120px]" />
              </div>
              <div className="space-y-2">
                <Label>Price (INR)</Label>
                <Input type="number" placeholder="17999" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Thumbnail</Label>
                <div className="border-2 border-dashed border-white/10 rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 transition-colors">
                  <div className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center mb-2">
                    <Plus className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <span className="text-xs text-muted-foreground">Upload Image</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Curriculum Builder */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card border-0 relative overflow-hidden">
            {/* AI Magic Overlay Background */}
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Sparkles className="h-40 w-40 text-primary" />
            </div>

            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle>Curriculum</CardTitle>
                <CardDescription>Structure your modules and lessons</CardDescription>
              </div>
              <Button
                onClick={handleAiGenerate}
                disabled={isGenerating}
                className={cn(
                  "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-0 shadow-lg hover:shadow-purple-500/25 transition-all",
                  isGenerating && "opacity-80 cursor-not-allowed"
                )}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Auto-Generate with AI
                  </>
                )}
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {modules.map((module, i) => (
                <div key={module.id} className="border border-white/10 rounded-lg bg-black/20 overflow-hidden">
                  <div className="flex items-center gap-3 p-3 bg-white/5 border-b border-white/5">
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Module {i + 1}</span>
                    <Input
                      defaultValue={module.title}
                      className="h-8 bg-transparent border-transparent hover:bg-white/5 hover:border-white/10 focus:bg-white/5 transition-all font-medium"
                    />
                    <div className="flex-1" />
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                  </div>
                  <div className="p-2 space-y-2">
                    {module.lessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-white/5 group ml-6">
                        <GripVertical className="h-3 w-3 text-muted-foreground/50 cursor-grab" />
                        {lesson.type === 'video' && <Video className="h-4 w-4 text-blue-400" />}
                        {lesson.type === 'reading' && <FileText className="h-4 w-4 text-green-400" />}
                        {lesson.type === 'quiz' && <ChevronRight className="h-4 w-4 text-orange-400" />}

                        <span className="text-sm flex-1">{lesson.title}</span>
                        <Button variant="ghost" size="sm" className="h-6 text-[10px] opacity-0 group-hover:opacity-100">Edit Content</Button>
                      </div>
                    ))}
                    <Button variant="ghost" size="sm" className="w-full justify-start text-xs text-muted-foreground hover:text-primary ml-6">
                      <Plus className="h-3 w-3 mr-2" /> Add Lesson
                    </Button>
                  </div>
                </div>
              ))}

              <Button variant="outline" className="w-full border-dashed border-white/20 hover:bg-white/5 hover:border-primary/50 hover:text-primary h-12">
                <Plus className="mr-2 h-4 w-4" /> Add New Module
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
