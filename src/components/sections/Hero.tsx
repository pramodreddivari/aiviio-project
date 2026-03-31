"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { heroContent } from "@/config/content";
import { gradientPresets } from "@/lib/theme";
import { typography } from "@/lib/typography";
import { fadeInUp, fadeInDown, scaleInBounce, staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section id="hero" aria-label="Hero Section" className="relative min-h-[85vh] md:min-h-screen flex items-center pt-28 md:pt-36 pb-12 md:pb-20 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_0%,#000_85%,transparent_100%)]" />
        <motion.div
          animate={{
            opacity: [0.05, 0.1, 0.05],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-full h-full bg-primary/5 blur-[120px] rounded-full hidden md:block"
        />
        <motion.div
          animate={{
            opacity: [0.03, 0.08, 0.03],
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-0 left-0 w-full h-full bg-cyan-500/5 blur-[120px] rounded-full hidden md:block"
        />
        {/* Simplified mobile background blobs */}
        <div className="absolute top-0 right-0 w-full h-full bg-primary/5 blur-[80px] rounded-full md:hidden opacity-50" />
        <div className="absolute bottom-0 left-0 w-full h-full bg-cyan-500/5 blur-[80px] rounded-full md:hidden opacity-30" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 w-full">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            variants={fadeInDown}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary shadow-sm backdrop-blur-sm"
          >
            <div className="flex h-2 w-2 relative">
              <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></div>
              <div className="relative inline-flex rounded-full h-2 w-2 bg-primary"></div>
            </div>
            <span className={typography.ui.badge}>
              {heroContent.badge?.text}
            </span>
          </motion.div>

          {/* Typography */}
          <div className="space-y-6">
            <div className="space-y-3">
              <motion.h1
                variants={fadeInUp}
                className={cn(typography.display.xl, "text-foreground")}
              >
                {heroContent.heading.main}
                <span className={cn("inline-block lg:ml-2 mt-2 sm:mt-0", gradientPresets.heroAnimated)}>
                  {heroContent.heading.highlight}
                </span>
              </motion.h1>
              {heroContent.subheading && (
                <motion.p
                  variants={fadeInUp}
                  className={cn(typography.body.xl, "text-primary font-bold opacity-90")}
                >
                  {heroContent.subheading}
                </motion.p>
              )}
            </div>

            <motion.p
              variants={fadeInUp}
              className={cn(typography.body.lg, "text-muted-foreground max-w-2xl mx-auto")}
            >
              {heroContent.description}
            </motion.p>
          </div>

          {/* CTAs */}
          <motion.div
            variants={scaleInBounce}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4"
          >
            <Link href={heroContent.cta.primary.href} className="w-full sm:min-w-[280px]">
              <Button
                size="lg"
                className={cn(
                  "h-16 px-10 rounded-full w-full",
                  typography.ui.buttonLg,
                  gradientPresets.ctaButton
                )}
              >
                {heroContent.cta.primary.text}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
