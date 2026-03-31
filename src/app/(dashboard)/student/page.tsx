"use client";

import Link from "next/link";
import { useState } from "react";
import { studentDashboardContent } from "@/config/content";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, Flame, Clock, Calendar, CheckCircle, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

export default function StudentDashboard() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">{studentDashboardContent.greeting("Rahul")}</h1>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-orange-500/10 text-orange-500 px-3 py-1 rounded-full border border-orange-500/20">
            <Flame className="h-4 w-4 fill-orange-500" />
            <span className="font-bold text-sm">1 Day Streak</span>
          </div>
          <Button>Resume Learning</Button>
        </div>
      </div>

      {/* Hero Section: Next Lesson */}
      <Card className="border-l-4 border-l-primary bg-gradient-to-r from-card to-primary/5">
        <div className="flex flex-col md:flex-row gap-6 p-6">
          <div className="h-40 w-full md:w-64 rounded-xl bg-slate-800 flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
            <PlayCircle className="h-12 w-12 text-white opacity-80 group-hover:scale-110 transition-transform" />
          </div>
          <div className="flex flex-col justify-center space-y-2">
            <div className="flex items-center gap-2 text-primary text-sm font-medium">
              <Clock className="h-4 w-4" />
              <span>Start your first lesson</span>
            </div>
            <h3 className="text-2xl font-bold">Generative AI Fundamentals: Introduction</h3>
            <p className="text-muted-foreground max-w-xl">Learn the basics of LLMs, prompts, and how AI is reshaping the world.</p>
            <div className="pt-2">
              <Button size="sm" className="gap-2" asChild>
                <Link href="/student/courses/1/learn">
                  Start Lesson 1
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses in Progress</CardTitle>
            <PlayCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <div className="w-full bg-secondary/20 h-2 rounded-full mt-2">
              <div className="bg-primary h-2 rounded-full w-[10%]" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Modules</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">Just getting started!</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
            <div className="h-4 w-4 text-yellow-500">★</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">Welcome Badge</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Goal</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0m / 60m</div>
            <p className="text-xs text-muted-foreground">Let's go!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Learning Activity</CardTitle>
            <CardDescription>Your study time over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed text-muted-foreground bg-muted/20">
              No activity yet. Start learning to see analytics!
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recommended for You</CardTitle>
            <CardDescription>Based on your goal: <strong>Job Placement</strong></CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    <PlayCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Tech Interview Prep: System Design</p>
                    <p className="text-xs text-muted-foreground">4hr Course • Dr. Rao</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full text-xs">Browse Full Catalog</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Dialog open={showWelcome} onOpenChange={setShowWelcome}>
        <DialogContent className="bg-background border-white/10 sm:max-w-md text-white">
          <DialogHeader>
            <div className="mx-auto bg-primary/20 p-4 rounded-full mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <DialogTitle className="text-center text-2xl">Welcome to Aiviio, Rahul!</DialogTitle>
            <DialogDescription className="text-center pt-2">
              We've customized your learning path based on your profile. Your goal is <strong>Job Placement</strong>, so we've prioritized hands-on projects and interview prep.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                1
              </div>
              <div className="text-sm">
                <p className="font-medium text-white">Complete your profile</p>
                <p className="text-muted-foreground text-xs">Add your skills and Github link.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
              <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                2
              </div>
              <div className="text-sm">
                <p className="font-medium text-white">Start your first course</p>
                <p className="text-muted-foreground text-xs">Dive into GenAI Fundamentals.</p>
              </div>
            </div>
          </div>
          <DialogFooter className="sm:justify-center">
            <Button className="w-full" onClick={() => setShowWelcome(false)}>
              Let's Get Started
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
