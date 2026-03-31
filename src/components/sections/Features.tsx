"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { featuresContent } from "@/config/content";
import { typography } from "@/lib/typography";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <section id="features" aria-label="Tools Mastery" className="py-16 md:py-24 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none hidden md:block" />
      <motion.div
        animate={{
          opacity: [0.03, 0.06, 0.03],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none hidden md:block"
      />
      {/* Simplified mobile background blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 blur-[60px] rounded-full md:hidden opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {featuresContent?.tools && (
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center space-y-12"
          >
            <motion.h3
              variants={fadeInUp}
              className={cn(typography.heading.h2, "text-muted-foreground uppercase tracking-widest")}
            >
              Tools You Will Master
            </motion.h3>

            <motion.div
              variants={staggerContainer}
              className="flex flex-wrap justify-center gap-8 md:gap-12 pb-12"
            >
              {featuresContent.tools.map((tool, i) => (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  whileHover={{
                    scale: 1.15,
                    y: -8,
                    transition: { duration: 0.3, ease: "easeOut" }
                  }}
                  className="flex flex-col items-center gap-3 group cursor-pointer"
                >
                  <motion.div
                    className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-muted/30 to-muted/10 flex items-center justify-center group-hover:from-primary/10 group-hover:to-cyan-500/10 transition-all duration-300 p-3 border border-transparent group-hover:border-primary/20 shadow-sm group-hover:shadow-lg group-hover:shadow-primary/10"
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    {tool.logo ? (
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className="w-full h-full object-contain transition-transform duration-300"
                      />
                    ) : (
                      <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-foreground/50 group-hover:text-primary transition-colors duration-300" />
                    )}
                  </motion.div>
                  <span className={cn(typography.ui.caption, "text-muted-foreground group-hover:text-primary transition-colors duration-300")}>
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
