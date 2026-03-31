"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { adminAnalyticsContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Download, RefreshCw } from "lucide-react";

const data = [
    { name: "Jan", revenue: 4000, students: 240 },
    { name: "Feb", revenue: 3000, students: 139 },
    { name: "Mar", revenue: 2000, students: 980 },
    { name: "Apr", revenue: 2780, students: 390 },
    { name: "May", revenue: 1890, students: 480 },
    { name: "Jun", revenue: 2390, students: 380 },
    { name: "Jul", revenue: 3490, students: 430 },
];

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{adminAnalyticsContent.heading}</h1>
                    <p className="text-muted-foreground">Deep dive into user behavior and revenue metrics.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                        <RefreshCw className="mr-2 h-4 w-4" /> Refresh
                    </Button>
                    <Button variant="outline" size="sm">
                        <Download className="mr-2 h-4 w-4" /> Export Report
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">Avg. Engagement Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24m 12s</div>
                        <p className="text-xs text-muted-foreground">
                            <span className="text-green-500 font-medium">↑ 12%</span> vs last month
                        </p>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">Course Completion Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">68.4%</div>
                        <p className="text-xs text-muted-foreground">
                            <span className="text-green-500 font-medium">↑ 4%</span> vs last month
                        </p>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2.1%</div>
                        <p className="text-xs text-muted-foreground">
                            <span className="text-red-500 font-medium">↓ 0.5%</span> vs last month (Good)
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
                {/* Revenue Chart */}
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle>Revenue & Growth</CardTitle>
                        <CardDescription>Monthly revenue vs student acquisition</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                                    <XAxis
                                        dataKey="name"
                                        stroke="var(--muted-foreground)"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <YAxis
                                        stroke="var(--muted-foreground)"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `$${value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)', borderRadius: '8px' }}
                                        itemStyle={{ color: 'var(--foreground)' }}
                                    />
                                    <Bar dataKey="revenue" fill="currentColor" radius={[4, 4, 0, 0]} className="fill-primary" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Retention / Cohort Placeholder */}
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle>Geographic Distribution</CardTitle>
                        <CardDescription>Where are your students learning from?</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center">
                        <div className="flex flex-col items-center justify-center text-center h-[300px] text-muted-foreground">
                            <div className="h-40 w-40 rounded-full border-4 border-white/10 border-t-primary animate-spin mb-4" />
                            Running geospatial analysis...
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
