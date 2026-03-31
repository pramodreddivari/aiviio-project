import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import crypto from "crypto";
import { discoveryQuestions } from "@/config/content/marketing/discovery";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
    try {
        const { persona, limit = 5 } = await req.json();

        if (!persona) return NextResponse.json({ error: "Persona is required" }, { status: 400 });

        // 1. Identify relevant questions for this persona
        const personaSpecificQuestions = discoveryQuestions.filter(q => q.personaSpecific);
        const commonQuestions = discoveryQuestions.filter(q => !q.personaSpecific && q.id !== 'persona');

        // This is a simplified permutation generator for the demo seeder
        const possibleGoals = discoveryQuestions.find(q => q.id.includes(persona.replace('-', '_')))?.options ||
            discoveryQuestions.find(q => q.id === 'goals_working_pros')?.options || [];

        const learningStyles = discoveryQuestions.find(q => q.id === 'learning_style')?.options || [];
        const timeCommitments = [0.5, 5, 10]; // Markers

        const combinations: any[] = [];

        for (const goal of possibleGoals) {
            for (const style of learningStyles) {
                for (const time of timeCommitments) {
                    const answers: any = {
                        persona: persona,
                        learning_style: style.id,
                        time_commitment: time
                    };

                    // Assign the persona-specific goal/challenge
                    const goalKey = discoveryQuestions.find(q => q.id.includes(persona.replace('-', '_')))?.id || 'goals_working_pros';
                    answers[goalKey] = goal.id;

                    combinations.push(answers);
                }
            }
        }

        console.log(`Total possible combinations for ${persona}: ${combinations.length}`);

        let generatedCount = 0;
        const results = [];

        for (const answers of combinations) {
            if (generatedCount >= limit) break;

            const answerHash = crypto.createHash('md5').update(JSON.stringify(answers)).digest('hex');

            // Check if already in cache
            const { data: existing } = await supabase
                .from('learning_paths_cache')
                .select('id')
                .eq('answers_hash', answerHash)
                .single();

            if (existing) {
                console.log(`Skipping existing hash: ${answerHash}`);
                continue;
            }

            // Call Gemini
            console.log(`Generating for: ${JSON.stringify(answers)}`);
            const prompt = `
                You are an expert AI Career Advisor.
                Persona: ${answers.persona}
                User Details: ${JSON.stringify(answers)}
                Suggest exactly 3 high-quality AI courses (Coursera, Udemy, etc.).
                Return ONLY a JSON array: [{title, description, duration, level, price, roi, curriculum: [{title, items: []}], features: [], successStory: {text, author}, url}]
            `;

            try {
                const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
                const result = await model.generateContent(prompt);
                const responseText = result.response.text();
                const startIndex = responseText.indexOf('[');
                const endIndex = responseText.lastIndexOf(']') + 1;
                const courses = JSON.parse(responseText.substring(startIndex, endIndex));

                // Save to Supabase
                await supabase.from('learning_paths_cache').insert({
                    persona: persona,
                    answers_hash: answerHash,
                    courses: courses
                });

                results.push({ hash: answerHash, status: "generated" });
                generatedCount++;

                // Small delay to avoid rate limits
                await new Promise(resolve => setTimeout(resolve, 2000));
            } catch (err: any) {
                console.error(`Failed to generate for ${answerHash}:`, err.message);
                results.push({ hash: answerHash, status: "failed", error: err.message });
            }
        }

        return NextResponse.json({
            message: `Seeding completed for ${persona}`,
            generated: generatedCount,
            details: results
        });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

