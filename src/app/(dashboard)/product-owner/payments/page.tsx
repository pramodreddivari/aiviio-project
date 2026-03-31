"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CreditCard, Search, ArrowUpRight, ArrowDownRight, Download, Filter, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const transactions = [
    { id: "TXN_001", user: "Rahul V.", course: "Generative AI Masterclass", amount: "₹1,199", status: "Success", date: "2m ago" },
    { id: "TXN_002", user: "Sarah J.", course: "GitHub Copilot Training", amount: "₹2,499", status: "Success", date: "15m ago" },
    { id: "TXN_003", user: "Mike T.", course: "Generative AI Masterclass", amount: "₹1,199", status: "Failed", date: "45m ago" },
    { id: "TXN_004", user: "Priya K.", course: "Advanced AI Architect", amount: "₹9,999", status: "Success", date: "1h ago" },
];

export default function PaymentManagement() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <CreditCard className="h-8 w-8 text-primary" />
                        Financial Overview
                    </h1>
                    <p className="text-muted-foreground">Monitor platform revenue and Razorpay transaction status.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" /> Download Report
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Daily Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹72,450</div>
                        <p className="text-xs text-green-500 font-medium flex items-center gap-1 mt-1">
                            <ArrowUpRight className="h-3 w-3" /> +12% from yesterday
                        </p>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Refund Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0.8%</div>
                        <p className="text-xs text-green-500 font-medium flex items-center gap-1 mt-1">
                            <ArrowDownRight className="h-3 w-3" /> -0.2% from last week
                        </p>
                    </CardContent>
                </Card>
                <Card className="glass-card border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Order Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹1,850</div>
                        <p className="text-xs text-muted-foreground mt-1">Steady performance</p>
                    </CardContent>
                </Card>
            </div>

            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input placeholder="Search transactions by ID, user, or course..." className="pl-10" />
                </div>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" /> Filters
                </Button>
            </div>

            <Card className="glass-card border-0 overflow-hidden">
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-white/5 bg-white/5">
                                    <th className="p-4 text-sm font-semibold">Transaction ID</th>
                                    <th className="p-4 text-sm font-semibold">User & Course</th>
                                    <th className="p-4 text-sm font-semibold">Amount</th>
                                    <th className="p-4 text-sm font-semibold">Status</th>
                                    <th className="p-4 text-sm font-semibold text-right">Razorpay</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {transactions.map((txn, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="p-4 font-mono text-xs text-muted-foreground">
                                            {txn.id}
                                        </td>
                                        <td className="p-4">
                                            <div>
                                                <p className="font-medium text-sm">{txn.user}</p>
                                                <p className="text-xs text-muted-foreground">{txn.course}</p>
                                            </div>
                                        </td>
                                        <td className="p-4 font-bold text-sm">
                                            {txn.amount}
                                        </td>
                                        <td className="p-4">
                                            <Badge
                                                variant={txn.status === "Success" ? "default" : "destructive"}
                                                className="text-[10px]"
                                            >
                                                {txn.status}
                                            </Badge>
                                            <span className="text-[10px] text-muted-foreground ml-2">{txn.date}</span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <Button variant="ghost" size="sm" className="h-8 gap-2 text-xs">
                                                View <ExternalLink className="h-3 w-3" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
