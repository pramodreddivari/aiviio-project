"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Database, Rocket, UserCheck, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import CryptoJS from "crypto-js";
import { discoveryQuestions } from "@/config/content";

const PERSONAS = [
    { id: "primary-students", label: "Primary Students" },
    { id: "secondary-students", label: "Secondary Students" },
    { id: "college-students", label: "College Students" },
    { id: "working-professionals", label: "Working Professionals" },
];

export default function SeederPage() {
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<any>(null);
    const [selectedPersona, setSelectedPersona] = useState(PERSONAS[3].id);
    const [limit, setLimit] = useState(5);

    const handleDownloadCSV = () => {
        const combinations: any[] = [];

        const learningStyles = discoveryQuestions.find(q => q.id === 'learning_style')?.options || [];
        const timeConfig = discoveryQuestions.find(q => q.id === 'time_commitment')?.sliderConfig;
        const timeCommitments = timeConfig?.markers.map(m => m.value) || [0.5, 5, 10];

        // 1. Working Professionals
        const proGoals = discoveryQuestions.find(q => q.id === 'goals_working_pros')?.options || [];
        const proSkills = discoveryQuestions.find(q => q.id === 'skills_pro')?.options || [];

        for (const goal of proGoals) {
            for (const skill of proSkills) {
                for (const style of learningStyles) {
                    for (const time of timeCommitments) {
                        combinations.push({
                            persona: "working-professionals",
                            category: goal.id, // Hierarchy: Goal
                            learning_style: style.id,
                            time_commitment: time,
                            raw: {
                                persona: "working-professionals",
                                goals_working_pros: goal.id,
                                skills_pro: [skill.id],
                                learning_style: style.id,
                                time_commitment: time
                            }
                        });
                    }
                }
            }
        }

        // 2. College Students
        const collegeExp = discoveryQuestions.find(q => q.id === 'experience_college')?.options || [];
        for (const exp of collegeExp) {
            for (const style of learningStyles) {
                for (const time of timeCommitments) {
                    combinations.push({
                        persona: "college-students",
                        category: exp.id, // Hierarchy: Experience
                        learning_style: style.id,
                        time_commitment: time,
                        raw: {
                            persona: "college-students",
                            experience_college: exp.id,
                            learning_style: style.id,
                            time_commitment: time
                        }
                    });
                }
            }
        }

        // 3. School Students
        const studentChallenges = discoveryQuestions.find(q => q.id === 'challenges_school_students')?.options || [];
        const students = ["primary-students", "secondary-students"];

        for (const persona of students) {
            for (const chal of studentChallenges) {
                for (const style of learningStyles) {
                    for (const time of timeCommitments) {
                        combinations.push({
                            persona: persona,
                            category: chal.id, // Hierarchy: Challenge
                            learning_style: style.id,
                            time_commitment: time,
                            raw: {
                                persona: persona,
                                challenges_school_students: [chal.id],
                                learning_style: style.id,
                                time_commitment: time
                            }
                        });
                    }
                }
            }
        }

        // Generate CSV Data with New Hierarchy Columns
        const header = `persona,category,learning_style,time_commitment,answers_hash,user_context_summary,courses\n`;
        const rows = combinations.map(item => {
            // IMPORTANT: Hash must be generated from the RAW answers object that matches what the frontend sends
            const hash = CryptoJS.MD5(JSON.stringify(item.raw)).toString();
            // Category label for readability (optional, here we stick to IDs for DB consistency)
            const summary = `Persona: ${item.persona}, Category: ${item.category}, Style: ${item.learning_style}`;
            return `${item.persona},${item.category},${item.learning_style},${item.time_commitment},${hash},"${summary}","[]"`;
        });

        const csvContent = header + rows.join('\n');

        // Trigger Download
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement("a");
        if (link.download !== undefined) {
            const url = URL.createObjectURL(blob);
            link.setAttribute("href", url);
            link.setAttribute("download", "aiviio_seed_skeleton.csv");
            link.style.visibility = 'hidden';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    };

    const handleSeed = async () => {
        setLoading(true);
        setStatus({ message: "Starting generation... this may take a few minutes." });
        try {
            const res = await fetch("/api/discovery/seed", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ persona: selectedPersona, limit }),
            });
            const data = await res.json();
            setStatus(data);
        } catch (err: any) {
            setStatus({ error: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 text-slate-900 p-8 md:p-20 font-sans">
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest">
                        System Utility
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
                        AI Path <span className="text-blue-600">Seeder</span>
                    </h1>
                    <p className="text-slate-600 text-lg">
                        Populate your Supabase database with pre-generated AI courses.
                        This eliminates real-time latency and API rate limits during demos.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start gap-6 bg-emerald-50 border border-emerald-200 p-6 rounded-2xl">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 text-emerald-700 font-bold uppercase text-xs tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> New Feature
                        </div>
                        <h3 className="text-xl font-bold text-emerald-900">Zero-API Generation Mode</h3>
                        <p className="text-emerald-800/80 max-w-xl text-sm">
                            Save API costs by using a CSV.
                            1) Download the skeleton.
                            2) Upload it to ChatGPT/Gemini with the prompt below.
                            3) Import the result to Supabase.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 w-full md:w-auto">
                        <button
                            onClick={handleDownloadCSV}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-200"
                        >
                            <Database className="w-4 h-4" />
                            Download CSV Skeleton
                        </button>
                        <Button
                            variant="outline"
                            className="bg-white border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 font-semibold"
                            onClick={() => {
                                navigator.clipboard.writeText(`
You are an expert AI Curriculum Designer. I have attached a CSV dataset of STUDENT PROFILES.
For EACH row in the CSV, I need you to design a personalized 'Learning Path' of 3 high-quality courses.

INSTRUCTIONS:
1. Read the 'user_context_summary' column to understand the user.
2. Generate a JSON array of 3 courses for that user following this schema:
   [{ "title": "...", "description": "...", "duration": "...", "price": "...", "level": "...", "roi": "...", "curriculum": [{"title": "...", "items": []}], "features": [], "successStory": {"text": "...", "author": "..."}, "url": "..." }]
3. PASTE this JSON array into the 'courses' column (replacing the empty []).
4. Do NOT modify the 'answers_hash' column. It is critical for the database.
5. Provide the downloadable CSV file with the 'courses' column filled.
                                `);
                                alert("Prompt copied to clipboard!");
                            }}
                        >
                            Copy Magic Prompt
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white border border-slate-200 p-8 rounded-3xl space-y-8 shadow-sm">
                        <div className="space-y-4">
                            <label className="text-sm font-bold text-slate-500 uppercase">Target Persona</label>
                            <div className="grid grid-cols-1 gap-3">
                                {PERSONAS.map(p => (
                                    <button
                                        key={p.id}
                                        onClick={() => setSelectedPersona(p.id)}
                                        className={cn(
                                            "flex items-center gap-3 p-4 rounded-xl border-2 transition-all text-left",
                                            selectedPersona === p.id
                                                ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-200"
                                                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-2.5 h-2.5 rounded-full ring-2 ring-offset-2 ring-offset-transparent transition-all",
                                            selectedPersona === p.id ? "bg-white ring-white/30" : "bg-slate-300 ring-transparent group-hover:bg-blue-400"
                                        )} />
                                        <span className={cn("font-medium", selectedPersona === p.id ? "text-white" : "text-slate-700")}>
                                            {p.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-sm font-bold text-slate-500 uppercase">Batch Limit ({limit} paths)</label>
                            <input
                                type="range"
                                min="1"
                                max="20"
                                value={limit}
                                onChange={(e) => setLimit(parseInt(e.target.value))}
                                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                            />
                            <p className="text-xs text-slate-500">
                                Generating many paths at once may hit Gemini quota limits. 5-10 is recommended per batch.
                            </p>
                        </div>

                        <Button
                            size="lg"
                            onClick={handleSeed}
                            disabled={loading}
                            className="w-full h-16 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-black text-lg shadow-xl shadow-blue-500/20"
                        >
                            {loading ? (
                                <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Seeding Database...</>
                            ) : (
                                <><Database className="mr-2 h-5 w-5" /> Trigger Bulk Generation</>
                            )}
                        </Button>
                    </div>

                    <div className="bg-white border border-slate-200 p-8 rounded-3xl overflow-hidden flex flex-col shadow-sm">
                        <label className="text-sm font-bold text-slate-500 uppercase mb-4">Live Status Log</label>
                        <div className="flex-1 bg-slate-950 rounded-2xl p-6 font-mono text-sm text-blue-300 overflow-y-auto max-h-[400px]">
                            {!status && <div className="text-slate-600 italic">// Waiting for trigger...</div>}
                            {status && (
                                <div className="space-y-2">
                                    <div className="text-blue-500 font-bold">{status.message}</div>
                                    {status.generated !== undefined && (
                                        <div className="text-emerald-400">Successfully Generated: {status.generated} records</div>
                                    )}
                                    {status.details?.map((d: any, i: number) => (
                                        <div key={i} className={cn(
                                            "text-xs border-l-2 pl-3 py-1",
                                            d.status === "generated" ? "border-emerald-500 text-slate-300" : "border-red-500 text-red-400"
                                        )}>
                                            [{d.hash.substring(0, 8)}] {d.status === "generated" ? "SUCCESS" : "FAILED"}
                                            {d.error && <div className="opacity-60 text-[10px]">{d.error}</div>}
                                        </div>
                                    ))}
                                    {status.error && <div className="text-red-500">ERROR: {status.error}</div>}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: Rocket, title: "Zero Latency", desc: "Users see results instantly from cache." },
                        { icon: UserCheck, title: "Full Control", desc: "Manually edit courses in Supabase." },
                        { icon: ShieldAlert, title: "Anti-Throttling", desc: "Batch process to stay under AI limits." },
                    ].map((feature, i) => (
                        <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
                            <feature.icon className="w-6 h-6 text-blue-600 shrink-0" />
                            <div>
                                <div className="font-bold text-sm text-slate-900">{feature.title}</div>
                                <div className="text-xs text-slate-500 leading-relaxed">{feature.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
