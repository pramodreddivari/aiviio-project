"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { navbarContent } from "@/config/content";
import { gradientPresets } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface MobileNavProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
    isDiscoveryMode?: boolean;
}

export function MobileNav({ isOpen, setIsOpen, isDiscoveryMode }: MobileNavProps) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (isDiscoveryMode) {
        return (
            <div className="lg:hidden flex items-center">
                <Link
                    href="/"
                    className="text-sm font-black text-foreground hover:text-primary transition-all px-5 py-2 rounded-full border border-white/10 glass active:scale-95"
                >
                    Back to Site
                </Link>
            </div>
        );
    }

    const navLinks = navbarContent.links;

    return (
        <div className="lg:hidden flex items-center gap-4">
            <Button
                variant="ghost"
                size="icon"
                className="text-foreground relative z-50"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "100vh" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-0 top-0 left-0 w-full bg-background/95 backdrop-blur-3xl z-40 flex flex-col justify-center items-center overflow-hidden"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-4xl font-bold text-foreground ${gradientPresets.navHover} font-heading tracking-tight`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ delay: 0.5, duration: 0.4 }}
                                className="mt-8"
                            >
                                <Link
                                    href={navbarContent.cta.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(buttonVariants(), "h-14 px-10 text-lg font-semibold bg-white text-black rounded-full hover:scale-105 transition-transform shadow-lg shadow-white/30")}
                                >
                                    {navbarContent.cta.text}
                                </Link>
                            </motion.div>
                        </div>

                        {/* Decorative Background Elements */}
                        <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[60px] pointer-events-none" />
                        <div className="absolute bottom-[-20%] left-[-10%] w-[300px] h-[300px] bg-cyan-500/20 rounded-full blur-[60px] pointer-events-none" />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
