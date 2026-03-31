"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { studentAchievementsContent } from "@/config/content";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Award, Star, Zap, Lock, Trophy, Target } from "lucide-react";

const earnedBadges = [
    { id: 1, name: "Early Adopter", description: "Joined Aiviio during beta preview.", icon: Star, color: "text-yellow-500", date: "Oct 2023" },
    { id: 2, name: "Fast Learner", description: "Completed first module in 2 days.", icon: Zap, color: "text-blue-500", date: "Jan 2024" },
    { id: 3, name: "Code Warrior", description: "Submitted 10 coding assignments.", icon: Target, color: "text-red-500", date: "Jan 2024" }
];

const lockedBadges = [
    { id: 4, name: "AI Master", description: "Complete the entire GenAI track.", progress: 35, total: 100 },
    { id: 5, name: "Social Butterfly", description: "Participate in 5 group sessions.", progress: 1, total: 5 },
    { id: 6, name: "Mentor Material", description: "Help 10 peers in discussions.", progress: 2, total: 10 }
];

export default function AchievementsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-foreground">{studentAchievementsContent.heading} & Rewards</h1>
                <p className="text-muted-foreground">Showcase your progress and milestones.</p>
            </div>

            {/* Hero Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="glass-card border-0 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border-yellow-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium text-yellow-500 flex items-center gap-2">
                            <Trophy className="h-5 w-5" /> Total Points
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">1,250</div>
                        <p className="text-sm text-yellow-500/80 mt-1">Level 5 Scholar</p>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium text-blue-400 flex items-center gap-2">
                            <Award className="h-5 w-5" /> Badges Earned
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">{earnedBadges.length}</div>
                        <p className="text-sm text-muted-foreground mt-1">Top 15%</p>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium text-green-400 flex items-center gap-2">
                            <Target className="h-5 w-5" /> Current Streak
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">12 Days</div>
                        <p className="text-sm text-muted-foreground mt-1">Personal Best: 14 Days</p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="earned" className="w-full">
                <TabsList className="bg-white/5 border border-white/10">
                    <TabsTrigger value="earned">Earned Badges</TabsTrigger>
                    <TabsTrigger value="locked">Challenges</TabsTrigger>
                </TabsList>

                <TabsContent value="earned" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {earnedBadges.map((badge) => {
                            const Icon = badge.icon;
                            return (
                                <Card key={badge.id} className="glass-card border-0 flex flex-col items-center text-center p-6 hover:bg-white/5 transition-all group">
                                    <div className={`h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${badge.color}`}>
                                        <Icon className="h-8 w-8" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">{badge.name}</h3>
                                    <p className="text-sm text-muted-foreground mb-4">{badge.description}</p>
                                    <Badge variant="secondary" className="bg-white/10">{badge.date}</Badge>
                                </Card>
                            );
                        })}
                    </div>
                </TabsContent>

                <TabsContent value="locked" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {lockedBadges.map((badge) => (
                            <Card key={badge.id} className="glass-card border-0 relative overflow-hidden opacity-80 hover:opacity-100 transition-opacity">
                                <div className="absolute top-4 right-4 text-muted-foreground">
                                    <Lock className="h-5 w-5" />
                                </div>
                                <CardContent className="p-6">
                                    <div className="flex gap-4 items-center mb-4">
                                        <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center grayscale">
                                            <Trophy className="h-6 w-6 text-muted-foreground" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{badge.name}</h3>
                                            <p className="text-sm text-muted-foreground">{badge.description}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-sm">
                                            <span>Progress</span>
                                            <span>{badge.progress} / {badge.total}</span>
                                        </div>
                                        <Progress value={(badge.progress / badge.total) * 100} className="h-2" />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
