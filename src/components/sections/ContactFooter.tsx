"use client";

import { useState, useEffect } from "react";
import { contactContent, coursesContent } from "@/config/content";
import { useContactForm } from "@/hooks/useContactForm";
import { useDiscoveryStore } from "@/hooks/useDiscoveryStore";
import {
    MessageCircle,
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    Youtube,
    Loader2,
    CheckCircle2
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { gradientPresets } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import Link from "next/link";
import { Turnstile } from "@marsidev/react-turnstile";
import { motion } from "framer-motion";
import { trackCTAClick } from "@/lib/user-tracking";

export function ContactFooter({ isSimplified }: { isSimplified?: boolean }) {
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => { setIsMounted(true); }, []);

    const {
        formData,
        isSubmitting,
        submitStatus,
        errorMessage,
        turnstileToken,
        setTurnstileToken,
        handleInputChange,
        handleSelectChange,
        handleSubmit
    } = useContactForm();

    const { recommendedCourses, selectedCourseId, setSelectedCourseId } = useDiscoveryStore();

    // Sync store selection to form
    useEffect(() => {
        if (selectedCourseId) {
            handleSelectChange("course", selectedCourseId);
        }
    }, [selectedCourseId]);

    return (
        <footer id="contact" className="bg-background relative pt-24 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6 pb-24">
                <div className={cn(
                    "flex flex-col gap-12 lg:gap-24 items-start mb-12",
                    isSimplified ? "lg:items-center" : "lg:flex-row"
                )}>

                    {/* Col 1: Brand & Connect */}
                    {!isSimplified && (
                        <motion.div
                            initial={{ opacity: 0, x: -60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                            className="flex-1 space-y-8 order-2 lg:order-1 w-full text-center lg:text-left lg:pl-12"
                        >
                            <div>
                                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                                    {contactContent.heading}
                                </h3>
                                <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0 leading-relaxed">
                                    {contactContent.description}
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    href="https://wa.me/917411111198"
                                    target="_blank"
                                    className="flex-1 sm:flex-none"
                                    onClick={() => trackCTAClick('footer_whatsapp')}
                                >
                                    <div className={cn(buttonVariants(), "w-full h-12 px-8 rounded-full bg-white text-black hover:bg-gray-100 font-semibold flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-95")}>
                                        <MessageCircle className="w-5 h-5 text-green-500" />
                                        Chat on WhatsApp
                                    </div>
                                </Link>
                                <Link
                                    href="#courses"
                                    className="flex-1 sm:flex-none"
                                    onClick={() => trackCTAClick('footer_curriculum')}
                                >
                                    <div className={cn(buttonVariants({ variant: "outline" }), "w-full h-12 px-8 rounded-full border-border hover:bg-muted text-foreground font-medium")}>
                                        View Curriculum
                                    </div>
                                </Link>
                            </div>

                            <div className="pt-8 border-t border-white/5 text-center lg:text-left">
                                <h4 className="text-sm font-semibold text-muted-foreground mb-4">Follow Us</h4>
                                <div className="flex gap-4 justify-center lg:justify-start">
                                    <Link href="https://www.facebook.com/profile.php?id=61584044043571" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Facebook className="w-4 h-4" />
                                    </Link>
                                    <Link href="https://x.com/Aiviio_Edtech" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Twitter className="w-4 h-4" />
                                    </Link>
                                    <Link href="https://www.instagram.com/aiviio_edtech/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Instagram className="w-4 h-4" />
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Linkedin className="w-4 h-4" />
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Youtube className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Col 2: Simplified Glass Form */}
                    <motion.div
                        initial={{ opacity: 0, x: isSimplified ? 0 : 60, y: isSimplified ? 30 : 0 }}
                        whileInView={{ opacity: 1, x: 0, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, type: "spring", bounce: 0.3, delay: 0.1 }}
                        className={cn(
                            "flex-1 w-full order-1 lg:order-2",
                            isSimplified && "max-w-2xl mx-auto"
                        )}
                    >
                        <div className="glass-card p-6 md:p-8 rounded-3xl border border-white/10 bg-card/20 backdrop-blur-xl">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                {contactContent.form.heading}
                            </h3>
                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-xs text-muted-foreground font-semibold">Name</Label>
                                        <Input
                                            id="name"
                                            placeholder="John Doe"
                                            className="bg-input border-border h-11 focus-visible:ring-primary/50"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSubmitting || submitStatus === "success"}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="text-xs text-muted-foreground font-semibold">Phone</Label>
                                        <Input
                                            id="phone"
                                            type="tel"
                                            placeholder="+91 99999 99999"
                                            className="bg-input border-border h-11 focus-visible:ring-primary/50"
                                            value={formData.phone}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSubmitting || submitStatus === "success"}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-xs text-muted-foreground font-semibold">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="john@example.com"
                                        className="bg-input border-border h-11 focus-visible:ring-primary/50"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        disabled={isSubmitting || submitStatus === "success"}
                                    />
                                </div>
                                <div className="space-y-2 w-full">
                                    <Label className="text-xs text-muted-foreground font-semibold">Course</Label>
                                    <Select
                                        value={formData.course}
                                        onValueChange={(value) => {
                                            handleSelectChange("course", value);
                                            setSelectedCourseId(value);
                                        }}
                                        disabled={isSubmitting || submitStatus === "success"}
                                    >
                                        <SelectTrigger className="bg-input border-border h-11 focus:ring-primary/50 text-muted-foreground">
                                            <SelectValue placeholder="Select a course" />
                                        </SelectTrigger>
                                        <SelectContent position="popper" className="z-[9999]">
                                            {recommendedCourses.map((c: any, i: number) => (
                                                <SelectItem key={`recommended-${i}`} value={c.title}>{c.title}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>



                                {/* Cloudflare Turnstile */}
                                <div className="flex justify-center py-2">
                                    {isMounted && (
                                        <Turnstile
                                            siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
                                            options={{ theme: "light" }}
                                            onSuccess={(token) => setTurnstileToken(token)}
                                            onError={() => setTurnstileToken("")}
                                            onExpire={() => setTurnstileToken("")}
                                        />
                                    )}
                                </div>

                                {submitStatus === "error" && (
                                    <p className="text-xs text-red-500 text-center">{errorMessage}</p>
                                )}

                                {submitStatus === "success" && (
                                    <div className="text-center space-y-2 py-4 animate-in fade-in zoom-in duration-300">
                                        <div className="flex justify-center">
                                            <CheckCircle2 className="w-12 h-12 text-green-500" />
                                        </div>
                                        <p className="text-sm font-semibold text-green-500">Successfully submitted!</p>
                                        <p className="text-xs text-muted-foreground">We'll contact you soon.</p>
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    className={`w-full h-12 ${gradientPresets.ctaButton} rounded-full mt-2 font-bold tracking-wide`}
                                    disabled={isSubmitting || submitStatus === "success" || !turnstileToken}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Submitting...
                                        </>
                                    ) : submitStatus === "success" ? (
                                        <>
                                            <CheckCircle2 className="mr-2 h-4 w-4" />
                                            Submitted
                                        </>
                                    ) : (
                                        contactContent.form.submitButton
                                    )}
                                </Button>
                                {submitStatus !== "success" && (
                                    <p className="text-xs text-center text-muted-foreground/60">{contactContent.form.disclaimer}</p>
                                )}
                            </form>
                        </div>

                        {/* Social Icons for Simplified mode */}
                        {isSimplified && (
                            <div className="mt-12 text-center">
                                <h4 className="text-sm font-semibold text-muted-foreground mb-4">Follow Us</h4>
                                <div className="flex gap-4 justify-center">
                                    <Link href="https://www.facebook.com/profile.php?id=61584044043571" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Facebook className="w-4 h-4" />
                                    </Link>
                                    <Link href="https://x.com/Aiviio_Edtech" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Twitter className="w-4 h-4" />
                                    </Link>
                                    <Link href="https://www.instagram.com/aiviio_edtech/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Instagram className="w-4 h-4" />
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Linkedin className="w-4 h-4" />
                                    </Link>
                                    <Link href="#" className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:-translate-y-1 transition-all text-muted-foreground">
                                        <Youtube className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="border-t border-border bg-muted py-8"
            >
                <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground text-center md:text-left">
                    <div className="flex flex-col gap-2 md:items-start">
                        <p>{contactContent.footer.copyright}</p>
                        <p>
                            Call Us: <a href="tel:+919632055816" className="hover:text-primary transition-colors font-semibold">+91 9632055816</a>
                        </p>
                    </div>
                    <div className="flex gap-6 justify-center md:justify-start">
                        <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                    </div>
                </div>
            </motion.div>
        </footer>
    );
}
