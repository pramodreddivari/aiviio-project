"use client";

import { motion } from "framer-motion";
import { PersonaContent } from "@/config/content";
import { MoveRight, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { gradientPresets } from "@/lib/theme";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface PersonaHeroProps {
    persona: PersonaContent;
}

export function PersonaHero({ persona }: PersonaHeroProps) {
    return (
        <section className="relative min-h-[70vh] flex items-center pt-32 pb-20 overflow-hidden bg-background">
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_85%,transparent_100%)]" />
                <motion.div
                    animate={{ opacity: [0.03, 0.08, 0.03] }}
                    transition={{ duration: 10, repeat: Infinity }}
                    className="absolute top-0 right-0 w-full h-full bg-primary/10 blur-[120px] rounded-full hidden md:block"
                />
                <div className="absolute top-0 right-0 w-full h-full bg-primary/5 blur-[80px] rounded-full md:hidden opacity-40" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black mb-8"
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        Tailored for {persona.name}
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-8"
                    >
                        Become an <span className={cn(gradientPresets.heroAnimated)}>AI-Powered</span> {persona.name.split(' ')[0]}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 max-w-2xl mx-auto"
                    >
                        {persona.description}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link href="#recommended-courses" className="w-full sm:w-auto">
                            <Button size="lg" className={cn("h-16 px-8 rounded-2xl text-lg font-black shadow-xl w-full sm:w-auto", gradientPresets.ctaButton)}>
                                View Your Recommended Courses
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
