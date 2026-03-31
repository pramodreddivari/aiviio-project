"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Github,
  Globe,
  Users,
  GraduationCap,
  ShieldAlert,
  ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { loginContent } from "@/config/content";

const testimonials = loginContent.testimonials;

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (role: string) => {
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      if (role === "admin") router.push("/admin");
      if (role === "tutor") router.push("/tutor");
      if (role === "student") router.push("/student");
      if (role === "product-owner") router.push("/product-owner");
    }, 800);
  };

  return (
    <div className="flex min-h-screen w-full bg-background overflow-hidden">

      {/* Left Side: The "Portal" / Visual Experience */}
      <div className="hidden lg:flex flex-1 relative flex-col justify-between p-12 overflow-hidden bg-card">
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-indigo-500/10 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-20" />

          {/* Abstract 3D-like Form */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full animate-[spin_60s_linear_infinite]">
            <div className="absolute inset-0 border border-white/5 rounded-full rotate-45 scale-75" />
            <div className="absolute inset-0 border border-white/5 rounded-full -rotate-45 scale-50" />
          </div>
        </div>

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/assets/images/common/logo.png"
              alt="Aiviio Logo"
              className="h-12 w-auto"
            />
          </Link>
        </div>

        <div className="relative z-10 max-w-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-3xl font-medium text-foreground leading-relaxed mb-6">
                "{testimonials[activeTestimonial].text}"
              </div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center font-bold text-white">
                  {testimonials[activeTestimonial].author[0]}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{testimonials[activeTestimonial].author}</div>
                  <div className="text-sm text-muted-foreground">{testimonials[activeTestimonial].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative z-10 flex gap-2">
          {testimonials.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1 rounded-full transition-all duration-500",
                i === activeTestimonial ? "w-8 bg-foreground" : "w-2 bg-muted-foreground"
              )}
            />
          ))}
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-foreground">{loginContent.heading}</h1>
            <p className="text-muted-foreground">{loginContent.subheading}</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-foreground">{loginContent.form.email.label}</Label>
              <Input
                placeholder={loginContent.form.email.placeholder}
                className="bg-input border-border h-11 focus:bg-muted transition-all focus:border-primary/50"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-foreground">{loginContent.form.password.label}</Label>
                <Link href="#" className="text-xs text-primary hover:text-primary/80">{loginContent.form.forgotPassword}</Link>
              </div>
              <Input
                type="password"
                className="bg-input border-border h-11 focus:bg-muted transition-all focus:border-primary/50"
              />
            </div>

            <Button
              className="w-full h-11 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:opacity-90 transition-opacity"
              onClick={() => handleLogin("student")}
              disabled={isLoading}
            >
              {isLoading ? "Authenticating..." : loginContent.form.submitButton} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="border-border hover:bg-muted hover:text-foreground">
              <Github className="mr-2 h-4 w-4" /> {loginContent.socialButtons.github}
            </Button>
            <Button variant="outline" className="border-border hover:bg-muted hover:text-foreground">
              <Globe className="mr-2 h-4 w-4" /> {loginContent.socialButtons.google}
            </Button>
          </div>

          {/* Development Only: Role Switcher */}
          <div className="pt-8 text-center">
            <p className="text-xs text-muted-foreground mb-4 font-mono uppercase tracking-widest text-neutral-800">Dev Mode: Quick Access</p>
            <div className="flex flex-wrap justify-center gap-3">
              {/* Student */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleLogin("student")}
                className="rounded-full border-border hover:border-primary hover:text-primary transition-all active:scale-95 shadow-sm px-4"
              >
                Student
              </Button>

              {/* Tutor */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleLogin("tutor")}
                className="rounded-full border-border hover:border-secondary hover:text-secondary transition-all active:scale-95 shadow-sm px-4"
              >
                Tutor
              </Button>

              {/* Platform Admin */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleLogin("admin")}
                className="rounded-full border-border hover:border-red-500 hover:text-red-500 transition-all active:scale-95 shadow-sm px-4"
              >
                Admin
              </Button>

              {/* Product Owner (Super) */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleLogin("product-owner")}
                className="rounded-full border-border hover:border-purple-500 hover:text-purple-500 bg-purple-500/5 transition-all active:scale-95 shadow-lg shadow-purple-500/10 px-4"
              >
                Product Owner
              </Button>
            </div>
          </div>

          <div className="text-center text-sm text-muted-foreground mt-4">
            {loginContent.signup.text} <Link href="/signup" className="text-primary hover:underline">{loginContent.signup.link}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
