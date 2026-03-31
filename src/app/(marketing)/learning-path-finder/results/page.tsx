"use client";

import { motion } from "framer-motion";
import { useDiscoveryStore } from "@/hooks/useDiscoveryStore";
import { getDeviceMetadata } from "@/lib/user-tracking";
import { personasContent } from "@/config/content";
import { Navbar, Results, ContactFooter, ComparisonTable, Courses, TrainingPlans, CapstoneProjects } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { CheckCircle2, TrendingUp, Clock, BarChart3, Star, ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { gradientPresets } from "@/lib/theme";
import { typography } from "@/lib/typography";
import { fadeInUp, staggerContainer, cardAnimation } from "@/lib/animations";
import { FloatingContact } from "@/components/ui/FloatingContact";

import { useState, useEffect, useRef } from "react";

export default function DiscoveryResultsPage() {
    const { answers, setRecommendedCourses, setSelectedCourseId } = useDiscoveryStore();
    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [expandedCurriculums, setExpandedCurriculums] = useState<Record<number, boolean>>({});

    const toggleCurriculum = (index: number) => {
        setExpandedCurriculums(prev => ({ ...prev, [index]: !prev[index] }));
    };

    // Difficulty Bar component
    const DifficultyIndicator = ({ level }: { level: string }) => {
        const lower = level?.toLowerCase() || "";
        const isActive = (target: string) => {
            if (lower.includes("advanced")) return true;
            if (lower.includes("intermediate") && (target === "low" || target === "mid")) return true;
            if (lower.includes("beginner") && target === "low") return true;
            return false;
        };

        return (
            <div className="flex items-center gap-1">
                <div className={cn("w-1 h-3 rounded-full", isActive("low") ? "bg-primary" : "bg-primary/20")} />
                <div className={cn("w-1 h-4 rounded-full", isActive("mid") ? "bg-primary" : "bg-primary/20")} />
                <div className={cn("w-1 h-5 rounded-full", isActive("high") ? "bg-primary" : "bg-primary/20")} />
            </div>
        );
    };

    const isFetching = useRef(false);

    useEffect(() => {
        async function fetchRecommendations() {
            if (!answers.persona || isFetching.current) return;

            try {
                isFetching.current = true;
                const metadata = getDeviceMetadata();
                //const workerUrl = process.env.NEXT_PUBLIC_WORKER_URL || process.env.NEXT_PUBLIC_API_URL;
                const workerUrl = process.env.NEXT_PUBLIC_WORKER_URL;
                // If S3, we MUST use the worker URL. If local, we can fallback to internal API if worker Url isn't set.
                const endpoint = workerUrl || "/api/discovery/recommendations";

                // If we are hitting the worker, we need the action. If internal API, we don't (but it won't hurt).
                const bodyPayload = (workerUrl)
                    ? { action: "get_recommendations", answers, metadata }
                    : { answers, metadata };

                console.log("Fetching recommendations from:", endpoint); // Debug log

                const response = await fetch(endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(bodyPayload),
                });

                const contentType = response.headers.get("content-type");
                if (contentType && contentType.includes("text/html")) {
                    throw new Error("Received HTML instead of JSON. This usually means the API route is missing (S3/Static Export) or the Worker URL is incorrect.");
                }

                if (!response.ok) {
                    const errorText = await response.text();
                    let errorData;
                    try {
                        errorData = JSON.parse(errorText);
                    } catch (e) {
                        errorData = { message: errorText || `API Error: ${response.status}` };
                    }
                    throw new Error(errorData.error || errorData.message || "Failed to fetch recommendations");
                }

                const data = await response.json();
                setCourses(data);
                setRecommendedCourses(data);
            } catch (err: any) {
                console.error("Discovery Error:", err);
                setError(err.message);
            } finally {
                setLoading(false);
                isFetching.current = false;
            }
        }

        if (Object.keys(answers).length > 0) {
            fetchRecommendations();
        } else {
            setLoading(false);
        }
        // Use JSON.stringify to compare content, not object reference
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [JSON.stringify(answers)]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[60px] md:blur-[120px] rounded-full opacity-10" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 blur-[60px] md:blur-[120px] rounded-full opacity-10" />
                </div>

                <div className="relative z-10 text-center px-6 max-w-2xl mx-auto space-y-12">
                    {/* Animated Loader */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="flex justify-center"
                    >
                        <div className="relative">
                            {/* Outer rotating ring */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                                className="w-24 h-24 rounded-full border-4 border-primary/20 border-t-primary"
                            />
                            {/* Inner pulsing circle */}
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.5, 1, 0.5]
                                }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-gradient-to-br from-primary to-cyan-500"
                            />
                            {/* Center dot */}
                            <motion.div
                                animate={{
                                    scale: [1, 0.8, 1],
                                }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-white shadow-lg"
                            />
                        </div>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-4"
                    >
                        <h2 className={cn(typography.display.md, "text-foreground")}>
                            Crafting Your <span className={gradientPresets.heroAnimated}>Perfect Path</span>
                        </h2>
                        <p className={cn(typography.body.base, "text-muted-foreground")}>
                            Our AI is analyzing thousands of courses to find your ideal match
                        </p>
                    </motion.div>

                    {/* Animated Steps */}
                    <div className="space-y-4">
                        {[
                            { text: "Analyzing your goals and preferences", delay: 0 },
                            { text: "Matching with expert-curated courses", delay: 0.8 },
                            { text: "Calculating learning outcomes", delay: 1.6 },
                            { text: "Personalizing your curriculum", delay: 2.4 }
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{
                                    opacity: [0, 1, 1, 0.3],
                                    x: [-20, 0, 0, 0]
                                }}
                                transition={{
                                    duration: 3.2,
                                    repeat: Infinity,
                                    delay: step.delay,
                                    times: [0, 0.1, 0.7, 1]
                                }}
                                className="flex items-center gap-4 justify-center"
                            >
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.5, 1, 0.5]
                                    }}
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        delay: step.delay
                                    }}
                                    className="w-2 h-2 rounded-full bg-primary"
                                />
                                <span className={cn(typography.body.sm, "text-muted-foreground")}>
                                    {step.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Progress Bar */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="max-w-md mx-auto"
                    >
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                                animate={{
                                    x: ["-100%", "100%"]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                className="h-full w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent"
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    if (error || courses.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background text-center p-6 gap-6">
                <div className="space-y-4">
                    <h2 className="text-3xl font-black tracking-tight">AI Advisor Error</h2>
                    <div className="bg-destructive/10 border border-destructive/20 p-6 rounded-[2rem] max-w-lg mx-auto">
                        <p className="text-destructive font-bold text-sm leading-relaxed">{error || "No paths could be generated."}</p>
                    </div>
                </div>
                <Link href="/learning-path-finder">
                    <Button size="lg" className={cn("h-16 px-12 rounded-2xl font-black shadow-xl", gradientPresets.ctaButton)}>
                        Try Discovery Again
                    </Button>
                </Link>
            </div>
        );
    }


    return (
        <main className="min-h-screen bg-background overflow-hidden relative">
            <Navbar />
            <FloatingContact />

            {/* Background Decor */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[60px] md:blur-[120px] rounded-full opacity-30" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 blur-[60px] md:blur-[120px] rounded-full opacity-30" />
            </div>

            <div className="container mx-auto px-4 pt-32 md:pt-40 relative z-10 pb-20">
                <div className="max-w-6xl mx-auto space-y-16">

                    {/* Header */}
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                        className="text-center space-y-6 max-w-3xl mx-auto"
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
                                AI-Powered Recommendations
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className={cn(typography.display.lg, "text-foreground")}
                        >
                            Your Personalized <span className={gradientPresets.heroAnimated}>Learning Paths</span>
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className={cn(typography.body.lg, "text-muted-foreground max-w-2xl mx-auto")}
                        >
                            Our AI has analyzed thousands of courses to find the perfect matches for your goals and learning style.
                        </motion.p>
                    </motion.div>

                    {/* All Courses Rendered Identically */}
                    <motion.div
                        initial="initial"
                        animate="animate"
                        variants={staggerContainer}
                        className="space-y-10"
                    >
                        {courses.map((course: any, index: number) => (
                            <motion.div
                                key={index}
                                variants={cardAnimation}
                                whileHover={{
                                    y: -6,
                                    transition: { duration: 0.3, ease: "easeOut" }
                                }}
                                className="relative"
                            >
                                {/* Glow effect for first course */}
                                {index === 0 && (
                                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 to-cyan-500/30 rounded-[2.5rem] blur-xl opacity-50" />
                                )}

                                <div className={cn(
                                    "relative glass-card rounded-2xl border-2 p-6 md:p-10 overflow-hidden group transition-all duration-300",
                                    "backdrop-blur-sm",
                                    index === 0
                                        ? "border-primary/30 bg-gradient-to-br from-primary/5 to-cyan-500/5 shadow-xl shadow-primary/10"
                                        : "border-border/50 bg-card/50 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
                                )}>
                                    {/* Sweet Spot Badge */}
                                    {index === 0 && (
                                        <motion.div
                                            initial={{ scale: 0, rotate: -45 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
                                            className="absolute top-0 right-0 bg-gradient-to-r from-primary to-cyan-500 text-white px-6 py-2 md:px-8 md:py-3 rounded-bl-2xl font-black uppercase tracking-wider flex items-center gap-2 z-20 shadow-lg"
                                        >
                                            <CheckCircle2 className="w-4 h-4" />
                                            <span className={typography.ui.badge}>Your Sweet Spot</span>
                                        </motion.div>
                                    )}

                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-start mt-8 md:mt-0">
                                        {/* Course Content */}
                                        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
                                            <div className="space-y-4">
                                                {/* Meta Info */}
                                                <div className="flex flex-wrap gap-3">
                                                    <motion.span
                                                        whileHover={{ scale: 1.05 }}
                                                        className={cn(
                                                            typography.ui.badge,
                                                            "flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20"
                                                        )}
                                                    >
                                                        <Clock className="w-4 h-4" />
                                                        {course.duration}
                                                    </motion.span>
                                                    <motion.span
                                                        whileHover={{ scale: 1.05 }}
                                                        className={cn(
                                                            typography.ui.badge,
                                                            "flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20"
                                                        )}
                                                    >
                                                        <DifficultyIndicator level={course.level} />
                                                        {course.level}
                                                    </motion.span>
                                                </div>

                                                {/* Title & Description */}
                                                <h2 className={cn(typography.heading.h2, "text-foreground group-hover:text-primary transition-colors")}>
                                                    {course.title}
                                                </h2>
                                                <p className={cn(typography.body.base, "text-muted-foreground max-w-2xl")}>
                                                    {course.description}
                                                </p>
                                            </div>

                                            {/* ROI Highlight */}
                                            {course.roi && (
                                                <motion.div
                                                    whileHover={{ scale: 1.02 }}
                                                    className="glass-card bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border-2 border-emerald-500/20 p-5 rounded-2xl flex items-center gap-4 group/roi transition-all"
                                                >
                                                    <motion.div
                                                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                                        transition={{ duration: 0.5 }}
                                                        className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0"
                                                    >
                                                        <TrendingUp className="w-6 h-6 text-emerald-500" />
                                                    </motion.div>
                                                    <div>
                                                        <div className={cn(typography.ui.badge, "text-emerald-600")}>
                                                            Projected Outcomes
                                                        </div>
                                                        <div className={cn(typography.body.sm, "text-emerald-700 font-bold mt-1")}>
                                                            {course.roi}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}

                                            {/* Curriculum */}
                                            {course.curriculum && (
                                                <div className="space-y-4">
                                                    <div className={cn(typography.heading.h5, "text-foreground")}>
                                                        Course Curriculum
                                                    </div>
                                                    <motion.div
                                                        variants={staggerContainer}
                                                        initial="initial"
                                                        whileInView="animate"
                                                        viewport={{ once: true }}
                                                        className="grid grid-cols-1 gap-4"
                                                    >
                                                        {(expandedCurriculums[index] ? course.curriculum : course.curriculum.slice(0, 2)).map((module: any, i: number) => (
                                                            <motion.div
                                                                key={i}
                                                                variants={fadeInUp}
                                                                whileHover={{ scale: 1.02, x: 4 }}
                                                                className="glass-card bg-card/30 p-5 rounded-xl border border-border/50 hover:border-primary/30 transition-all space-y-3"
                                                            >
                                                                <div className="flex items-center gap-3">
                                                                    <motion.span
                                                                        whileHover={{ rotate: 360 }}
                                                                        transition={{ duration: 0.5 }}
                                                                        className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center shrink-0"
                                                                    >
                                                                        <span className={cn(typography.ui.badge, "text-primary text-[10px]")}>
                                                                            {String(i + 1).padStart(2, '0')}
                                                                        </span>
                                                                    </motion.span>
                                                                    <span className={cn(typography.heading.h5, "text-foreground")}>
                                                                        {module.title}
                                                                    </span>
                                                                </div>
                                                                <div className="flex flex-wrap gap-2 pl-11">
                                                                    {module.items.map((item: string, j: number) => (
                                                                        <motion.span
                                                                            key={j}
                                                                            whileHover={{ scale: 1.05, y: -2 }}
                                                                            className={cn(
                                                                                typography.body.xs,
                                                                                "bg-muted/50 px-3 py-1.5 rounded-lg text-muted-foreground border border-border/50 hover:border-primary/30 hover:bg-muted/80 transition-all cursor-default"
                                                                            )}
                                                                        >
                                                                            {item}
                                                                        </motion.span>
                                                                    ))}
                                                                </div>
                                                            </motion.div>
                                                        ))}

                                                        {course.curriculum.length > 2 && (
                                                            <motion.button
                                                                whileHover={{ scale: 1.02 }}
                                                                whileTap={{ scale: 0.98 }}
                                                                onClick={() => toggleCurriculum(index)}
                                                                className={cn(
                                                                    typography.ui.badge,
                                                                    "flex items-center gap-2 text-primary pt-2 hover:opacity-80 transition-opacity"
                                                                )}
                                                            >
                                                                {expandedCurriculums[index] ? (
                                                                    <><ChevronUp className="w-4 h-4" /> Show Less</>
                                                                ) : (
                                                                    <><ChevronDown className="w-4 h-4" /> View Full Curriculum ({course.curriculum.length - 2} more modules)</>
                                                                )}
                                                            </motion.button>
                                                        )}
                                                    </motion.div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Pricing & Action */}
                                        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6 w-full">
                                            <motion.div
                                                whileHover={{ scale: 1.02 }}
                                                className="glass-card bg-gradient-to-br from-muted/30 to-muted/10 border-2 border-border/50 p-8 rounded-2xl space-y-6 relative overflow-hidden group/pricing"
                                            >
                                                {/* Background Glow */}
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-16 -mt-16 opacity-50" />

                                                <div className="space-y-3 relative z-10">
                                                    <div className={cn(typography.ui.badge, "text-muted-foreground opacity-70")}>
                                                        Course Investment
                                                    </div>
                                                    <div className={cn(typography.display.sm, "text-foreground")}>
                                                        {course.price}
                                                    </div>
                                                </div>

                                                {course.successStory && (
                                                    <div className="space-y-4 relative z-10">
                                                        <div className="flex gap-1">
                                                            {[1, 2, 3, 4, 5].map(i => (
                                                                <motion.div
                                                                    key={i}
                                                                    initial={{ scale: 0, rotate: -180 }}
                                                                    animate={{ scale: 1, rotate: 0 }}
                                                                    transition={{ delay: i * 0.1, type: "spring" }}
                                                                >
                                                                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                        <p className={cn(typography.body.sm, "text-foreground/80 italic leading-relaxed")}>
                                                            "{course.successStory.text}"
                                                        </p>
                                                        <div className={cn(typography.ui.badge, "text-muted-foreground")}>
                                                            — {course.successStory.author}
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="space-y-4 pt-4 relative z-10">
                                                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                                        <Button
                                                            size="lg"
                                                            onClick={() => {
                                                                setSelectedCourseId(course.title);
                                                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                                            }}
                                                            className={cn(
                                                                "h-14 w-full rounded-full",
                                                                typography.ui.button,
                                                                gradientPresets.ctaButton
                                                            )}
                                                        >
                                                            Enroll Now & Start Learning
                                                        </Button>
                                                    </motion.div>
                                                </div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            <ContactFooter isSimplified={true} />
        </main>
    );
}

