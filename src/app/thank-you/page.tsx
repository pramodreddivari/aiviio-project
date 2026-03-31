
"use client";

import { motion } from "framer-motion";
import { Check, Home, MoveRight, Mail, Calendar } from "lucide-react";

// HMR fix
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Suspense, useEffect } from "react";
import { gradientPresets } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function ThankYouContent() {
    const router = useRouter();

    useEffect(() => {
        const timer = setTimeout(() => {
            router.push("/");
        }, 10000); // 10 seconds
        return () => clearTimeout(timer);
    }, [router]);

    return (
        <main className="min-h-screen bg-slate-50/50 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
            {/* Background Decor - Matching standard page feel */}
            <div className="absolute top-[-20%] right-[0%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={cn(
                    "glass-card p-8 md:p-12 rounded-[2.5rem] w-full max-w-lg text-center relative overflow-hidden shadow-2xl shadow-slate-200/50 border-white/40",
                    "flex flex-col items-center"
                )}
            >
                {/* Success Icon - Using Brand Primary Color */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-8 shadow-lg shadow-primary/30"
                >
                    <Check className="w-10 h-10 text-primary-foreground stroke-[3px]" />
                </motion.div>

                <h1 className={cn("text-3xl md:text-4xl font-extrabold mb-4 tracking-tight text-foreground")}>
                    Payment Successful!
                </h1>

                <p className="text-muted-foreground text-base md:text-lg mb-10 leading-relaxed max-w-sm mx-auto">
                    Welcome aboard! We've sent your official access pass and schedule details directly to your email.
                </p>

                {/* Steps Card */}
                <div className="w-full grid gap-4 mb-10">
                    <div className="flex items-center gap-4 bg-background/80 p-4 rounded-2xl border border-border shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                            <Mail className="w-6 h-6 text-primary" />
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Confirmation</p>
                            <p className="text-sm font-bold text-foreground">Check Your Inbox</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 bg-background/80 p-4 rounded-2xl border border-border shadow-sm">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                            <Calendar className="w-6 h-6 text-primary" />
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Schedule</p>
                            <p className="text-sm font-bold text-foreground">Save the Date</p>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 w-full">
                    <Link href="/" className="w-full">
                        <div className={cn(
                            buttonVariants({ variant: "default", size: "lg" }),
                            "w-full h-14 rounded-2xl font-bold text-base shadow-lg"
                        )}>
                            <Home className="w-5 h-5 mr-2" /> Back to Home
                        </div>
                    </Link>

                    <Link href="https://wa.me/917411111198" className="w-full">
                        <div className={cn(
                            buttonVariants({ variant: "outline", size: "lg" }),
                            "w-full h-14 rounded-2xl border-2 font-bold bg-background hover:bg-muted"
                        )}>
                            Join Community
                        </div>
                    </Link>
                </div>
            </motion.div>

            <p className="mt-8 text-slate-400 text-xs font-medium uppercase tracking-widest animate-pulse">
                Redirecting in 10 seconds...
            </p>
        </main>
    );
}

export default function ThankYouPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-slate-50/50" />}>
            <ThankYouContent />
        </Suspense>
    );
}
