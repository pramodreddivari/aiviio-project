import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { ctaId, deviceId, pageUrl, metadata } = body;

        if (!ctaId || !deviceId) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // 1. Ensure User Exists (Upsert)
        let userId;

        const { data: existingUser } = await supabase
            .from('user_tracking')
            .select('id')
            .eq('device_id', deviceId)
            .single();

        if (existingUser) {
            userId = existingUser.id;
        } else {
            // Create user on the fly if they clicked a button before generating a path
            const { data: newUser, error: createError } = await supabase
                .from('user_tracking')
                .insert({
                    device_id: deviceId,
                    meta: { source: 'cta_click_first', ...metadata } // Minimal initial meta
                })
                .select('id')
                .single();

            if (createError) {
                console.error("Failed to auto-create user for CTA:", createError);
                return NextResponse.json({ error: "Tracking init failed" }, { status: 500 });
            }
            userId = newUser.id;
        }

        if (userId) {
            // 2. Insert interaction
            const { error: insertError } = await supabase.from('cta_interactions').insert({
                user_id: userId,
                cta_id: ctaId,
                page_url: pageUrl,
                metadata: metadata || {}
            });

            if (insertError) {
                console.error("Interaction Insert Error:", insertError);
                return NextResponse.json({ error: insertError.message }, { status: 500 });
            }
        }

        return NextResponse.json({ status: "success" });
    } catch (error: any) {
        console.error("CTA Tracking Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
