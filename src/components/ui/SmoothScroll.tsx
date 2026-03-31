"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
    useEffect(() => {
        // Only initialize Lenis on desktop
        if (window.innerWidth <= 768) return;

        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: "vertical",
            gestureOrientation: "vertical",
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
        });

        function raf(time: number) {
            lenis?.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Handle anchor links
        const handleAnchorClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest('a');

            if (anchor) {
                const href = anchor.getAttribute('href');
                if (href?.startsWith('#')) {
                    const element = document.querySelector(href);
                    if (element) {
                        e.preventDefault();
                        if (lenis) {
                            lenis.scrollTo(href);
                        } else {
                            element.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                }
            }
        };

        document.addEventListener('click', handleAnchorClick);

        return () => {
            lenis?.destroy();
            document.removeEventListener('click', handleAnchorClick);
        };
    }, []);

    return null;
}
