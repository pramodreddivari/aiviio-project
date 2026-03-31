export default {
    async fetch(request, env) {
        const corsHeaders = {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "POST, OPTIONS",
            "Access-Control-Allow-Headers": "Content-Type",
        };
        if (request.method === "OPTIONS") {
            return new Response(null, { headers: corsHeaders });
        }
        try {
            // 1. Capture Raw Body and Headers
            const rawBody = await request.text();
            const signature = request.headers.get("x-razorpay-signature");
            const contentType = request.headers.get("content-type") || "";

            // --- CALLBACK REDIRECT HANDLING (For Instagram/FB/Mobile) ---
            if (contentType.includes("application/x-www-form-urlencoded")) {
                const params = new URLSearchParams(rawBody);
                const razorpay_order_id = params.get("razorpay_order_id");
                const razorpay_payment_id = params.get("razorpay_payment_id");
                const razorpay_signature = params.get("razorpay_signature");

                const url = new URL(request.url);
                const leadId = url.searchParams.get("leadId");

                if (razorpay_signature && leadId) {
                    // Verify Signature
                    const body = razorpay_order_id + "|" + razorpay_payment_id;
                    const encoder = new TextEncoder();
                    const key = await crypto.subtle.importKey(
                        "raw", encoder.encode(env.RAZORPAY_KEY_SECRET),
                        { name: "HMAC", hash: "SHA-256" }, false, ["verify"]
                    );
                    const verified = await crypto.subtle.verify(
                        "HMAC", key, hexToUint8Array(razorpay_signature), encoder.encode(body)
                    );

                    if (verified) {
                        await env.DB.prepare(`
                            UPDATE inquiries SET status = 'Paid', razorpay_payment_id = ?, razorpay_order_id = ?, razorpay_signature = ?, paid_at = CURRENT_TIMESTAMP WHERE id = ?
                        `).bind(razorpay_payment_id, razorpay_order_id, razorpay_signature, leadId).run();

                        // Sync to Supabase
                        try {
                            if (env.SUPABASE_URL && env.SUPABASE_KEY) {
                                await fetch(`${env.SUPABASE_URL}/rest/v1/leads?metadata->>lead_id=eq.${leadId}`, {
                                    method: 'PATCH',
                                    headers: {
                                        'apikey': env.SUPABASE_KEY,
                                        'Authorization': `Bearer ${env.SUPABASE_KEY}`,
                                        'Content-Type': 'application/json'
                                    },
                                    body: JSON.stringify({
                                        status: 'Paid',
                                        razorpay_payment_id,
                                        razorpay_order_id,
                                        paid_at: new Date().toISOString()
                                    })
                                });
                            }
                        } catch (e) { console.error("Supabase Sync Error", e); }

                        return Response.redirect(`${env.FRONTEND_URL || 'https://aiviio.com'}/thank-you`, 302);
                    }
                }
                return Response.redirect(`${env.FRONTEND_URL || 'https://aiviio.com'}/payment-failed`, 302);
            }

            // --- WEBHOOK HANDLING ---
            if (signature) {
                // Verify Webhook Signature (requires crypto and RAZORPAY_WEBHOOK_SECRET)
                if (env.RAZORPAY_WEBHOOK_SECRET) {
                    const encoder = new TextEncoder();
                    const key = await crypto.subtle.importKey(
                        "raw",
                        encoder.encode(env.RAZORPAY_WEBHOOK_SECRET),
                        { name: "HMAC", hash: "SHA-256" },
                        false,
                        ["verify"]
                    );
                    const verified = await crypto.subtle.verify(
                        "HMAC",
                        key,
                        hexToUint8Array(signature),
                        encoder.encode(rawBody)
                    );

                    if (!verified) {
                        return new Response("Invalid Signature", { status: 401 });
                    }
                }

                const payload = JSON.parse(rawBody);

                // We only care about successful payments
                if (payload.event === "payment.captured") {
                    const payment = payload.payload.payment.entity;
                    const leadId = payment.notes?.leadId;

                    if (leadId) {
                        await env.DB.prepare(`
                            UPDATE inquiries 
                            SET status = 'Paid', 
                                razorpay_payment_id = ?, 
                                razorpay_order_id = ?, 
                                razorpay_signature = 'WEBHOOK_VERIFIED',
                                amount = ?,
                                method = ?,
                                paid_at = CURRENT_TIMESTAMP
                            WHERE id = ?
                        `).bind(payment.id, payment.order_id, payment.amount, payment.method, leadId).run();

                        // Sync to Supabase
                        try {
                            if (env.SUPABASE_URL && env.SUPABASE_KEY) {
                                await fetch(`${env.SUPABASE_URL}/rest/v1/leads?metadata->>lead_id=eq.${leadId}`, {
                                    method: 'PATCH',
                                    headers: {
                                        'apikey': env.SUPABASE_KEY,
                                        'Authorization': `Bearer ${env.SUPABASE_KEY}`,
                                        'Content-Type': 'application/json'
                                    },
                                    body: JSON.stringify({
                                        status: 'Paid',
                                        razorpay_payment_id: payment.id,
                                        razorpay_order_id: payment.order_id,
                                        amount: payment.amount,
                                        method: payment.method,
                                        paid_at: new Date().toISOString()
                                    })
                                });
                            }
                        } catch (e) { console.error("Supabase Webhook Sync Error", e); }

                        // Success Emails Fail-safe
                        try {
                            const { results } = await env.DB.prepare("SELECT firstname, email, subject FROM inquiries WHERE id = ?").bind(leadId).all();
                            if (results && results.length > 0) {
                                const lead = results[0];
                                const adminEmail = env.ADMIN_EMAIL || 'mahesh@aiviio.com';
                                const senderEmail = env.SENDER_EMAIL || 'contact@contact.aiviio.com';

                                await fetch('https://api.resend.com/emails', {
                                    method: 'POST',
                                    headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        from: `Aiviio Alerts <${senderEmail}>`,
                                        to: [adminEmail],
                                        subject: `[PAID-WEBHOOK] ${lead.firstname} - Enrollment Confirmed!`,
                                        text: `Payment verified via webhook.\n\nName: ${lead.firstname}\nEmail: ${lead.email}\nInquiry: ${lead.subject}\nPayment ID: ${payment.id}`
                                    })
                                });

                                await fetch('https://api.resend.com/emails', {
                                    method: 'POST',
                                    headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        from: `Aiviio Team <${senderEmail}>`,
                                        to: [lead.email],
                                        subject: 'Welcome to Aiviio - Your Enrollment is Confirmed!',
                                        text: `Hi ${lead.firstname},\n\nThank you for your payment. Your enrollment in "${lead.subject.split(': ')[1] || lead.subject}" is now confirmed.\n\nOur team will reach out to you within 24 hours.\n\nWelcome aboard!\nThe Aiviio Team`
                                    })
                                });
                            }
                        } catch (e) { console.error("Webhook Email Error", e); }

                        console.log(`Webhook: Lead ${leadId} marked as PAID with amount ${payment.amount}.`);
                    }
                }

                return new Response("OK", { status: 200 });
            }

            // --- STANDARD API HANDLING ---
            const data = JSON.parse(rawBody);

            // Action: CREATE_ORDER
            if (data.action === "create_order") {
                const { amount, leadId } = data;
                const auth = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);

                const razorRes = await fetch("https://api.razorpay.com/v1/orders", {
                    method: "POST",
                    headers: {
                        "Authorization": `Basic ${auth}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        amount: amount * 100, // paise
                        currency: "INR",
                        receipt: `rcpt_${leadId}`,
                        notes: { leadId: leadId }
                    })
                });
                const order = await razorRes.json();
                return new Response(JSON.stringify(order), {
                    status: razorRes.status,
                    headers: { ...corsHeaders, "Content-Type": "application/json" }
                });
            }

            // Action: VERIFY_PAYMENT (Replaces local Next.js verify route)
            if (data.action === "verify_payment") {
                const { leadId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = data;

                // Verify Signature using HMAC SHA256
                const body = razorpay_order_id + "|" + razorpay_payment_id;
                const encoder = new TextEncoder();
                const key = await crypto.subtle.importKey(
                    "raw",
                    encoder.encode(env.RAZORPAY_KEY_SECRET),
                    { name: "HMAC", hash: "SHA-256" },
                    false,
                    ["verify"]
                );

                const verified = await crypto.subtle.verify(
                    "HMAC",
                    key,
                    hexToUint8Array(razorpay_signature),
                    encoder.encode(body)
                );

                if (!verified) {
                    return new Response(JSON.stringify({ success: false, message: "Invalid Signature" }), {
                        status: 400,
                        headers: { ...corsHeaders, "Content-Type": "application/json" }
                    });
                }

                // Update Database
                await env.DB.prepare(`
                    UPDATE inquiries 
                    SET status = 'Paid', 
                        razorpay_payment_id = ?, 
                        razorpay_order_id = ?, 
                        razorpay_signature = ?,
                        paid_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                `).bind(razorpay_payment_id, razorpay_order_id, razorpay_signature, leadId).run();

                // Sync to Supabase
                try {
                    if (env.SUPABASE_URL && env.SUPABASE_KEY) {
                        await fetch(`${env.SUPABASE_URL}/rest/v1/leads?metadata->>lead_id=eq.${leadId}`, {
                            method: 'PATCH',
                            headers: {
                                'apikey': env.SUPABASE_KEY,
                                'Authorization': `Bearer ${env.SUPABASE_KEY}`,
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                status: 'Paid',
                                razorpay_payment_id,
                                razorpay_order_id,
                                paid_at: new Date().toISOString()
                            })
                        });
                    }
                } catch (e) { console.error("Supabase Verify Sync Error", e); }

                // --- NEW: SUCCESS EMAILS ---
                try {
                    const { results } = await env.DB.prepare("SELECT firstname, email, subject FROM inquiries WHERE id = ?").bind(leadId).all();
                    if (results && results.length > 0) {
                        const lead = results[0];
                        const adminEmail = env.ADMIN_EMAIL || 'mahesh@aiviio.com';
                        const senderEmail = env.SENDER_EMAIL || 'contact@contact.aiviio.com';

                        // Admin Paid Alert
                        await fetch('https://api.resend.com/emails', {
                            method: 'POST',
                            headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                from: `Aiviio Alerts <${senderEmail}>`,
                                to: [adminEmail],
                                subject: `[PAID] ${lead.firstname} - Enrollment Confirmed!`,
                                text: `Payment captured successfully.\n\nName: ${lead.firstname}\nEmail: ${lead.email}\nInquiry: ${lead.subject}\nPayment ID: ${razorpay_payment_id}`
                            })
                        });

                        // Customer Welcome Email
                        await fetch('https://api.resend.com/emails', {
                            method: 'POST',
                            headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                from: `Aiviio Team <${senderEmail}>`,
                                to: [lead.email],
                                subject: 'Welcome to Aiviio - Your Enrollment is Confirmed!',
                                text: `Hi ${lead.firstname},\n\nThank you for your payment. Your enrollment in "${lead.subject.split(': ')[1] || lead.subject}" is now confirmed.\n\nOur team will reach out to you within 24 hours with your login details and next steps.\n\nWelcome aboard!\nThe Aiviio Team`
                            })
                        });
                    }
                } catch (e) { console.error("Success Email Error", e); }

                return new Response(JSON.stringify({ success: true }), {
                    status: 200,
                    headers: { ...corsHeaders, "Content-Type": "application/json" }
                });
            }

            // Action: UPDATE_STATUS (General purpose status update)
            if (data.action === "update_status") {
                const { leadId, status, paymentId, orderId, signature, amount, method } = data;
                if (!leadId || !status) {
                    return new Response(JSON.stringify({ error: "Missing leadId or status" }), {
                        status: 400,
                        headers: { ...corsHeaders, "Content-Type": "application/json" }
                    });
                }

                await env.DB.prepare(`
                    UPDATE inquiries 
                    SET status = ?, 
                        razorpay_payment_id = ?, 
                        razorpay_order_id = ?, 
                        razorpay_signature = ?,
                        amount = ?,
                        method = ?,
                        paid_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                `).bind(status, paymentId || null, orderId || null, signature || null, amount || null, method || null, leadId).run();

                // Sync to Supabase
                try {
                    if (env.SUPABASE_URL && env.SUPABASE_KEY) {
                        await fetch(`${env.SUPABASE_URL}/rest/v1/leads?metadata->>lead_id=eq.${leadId}`, {
                            method: 'PATCH',
                            headers: {
                                'apikey': env.SUPABASE_KEY,
                                'Authorization': `Bearer ${env.SUPABASE_KEY}`,
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({
                                status,
                                razorpay_payment_id: paymentId || null,
                                razorpay_order_id: orderId || null,
                                amount: amount || null,
                                method: method || null,
                                paid_at: new Date().toISOString()
                            })
                        });
                    }
                } catch (e) { console.error("Supabase Status Update Sync Error", e); }

                return new Response(JSON.stringify({ success: true, message: `Status updated to ${status}` }), {
                    status: 200,
                    headers: { ...corsHeaders, "Content-Type": "application/json" }
                });
            }

            // Action: GET_RECOMMENDATIONS (Moves logic from src/app/api/discovery/recommendations/route.ts)
            if (data.action === "get_recommendations") {
                const { answers, metadata } = data;

                if (!env.GEMINI_API_KEY || !env.SUPABASE_URL || !env.SUPABASE_KEY) {
                    return new Response(JSON.stringify({ error: "Configuration Error: Missing API Keys in Worker" }), {
                        status: 500,
                        headers: { ...corsHeaders, "Content-Type": "application/json" }
                    });
                }

                // Helper for Supabase Fetch
                const supabaseFetch = async (endpoint, options = {}) => {
                    const url = `${env.SUPABASE_URL}/rest/v1/${endpoint}`;
                    const headers = {
                        "apikey": env.SUPABASE_KEY,
                        "Authorization": `Bearer ${env.SUPABASE_KEY}`,
                        "Content-Type": "application/json",
                        "Prefer": "return=representation",
                        ...options.headers
                    };
                    return fetch(url, { ...options, headers });
                };

                // 1. Log Tracking (Best Effort)
                try {
                    // Normalize user data logic here if needed, simplified for Worker
                    // We skip complex deduplication here to keep worker fast, but you can add it back if needed.
                } catch (e) { console.error("Tracking Error", e); }

                // 2. Check Cache
                let category = null;
                if (answers.persona === 'working-professionals') category = answers.goals_working_pros;
                else if (answers.persona === 'college-students') category = answers.experience_college;
                else if (answers.persona?.includes('students')) category = answers.challenges_school_students?.[0];

                try {
                    // Smart Cache Lookup
                    if (category) {
                        const query = `learning_paths_cache?select=courses&persona=eq.${encodeURIComponent(answers.persona)}&category=eq.${encodeURIComponent(category)}&limit=1`;
                        const res = await supabaseFetch(query);
                        const data = await res.json();
                        if (data && data.length > 0 && data[0].courses) {
                            return new Response(JSON.stringify(data[0].courses), {
                                status: 200,
                                headers: { ...corsHeaders, "Content-Type": "application/json" }
                            });
                        }
                    }

                    // Exact Hash Lookup
                    const answersStr = JSON.stringify(answers);
                    const encoder = new TextEncoder();
                    const dataBuffer = encoder.encode(answersStr);
                    const hashBuffer = await crypto.subtle.digest('MD5', dataBuffer);
                } catch (err) {
                    console.log("Cache lookup skipped/failed", err);
                }

                // 3. AI Generation (Gemini REST API)
                const prompt = `
                    You are an expert AI Career Advisor for Aiviio.
                    Persona: ${answers.persona}
                    User Details: ${JSON.stringify(answers)}
                    Suggest exactly 3 high-quality AI courses (Coursera, Udemy, etc.).
                    Return ONLY a JSON array: [{title, description, duration, level, price, roi, curriculum: [{title, items: []}], features: [], successStory: {text, author}, url}]
                `;

                const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
                const geminiRes = await fetch(geminiUrl, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                });

                if (!geminiRes.ok) {
                    throw new Error(`Gemini API Error: ${geminiRes.statusText}`);
                }

                const geminiData = await geminiRes.json();
                const responseText = geminiData.candidates[0].content.parts[0].text;

                // Extract JSON
                const startIndex = responseText.indexOf('[');
                const endIndex = responseText.lastIndexOf(']') + 1;
                const courses = JSON.parse(responseText.substring(startIndex, endIndex));

                // 4. Save to Cache
                try {
                    if (category) {
                        await supabaseFetch('learning_paths_cache', {
                            method: 'POST',
                            body: JSON.stringify({
                                persona: answers.persona,
                                category: category,
                                courses: courses,
                                learning_style: answers.learning_style,
                                time_commitment: answers.time_commitment
                            })
                        });
                    }
                } catch (err) { console.error("Cache save failed", err); }

                return new Response(JSON.stringify(courses), {
                    status: 200,
                    headers: { ...corsHeaders, "Content-Type": "application/json" }
                });
            }

            // Default: LEAD SUBMISSION FLOW
            const token = data.turnstileToken || data.cf_turnstile_response;
            if (token) {
                const vk = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                    body: `secret=${env.TURNSTILE_SECRET_KEY}&response=${token}`
                });
                const outcome = await vk.json();
                if (!outcome.success) {
                    return new Response(JSON.stringify({ error: "Security check failed" }), {
                        status: 403,
                        headers: { ...corsHeaders, "Content-Type": "application/json" }
                    });
                }
            } else {
                return new Response(JSON.stringify({ error: "Security token missing" }), {
                    status: 403,
                    headers: { ...corsHeaders, "Content-Type": "application/json" }
                });
            }

            const name = data.name || 'Anonymous';
            const email = data.email || '';
            const phone = data.phone || '';
            const course = data.course || 'Not Specified';
            const answers = data.answers || {};
            const tracking = data.trackingMetadata || {};

            const subject = `New Inquiry for Course: ${course}`;
            const userMessage = `User selected the course: ${course}`;
            const discoveryDetails = Object.entries(answers)
                .map(([q, a]) => `${q}: ${Array.isArray(a) ? a.join(', ') : a}`)
                .join('\n');

            if (!email) {
                return new Response(JSON.stringify({ error: "Email is required" }), {
                    status: 400,
                    headers: { ...corsHeaders, "Content-Type": "application/json" }
                });
            }

            // 1. Save to D1
            const info = await env.DB.prepare(`
              INSERT INTO inquiries (firstname, email, phone, subject, message, discovery_answers, status)
              VALUES (?, ?, ?, ?, ?, ?, 'Pending')
          `).bind(name, email, phone, subject, userMessage, JSON.stringify(answers)).run();

            const leadId = info.meta.last_row_id;

            // 2. Save to Supabase
            try {
                if (env.SUPABASE_URL && env.SUPABASE_KEY) {
                    await fetch(`${env.SUPABASE_URL}/rest/v1/leads`, {
                        method: 'POST',
                        headers: {
                            'apikey': env.SUPABASE_KEY,
                            'Authorization': `Bearer ${env.SUPABASE_KEY}`,
                            'Content-Type': 'application/json',
                            'Prefer': 'return=minimal'
                        },
                        body: JSON.stringify({
                            name, email, phone, course,
                            status: 'Pending',
                            answers: answers,
                            metadata: {
                                lead_id: leadId,
                                source: 'worker',
                                device_id: tracking.deviceId,
                                platform: tracking.platform,
                                user_agent: tracking.userAgent
                            }
                        })
                    });
                }
            } catch (e) { console.error("Supabase Save Error", e); }

            // 3. Admin Email
            const adminEmail = env.ADMIN_EMAIL || 'mahesh@aiviio.com';
            const senderEmail = env.SENDER_EMAIL || 'contact@contact.aiviio.com';

            await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    from: `Aiviio Website Alerts <${senderEmail}>`,
                    to: [adminEmail],
                    subject: `[PENDING] New Lead: ${name} (${course})`,
                    text: `New Website Inquiry (Payment Pending)\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCourse: ${course}\nDevice ID: ${tracking.deviceId || 'N/A'}\n\nLearning Path Finder Options:\n${discoveryDetails}`,
                    reply_to: email
                })
            });

            return new Response(JSON.stringify({ success: true, leadId: leadId }), {
                status: 200,
                headers: { ...corsHeaders, "Content-Type": "application/json" }
            });

        } catch (err) {
            console.error('Worker Error:', err);
            return new Response(JSON.stringify({ error: err.message }), {
                status: 500,
                headers: { ...corsHeaders, "Content-Type": "application/json" }
            });
        }
    }
};

function hexToUint8Array(hex) {
    return new Uint8Array(hex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
}
