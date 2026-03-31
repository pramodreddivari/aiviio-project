"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { profileContent } from "@/config/content";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Mail, Shield, MapPin, Globe, Camera, Save, CreditCard, Bell } from "lucide-react";

const studentData = {
    name: "Rahul V.",
    role: "Student • Job Seeker",
    initials: "RV",
    badges: ["Pro Member", "GenAI Enthusiast"],
    stats: [
        { label: "Courses", value: "12" },
        { label: "Certs", value: "4" }
    ],
    email: "rahul.v@example.com",
    avatar: "/avatars/01.png"
};

const tutorData = {
    name: "Dr. Sarah Chen",
    role: "Instructor • AI Researcher",
    initials: "SC",
    badges: ["Top Rated", "Verified Tutor"],
    stats: [
        { label: "Students", value: "2.4k" },
        { label: "Revenue", value: "$45k" }
    ],
    email: "sarah.chen@aiviio.com",
    avatar: "/avatars/05.png"
};

function ProfileContent() {
    const [isEditing, setIsEditing] = useState(false);
    const searchParams = useSearchParams();
    const defaultTab = searchParams.get("tab") || "details";
    const isTutor = searchParams.get("role") === "tutor";

    const profile = isTutor ? tutorData : studentData;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-foreground">{profileContent.heading}</h1>
                <p className="text-muted-foreground">Manage your personal information and account settings.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-[300px_1fr]">
                <Card className="glass-card border-0 h-fit">
                    <CardContent className="pt-6 text-center space-y-4">
                        <div className="relative inline-block">
                            <Avatar className="h-32 w-32 mx-auto border-4 border-primary/20">
                                <AvatarImage src={profile.avatar} />
                                <AvatarFallback className="text-4xl bg-gradient-to-br from-indigo-500 to-purple-500">{profile.initials}</AvatarFallback>
                            </Avatar>
                            <Button size="icon" variant="secondary" className="absolute bottom-0 right-0 rounded-full h-8 w-8 text-primary">
                                <Camera className="h-4 w-4" />
                            </Button>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold">{profile.name}</h3>
                            <p className="text-muted-foreground">{profile.role}</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2">
                            {profile.badges.map((badge, i) => (
                                <Badge key={i} variant={i === 0 ? "secondary" : "outline"} className={i === 0 ? "bg-primary/10 text-primary border-primary/20" : "border-white/10"}>
                                    {badge}
                                </Badge>
                            ))}
                        </div>

                        <div className="pt-4 grid grid-cols-2 gap-4 text-center border-t border-white/5">
                            {profile.stats.map((stat, i) => (
                                <div key={i}>
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <Tabs defaultValue={defaultTab} className="w-full">
                        <TabsList className="bg-white/5 border border-white/10 w-full justify-start">
                            <TabsTrigger value="details">Personal Details</TabsTrigger>
                            <TabsTrigger value="preferences">Preferences</TabsTrigger>
                            <TabsTrigger value="billing">Billing</TabsTrigger>
                        </TabsList>

                        <TabsContent value="details" className="space-y-4 mt-4">
                            <Card className="glass-card border-0">
                                <CardHeader>
                                    <CardTitle>Contact Information</CardTitle>
                                    <CardDescription>Update your public profile and private details.</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label>Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input defaultValue={profile.name} className="pl-9 bg-white/5 border-white/10" disabled={!isEditing} />
                                        </div>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label>Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input defaultValue={profile.email} className="pl-9 bg-white/5 border-white/10" disabled={!isEditing} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="grid gap-2">
                                            <Label>Location</Label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                <Input defaultValue="Bangalore, India" className="pl-9 bg-white/5 border-white/10" disabled={!isEditing} />
                                            </div>
                                        </div>
                                        <div className="grid gap-2">
                                            <Label>Portfolio / Website</Label>
                                            <div className="relative">
                                                <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                <Input defaultValue="github.com/rahulv" className="pl-9 bg-white/5 border-white/10" disabled={!isEditing} />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex justify-end">
                                        {isEditing ? (
                                            <div className="flex gap-2">
                                                <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                                                <Button onClick={() => setIsEditing(false)}>Save Changes</Button>
                                            </div>
                                        ) : (
                                            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="preferences" className="space-y-4 mt-4">
                            <Card className="glass-card border-0">
                                <CardHeader>
                                    <CardTitle>Notification Preferences</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                        <div className="flex items-center gap-3">
                                            <Bell className="h-5 w-5 text-primary" />
                                            <div>
                                                <div className="font-medium">Course Updates</div>
                                                <div className="text-xs text-muted-foreground">Receive emails about your course progress.</div>
                                            </div>
                                        </div>
                                        <div className="h-4 w-4 rounded-full bg-green-500 shadow-md shadow-green-500/50" />
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="billing" className="space-y-4 mt-4">
                            <Card className="glass-card border-0 bg-gradient-to-r from-indigo-900/20 to-purple-900/20">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <CreditCard className="h-5 w-5" /> Current Plan: Pro
                                    </CardTitle>
                                    <CardDescription>Your subscription renews on Feb 15, 2024.</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex items-center justify-between">
                                        <div className="text-2xl font-bold">$29<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                                        <Button variant="outline" className="border-white/10">Manage Subscription</Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}

export default function ProfilePage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center">Loading profile...</div>}>
            <ProfileContent />
        </Suspense>
    );
}
