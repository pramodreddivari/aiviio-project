"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
    ShieldCheck, Star, Loader2,
    GraduationCap, BookOpen, Search, Briefcase, TrendingUp, UserCheck, Users, Zap,
    FileText, Code, Cpu, Award, Palette, Trophy, Repeat, Rocket, Lightbulb, Box,
    Baby, Compass, Activity, Flame, BarChart, Layout, Headphones, PenTool,
    Megaphone, DollarSign, PieChart, Edit3, Video, Book, Wrench, Timer, Target
} from "lucide-react";
import { cn } from "@/lib/utils";
import { gradientPresets } from "@/lib/theme";
import { typography } from "@/lib/typography";
import { fadeInUp, scaleIn, staggerContainer, cardAnimation } from "@/lib/animations";
import { Navbar } from "@/components/sections";
import { useDiscoveryStore } from "@/hooks/useDiscoveryStore";
import { discoveryQuestions } from "@/config/content";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";

const iconMap = {
    GraduationCap, BookOpen, Search, Briefcase, TrendingUp, UserCheck, Users, Zap,
    FileText, Code, Cpu, Award, Palette, Trophy, Repeat, Rocket, ShieldCheck,
    Lightbulb, Box, Star, Baby, Compass, Activity, Flame, BarChart, Layout,
    Headphones, PenTool, Megaphone, DollarSign, PieChart, Edit3, Video, Book,
    Wrench, Timer, Target
};

