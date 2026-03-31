"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { tutorEarningsContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import { DollarSign, TrendingUp, Download, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function EarningsPage() {
    const transactions = [
        { id: 1, type: "Course Sale", date: "Jan 12, 2024", amount: "+$299.00", status: "Completed", student: "Rahul V." },
        { id: 2, type: "Course Sale", date: "Jan 12, 2024", amount: "+$149.00", status: "Completed", student: "Emily D." },
        { id: 3, type: "Payout", date: "Jan 01, 2024", amount: "-$4,500.00", status: "Processed", student: "Aiviio Platform" },
        { id: 4, type: "Course Sale", date: "Dec 30, 2023", amount: "+$299.00", status: "Completed", student: "Michael S." },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">{tutorEarningsContent.heading}</h1>
                    <p className="text-muted-foreground">Track your revenue and withdrawal history.</p>
                </div>
                <Button variant="outline" className="border-white/10">
                    <Download className="mr-2 h-4 w-4" /> Download Statement
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="glass-card border-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-green-400">Total Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">$45,231</div>
                        <div className="flex items-center mt-1 text-xs text-green-500">
                            <TrendingUp className="mr-1 h-3 w-3" /> +20.1% vs last month
                        </div>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pending Payout</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">$2,140</div>
                        <div className="text-xs text-muted-foreground mt-1">Scheduled for Jan 15</div>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Average per Student</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">$18.50</div>
                        <div className="flex items-center mt-1 text-xs text-red-400">
                            <ArrowDownRight className="mr-1 h-3 w-3" /> -1.2% vs last month
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle>Recent Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {transactions.map((tx) => (
                                <div key={tx.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-full ${tx.type === 'Payout' ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                            <DollarSign className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <div className="font-medium">{tx.type}</div>
                                            <div className="text-xs text-muted-foreground">{tx.date} • {tx.student}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={`font-bold ${tx.type === 'Payout' ? 'text-white' : 'text-green-500'}`}>{tx.amount}</div>
                                        <Badge variant="secondary" className="text-[10px] h-5 bg-white/5">{tx.status}</Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card border-0">
                    <CardHeader>
                        <CardTitle>Payout Method</CardTitle>
                        <CardDescription>Managed via Stripe Connect</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-4 p-4 rounded-lg border border-white/10 bg-white/5">
                            <div className="h-8 w-12 bg-white rounded flex items-center justify-center">
                                <span className="font-bold text-black text-xs">BANK</span>
                            </div>
                            <div>
                                <div className="font-medium">Chase Bank **** 4242</div>
                                <div className="text-xs text-muted-foreground">Primary Method</div>
                            </div>
                        </div>
                        <Button className="w-full" variant="outline">Manage Payout Settings</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
