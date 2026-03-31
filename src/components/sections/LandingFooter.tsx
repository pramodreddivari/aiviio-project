"use client";

import { contactContent } from "@/config/content";
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { gradientPresets } from "@/lib/theme";
import { typography } from "@/lib/typography";
import { fadeInUp, scaleIn, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

const socialLinks = [
    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61584044043571", label: "Facebook" },
    { icon: Twitter, href: "https://x.com/Aiviio_Edtech", label: "Twitter" },
    { icon: Instagram, href: "https://www.instagram.com/aiviio_edtech/", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
];

export function LandingFooter() {
    return (
        <footer id="contact" className="bg-background relative pt-16 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 pb-12">
                <motion.div 
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.3 }}
                    className="flex flex-col items-center text-center space-y-10"
                >
                    <div className="space-y-4">
                        <motion.h3
                            variants={fadeInUp}
                            className={cn(typography.display.md, "tracking-tight")}
                        >
                            Connect with <span className={gradientPresets.heading}>Aiviio</span>
                        </motion.h3>
                        <motion.p
                            variants={fadeInUp}
                            className={cn(typography.body.base, "text-muted-foreground max-w-md mx-auto")}
                        >
                            Join our community and stay updated with the latest in GenAI.
                        </motion.p>
                    </div>

                    {/* Social Section */}
                    <div className="space-y-6">
                        <motion.h4 
                            variants={fadeInUp}
                            className={cn(typography.ui.badge, "text-muted-foreground")}
                        >
                            Follow Us
                        </motion.h4>
                        <motion.div 
                            variants={staggerContainer}
                            className="flex gap-4 justify-center"
                        >
                            {socialLinks.map((social, i) => {
                                const Icon = social.icon;
                                return (
                                    <motion.div key={i} variants={scaleIn}>
                                        <Link 
                                            href={social.href} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                        >
                                            <motion.div
                                                whileHover={{ 
                                                    y: -6, 
                                                    scale: 1.1,
                                                    backgroundColor: "rgb(37, 99, 235)",
                                                    color: "rgb(255, 255, 255)",
                                                }}
                                                whileTap={{ scale: 0.95 }}
                                                className="w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center text-muted-foreground transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-primary/20"
                                            >
                                                <Icon className="w-5 h-5" />
                                            </motion.div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* Disclaimer */}
                    <motion.p 
                        variants={fadeInUp}
                        className={cn(typography.body.xs, "text-muted-foreground/60 max-w-sm mx-auto italic")}
                    >
                        {contactContent.form.disclaimer}
                    </motion.p>
                </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-border bg-muted/50 py-8">
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className={cn(typography.body.sm, "text-muted-foreground")}>
                        {contactContent.footer.copyright}
                    </p>
                    <div className="flex gap-6">
                        <Link 
                            href="#" 
                            className={cn(typography.body.sm, "text-muted-foreground hover:text-primary transition-colors duration-300")}
                        >
                            Terms of Service
                        </Link>
                        <Link 
                            href="#" 
                            className={cn(typography.body.sm, "text-muted-foreground hover:text-primary transition-colors duration-300")}
                        >
                            Privacy Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
