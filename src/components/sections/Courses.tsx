"use client";
// HMR trigger update

import { gradientPresets } from "@/lib/theme";
import { motion } from "framer-motion";
import { coursesContent } from "@/config/content";
import { CourseCard } from "./courses/CourseCard";

export function Courses() {
    const courses = coursesContent.courses;

    return (
        <section id="courses" aria-label="Available Courses" className="py-12 md:py-24 bg-card/10 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                        className="text-3xl md:text-6xl font-bold tracking-tight"
                    >
                        {coursesContent.heading.main} <span className={gradientPresets.heading}>{coursesContent.heading.highlight}</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xl text-muted-foreground leading-relaxed"
                    >
                        {coursesContent.description}
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-start max-w-5xl mx-auto">
                    {courses.map((course, index) => (
                        <CourseCard key={index} course={course} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