export default function LearningPathFinderWelcome() {
    const { answers, setAnswer, reset } = useDiscoveryStore();
    const [showQuestions, setShowQuestions] = useState(true);
    const questionsRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const persona = answers['persona'] as string;

    const filteredQuestions = discoveryQuestions.filter(q => {
        if (!q.personaSpecific) return true;
        if (q.id === "challenges_school_students" && (persona === "primary-students" || persona === "secondary-students")) return true;
        if (q.id === "goals_working_pros" && persona === "working-professionals") return true;
        if (q.id === "experience_college" && persona === "college-students") return true;
        if (q.id === "skills_pro" && persona === "working-professionals") return true;
        return false;
    });

    // Initialize default values for sliders
    useEffect(() => {
        filteredQuestions.forEach(q => {
            if (q.type === 'slider' && answers[q.id] === undefined && q.sliderConfig) {
                setAnswer(q.id, String(q.sliderConfig.min));
            }
        });
    }, [filteredQuestions, answers, setAnswer]);

    const handleGenerate = () => {
        router.push("/learning-path-finder/results");
    };

    // Determine if we should show the next question
    const canShowQuestion = (index: number) => {
        if (index === 0) return true;
        const prevQuestion = filteredQuestions[index - 1];
        const prevAnswer = answers[prevQuestion.id];
        if (Array.isArray(prevAnswer)) return prevAnswer.length > 0;
        return !!prevAnswer;
    };

    const allAnswered = filteredQuestions.every(q => {
        const ans = answers[q.id];
        if (Array.isArray(ans)) return ans.length > 0;
        return !!ans;
    });

    return (
        <main className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
            <Navbar />

            {/* Questions Section */}
            <AnimatePresence>
                {showQuestions && (
                    <div ref={questionsRef} className="pt-32 pb-40 bg-background/50 backdrop-blur-sm relative overflow-hidden">
                        {/* Background Decor */}
                        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[60px] md:blur-[120px] rounded-full pointer-events-none opacity-50" />
                        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 blur-[60px] md:blur-[120px] rounded-full pointer-events-none opacity-50" />

                        <div className="container mx-auto px-4 space-y-32 relative z-10">
                            {filteredQuestions.map((question, qIdx) => (
                                <motion.section
                                    key={question.id}
                                    variants={fadeInUp}
                                    initial="initial"
                                    whileInView="animate"
                                    viewport={{ once: true, amount: 0.3 }}
                                    className={cn(
                                        "max-w-5xl mx-auto py-20 transition-opacity duration-500",
                                        !canShowQuestion(qIdx) && "opacity-20 pointer-events-none"
                                    )}
                                >
                                    <motion.div
                                        variants={staggerContainer}
                                        initial="initial"
                                        whileInView="animate"
                                        viewport={{ once: true }}
                                        className="space-y-12 text-center"
                                    >
                                        <div className="space-y-4 relative">
                                            {/* Reset Button (Only visible if at least one question is answered) */}
                                            {Object.keys(answers).length > 0 && qIdx === 0 && (
                                                <motion.div
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="absolute -top-12 right-0 md:-top-20 z-20"
                                                >
                                                    <Button
                                                        variant="ghost"
                                                        onClick={() => {
                                                            reset();
                                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                                        }}
                                                        className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-2"
                                                    >
                                                        <Repeat className="w-4 h-4" /> Reset All
                                                    </Button>
                                                </motion.div>
                                            )}

                                            <motion.div
                                                variants={fadeInUp}
                                                className={cn(typography.ui.badge, "text-primary inline-block")}
                                            >
                                                Step {qIdx + 1} of {filteredQuestions.length}
                                            </motion.div>
                                            <motion.h2
                                                variants={fadeInUp}
                                                className={cn(typography.display.md, "text-foreground")}
                                            >
                                                {question.question}
                                            </motion.h2>
                                            {question.subheading && (
                                                <motion.p
                                                    variants={fadeInUp}
                                                    className={cn(typography.body.lg, "text-muted-foreground max-w-2xl mx-auto")}
                                                >
                                                    {question.subheading}
                                                </motion.p>
                                            )}
                                        </div>

                                        <motion.div
                                            variants={staggerContainer}
                                            className="flex flex-wrap justify-center gap-6"
                                        >
                                            {question.type === 'single-select' && question.options?.map((opt) => (
                                                <motion.button
                                                    key={opt.id}
                                                    variants={cardAnimation}
                                                    whileHover={{
                                                        y: -8,
                                                        scale: 1.03,
                                                        transition: { duration: 0.3, ease: "easeOut" }
                                                    }}
                                                    whileTap={{ scale: 0.98 }}
                                                    onClick={() => {
                                                        setAnswer(question.id, opt.id);
                                                        // Scroll to next if possible
                                                        setTimeout(() => {
                                                            const nextSection = document.querySelectorAll('section')[qIdx + 1];
                                                            if (nextSection) {
                                                                nextSection.scrollIntoView({
                                                                    behavior: 'smooth',
                                                                    block: 'center'
                                                                });
                                                            }
                                                        }, 400);
                                                    }}
                                                    className={cn(
                                                        "group flex flex-col items-center text-center p-8 rounded-2xl border-2 transition-all duration-300",
                                                        "w-full max-w-[320px] sm:max-w-none sm:w-[calc(50%-12px)] md:w-[calc(33.33%-16px)] lg:w-[calc(25%-18px)]",
                                                        "glass-card backdrop-blur-sm",
                                                        answers[question.id] === opt.id
                                                            ? "border-primary bg-gradient-to-br from-primary/10 to-cyan-500/5 shadow-xl shadow-primary/20"
                                                            : "border-border/50 bg-card/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
                                                    )}
                                                >
                                                    <div className="space-y-6 w-full flex flex-col items-center">
                                                        <motion.div
                                                            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                                            transition={{ duration: 0.5 }}
                                                            className={cn(
                                                                "w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg",
                                                                answers[question.id] === opt.id
                                                                    ? "bg-gradient-to-br from-primary to-cyan-500 text-white shadow-primary/30"
                                                                    : "bg-gradient-to-br from-muted/30 to-muted/10 text-muted-foreground group-hover:from-primary/20 group-hover:to-cyan-500/10"
                                                            )}
                                                        >
                                                            {(() => {
                                                                const Icon = iconMap[opt.icon as keyof typeof iconMap];
                                                                return Icon ? <Icon className="w-8 h-8" /> : <Box className="w-8 h-8" />;
                                                            })()}
                                                        </motion.div>
                                                        <div className="space-y-2">
                                                            <div className={cn(typography.heading.h4, "group-hover:text-primary transition-colors")}>
                                                                {opt.label}
                                                            </div>
                                                            {opt.description && (
                                                                <div className={cn(typography.body.sm, "text-muted-foreground")}>
                                                                    {opt.description}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.button>
                                            ))}

                                            {question.type === 'multi-select' && (
                                                <div className="col-span-full flex flex-wrap justify-center gap-6">
                                                    {question.options?.map((opt) => {
                                                        const currentAnswers = (answers[question.id] as string[]) || [];
                                                        const isSelected = currentAnswers.includes(opt.id);
                                                        return (
                                                            <motion.button
                                                                key={opt.id}
                                                                variants={cardAnimation}
                                                                whileHover={{
                                                                    y: -6,
                                                                    scale: 1.03,
                                                                    transition: { duration: 0.3, ease: "easeOut" }
                                                                }}
                                                                whileTap={{ scale: 0.98 }}
                                                                onClick={() => {
                                                                    const newAnswers = isSelected
                                                                        ? currentAnswers.filter(a => a !== opt.id)
                                                                        : [...currentAnswers, opt.id];
                                                                    setAnswer(question.id, newAnswers);
                                                                }}
                                                                className={cn(
                                                                    "flex flex-col items-center text-center p-6 rounded-2xl border-2 transition-all duration-300",
                                                                    "w-full max-w-[280px] sm:max-w-none sm:w-[calc(50%-12px)] md:w-[calc(33.33%-16px)] lg:w-[calc(20%-19px)]",
                                                                    "glass-card backdrop-blur-sm",
                                                                    isSelected
                                                                        ? "border-primary bg-gradient-to-br from-primary/10 to-cyan-500/5 shadow-xl shadow-primary/20"
                                                                        : "border-border/50 bg-card/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
                                                                )}
                                                            >
                                                                <div className="flex flex-col items-center gap-4 w-full">
                                                                    <motion.div
                                                                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                                                        transition={{ duration: 0.5 }}
                                                                        className={cn(
                                                                            "w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg",
                                                                            isSelected
                                                                                ? "bg-gradient-to-br from-primary to-cyan-500 text-white shadow-primary/30"
                                                                                : "bg-gradient-to-br from-muted/30 to-muted/10 text-muted-foreground"
                                                                        )}
                                                                    >
                                                                        {(() => {
                                                                            const Icon = iconMap[opt.icon as keyof typeof iconMap];
                                                                            return Icon ? <Icon className="w-7 h-7" /> : <Box className="w-7 h-7" />;
                                                                        })()}
                                                                    </motion.div>
                                                                    <div className={cn(typography.heading.h5, "group-hover:text-primary transition-colors")}>
                                                                        {opt.label}
                                                                    </div>
                                                                </div>
                                                            </motion.button>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            {question.type === 'slider' && (
                                                <motion.div
                                                    variants={fadeInUp}
                                                    className="col-span-full space-y-12 py-10"
                                                >
                                                    <div className="relative pt-6 max-w-4xl mx-auto">
                                                        <div className="relative">
                                                            <input
                                                                type="range"
                                                                min={question.sliderConfig?.min}
                                                                max={question.sliderConfig?.max}
                                                                step={question.sliderConfig?.step}
                                                                value={(answers[question.id] as string) || question.sliderConfig?.min}
                                                                onChange={(e) => setAnswer(question.id, e.target.value)}
                                                                className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer slider-custom"
                                                                style={{
                                                                    background: `linear-gradient(to right, rgb(37, 99, 235) 0%, rgb(37, 99, 235) ${((Number(answers[question.id] || question.sliderConfig?.min) - (question.sliderConfig?.min || 0)) /
                                                                        ((question.sliderConfig?.max || 10) - (question.sliderConfig?.min || 0))) * 100
                                                                        }%, rgb(241, 245, 249) ${((Number(answers[question.id] || question.sliderConfig?.min) - (question.sliderConfig?.min || 0)) /
                                                                            ((question.sliderConfig?.max || 10) - (question.sliderConfig?.min || 0))) * 100
                                                                        }%, rgb(241, 245, 249) 100%)`
                                                                }}
                                                            />
                                                        </div>
                                                        <div className="flex justify-between mt-8 px-2">
                                                            {question.sliderConfig?.markers.map((marker, i) => (
                                                                <div key={i} className="text-center">
                                                                    <div className={cn(typography.body.sm, "text-foreground font-bold")}>
                                                                        {marker.value === 0.5 && question.id === 'time_commitment' ? "30" : marker.value}
                                                                        {marker.value === 0.5 && question.id === 'time_commitment' ? " min" : question.sliderConfig?.unit}
                                                                    </div>
                                                                    <div className={cn(typography.ui.badge, "text-muted-foreground text-[10px] mt-1")}>
                                                                        {marker.label}
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <motion.div
                                                        whileHover={{ scale: 1.02 }}
                                                        className="text-center glass-card bg-gradient-to-br from-primary/10 to-cyan-500/5 p-8 rounded-2xl border-2 border-primary/20 max-w-sm mx-auto shadow-xl shadow-primary/10"
                                                    >
                                                        <div className={cn(typography.ui.badge, "text-primary mb-3")}>
                                                            My Selection
                                                        </div>
                                                        <div className={cn(typography.display.md, "text-foreground")}>
                                                            {(() => {
                                                                const val = Number(answers[question.id] || question.sliderConfig?.min);
                                                                if (val === 0.5 && question.id === 'time_commitment') return "30";
                                                                return val;
                                                            })()}
                                                            <span className={cn(typography.heading.h4, "text-muted-foreground ml-2")}>
                                                                {(() => {
                                                                    const val = Number(answers[question.id] || question.sliderConfig?.min);
                                                                    if (val === 0.5 && question.id === 'time_commitment') return " min";
                                                                    return question.sliderConfig?.unit;
                                                                })()}
                                                            </span>
                                                        </div>
                                                    </motion.div>
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    </motion.div>
                                </motion.section>
                            ))}

                            {/* Final Generate Button */}
                            <motion.section
                                variants={fadeInUp}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true }}
                                className={cn(
                                    "max-w-3xl mx-auto py-24 text-center space-y-10",
                                    !allAnswered && "opacity-20 pointer-events-none"
                                )}
                            >
                                <motion.div
                                    variants={staggerContainer}
                                    className="space-y-6 px-4"
                                >
                                    <motion.div
                                        variants={fadeInUp}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary shadow-sm backdrop-blur-sm"
                                    >
                                        <div className="flex h-2 w-2 relative">
                                            <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></div>
                                            <div className="relative inline-flex rounded-full h-2 w-2 bg-primary"></div>
                                        </div>
                                        <span className={typography.ui.badge}>
                                            All Questions Answered
                                        </span>
                                    </motion.div>

                                    <motion.h2
                                        variants={fadeInUp}
                                        className={cn(typography.display.lg, "text-foreground")}
                                    >
                                        Ready to See Your <span className={gradientPresets.heading}>Perfect Path</span>?
                                    </motion.h2>
                                    <motion.p
                                        variants={fadeInUp}
                                        className={cn(typography.body.lg, "text-muted-foreground max-w-xl mx-auto")}
                                    >
                                        We've analyzed your goals and preferences to create a personalized AI training blueprint just for you.
                                    </motion.p>
                                </motion.div>
                                <motion.div
                                    variants={fadeInUp}
                                    className="px-4"
                                >
                                    <Button
                                        size="lg"
                                        onClick={handleGenerate}
                                        className={cn(
                                            "h-16 px-12 rounded-full w-full sm:w-auto sm:min-w-[400px]",
                                            typography.ui.buttonLg,
                                            gradientPresets.ctaButton
                                        )}
                                        disabled={!allAnswered}
                                    >
                                        Generate My Custom Plan
                                    </Button>
                                </motion.div>
                            </motion.section>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            <div className="absolute right-0 bottom-0 top-0 w-1/4 hidden xl:flex items-center justify-center opacity-10 pointer-events-none">
                <div className="w-full aspect-square bg-gradient-to-br from-primary/30 to-secondary/30 blur-[100px] rounded-full" />
            </div>
        </main>
    );
}
