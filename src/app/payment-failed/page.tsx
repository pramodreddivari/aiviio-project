"use client";

import { motion } from "framer-motion";
import { XCircle, Home, MessageCircle, AlertCircle, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

function PaymentFailedContent() {

    return (
        <main className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Background Decor - Red/Warning feel */}
            <div className="absolute top-[-20%] right-[0%] w-[500px] h-[500px] bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={cn(
                    "glass-card p-8 md:p-12 rounded-[2.5rem] w-full max-w-lg text-center relative overflow-hidden shadow-2xl shadow-rose-200/50 border border-white/60",
                    "flex flex-col items-center"
                )}
            >
                {/* Failure Icon - Destructive Color */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-24 h-24 rounded-full bg-destructive flex items-center justify-center mb-8 shadow-lg shadow-destructive/30"
                >
                    <XCircle className="w-10 h-10 text-destructive-foreground stroke-[3px]" />
                </motion.div>

                <h1 className={cn("text-3xl md:text-4xl font-extrabold mb-4 tracking-tight text-foreground")}>
                    Payment Failed
                </h1>

                <p className="text-muted-foreground text-base md:text-lg mb-10 leading-relaxed max-w-sm mx-auto">
                    We couldn't process your payment. Don't worry, no money was deducted. Please try again or contact support.
                </p>

                {/* Info Card */}
                <div className="w-full mb-10">
                    <div className="flex items-center gap-4 bg-background/80 p-4 rounded-2xl border border-destructive/20 shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                            <AlertCircle className="w-6 h-6 text-destructive" />
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Status</p>
                            <p className="text-sm font-bold text-foreground">Transaction Declined / Cancelled</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 w-full">
                    <Link href="/#courses" className="w-full">
                        <div className={cn(
                            buttonVariants({ variant: "default", size: "lg" }),
                            "w-full h-14 rounded-2xl font-bold text-base shadow-lg bg-primary hover:bg-primary/90"
                        )}>
                            <RefreshCcw className="w-5 h-5 mr-2" /> Try Again
                        </div>
                    </Link>

                    <Link href="https://wa.me/917411111198" className="w-full">
                        <div className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "w-full h-14 rounded-2xl border-2 font-bold bg-background hover:bg-muted"
                        )}>
                            Contact Support <MessageCircle className="w-5 h-5 ml-2" />
                        </div>
                    </Link>

                    <Link href="/" className="w-full mt-2">
                        <span className="text-sm text-muted-foreground hover:text-foreground font-semibold transition-colors">
                            Return to Home
                        </span>
                    </Link>
                </div>
            </motion.div>
        </main>
    );
}

export default function PaymentFailedPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-rose-50/50" />}>
            <PaymentFailedContent />
        </Suspense>
    );
}
