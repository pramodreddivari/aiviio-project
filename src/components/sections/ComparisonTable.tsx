"use client";

import { Check, X, MoveRight, ChevronRight } from "lucide-react";
import { comparisonContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { gradientPresets } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ComparisonTable() {
    return (
        <section id="comparison" className="py-16 md:py-24 bg-card/10 relative overflow-hidden border-y border-white/5">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-10 md:mb-16 space-y-4 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-black tracking-tight"
                    >
                        Make the <span className={gradientPresets.heading}>Smart Choice</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-sm md:text-lg text-muted-foreground font-medium"
                    >
                        Why settle for <span className="text-rose-400/80 underline decoration-wavy underline-offset-4">fragmented learning</span> when you can have a <span className="text-foreground font-bold">structured transformation</span>?
                    </motion.p>
                </div>

                {/* Mobile Scroll Hint */}
                <div className="lg:hidden flex justify-center mb-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-bold text-primary animate-pulse">
                        Swipe to compare
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-x-auto rounded-[2rem] border border-border/50 bg-background/50 backdrop-blur-xl shadow-2xl max-w-5xl mx-auto scrollbar-hide"
                >
                    <table className="w-full text-left border-collapse min-w-[700px] md:min-w-full relative z-10">
                        <thead>
                            <tr className="border-b border-border/50 bg-muted/20">
                                {comparisonContent.columns.map((column, i) => (
                                    <th
                                        key={i}
                                        className={`px-5 md:px-8 py-5 md:py-6 text-[10px] md:text-xs font-black ${i === 1 ? "text-primary bg-primary/5" : "text-muted-foreground/50"
                                            }`}
                                    >
                                        {column}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonContent.features.map((feature, i) => (
                                <tr
                                    key={i}
                                    className="border-b border-border/50 hover:bg-white/[0.02] transition-colors group"
                                >
                                    <td className="px-5 md:px-8 py-5 text-[13px] md:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                                        {feature.name}
                                    </td>

                                    {/* Aiviio Column */}
                                    <td className="px-5 md:px-8 py-5 bg-primary/5 text-center">
                                        {renderValue(feature.aiviio, true)}
                                    </td>

                                    {/* YouTube */}
                                    <td className="px-5 md:px-8 py-5 text-center text-muted-foreground/30">
                                        {renderValue(feature.youtube)}
                                    </td>

                                    {/* Others */}
                                    <td className="px-5 md:px-8 py-5 text-center text-muted-foreground/30">
                                        {renderValue(feature.others)}
                                    </td>

                                    {/* Self Learning */}
                                    <td className="px-5 md:px-8 py-5 text-center text-muted-foreground/30">
                                        {renderValue(feature.selfLearning)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>

                <div className="mt-12 text-center space-y-5 px-4">
                    <Link href="#contact" className="inline-block w-full sm:w-auto">
                        <Button size="lg" className={cn("h-13 px-10 rounded-2xl font-black text-base w-full sm:w-auto shadow-xl shadow-primary/20", gradientPresets.ctaButton)}>
                            Reserve Your Spot
                        </Button>
                    </Link>
                    <p className="text-[10px] md:text-xs text-muted-foreground italic max-w-2xl mx-auto font-medium opacity-60">
                        *Comparison data based on average professional curricula for GenAI courses.
                    </p>
                </div>
            </div>
        </section>
    );
}

function renderValue(value: boolean | string, isPrimary: boolean = false) {
    if (value === true) {
        return (
            <div className="flex justify-center">
                <div className={`p-1.5 rounded-full ${isPrimary ? "bg-primary/20 text-primary shadow-[0_0_10px_rgba(var(--primary),0.3)]" : "bg-white/5 text-foreground/20"}`}>
                    <Check className="w-4 h-4 md:w-5 h-5" />
                </div>
            </div>
        );
    }
    if (value === false) {
        return (
            <div className="flex justify-center">
                <X className="w-4 h-4 md:w-5 h-5 text-muted-foreground/5" />
            </div>
        );
    }
    return <span className={`text-[12px] md:text-sm font-black ${isPrimary ? "text-primary" : "text-muted-foreground/30"}`}>{value}</span>;
}
