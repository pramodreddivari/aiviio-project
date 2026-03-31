"use client";
import { Badge } from "@/components/ui/badge";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { gradientPresets } from "@/lib/theme";
import { AlertCircle, MoveRight } from "lucide-react";
import { motion } from "framer-motion";
import { coursesContent } from "@/config/content";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CourseCardProps {
    course: {
        title: string;
        duration: string;
        price: string;
        badge?: string;
        curriculum: {
            title: string;
            items: string[];
        }[];
    };
    index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -8, transition: { type: "spring", stiffness: 1000, damping: 40, mass: 0.5 } }}
            viewport={{ once: true, amount: 0.1, margin: "0px 0px -100px 0px" }}
            transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut"
            }}
            className="glass-card p-5 md:p-6 rounded-3xl flex flex-col h-full relative overflow-hidden group transform-gpu"
            style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
            {/* Decorative gradient blob */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-24 translate-x-24 group-hover:bg-primary/20 transition-all duration-500 pointer-events-none" />

            <div className="flex justify-between items-start mb-2 md:mb-4 relative z-10">
                <div>
                    <div className="inline-flex items-center px-2.5 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-[10px] md:text-xs font-medium mb-1.5 md:mb-2">
                        {course.duration}
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">{course.title}</h3>
                </div>
                {course.badge && (
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[9px] md:text-xs font-bold animate-pulse whitespace-nowrap">
                        <AlertCircle className="w-3 h-3 md:w-3.5 md:h-3.5" />
                        {course.badge}
                    </div>
                )}
            </div>

            <div className="mb-3 md:mb-5 relative z-10">
                <div className="flex items-baseline gap-1">
                    <span className={`text-3xl md:text-4xl font-extrabold ${gradientPresets.heading}`}>{course.price}</span>
                </div>
            </div>

            <div className="mb-3 md:mb-5 flex-grow relative z-10">
                <h4 className="font-semibold text-muted-foreground mb-2 md:mb-3 text-[10px] md:text-xs flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary" /> Curriculum Highlights
                </h4>
                <Accordion type="single" collapsible className="w-full">
                    {course.curriculum.map((module, i) => (
                        <AccordionItem key={i} value={`item-${i}`} className="border-white/5">
                            <AccordionTrigger className="text-sm font-medium hover:text-primary transition-colors hover:no-underline py-2 text-left">
                                {module.title}
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground pl-2 pt-1 pb-2">
                                    {module.items.map((item, j) => (
                                        <li key={j} className="flex items-start gap-2.5">
                                            <div className="min-w-[4px] h-[4px] rounded-full bg-primary/50 mt-1.5" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>

            <div className="relative z-10">
                <Link href="#contact" className="block w-full group">
                    <div
                        className={cn(
                            buttonVariants({ size: "lg" }),
                            "w-full h-12 rounded-full",
                            gradientPresets.ctaButton,
                            "gap-2 text-sm md:text-base flex items-center justify-center transition-all active:scale-95"
                        )}
                    >
                        View Curriculum
                    </div>
                </Link>
            </div>
        </motion.div>
    );
}
