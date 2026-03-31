"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { targetAudienceContent } from "@/config/content";
import { gradientPresets } from "@/lib/theme";
import { typography } from "@/lib/typography";
import { fadeInUp, cardAnimation, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function TargetAudience() {
    const { heading, description, audiences } = targetAudienceContent;

    return (
        <section id="audience" className="py-16 md:py-24 bg-background relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] hidden md:block"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[60px] md:hidden opacity-40" />
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.3 }}
                    className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4 px-2"
                >
                    <motion.h2
                        variants={fadeInUp}
                        className={cn(typography.display.lg, "text-foreground")}
                    >
                        {heading.main}{" "}
                        <span className={gradientPresets.heading}>
                            {heading.highlight}
                        </span>
                    </motion.h2>
                    <motion.p
                        variants={fadeInUp}
                        className={cn(typography.body.base, "text-muted-foreground")}
                    >
                        {description}
                    </motion.p>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
                >
                    {audiences.map((audience, index) => {
                        const Icon = audience.icon;
                        const CardContent = (
                            <motion.div
                                variants={cardAnimation}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                    transition: { duration: 0.3, ease: "easeOut" }
                                }}
                                className="glass-card w-full h-full rounded-2xl p-6 md:p-8 flex flex-col items-center text-center gap-4 group border border-white/10 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
                            >
                                <motion.div
                                    className="p-4 rounded-xl bg-primary/5 text-primary group-hover:bg-primary/10 transition-all duration-300"
                                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <Icon className="w-6 h-6 md:w-7 md:h-7" />
                                </motion.div>
                                <div className="space-y-3 flex-grow">
                                    <h3 className={cn(typography.heading.h4, "text-foreground group-hover:text-primary transition-colors")}>
                                        {audience.title}
                                    </h3>
                                    <p className={cn(typography.body.sm, "text-muted-foreground")}>
                                        {audience.description}
                                    </p>
                                </div>
                                {audience.slug && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        whileHover={{ opacity: 1, y: 0 }}
                                        className={cn(typography.ui.caption, "text-primary flex items-center gap-1")}
                                    >
                                        Explore My Path →
                                    </motion.div>
                                )}
                            </motion.div>
                        );

                        return (
                            <div key={index} className="w-full">
                                {audience.slug ? (
                                    <Link href={`/courses/${audience.slug}`} className="block h-full">
                                        {CardContent}
                                    </Link>
                                ) : (
                                    CardContent
                                )}
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
