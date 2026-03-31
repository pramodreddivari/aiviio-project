"use client";

import { Badge } from "@/components/ui/badge";
import {
    MoveRight,
    Mail,
    Share2,
    Search,
    Video,
    FileText,
    Command
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { gradientPresets } from "@/lib/theme";
import React from "react";
import { motion } from "framer-motion";
import { projectsContent } from "@/config/content";

export function CapstoneProjects({ category, hideCTA }: { category?: string, hideCTA?: boolean }) {
    const iconComponents = [Mail, Share2, Search, Video, FileText, Command];

    const filteredProjects = category
        ? projectsContent.projects.filter(p => p.category === category)
        : projectsContent.projects;

    const projects = filteredProjects.map((project, index) => ({
        ...project,
        icon: React.createElement(iconComponents[index % iconComponents.length], { className: "w-5 h-5 md:w-6 md:h-6" })
    }));

    return (
        <section id="projects" className="py-16 md:py-24 bg-card/10 relative overflow-hidden border-y border-white/5">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center mb-12 md:mb-20 space-y-4 px-2">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight"
                    >
                        {projectsContent.heading.main} <span className={gradientPresets.heading}>{projectsContent.heading.highlight}</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto font-medium"
                    >
                        Stop watching tutorials. {projectsContent.description}
                    </motion.p>
                    {!hideCTA && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="pt-4"
                        >
                            <Link href="/learning-path-finder" className="inline-block w-full sm:w-auto">
                                <Button variant="outline" className="rounded-full border-border hover:bg-muted w-full sm:w-auto h-12 px-8 font-bold text-sm">
                                    {projectsContent.cta.text}
                                </Button>
                            </Link>
                        </motion.div>
                    )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ y: -8 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            className="group relative flex flex-col glass-card rounded-3xl p-6 md:p-8 border border-white/10 hover:border-primary/50 transition-all duration-300"
                        >
                            <div className="absolute top-4 right-4 md:top-6 md:right-6 opacity-60 group-hover:opacity-100 transition-opacity">
                                <Badge variant={project.category === "GenAI" ? "default" : "secondary"} className="rounded-full text-[10px] font-bold px-2 py-0.5">{project.category}</Badge>
                            </div>

                            <div className="flex flex-col items-center sm:items-start text-center sm:text-left h-full">
                                <div className="mb-6 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 border border-white/5 flex items-center justify-center group-hover:scale-110 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
                                    <div className="text-primary transition-colors">
                                        {project.icon}
                                    </div>
                                </div>
                                <div className="mb-6 flex-grow">
                                    <h3 className="text-lg md:text-xl font-black mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-[13px] md:text-sm text-muted-foreground leading-relaxed font-medium">{project.desc}</p>
                                </div>

                                <div className="mt-auto flex flex-wrap gap-2 justify-center sm:justify-start">
                                    {project.tags.map(tag => (
                                        <Badge key={tag} variant="outline" className="text-[10px] font-bold border-white/5 bg-white/5 px-2 py-0.5 rounded-md text-muted-foreground/80">{tag}</Badge>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
