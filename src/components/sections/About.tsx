"use client";
import { motion } from "framer-motion";
import { aboutContent } from "@/config/content";
import { gradientPresets } from "@/lib/theme";

export function About() {
    return (
        <section id="about" className="py-16 md:py-24 relative overflow-hidden bg-background">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.7 }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
                            The AI revolution is here, but <span className={gradientPresets.heading}>generic courses aren't the answer.</span>
                        </h2>

                        <div className="space-y-4">
                            <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed font-medium">
                                We've moved beyond one-size-fits-all learning. Aiviio builds <span className="text-foreground">personalized, high-speed paths</span> that turn curiosity into professional mastery in weeks.
                            </p>
                            <p className="text-base md:text-lg text-muted-foreground/80 leading-relaxed max-w-2xl mx-auto">
                                From mastering 150+ advanced AI tools like Claude and Midjourney to building a future-proof career framework, we provide the proprietary logic you need to stay ahead of 99% of the market.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
