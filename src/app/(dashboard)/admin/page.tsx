"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import { adminDashboardContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  CreditCard,
  Users,
  AlertCircle,
  ShieldAlert,
  Server,
  Zap,
  Globe,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Terminal
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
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

const alerts = [
  { id: 1, type: "critical", message: "High latency detected in AP-South-1", time: "2m ago" },
  { id: 2, type: "warning", message: "Payment gateway webhook failure rate > 1%", time: "15m ago" },
  { id: 3, type: "info", message: "Daily backup completed successfully", time: "1h ago" },
];

const recentUsers = [
  { name: "Rahul V.", role: "Student", plan: "Pro", status: "Active", joined: "2m ago" },
  { name: "Sarah J.", role: "Instructor", plan: "-", status: "Pending", joined: "12m ago" },
  { name: "Mike T.", role: "Student", plan: "Free", status: "Active", joined: "45m ago" },
  { name: "Priya K.", role: "Student", plan: "Pro", status: "Active", joined: "1h ago" },
];

export default function AdminDashboard() {

  const handlePurgeCache = () => {
    console.log("Cache purged");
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
    <div className="space-y-8">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent flex items-center gap-3">
            <ShieldAlert className="h-8 w-8 text-red-500" />
            Mission Control
          </h2>
          <p className="text-muted-foreground flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            System Operational • v2.4.0
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 border-border hover:bg-muted">
                <Server className="h-4 w-4" /> Server Logs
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

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" className="gap-2 shadow-lg shadow-red-500/20">
                <Zap className="h-4 w-4" /> Purge Cache
              </Button>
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
      </div>

      {/* Hero Stats - Glass Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card border-0 relative overflow-hidden group">
          <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium text-blue-400">Total Users</CardTitle>
            <Users className="h-4 w-4 text-blue-400" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">12,345</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <ArrowUpRight className="h-3 w-3 text-green-500" />
              <span className="text-green-500 font-medium">+15%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 relative overflow-hidden group">
          <div className="absolute inset-0 bg-green-500/5 group-hover:bg-green-500/10 transition-colors" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium text-green-400">Revenue (MRR)</CardTitle>
            <CreditCard className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">$45,231</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
              <ArrowUpRight className="h-3 w-3 text-green-500" />
              <span className="text-green-500 font-medium">+8%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 relative overflow-hidden group">
          <div className="absolute inset-0 bg-orange-500/5 group-hover:bg-orange-500/10 transition-colors" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium text-orange-400">Active Sessions</CardTitle>
            <Activity className="h-4 w-4 text-orange-400" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">892</div>
            <div className="w-full bg-white/10 h-1 mt-3 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full w-[65%] animate-pulse" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-0 relative overflow-hidden group">
          <div className="absolute inset-0 bg-red-500/5 group-hover:bg-red-500/10 transition-colors" />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
            <CardTitle className="text-sm font-medium text-red-400">Critical Issues</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-400" />
          </CardHeader>
          <CardContent className="relative">
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">

        {/* Real-time Map / Traffic Section */}
        <Card className="col-span-4 glass-card border-0 flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Live Traffic Map
            </CardTitle>
            <CardDescription>Real-time user activity by region</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 min-h-[300px] flex items-center justify-center relative">
            {/* Abstract Map Placeholder Visualization */}
            <div className="absolute inset-0 m-4 rounded-lg bg-black/40 border border-white/5 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-black to-black" />

              {/* Animated Dots simulating users */}
              <div className="absolute top-1/4 left-1/4 h-2 w-2 rounded-full bg-blue-500 animate-ping" />
              <div className="absolute top-1/2 left-1/2 h-2 w-2 rounded-full bg-blue-500 animate-ping" style={{ animationDelay: "1s" }} />
              <div className="absolute bottom-1/3 right-1/4 h-2 w-2 rounded-full bg-blue-500 animate-ping" style={{ animationDelay: "2s" }} />

              <span className="relative z-10 text-muted-foreground text-sm font-mono">[Interactive WebGL Map Placeholder]</span>
            </div>
          </CardContent>
        </Card>

        {/* Right Sidebar: Alerts & Recent Users */}
        <div className="col-span-3 space-y-6">

          {/* System Alerts */}
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base">System Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex gap-3 items-start p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className={cn("h-2 w-2 mt-2 rounded-full shrink-0",
                    alert.type === 'critical' ? 'bg-red-500' :
                      alert.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  )} />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Signups */}
          <Card className="glass-card border-0">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Recent Signups</CardTitle>
              <Button variant="ghost" size="sm" className="h-8 text-xs">View All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-1">
                {recentUsers.map((user, i) => (
                  <div key={i} className="flex items-center justify-between p-3 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xs font-bold border border-white/10">
                        {user.name.charAt(0)}
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <h1 className="text-3xl font-bold text-foreground">{adminDashboardContent.greeting}</h1>
                      </div>
                    </div>
                    <Badge variant={user.plan === 'Pro' ? 'default' : 'secondary'} className="text-[10px] h-5">
                      {user.plan}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
