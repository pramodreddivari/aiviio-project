import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import crypto from "crypto";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { answers, metadata } = body;

        // 1. Capture Technical Metadata & Geo (from headers)
        const userAgent = req.headers.get("user-agent") || "";
        const country = req.headers.get("x-vercel-ip-country") || "unknown";
        const city = req.headers.get("x-vercel-ip-city") || "unknown";

        // 2. Log User Discovery Journey in Supabase (Proactive tracking)
        try {
            if (supabase) {
                const { data: userData, error: userError } = await supabase
                    .from('user_tracking')
                    .upsert({
                        device_id: metadata?.deviceId,
                        meta: { ...metadata, userAgent, geo: { country, city } }
                    }, { onConflict: 'device_id' })
                    .select()
                    .single();

                if (!userError && userData) {
                    // Server-side Deduplication: Check if the last submission is identical to the current one
                    const { data: lastSubmission } = await supabase
                        .from('discovery_submissions')
                        .select('answers')
                        .eq('user_id', userData.id)
                        .order('created_at', { ascending: false })
                        .limit(1)
                        .single();

                    const isDuplicate = lastSubmission && JSON.stringify(lastSubmission.answers) === JSON.stringify(answers);

                    if (!isDuplicate) {
                        await supabase.from('discovery_submissions').insert({
                            user_id: userData.id,
                            answers: answers
                        });
                    } else {
                        console.log("Skipping duplicate discovery submission log.");
                    }
                }
            }
        } catch (dbError) {
            console.error("Database Tracking Error:", dbError);
            // Don't block the user if tracking fails
        }

        // 3. Check for Pre-built / Cached Recommendations
        // We simplified the lookup: Use Persona + Category (Goal/Exp) only. 
        // We ignore style/time for instant matches to cover more users with fewer seed records.

        let category = null;
        if (answers.persona === 'working-professionals') category = answers.goals_working_pros;
        else if (answers.persona === 'college-students') category = answers.experience_college;
        else if (answers.persona?.includes('students')) category = answers.challenges_school_students?.[0];

        try {
            // Priority 1: Smart Lookup (Persona + Category)
            // This allows 1 seed record to serve ALL users with that goal, regardless of style/time.
            if (category) {
                const { data: smartCache } = await supabase
                    .from('learning_paths_cache')
                    .select('courses')
                    .eq('persona', answers.persona)
                    .eq('category', category)
                    .limit(1)
                    .single();

                if (smartCache?.courses) {
                    console.log(`Serving smart cache match: ${answers.persona} + ${category}`);
                    return NextResponse.json(smartCache.courses);
                }
            }

            // Priority 2: Exact Hash Match (Legacy/Fallback)
            const answerHash = crypto.createHash('md5').update(JSON.stringify(answers)).digest('hex');
            const { data: exactCache } = await supabase
                .from('learning_paths_cache')
                .select('courses')
                .eq('answers_hash', answerHash)
                .single();

            if (exactCache?.courses) {
                console.log("Serving exact hash match");
                return NextResponse.json(exactCache.courses);
            }
        } catch (cacheError) {
            console.warn("Cache Lookup Failed:", cacheError);
        }

        // 4. AI Generation (If no cache found)
        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json({ error: "API Key missing" }, { status: 500 });
        }

        const prompt = `
            You are an expert AI Career Advisor for Aiviio.
            Persona: ${answers.persona}
            User Details: ${JSON.stringify(answers)}
            Suggest exactly 3 high-quality AI courses (Coursera, Udemy, etc.).
            Return ONLY a JSON array: [{title, description, duration, level, price, roi, curriculum: [{title, items: []}], features: [], successStory: {text, author}, url}]
        `;

        let result;
        try {
            const model25 = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            result = await model25.generateContent(prompt);
        } catch (err) {
            const fallbackModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            result = await fallbackModel.generateContent(prompt);
        }

        const responseText = result.response.text();
        const startIndex = responseText.indexOf('[');
        const endIndex = responseText.lastIndexOf(']') + 1;
        const courses = JSON.parse(responseText.substring(startIndex, endIndex));

        // 5. Store in Cache for next users with Enhanced Metadata
        try {
            // Calculate hash for storage if we generated new results
            const answerHash = crypto.createHash('md5').update(JSON.stringify(answers)).digest('hex');

            // Determine 'category' (Primary differentiator) based on persona
            let category = null;
            if (answers.persona === 'working-professionals') category = answers.goals_working_pros;
            else if (answers.persona === 'college-students') category = answers.experience_college;
            else if (answers.persona?.includes('students')) category = answers.challenges_school_students?.[0]; // Challenges is array

            await supabase.from('learning_paths_cache').insert({
                persona: answers.persona,
                answers_hash: answerHash,
                courses: courses,
                // Enhanced fields for manual management
                learning_style: answers.learning_style,
                time_commitment: answers.time_commitment,
                category: category
            });
        } catch (storeError) {
            console.error("Cache Storage Error:", storeError);
        }

        return NextResponse.json(courses);

    } catch (error: any) {
        console.error("Discovery API Error:", error);

        // Final Safety: If absolutely everything fails, return hardcoded emergency courses
        return NextResponse.json([
            {
                "title": "Generative AI Masterclass",
                "description": "Foundational AI training for professionals.",
                "duration": "8 Weeks",
                "level": "Mixed",
                "price": "₹12,499",
                "roi": "Immediate skill upgrade",
                "curriculum": [{ "title": "Foundation", "items": ["Models", "Prompting"] }],
                "features": ["Certified", "Access to Labs"],
                "successStory": { "text": "Best investment of the year.", "author": "User" },
                "url": "https://www.coursera.org/"
            }
        ]);
    }
}
