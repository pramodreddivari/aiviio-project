"use client";

import { useState } from "react";
import { adminSettingsContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Save, Shield, Bell, Database, Terminal, Activity } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function SettingsPage() {
    const handlePurgeCache = () => {
        console.log("Cache purged");
        // Cache purge logic would go here
    };

    const dummyLogs = [
        "[2024-01-20 10:23:45] [INFO] Server started on port 3000",
        "[2024-01-20 10:23:46] [INFO] Database connection established (pool=5)",
        "[2024-01-20 10:24:01] [INFO] Cron job 'daily_digest' scheduled",
        "[2024-01-20 10:25:12] [WARN] High memory usage detected in worker #3",
        "[2024-01-20 10:25:15] [INFO] User 'admin' logged in from 192.168.1.1",
        "[2024-01-20 10:26:30] [INFO] API Request: GET /api/v1/users/stats (200 OK)",
        "[2024-01-20 10:28:45] [ERROR] Payment gateway webhook failed: Timeout",
        "[2024-01-20 10:28:46] [INFO] Retrying webhook delivery (attempt 1/3)...",
        "[2024-01-20 10:29:00] [INFO] Webhook delivery successful",
        "[2024-01-20 10:30:00] [INFO] Running scheduled backup...",
        "[2024-01-20 10:30:05] [INFO] Backup completed successfully (size=45MB)",
        "[2024-01-20 10:32:11] [INFO] User 'student_55' completed lesson 'Intro to AI'",
        "[2024-01-20 10:35:22] [WARN] Rate limit approached for IP 10.0.0.55",
        "[2024-01-20 10:40:00] [INFO] Cache invalidation triggered by system",
        "[2024-01-20 10:41:23] [INFO] New user registration: 'new_dev_99'",
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">{adminSettingsContent.heading}</h2>
                <p className="text-muted-foreground">Configure global system parameters and preferences.</p>
            </div>

            <Tabs defaultValue="general" className="w-full" suppressHydrationWarning>
                <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="security">Security</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                    <TabsTrigger value="system">System</TabsTrigger>
                </TabsList>

                <TabsContent value="general" className="space-y-4 mt-6">
                    <Card className="glass-card border-0">
                        <CardHeader>
                            <CardTitle>Platform Information</CardTitle>
                            <CardDescription>Visible to all users on the site footer/meta.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2">
                                <Label>Platform Name</Label>
                                <Input defaultValue="Aiviio" className="bg-white/5 border-white/10" />
                            </div>
                            <div className="grid gap-2">
                                <Label>Support Email</Label>
                                <Input defaultValue="help@aiviio.com" className="bg-white/5 border-white/10" />
                            </div>
                            <Button>
                                <Save className="mr-2 h-4 w-4" /> Save Changes
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-4 mt-6">
                    <Card className="glass-card border-0">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Shield className="h-5 w-5 text-primary" />
                                <CardTitle>Access Control</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Public Registration</Label>
                                    <p className="text-sm text-muted-foreground">Allow new users to sign up freely.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Require Email Verification</Label>
                                    <p className="text-sm text-muted-foreground">Force email check before login.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Two-Factor Auth (2FA)</Label>
                                    <p className="text-sm text-muted-foreground">Enforce 2FA for Admin roles.</p>
                                </div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="notifications" className="space-y-4 mt-6">
                    <Card className="glass-card border-0">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Bell className="h-5 w-5 text-primary" />
                                <CardTitle>Email Notifications</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>New User Alerts</Label>
                                    <p className="text-sm text-muted-foreground">Email admin when someone signs up.</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>System Updates</Label>
                                    <p className="text-sm text-muted-foreground">Receive weekly platform health reports.</p>
                                </div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="system" className="space-y-4 mt-6">
                    <Card className="glass-card border-0">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Activity className="h-5 w-5 text-blue-400" />
                                <CardTitle>System Health & Logs</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Server Logs</Label>
                                    <p className="text-sm text-muted-foreground">View real-time mock server logs.</p>
                                </div>
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="outline" size="sm">
                                            <Terminal className="mr-2 h-4 w-4" /> View Logs
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="bg-background border-white/10 sm:max-w-[800px]">
                                        <DialogHeader>
                                            <DialogTitle className="flex items-center gap-2">
                                                <Terminal className="h-5 w-5" /> Server Logs
                                            </DialogTitle>
                                            <DialogDescription>
                                                Live tail of system events and errors.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <ScrollArea className="h-[400px] w-full rounded-md border border-white/10 bg-black/50 p-4 font-mono text-sm">
                                            <div className="space-y-1">
                                                {dummyLogs.map((log, i) => (
                                                    <div key={i} className={`
                                                ${log.includes('[ERROR]') ? 'text-red-400' :
                                                            log.includes('[WARN]') ? 'text-amber-400' : 'text-green-400'}
                                            `}>
                                                        <span className="opacity-50 mr-2">$</span>
                                                        {log}
                                                    </div>
                                                ))}
                                                <div className="animate-pulse text-green-400">
                                                    <span className="opacity-50 mr-2">$</span>
                                                    _
                                                </div>
                                            </div>
                                        </ScrollArea>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="glass-card border-0 border-red-500/20">
                        <CardHeader>
                            <div className="flex items-center gap-2">
                                <Database className="h-5 w-5 text-red-400" />
                                <CardTitle className="text-red-400">Danger Zone</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                <div className="space-y-0.5">
                                    <Label>Purge System Cache</Label>
                                    <p className="text-sm text-muted-foreground">Clear Redis and CDN caches immediately.</p>
                                </div>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button variant="destructive" size="sm">Purge All</Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent className="bg-background border-white/10">
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action will clear all server-side caches (Redis) and CDN caches. This may result in temporary performance degradation while caches rebuild.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel className="border-white/10 hover:bg-white/5">Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={handlePurgeCache} className="bg-red-500 hover:bg-red-600 text-white border-0">
                                                Yes, Purge Cache
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label>Maintenance Mode</Label>
                                    <p className="text-sm text-muted-foreground">Take the site offline for updates.</p>
                                </div>
                                <Switch />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
