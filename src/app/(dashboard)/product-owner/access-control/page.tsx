"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Key, ShieldAlert, Lock, Unlock, History, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const logs = [
    { action: "Role Modified", user: "Super Admin", target: "Admin Two", date: "1h ago", details: "Changed level from Support to Content Manager" },
    { action: "Login Blocked", user: "System", target: "Malicious_IP_44", date: "3h ago", details: "Failed login attempts exceeded limit (5)" },
    { action: "Settings Updated", user: "Super Admin", target: "Global Settings", date: "5h ago", details: "Modified platform-wide cache TTL" },
];

export default function AccessControl() {
    return (
        <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-500">
            <div>
                <h1 className="text-3xl font-bold flex items-center gap-2">
                    <Key className="h-8 w-8 text-primary" />
                    Access Control & Security
                </h1>
                <p className="text-muted-foreground">Manage global role permissions and monitor security audit logs.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Permission Toggles */}
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Lock className="h-5 w-5 text-primary" />
                            Global Permissions
                        </CardTitle>
                        <CardDescription>Platform-wide feature flags and access locks.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
                            <div className="space-y-0.5">
                                <p className="font-medium">Maintainance Mode</p>
                                <p className="text-xs text-muted-foreground">Lock all student and tutor access during updates.</p>
                            </div>
                            <Switch />
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
                            <div className="space-y-0.5">
                                <p className="font-medium">New Registrations</p>
                                <p className="text-xs text-muted-foreground">Allow new students to create accounts.</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
                            <div className="space-y-0.5">
                                <p className="font-medium">Course Submissions</p>
                                <p className="text-xs text-muted-foreground">Allow tutors to submit new courses for approval.</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </CardContent>
                </Card>

                {/* Audit Log Snippet */}
                <Card className="glass-card border-0">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="space-y-1">
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5 text-primary" />
                                Audit Logs
                            </CardTitle>
                            <CardDescription>Recent administrative actions.</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8 text-xs">View Full Audit</Button>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="space-y-px">
                            {logs.map((log, i) => (
                                <div key={i} className="p-4 flex flex-col gap-1 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                                    <div className="flex justify-between items-center">
                                        <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-tighter">
                                            {log.action}
                                        </Badge>
                                        <span className="text-[10px] text-muted-foreground">{log.date}</span>
                                    </div>
                                    <p className="text-sm font-medium">{log.details}</p>
                                    <p className="text-xs text-muted-foreground">By: <span className="text-foreground">{log.user}</span> • Target: <span className="text-foreground">{log.target}</span></p>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Extreme Actions */}
            <Card className="border-red-500/20 bg-red-500/5">
                <CardHeader>
                    <CardTitle className="text-red-400 flex items-center gap-2">
                        <ShieldAlert className="h-5 w-5" />
                        Extreme Actions
                    </CardTitle>
                    <CardDescription className="text-red-400/60">Use with extreme caution. These actions are non-reversible.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    <Button variant="destructive" className="gap-2 shadow-lg shadow-red-500/20">
                        Clear Platform Cache
                    </Button>
                    <Button variant="outline" className="gap-2 border-red-500/20 hover:bg-red-500/10 text-red-500">
                        <RotateCcw className="h-4 w-4" /> Reset All API Keys
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
