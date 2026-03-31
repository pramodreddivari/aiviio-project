import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(request: Request) {
    try {
        const { amount: requestedAmount, leadId } = await request.json();

        // Convert "₹11" or 11 to a number
        const numericAmount = typeof requestedAmount === "string"
            ? parseInt(requestedAmount.replace(/[^\d]/g, ""))
            : requestedAmount;

        // Security: Only allow specific prices defined in your courses
        const allowedPrices = [11, 101];
        if (!allowedPrices.includes(numericAmount)) {
            return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
        }

        const options = {
            amount: numericAmount * 100, // Convert to paise
            currency: "INR",
            receipt: "receipt_" + Math.random().toString(36).substring(7),
            notes: {
                leadId: leadId // This is critical for the webhook!
            }
        };

        const order = await razorpay.orders.create(options);

        return NextResponse.json(order);
    } catch (error) {
        console.error("Razorpay Error:", error);
        return NextResponse.json(
            { error: "Error creating razorpay order" },
            { status: 500 }
        );
    }
}
