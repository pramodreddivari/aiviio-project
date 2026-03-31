"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { productOwnerDashboardContent } from "@/config/content";
import {
    Users,
    DollarSign,
    Activity,
    ClipboardCheck,
    ArrowUpRight,
    Globe,
    ShieldAlert,
    BarChart3
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line
} from 'recharts';

const revenueData = [
    { name: 'Mon', revenue: 45000 },
    { name: 'Tue', revenue: 52000 },
    { name: 'Wed', revenue: 48000 },
    { name: 'Thu', revenue: 61000 },
    { name: 'Fri', revenue: 55000 },
    { name: 'Sat', revenue: 67000 },
    { name: 'Sun', revenue: 72000 },
];

const userStats = [
    { name: 'Admins', count: 12 },
    { name: 'Tutors', count: 85 },
    { name: 'Students', count: 14323 },
];

export default function ProductOwnerDashboard() {
    const { stats, greeting, subtitle } = productOwnerDashboardContent;

    const iconMap: any = {
        "dollar-sign": DollarSign,
        "users": Users,
        "activity": Activity,
        "clipboard-check": ClipboardCheck
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Welcome Header */}
            <div>
                <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-3">
                    <ShieldAlert className="h-8 w-8 text-indigo-500" />
                    {greeting}
                </h2>
                <p className="text-muted-foreground">{subtitle}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {Object.entries(stats).map(([key, stat]: [string, any]) => {
                    const Icon = iconMap[stat.icon];
                    return (
                        <Card key={key} className="glass-card border-0 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                                <Icon className="h-4 w-4 text-primary" />
                            </CardHeader>
                            <CardContent className="relative">
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                                    <span className="text-green-500 font-medium">+12.5%</span> this week
                                </p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Charts Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                {/* Revenue Chart */}
                <Card className="col-span-4 glass-card border-0">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="h-5 w-5 text-primary" />
                            Platform Revenue Trend
                        </CardTitle>
                        <CardDescription>Daily revenue aggregated from all course sales</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={revenueData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
                                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                        itemStyle={{ color: '#818cf8' }}
                                    />
                                    <Line type="monotone" dataKey="revenue" stroke="#818cf8" strokeWidth={3} dot={{ r: 4, fill: '#818cf8' }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* User Distribution Chart */}
                <Card className="col-span-3 glass-card border-0">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5 text-primary" />
                            User Distribution
                        </CardTitle>
                        <CardDescription>Breakdown by platform role</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full mt-4">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={userStats} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" horizontal={false} />
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} width={80} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                        contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                    />
                                    <Bar dataKey="count" fill="#818cf8" radius={[0, 4, 4, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Platform Health / Live Map */}
            <Card className="glass-card border-0">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Globe className="h-5 w-5 text-primary" />
                        Global Platform Reach
                    </CardTitle>
                    <CardDescription>Real-time traffic and server node status</CardDescription>
                </CardHeader>
                <CardContent className="h-[200px] flex items-center justify-center relative bg-black/40 rounded-xl border border-white/5 m-2 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-transparent to-transparent" />
                    <div className="flex flex-col items-center gap-4 relative z-10">
                        <div className="flex gap-2">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse delay-75" />
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse delay-150" />
                        </div>
                        <span className="text-sm font-mono text-muted-foreground">Infrastructure: ALL SYSTEMS OPERATIONAL</span>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
