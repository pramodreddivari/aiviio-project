import { NextResponse } from "next/server";
import crypto from "crypto";

/**
 * Razorpay Redirect Callback Handler
 * This route is called by Razorpay direct redirection (for browsers like Instagram/FB)
 */
export async function POST(request: Request) {
    try {
        const formData = await request.formData();

        const razorpay_order_id = formData.get("razorpay_order_id") as string;
        const razorpay_payment_id = formData.get("razorpay_payment_id") as string;
        const razorpay_signature = formData.get("razorpay_signature") as string;

        // We also passed leadId in notes, but Razorpay redirection usually doesn't 
        // return notes in the direct POST body. We need to fetch the order to get the leadId
        // OR we can pass it as a query param in the callback_url.

        const url = new URL(request.url);
        const leadId = url.searchParams.get("leadId");

        if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
            return NextResponse.redirect(new URL("/?error=payment_failed", request.url));
        }

        // 1. Verify Signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
            .update(body.toString())
            .digest("hex");

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // 2. Update Worker/Database
            if (leadId && process.env.NEXT_PUBLIC_API_URL) {
                try {
                    await fetch(process.env.NEXT_PUBLIC_API_URL, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            action: "update_status",
                            leadId: leadId,
                            status: "Paid",
                            paymentId: razorpay_payment_id,
                            orderId: razorpay_order_id,
                            signature: razorpay_signature
                        }),
                    });
                } catch (workerErr) {
                    console.error("Callback Worker Error:", workerErr);
                }
            }

            // 3. Redirect to Thank You
            return NextResponse.redirect(new URL("/thank-you", request.url));
        } else {
            return NextResponse.redirect(new URL("/?error=signature_mismatch", request.url));
        }
    } catch (error) {
        console.error("Razorpay Callback Error:", error);
        return NextResponse.redirect(new URL("/?error=callback_error", request.url));
    }
}
