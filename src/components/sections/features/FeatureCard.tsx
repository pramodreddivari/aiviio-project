"use client";
import { motion } from "framer-motion";
import { Sparkles, Brain, Rocket, Zap, Users, DollarSign, Award, Wrench, Briefcase, FileText } from "lucide-react";

interface FeatureCardProps {
    feature: {
        icon: string;
        title: string;
        description: string;
    };
    index: number;
}

const iconMap = {
    brain: Brain,
    rocket: Rocket,
    zap: Zap,
    users: Users,
    dollar: DollarSign,
    award: Award,
    wrench: Wrench,
    briefcase: Briefcase,
    "file-text": FileText,
    sparkles: Sparkles
};

export function FeatureCard({ feature, index }: FeatureCardProps) {
    // Unique flip-in animation for each card
    const flipVariants = [
        { opacity: 0, rotateY: -90, scale: 0.8 },  // Flip from left
        { opacity: 0, rotateY: 90, scale: 0.8 },   // Flip from right
        { opacity: 0, rotateX: -90, scale: 0.8 },  // Flip from top
        { opacity: 0, rotateY: -90, scale: 0.8 },  // Flip from left
        { opacity: 0, rotateY: 90, scale: 0.8 },   // Flip from right
        { opacity: 0, rotateX: 90, scale: 0.8 }    // Flip from bottom
    ];

    const Icon = iconMap[feature.icon as keyof typeof iconMap] || Sparkles;

    return (
        <motion.div
            initial={flipVariants[index % 6]}
            whileInView={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
            whileHover={{ y: -8, transition: { type: "spring", stiffness: 1000, damping: 40, mass: 0.5 } }}
            viewport={{ once: true, amount: 0.1, margin: "0px 0px -100px 0px" }}
            transition={{
                duration: 0.6,
                ease: "easeOut"
            }}
            style={{ transformStyle: "preserve-3d" }}
            className="glass-card p-5 md:p-6 rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent hover:from-white/10 transition-all duration-300 group"
        >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/5 to-white/10 border border-white/5 flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300 mx-auto lg:mx-0">
                <Icon className="text-primary w-6 h-6" />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-3 group-hover:text-primary transition-colors text-center lg:text-left">
                {feature.title}
            </h3>
            <p className="text-muted-foreground text-xs md:text-base leading-relaxed text-center lg:text-left">
                {feature.description}
            </p>
        </motion.div>
    );
}
