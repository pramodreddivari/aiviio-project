"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useState, useEffect } from "react";

export function ScrollProgress() {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => { setIsMounted(true); }, []);

    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    if (!isMounted) return null;

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-[3px] md:h-1 bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 origin-left z-[100] shadow-lg shadow-indigo-500/40"
            style={{ scaleX }}
        />
    );
}
