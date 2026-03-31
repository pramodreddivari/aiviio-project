"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { trackCTAClick, getDeviceMetadata } from "@/lib/user-tracking";
import { useDiscoveryStore } from "./useDiscoveryStore";
import { coursesContent } from "@/config/content";

interface FormData {
    name: string;
    phone: string;
    email: string;
    course: string;
}

const INITIAL_DATA: FormData = {
    name: "",
    phone: "",
    email: "",
    course: ""
};

export function useContactForm() {
    const router = useRouter();
    const { answers, recommendedCourses } = useDiscoveryStore();
    const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    const [turnstileToken, setTurnstileToken] = useState("");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (key: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const validateForm = () => {
        if (formData.name.trim().length < 2) {
            setErrorMessage("Please enter a valid name.");
            return false;
        }

        const phoneDigits = formData.phone.replace(/\D/g, '');
        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
            setErrorMessage("Please enter a valid phone number (10-15 digits).");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setErrorMessage("Please enter a valid email address.");
            return false;
        }

        if (!formData.course) {
            setErrorMessage("Please select a course.");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return; // Safety gate: ignore if already processing

        setErrorMessage("");
        setSubmitStatus("idle");

        if (!validateForm()) {
            setSubmitStatus("error");
            return;
        }

        setIsSubmitting(true);
        trackCTAClick('form_submit_attempt', { course: formData.course });

        try {
            // 1. Submit Lead to Worker (Saves to D1)
            const trackingMetadata = getDeviceMetadata();
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, answers, trackingMetadata, turnstileToken }),
            });

            const leadData = await response.json();
            if (!response.ok) {
                throw new Error(leadData.error || "Failed to submit form");
            }

            const leadId = leadData.leadId;

            // 2. Trigger Payment
            // Find course to get price
            const allPossibleCourses = [...coursesContent.courses, ...recommendedCourses];
            const selectedCourse = allPossibleCourses.find(c => c.title === formData.course);

            let price = 11; // Default
            if (selectedCourse && selectedCourse.price) {
                // Extract number by removing all non-numeric characters (handles commas like 2,999)
                const cleanPrice = selectedCourse.price.replace(/[^\d]/g, "");
                if (cleanPrice) price = parseInt(cleanPrice);
            } else if (formData.course.toLowerCase().includes("generative")) {
                price = 101;
            }

            // We use a temporary helper to load Razorpay since we are in a hook
            const loadScript = (src: string) => {
                return new Promise((resolve) => {
                    const script = document.createElement("script");
                    script.src = src;
                    script.onload = () => resolve(true);
                    script.onerror = () => resolve(false);
                    document.body.appendChild(script);
                });
            };

            const scriptLoaded = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
            if (!scriptLoaded) throw new Error("Razorpay SDK failed to load");

            // Create Order via Worker
            const orderRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    action: "create_order",
                    amount: price,
                    leadId: leadId
                }),
            });
            const orderData = await orderRes.json();

            // Open Checkout
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
                amount: orderData.amount,
                currency: "INR",
                name: "Aiviio",
                description: `Masterclass: ${formData.course}`,
                order_id: orderData.id,
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone.replace(/\D/g, ""),
                },
                callback_url: `${process.env.NEXT_PUBLIC_API_URL}?leadId=${leadId}`,
                handler: async function (res: any) {
                    setIsSubmitting(true); // Keep loading while verifying
                    // Verify Payment via Worker
                    try {
                        const verifyRes = await fetch(`${process.env.NEXT_PUBLIC_API_URL}`, {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                action: "verify_payment",
                                razorpay_order_id: res.razorpay_order_id,
                                razorpay_payment_id: res.razorpay_payment_id,
                                razorpay_signature: res.razorpay_signature,
                                leadId: leadId
                            }),
                        });
                        const verifyData = await verifyRes.json();
                        if (verifyData.success) {
                            setSubmitStatus("success");
                            setFormData(INITIAL_DATA);
                            router.push("/thank-you"); // REDIRECT HERE
                        } else {
                            throw new Error("Payment verification failed");
                        }
                    } catch (err: any) {
                        setSubmitStatus("error");
                        setErrorMessage(err.message);
                    } finally {
                        setIsSubmitting(false);
                    }
                },
                modal: {
                    ondismiss: function () {
                        setIsSubmitting(false); // Enable button if user closes popup
                    }
                },
                theme: { color: "#000000" },
            };

            const rzp = new (window as any).Razorpay(options);

            rzp.on('payment.failed', function (response: any) {
                setSubmitStatus("error");
                setErrorMessage(response.error.description || "Payment failed. Please try again.");
                setIsSubmitting(false);
            });

            rzp.open();

        } catch (error: any) {
            setSubmitStatus("error");
            setErrorMessage(error.message || "Failed to process. Please try again.");
            setIsSubmitting(false);
        }
    };

    return {
        formData,
        isSubmitting,
        submitStatus,
        errorMessage,
        turnstileToken,
        setTurnstileToken,
        handleInputChange,
        handleSelectChange,
        handleSubmit
    };
}
