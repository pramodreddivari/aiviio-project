import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(request: Request) {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, leadId } =
            await request.json();

        // 1. Create the expected signature using your Secret Key
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
            .update(body.toString())
            .digest("hex");

        // 2. Compare your generated signature with what Razorpay sent
        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // 3. Update the Lead status in Cloudflare D1 via Worker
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
                    console.error("Failed to update Worker status:", workerErr);
                    // We don't fail the whole request since payment was authentic
                }
            }

            return NextResponse.json({
                success: true,
                message: "Payment verified successfully"
            });
        } else {
            return NextResponse.json({
                success: false,
                message: "Payment verification failed"
            }, { status: 400 });
        }
    } catch (error: any) {
        console.error("Verification Error:", error);
        return NextResponse.json({
            error: "Internal Server Error",
            details: error.message
        }, { status: 500 });
    }
}
