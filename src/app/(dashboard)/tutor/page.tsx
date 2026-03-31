import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { tutorDashboardContent } from "@/config/content";
import { DollarSign, Users, BookOpen, TrendingUp, Plus, Video, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function TutorDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{tutorDashboardContent.greeting("Dr. Chen")}</h1>
          <p className="text-muted-foreground">Here's what's happening with your courses today.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-white/10 hover:bg-white/5">Download Report</Button>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/tutor/courses/create">
              <Plus className="mr-2 h-4 w-4" /> Create New Course
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 overflow-x-auto pb-2">
        <Button variant="secondary" className="glass-card border-0 hover:bg-white/10 h-auto py-4 flex-col gap-2 min-w-[120px]">
          <Video className="h-6 w-6 text-blue-400" />
          <span>Go Live</span>
        </Button>
        <Button variant="secondary" className="glass-card border-0 hover:bg-white/10 h-auto py-4 flex-col gap-2 min-w-[120px]">
          <MessageSquare className="h-6 w-6 text-green-400" />
          <span>Messages</span>
        </Button>
        <Button variant="secondary" className="glass-card border-0 hover:bg-white/10 h-auto py-4 flex-col gap-2 min-w-[120px]">
          <BookOpen className="h-6 w-6 text-purple-400" />
          <span>Review</span>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-green-500">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Students</CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-blue-500">+180.1% from last month</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 new this month</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-0">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Course Rating</CardTitle>
            <TrendingUp className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.8</div>
            <p className="text-xs text-muted-foreground">Based on 320 reviews</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 glass-card border-0">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly earnings performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex h-[300px] items-center justify-center rounded-md bg-white/5 border border-dashed border-white/10 text-muted-foreground">
              [Revenue Chart Placeholder]
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3 glass-card border-0">
          <CardHeader>
            <CardTitle>Recent Enrollments</CardTitle>
            <CardDescription>Latest students joining your courses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Rahul V.", course: "Advanced Copilot", img: "/avatars/01.png" },
                { name: "Emily D.", course: "GenAI Basics", img: "/avatars/02.png" },
                { name: "Michael S.", course: "LLM Fine-tuning", img: "/avatars/03.png" },
                { name: "Priya K.", course: "Advanced Copilot", img: "/avatars/04.png" }
              ].map((student, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-9 w-9 border border-white/10">
                      <AvatarImage src={student.img} />
                      <AvatarFallback>{student.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{student.name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{student.course}</p>
                    </div>
                  </div>
                  <div className="text-sm font-bold text-green-400">+$299</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
