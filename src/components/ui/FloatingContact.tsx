"use client";

import { useState, useEffect } from "react";
import { Phone, MessageCircle, X, Headset, Mail } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import { trackCTAClick } from "@/lib/user-tracking";

const WhatsAppIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className={className}>
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.1 0-65.6-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.1-3.2-5.6-.3-8.6 2.5-11.4 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.3 3.7-5.6 5.5-9.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.7z" />
    </svg>
);

export function FloatingContact() {
    const [isOpen, setIsOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    return (
        <div className="fixed bottom-6 right-6 md:right-8 z-[9999] flex flex-col items-end gap-3">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.9 }}
                        className="flex flex-col items-end gap-3 mb-1"
                    >
                        {/* Email Action */}
                        <motion.div
                            initial={{ x: 10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.05 }}
                        >
                            <Link
                                href="mailto:admin@aiviio.com"
                                onClick={() => {
                                    setIsOpen(false);
                                    trackCTAClick('floating_email');
                                }}
                                className="flex items-center gap-3 group"
                            >
                                <span className="bg-white/90 backdrop-blur-md text-slate-600 px-3 py-1 rounded-full text-xs font-bold shadow-lg border border-slate-100/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                    admin@aiviio.com
                                </span>
                                <div className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-slate-500 flex items-center justify-center text-white shadow-lg shadow-slate-500/20 hover:scale-110 active:scale-95 transition-transform border border-white/20">
                                    <Mail className="w-5 h-5 md:w-5.5 md:h-5.5" />
                                </div>
                            </Link>
                        </motion.div>

                        {/* WhatsApp Action */}
                        <motion.div
                            initial={{ x: 10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                        >
                            <Link
                                href="https://wa.me/919632055816"
                                target="_blank"
                                onClick={() => {
                                    setIsOpen(false);
                                    trackCTAClick('floating_whatsapp');
                                }}
                                className="flex items-center gap-3 group"
                            >
                                <span className="bg-white/90 backdrop-blur-md text-green-600 px-3 py-1 rounded-full text-xs font-bold shadow-lg border border-green-100/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                    +91 9632055816
                                </span>
                                <div className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-green-500 flex items-center justify-center text-white shadow-lg shadow-green-500/20 hover:scale-110 active:scale-95 transition-transform border border-white/20">
                                    <WhatsAppIcon className="w-5 h-5 md:w-5.5 md:h-5.5" />
                                </div>
                            </Link>
                        </motion.div>

                        {/* Call Action */}
                        <motion.div
                            initial={{ x: 10, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.15 }}
                        >
                            <Link
                                href="tel:+919632055816"
                                onClick={() => {
                                    setIsOpen(false);
                                    trackCTAClick('floating_call');
                                }}
                                className="flex items-center gap-3 group"
                            >
                                <span className="bg-white/90 backdrop-blur-md text-indigo-600 px-3 py-1 rounded-full text-xs font-bold shadow-lg border border-indigo-100/50 opacity-0 group-hover:opacity-100 transition-opacity">
                                    +91 9632055816
                                </span>
                                <div className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 hover:scale-110 active:scale-95 transition-transform border border-white/20">
                                    <Phone className="w-4 h-4 md:w-4.5 md:h-4.5" />
                                </div>
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    "h-12 w-12 md:h-13 md:w-13 rounded-full flex items-center justify-center text-white shadow-2xl transition-all duration-300 active:scale-90 relative overflow-hidden group/btn",
                    isOpen ? "bg-background border border-border rotate-90" : "bg-primary"
                )}
            >
                {/* Polish/Shine Effect */}
                {!isOpen && (
                    <motion.div
                        animate={{
                            x: ['-100%', '200%'],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatDelay: 2,
                            ease: "easeInOut"
                        }}
                        className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
                        style={{ width: '50%' }}
                    />
                )}

                {isOpen ? (
                    <X className="w-5 h-5 text-foreground" />
                ) : (
                    <div className="relative flex items-center justify-center">
                        <span className="absolute inset-0 rounded-full bg-white/20 animate-ping opacity-25" />
                        <Headset className="w-5 h-5 md:w-6 md:h-6 relative z-10 drop-shadow-lg" />
                    </div>
                )}
            </button>
        </div>
    );
}

