"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { buttonVariants } from "@/components/ui/button";
import { gradientPresets } from "@/lib/theme";
import { navbarContent } from "@/config/content";
import { cn } from "@/lib/utils";

import { trackCTAClick } from "@/lib/user-tracking";

export function DesktopNav({ isDiscoveryMode }: { isDiscoveryMode?: boolean }) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="hidden lg:flex items-center gap-8 opacity-0" />;
    }

    if (isDiscoveryMode) {
        return (
            <div className="hidden lg:flex items-center">
                <Link
                    href="/"
                    className="text-sm font-black text-foreground hover:text-primary transition-all flex items-center gap-2 px-6 py-2 rounded-full border border-white/10 glass hover:border-primary/30"
                >
                    Back to Site
                </Link>
            </div>
        );
    }

    const navLinks = navbarContent.links;

    return (
        <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
                <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative hover:after:content-[''] hover:after:absolute hover:after:bottom-[-4px] hover:after:left-0 hover:after:w-full hover:after:h-[2px] hover:after:bg-primary"
                >
                    {link.name}
                </Link>
            ))}

            {/* <Link
                href="/login/"
                className={cn(buttonVariants({ variant: "ghost" }), "text-foreground hover:text-primary")}
            >
                Log In
            </Link> */}
            <Link
                href={navbarContent.cta.href}
                onClick={() => trackCTAClick('navbar_cta')}
                className={cn(buttonVariants(), `h-10 px-6 font-semibold ${gradientPresets.ctaButton} rounded-full`)}
            >
                {navbarContent.cta.text}
            </Link>
        </div>
    );
}
