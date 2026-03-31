"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { adminContentContent } from "@/config/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, CheckCircle2, Clock, MessageSquare, ShieldAlert } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const flaggedContent = [
  {
    id: 1,
    type: "Review",
    author: "user_123",
    content: "This course is absolute garbage! I want my money back NOW! SCAM!",
    reason: "Harassment/Abuse",
    severity: "High",
    date: "10 mins ago"
  },
  {
    id: 2,
    type: "Comment",
    author: "spambot_99",
    content: "Cheap meds at pharmacy-online.com click here!!!",
    reason: "Spam",
    severity: "Medium",
    date: "1 hour ago"
  },
  {
    id: 3,
    type: "Project",
    author: "dev_student",
    content: "Submission: AI Image Gen. [Contains NSFW image in portfolio]",
    reason: "Inappropriate Content",
    severity: "Critical",
    date: "2 hours ago"
  }
];

export default function ContentModerationPage() {
  return (
    <div className="space-y-6" suppressHydrationWarning>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Content Moderation</h2>
          <p className="text-muted-foreground">Review and action flagged community content.</p>
        </div>
        <div className="flex gap-2">
          <Badge variant="outline" className="h-8 border-red-500/50 text-red-500 gap-1 pl-1 pr-2">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            3 Critical Items
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* Left: Queue Stats */}
        <div className="space-y-4">
          <Card className="glass-card border-0">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">Total items in queue</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0 bg-green-500/5 border-green-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-500">Auto-Resolved</CardTitle>
            </CardHeader>
            <CardContent>
              <h1 className="text-3xl font-bold text-foreground">{adminContentContent.heading}</h1>
              <p className="text-xs text-muted-foreground">This week by AI review</p>
            </CardContent>
          </Card>
        </div>

        {/* Right: Moderation Feed */}
        <div className="md:col-span-3">
          <Tabs defaultValue="pending" className="w-full" suppressHydrationWarning>
            <TabsList className="bg-white/5 border border-white/10 w-full justify-start">
              <TabsTrigger value="pending">Pending (12)</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
              <TabsTrigger value="ignored">Ignored</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-4">
              <div className="grid gap-4">
                {flaggedContent.map((item) => (
                  <Card key={item.id} className="glass-card border-0 hover:bg-white/5 transition-colors">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant={item.severity === 'Critical' ? 'destructive' : 'secondary'}>
                            {item.severity} Risk
                          </Badge>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {item.date}
                          </span>
                        </div>
                        <Badge variant="outline" className="border-white/10">{item.reason}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-black/40 p-4 rounded-md border border-white/5 font-mono text-sm text-muted-foreground break-words relative">
                        <div className="absolute top-2 right-2 text-[10px] text-white/30 uppercase tracking-widest">{item.type}</div>
                        "{item.content}"
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ShieldAlert className="h-4 w-4" />
                          Flagged by <strong>AutoMod v2.0</strong>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost" className="hover:text-red-400 hover:bg-red-400/10">Delete Content</Button>
                          <Button size="sm" variant="ghost" className="hover:text-amber-400 hover:bg-amber-400/10">Warn User</Button>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                            <CheckCircle2 className="mr-2 h-4 w-4" /> Approve
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
