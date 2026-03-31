"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trainingPlansContent } from "@/config/content";
import { gradientPresets } from "@/lib/theme";

export function TrainingPlans({ projectTitle, defaultTab, isPersonalized, courseName }: {
    projectTitle?: string,
    defaultTab?: string,
    isPersonalized?: boolean,
    courseName?: string
}) {
    const [genAI4Week, genAI8Week, copilot4Week] = trainingPlansContent.plans.map(plan => plan.weeks);

    const PlanContent = ({ items }: { items: typeof genAI4Week }) => {
        // Personalize the last item if projectTitle is provided
        const personalizedItems = projectTitle ? items.map((item, idx) => {
            if (idx === items.length - 1) {
                return {
                    ...item,
                    desc: `Complete your journey by shipping your capstone project: ${projectTitle}.`
                };
            }
            return item;
        }) : items;

        const containerRef = useRef<HTMLDivElement>(null);
        const { scrollYProgress } = useScroll({
            target: containerRef,
            offset: ["start 80%", "end 50%"]
        });

        const height = useScrollYProgress(scrollYProgress);

        return (
            <div ref={containerRef} className="relative mt-12 md:pl-0">
                {/* Continuous Track */}
                <div className="absolute left-[22px] md:left-[23px] top-0 bottom-8 w-1 bg-white/5 rounded-full" />
                <motion.div
                    className="absolute left-[22px] md:left-[23px] top-0 w-1 bg-gradient-to-b from-indigo-500 via-purple-500 to-cyan-500 rounded-full origin-top z-10"
                    style={{ height }}
                />

                <div className="space-y-12">
                    {personalizedItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: i * 0.1 }}
                            className="flex gap-6 md:gap-10 items-start relative z-10"
                        >
                            {/* Circle Node */}
                            <div className="relative shrink-0">
                                <div className="w-12 h-12 rounded-full bg-background border-2 border-white/10 flex items-center justify-center relative z-20 shadow-lg shadow-black/50 group-hover:border-primary/50 transition-colors">
                                    <span className={`text-sm font-bold ${gradientPresets.badge} font-mono`}>0{i + 1}</span>
                                </div>
                                {/* Glow effect behind circle */}
                                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full z-10" />
                            </div>

                            {/* Content Card */}
                            <Card className="flex-1 glass-card border-white/5 hover:border-primary/30 transition-all rounded-3xl group hover:-translate-y-1 duration-300">
                                <CardHeader className="pb-2">
                                    <div className="flex flex-wrap justify-between items-center mb-1 gap-2">
                                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-3 py-0.5 text-[10px] md:text-xs">{item.week}</Badge>
                                    </div>
                                    <CardTitle className="text-xl text-foreground font-bold group-hover:text-primary transition-colors">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent className="pb-6">
                                    <CardDescription className="text-muted-foreground/80 text-sm md:text-base leading-relaxed">{item.desc}</CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section id="training-plans" aria-label="Training Curriculum" className="py-12 md:py-24 bg-background z-10 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-12 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 rounded-full px-4 py-1 text-[10px] md:text-xs font-bold">{trainingPlansContent.badge}</Badge>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-6xl font-black tracking-tight"
                    >
                        {isPersonalized ? (
                            <>Your Journey to <span className={gradientPresets.heading}>{courseName || "Mastery"}</span></>
                        ) : (
                            <>{trainingPlansContent.heading.split(' Mastery')[0]} <span className={gradientPresets.heading}>Mastery</span></>
                        )}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium"
                    >
                        {isPersonalized ? "A proven curriculum foundation dynamically tailored to your personal learning identity." : trainingPlansContent.subtitle}
                    </motion.p>
                </div>

                <Tabs defaultValue={defaultTab || "genai-4"} className="max-w-4xl mx-auto">
                    {!isPersonalized && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <TabsList className="grid w-full grid-cols-3 h-auto glass-card p-1.5 gap-2 rounded-2xl border-white/5 bg-white/5">
                                {trainingPlansContent.plans.map((plan, index) => (
                                    <TabsTrigger
                                        key={index}
                                        value={['genai-4', 'genai-8', 'copilot'][index]}
                                        className={`py-2.5 md:py-3 rounded-xl font-medium ${gradientPresets.tabActive} transition-all text-xs md:text-sm text-muted-foreground hover:text-foreground`}
                                    >
                                        {plan.name}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </motion.div>
                    )}

                    <TabsContent value="genai-4">
                        <PlanContent items={genAI4Week} />
                    </TabsContent>
                    <TabsContent value="genai-8">
                        {!isPersonalized && <p className="text-center text-muted-foreground mt-8 mb-4 text-sm italic">{trainingPlansContent.plans[1].subtitle}</p>}
                        <PlanContent items={genAI8Week} />
                    </TabsContent>
                    <TabsContent value="copilot">
                        <PlanContent items={copilot4Week} />
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
}

// Helper hook for the progress height
function useScrollYProgress(scrollYProgress: any) {
    return useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
}
