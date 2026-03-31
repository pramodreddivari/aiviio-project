"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { studentCatalogContent } from "@/config/content";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, BookOpen, Clock, Star, Filter } from "lucide-react";

const categories = [
  "All", "AI & Machine Learning", "Web Development", "Data Science", "Cloud Computing"
];

const courses = [
  {
    id: 1,
    title: "Generative AI Fundamentals",
    instructor: "Dr. Sarah Chen",
    rating: 4.9,
    students: "12k",
    duration: "4 weeks",
    level: "Beginner",
    category: "AI & Machine Learning",
    image: "/course-genai.jpg", // Placeholder
    tags: ["LLMs", "Prompt Engineering"]
  },
  {
    id: 2,
    title: "Full Stack Next.js 14",
    instructor: "Mike T.",
    rating: 4.8,
    students: "8.5k",
    duration: "8 weeks",
    level: "Intermediate",
    category: "Web Development",
    tags: ["React", "TypeScript", "Tailwind"]
  },
  {
    id: 3,
    title: "Python for Data Science",
    instructor: "Priya K.",
    rating: 4.7,
    students: "15k",
    duration: "6 weeks",
    level: "Beginner",
    category: "Data Science",
    tags: ["Python", "Pandas", "NumPy"]
  },
  {
    id: 4,
    title: "AWS Solutions Architect",
    instructor: "Cloud Guru Team",
    rating: 4.9,
    students: "5k",
    duration: "10 weeks",
    level: "Advanced",
    category: "Cloud Computing",
    tags: ["AWS", "Cloud", "Architecture"]
  },
  {
    id: 5,
    title: "Advanced React Patterns",
    instructor: "Dan S.",
    rating: 4.8,
    students: "3k",
    duration: "3 weeks",
    level: "Advanced",
    category: "Web Development",
    tags: ["React", "Performance"]
  },
  {
    id: 6,
    title: "LangChain for Production",
    instructor: "Harrison C.",
    rating: 4.9,
    students: "6k",
    duration: "5 weeks",
    level: "Intermediate",
    category: "AI & Machine Learning",
    tags: ["LangChain", "LLMs"]
  }
];

export default function BrowseCatalogPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{studentCatalogContent.heading}</h1>
          <p className="text-muted-foreground">Explore thousands of courses to boost your career.</p>
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses, skills, or instructors..."
              className="pl-8 bg-white/5 border-white/10"
            />
          </div>
          <Button variant="outline" size="icon" className="border-white/10">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="All" className="w-full">
        <TabsList className="bg-transparent p-0 flex flex-wrap gap-2 h-auto">
          {categories.map(cat => (
            <TabsTrigger
              key={cat}
              value={cat}
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground bg-white/5 border border-white/10 rounded-full px-4 py-2 h-9"
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="glass-card border-0 flex flex-col overflow-hidden hover:ring-1 hover:ring-primary/50 transition-all group cursor-pointer">
              <div className="h-40 bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 relative">
                {/* Placeholder generic pattern */}
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-30" />
                <Badge className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border-0">
                  {course.level}
                </Badge>
              </div>
              <CardHeader className="space-y-1">
                <div className="text-xs text-primary font-medium">{course.category}</div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.title}</CardTitle>
                <CardDescription>{course.instructor}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="flex flex-wrap gap-2 mb-4">
                  {course.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-white/5 hover:bg-white/10">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-bold text-sm">{course.rating}</span>
                  <span className="text-muted-foreground text-xs ml-1">({course.students})</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {course.duration}
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Tabs>
    </div>
  );
}
