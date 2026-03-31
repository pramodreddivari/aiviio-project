import { notFound } from "next/navigation";
import { personasContent } from "@/config/content";
import {
    Navbar,
    TargetAudience,
    Courses,
    ContactFooter,
    Results,
    CompanyTrust,
    ComparisonTable
} from "@/components/sections";
import { Hero } from "@/components/sections/Hero";
import { PersonaHero } from "./_components/PersonaHero";

export function generateStaticParams() {
    return personasContent.map((persona) => ({
        persona: persona.slug,
    }));
}

export default async function PersonaPage({ params }: { params: Promise<{ persona: string }> }) {
    const { persona } = await params;
    const personaData = personasContent.find((p) => p.slug === persona);

    if (!personaData) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background text-foreground selection:bg-primary/30">
            <Navbar />

            {/* Persona-Specific Hero */}
            <PersonaHero persona={personaData} />

            <CompanyTrust />

            {/* Persona-Specific Sections */}
            <section className="py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black mb-6">Why {personaData.name} choose Aiviio</h2>
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold text-primary mb-2">Pain Points Solved</h3>
                                    <ul className="space-y-2">
                                        {personaData.painPoints.map((point, i) => (
                                            <li key={i} className="flex gap-2 items-start">
                                                <span className="text-rose-500 font-bold">✕</span>
                                                <span className="text-muted-foreground">{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-emerald-500 mb-2">Your New Reality</h3>
                                    <ul className="space-y-2">
                                        {personaData.goals.map((goal, i) => (
                                            <li key={i} className="flex gap-2 items-start">
                                                <span className="text-emerald-500 font-bold">✓</span>
                                                <span className="text-muted-foreground">{goal}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="bg-background/50 backdrop-blur-xl p-8 rounded-[2.5rem] border border-border shadow-2xl">
                            <div className="text-6xl mb-6">{personaData.icon}</div>
                            <p className="text-lg italic font-medium text-foreground/80 leading-relaxed">
                                "{personaData.description}"
                            </p>
                            <div className="mt-8 pt-8 border-t border-border">
                                <div className="text-sm font-bold text-muted-foreground mb-2">Pricing Preference</div>
                                <div className="text-2xl font-black text-primary">{personaData.pricingSensitivity}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Recommended Courses for this Persona */}
            <section id="recommended-courses" className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black mb-4">Recommended for You</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">Courses hand-picked to match your specific goals and experience level.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {personaData.recommendedCourses.map((course, idx) => (
                            <div key={idx} className="bg-card rounded-[2rem] border border-border p-8 flex flex-col h-full hover:shadow-2xl transition-all hover:-translate-y-2 relative overflow-hidden group">
                                {idx === 0 && <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-6 py-2 rounded-bl-2xl font-black text-xs">Sweet Spot</div>}
                                <div className="text-xs font-black text-primary mb-4">{course.level} • {course.duration}</div>
                                <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{course.title}</h3>
                                <p className="text-muted-foreground mb-6 line-clamp-3">{course.description}</p>
                                <div className="mt-auto space-y-6">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-black">{course.price}</span>
                                        {course.emi && <span className="text-sm text-muted-foreground">or {course.emi}</span>}
                                    </div>
                                    <div className="space-y-3">
                                        {course.features.map((f, i) => (
                                            <div key={i} className="flex items-center gap-2 text-sm font-medium">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                {f}
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-black hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                                        Enroll Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ContactFooter />
        </main>
    );
}
