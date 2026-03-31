"use client";

import { motion } from "framer-motion";
import { socialProofContent } from "@/config/content";
import { gradientPresets } from "@/lib/theme";
import { typography } from "@/lib/typography";
import { fadeInUp, scaleIn, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function CompanyTrust() {
    return (
        <section className="py-12 md:py-16 bg-background relative overflow-hidden border-y border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.5 }}
                    className="flex flex-col items-center gap-10 md:gap-12"
                >
                    <motion.p
                        variants={fadeInUp}
                        className={cn(typography.body.base, "text-foreground/70 text-center max-w-2xl px-4")}
                    >
                        Trusted by professionals from{' '}
                        <span className={gradientPresets.heading}>
                            Top Companies
                        </span>
                    </motion.p>

                    <motion.div 
                        variants={staggerContainer}
                        className="flex flex-wrap justify-center items-center gap-x-10 gap-y-10 md:gap-x-16 md:gap-y-12 lg:gap-x-24"
                    >
                        {socialProofContent.logos.map((logo, i) => (
                            <motion.div
                                key={i}
                                variants={scaleIn}
                                whileHover={{ 
                                    scale: 1.15,
                                    y: -4,
                                    transition: { duration: 0.3, ease: "easeOut" }
                                }}
                                className="flex items-center justify-center cursor-pointer opacity-80 hover:opacity-100 transition-all duration-300"
                            >
                                <img
                                    src={logo.src}
                                    alt={logo.alt}
                                    className="h-8 md:h-10 w-auto object-contain"
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
