"use client";

import { motion } from "framer-motion";
import { TrendingUp, Zap, Users, Sparkles } from "lucide-react";
import { resultsContent } from "@/config/content";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { gradientPresets } from "@/lib/theme";
import { useDiscoveryStore } from "@/hooks/useDiscoveryStore";

const iconMap = {
    TrendingUp,
    Zap,
    Users,
    Sparkles
};

export function Results() {
    const { answers } = useDiscoveryStore();
    const persona = answers['persona'] as string;

    const getDisclaimer = () => {
        let category = "student";

        if (persona) {
            if (persona === 'working-professionals') {
                category = "professional";
            } else if (persona === 'college-students') {
                category = "graduate";
            } else {
                category = "student";
            }
        } else {
            category = "learner";
        }

        return `*Results vary. Earnings and career growth are not guaranteed. These figures are based on ${category} reports.`;
    };

    return (
        <section className="py-12 md:py-24 relative overflow-hidden bg-background">
            {/* Background Decor - matching Features.tsx style blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-12 md:mb-16 space-y-4 max-w-3xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                        className="text-2xl md:text-5xl font-bold tracking-tight"
                    >
                        {resultsContent.heading.split(' ').slice(0, -1).join(' ')} <span className={gradientPresets.heading}>{resultsContent.heading.split(' ').slice(-1)}</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-base md:text-lg text-muted-foreground"
                    >
                        {resultsContent.subtitle}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12 max-w-6xl mx-auto">
                    {resultsContent.metrics.map((metric, i) => {
                        const Icon = iconMap[metric.icon as keyof typeof iconMap] || Sparkles;

                        // Different entrance animation for each card position
                        const entranceVariants = [
                            { opacity: 0, scale: 0.8, rotate: -5, x: -30 }, // Left card - from left with rotation
                            { opacity: 0, scale: 0.7, y: 30 },              // Center card - from below with scale
                            { opacity: 0, scale: 0.8, rotate: 5, x: 30 }   // Right card - from right with rotation
                        ];

                        return (
                            <motion.div
                                key={i}
                                initial={entranceVariants[i]}
                                whileInView={{ opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 }}
                                whileHover={{ y: -8, transition: { type: "spring", stiffness: 1000, damping: 40, mass: 0.5 } }}
                                viewport={{ once: true, amount: 0.1, margin: "0px 0px -100px 0px" }}
                                transition={{
                                    duration: 0.6,
                                    ease: "easeOut"
                                }}
                                className="glass-card p-5 md:p-6 rounded-3xl border border-white/5 group hover:border-primary/30 transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/5 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300 mx-auto lg:mx-0">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <div className="text-3xl md:text-4xl font-black mb-2 text-foreground tracking-tighter text-center lg:text-left">
                                    {metric.value}
                                </div>
                                <div className="text-sm md:text-base font-bold text-primary mb-3 text-center lg:text-left">
                                    {metric.label}
                                </div>
                                <p className="text-xs md:text-base text-muted-foreground leading-relaxed text-center lg:text-left">
                                    {metric.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 text-center space-y-6"
                >
                    <Link href={resultsContent.cta.href}>
                        <Button size="lg" className={`h-14 px-6 md:px-10 rounded-full ${gradientPresets.ctaButton} mb-4`}>
                            {resultsContent.cta.text}
                        </Button>
                    </Link>
                    <p className="text-center text-[10px] md:text-xs text-muted-foreground italic max-w-2xl mx-auto">
                        {getDisclaimer()}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
